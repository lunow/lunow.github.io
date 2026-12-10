---
title: "How Directives, Services and Templates Work Together in AngularJS"
abstract: "The great framework AngularJS has been keeping me, and therefore this blog, busy for quite a while now. It's fun to develop web apps with this technology at a speed that jQuery and friends would never allow.\nTo really be that fast, you have to understand the AngularJS concepts. This post gives you a little insight into how directives and services are built."
categories: "Javascript, AngularJS"
background: "venus"
redirect_from: "2013/07/24/das-zusammenspiel-von-directives-services-und-templates-in-angularjs/"
---

## Directives

If you catch yourself wanting to access the DOM tree in an AngularJS controller, you've done something wrong. Stop immediately and think again. Controllers are only there to supply parts of the DOM tree with data.

But for a great interface you have to bind an event handler here and there. That's what `Directives` are for. AngularJS already comes with a few of them, they are the things that extend the HTML code, e.g. with `ng-repeat`.

```html
<ul>
	<li ng-repeat="item in items">{{ item.title }}</li>
</ul>
```
Whenever something works directly with the DOM tree, it has to be wrapped in a `Directive`. That could be a call to a jQuery plugin, e.g. to display charts, or a reusable component, e.g. a back button inside the application.

In the HTML code you can come up with any name you like.

```html
<button ui-back>Zurück</button>
```

If you add this to your template, nothing happens at first, because AngularJS ignores everything in the template that it can't find.

To get access to this button, you define a function.

```javascript
var App = angular.module('HelloWorld');

App.directive('uiBack', function() {
	return function($scope, elem, attrs) {
		$(elem).on('click', function() {
			alert("Going Back!");
		});
	};
});
```
Unlike in the HTML code, the name of the `Directive` is written in CamelCase. In the simplest case you define a function which returns another function. That one gets called as soon as Angular comes across the matching name in the HTML template.

Alternatively, the function also accepts an object with lots of settings. You'll find all the details in the docs.

Put a `debugger` statement into the directive's callback to get an idea of which parts of the application you can access.

For this post only `elem` matters. It's the reference to the DOM tree element where the directive was used. The rest is perfectly normal jQuery.

A tip on the side: AngularJS comes with jQLite. If you want the complete jQuery, you have to include the library **before** Angular!

To pick up the example from above, it's also exciting to study the native implementation of the `ng-repeat Directive`: [https://github.com/angular/angular.js/blob/master/src/ng/directive/ngRepeat.js](https://github.com/angular/angular.js/blob/master/src/ng/directive/ngRepeat.js)


## Services

Directives talk to the DOM tree. Services, on the other hand, encapsulate functionality that is needed in several places of the application. If you catch yourself copying code out of a controller, e.g. to query an API - STOP!

The very same imaginary shout has to echo through your developer head when you start defining global variables. "Stop polluting the global namespace", something yells at you from the side. Because as always you follow the two principles: KISS (Keep it Simple and Stupid) and DRY (Dont repeat yourself).

That's exactly what the concept of `Services` is for. You define them with the `factory()` function, inside the `App` namespace.

```javascript
App.factory('HelloService', function() {
	return function() {
		alert("Hello");
	};
});
```

A `Factory` is expected to return a function that serves as initialisation and in turn returns an object or a function. Controllers and directives can now define this return value as a dependency and use it.

In the controller it looks like this:

```html
<!-- index.html -->
<div ng-controller="example">
	<button ng-click="hello()">use the hello service</button>
</div>

// app.js
App.controller('example', function($scope, HelloService) {
	$scope.hello = HelloService;
});
```
By analysing the function signature, Angular knows which dependencies have to be loaded. That means the order of the parameters doesn't matter. `function(HelloService, $scope)` works just as well.

The native AngularJS services always start with a dollar sign. That way they don't get in the way of your own.

Returning a single function, as in the example above, makes little sense in reality. In my post about [modular JavaScript](http://www.interaktionsdesigner.de/2012/11/07/ein-einfacher-einstieg-in-modulares-javascript-mit-requirejs/), in the section about proper modules, I presented a structure that you can use again here.

```javascript
App.factory('Clean', function() {
	var my = {}, that = {},
		construct;
	
	//constructor
	construct = function() {
		return that;
	};
	
	//public function
	that.doIt = function() {
	};
	
	//private function
	my.secret = function() {
	};
	
	return construct();
});
```

Depending on the size and scope of the service, you have to choose a structure that is practical and easy to follow.


## Working together

Now that you know the basics of both concepts, I'd like to show you how I use them. The back button in my web app that I mentioned works a bit differently from the browser's. Every controller decides for itself whether you jump back to it or to a different page.

```javascript
Core.controller('Example', function($scope, UI) {
	UI.history.start('example');
});

Core.controller('Example.create', function($scope, UI) {
	UI.history.start('example').push('create');
});
```

This way every controller defines the path that led the user to it. The service UI provides an object `history` that holds all the functions. The simplified implementation looks like this:

```javascript
Core.factory('UI', function() {
	var my = {}, that = {};
	
	that.history = {};
	my.history = {
		stack: []
	};
	
	that.history.push = function(url) {
		my.history.stack.push(url);
		return that.history;
	};
	
	that.history.start = function(url) {
		my.history.stack = [url];
		return that.history;
	};
	
	that.history.back = function() {
		//imagine a nice history back function
	};
	
	return that;
});
```
The template contains the back button from above.

```html
<button ui-back>Zurück</button>
```

The directive also uses the UI service to trigger the matching action on click.

```javascript
Core.directive('uiBack', function(UI) {
	return function($scope, elem, attrs) {
		$(elem).click(function(event) {
			event.preventDefault();
			UI.history.back();
		});
	};
});
```
With these tools you can build extremely clean interfaces. The structure is easy to follow, and every single part is perfect for covering with unit tests and for splitting up the work in a team.


## Conclusion

This introduction is meant to make the basic concepts clear. Once you have played around with it a bit, it's worth reading the documentation. Especially when you run into situations where this simple setup isn't enough. Before you start hacking Angular, search the docs and Stackoverflow first! Have fun.
