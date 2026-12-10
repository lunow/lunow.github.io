---
title: "jQuery Plugins and AngularJS"
abstract: "Even if you build a smart web app with AngularJS, you don't want to give up the rich features and great plugins of jQuery. Luckily you don't have to, because the two frameworks work together brilliantly. You just need to know how."
categories: "jQuery, AngularJS"
redirect_from: "2014/02/04/jquery-plugins-und-angularjs/"
---

## jQuery

AngularJS comes with [jQLite](https://code.google.com/p/jqlite/), a slimmed-down version of jQuery. To use the full range of features, it makes sense to replace it with the current jQuery version. That's easy: just include **jQuery before AngularJS**!

```html
<script src="components/jquery/jquery.min.js"></script>
<script src="components/angular/angular.min.js"></script>
```

When it initialises, AngularJS checks whether there is a jQuery object. If so, it uses that one instead of the internal jQLite version.


## The application

No JavaScript developer wants to pollute the browser's global namespace, so every Angular project lives in its own variable. Preferably in the good old `App`.

```javascript
var App = angular.module('helloworld', []);
```

Mind the empty array as the second parameter! This is where dependencies are defined, but the array has to be there even if there are no dependencies yet.

And of course don't forget to name the app you created in the HTML DOM tree, so that AngularJS knows which part of the page it should take care of.

```html
<html ng-app="helloworld">
```


## View and controller

You can use any jQuery plugin you like. The most common mistake is getting the idea to access the DOM tree in an AngularJS controller.

Forbidden! Totally forbidden, because controllers are only meant to set the initial state of the `$scope` and add functionality to it.

Let's take a little example for entering a date of birth.

```html
<div ng-controller="date">
	<label for="input">Bitte geben Sie Ihr Geburtsdatum ein</label>
	<input id="input" type="text" ng-model="date">

	<input type="button" value="OK" ng-click="save()">
</div>
```

The controller defines the initial state and connects the functionality.

```bash
App.controller('date', function($scope, API, moment) {
	$scope.date = moment().subtract(20, 'years').format('DD.MM.YYYY');
	$scope.save = function() {
		API.set('user.birthdate', $scope.date);
	};
});
```

So far so good, but what usability expert would make their users enter a date in a plain input field?


## The plugin

Exactly, we need a date picker. The nicest one at the moment is [pickadate](http://amsul.ca/pickadate.js/). Apply it directly to an HTML input field and you're done.

```javascript
$('#input').pickadate();
```

It's very tempting to put this line into the controller and cross the item off your to-do list.

But then view and controller are no longer independent. Because suddenly the field always has to be called `#input`, otherwise the whole code falls apart.

You also start repeating yourself as soon as the project needs a second date picker.

And you can't test the controller any more without including jQuery and pickadate too. Not a nice foundation for a successful web app.

Luckily the solution is simple.


## The directive

I have already explained [the concept of directives](http://www.interaktionsdesigner.de/2013/07/24/das-zusammenspiel-von-directives-services-und-templates-in-angularjs/) in this blog, so here is the result:

```javascript
App.directive('uiDatepicker', function() {
	return function($scope, elem, attrs) {
		$(elem).pickadate();
	};
});
```

In the HTML you assign the directive to the input field.

```html
<input id="input" type="text" ui-datepicker>
```

With a `debugger` you can find out all kinds of things via the `$scope` and the `attrs` and refine the initialisation accordingly.

But the point here is the nice separation between the behaviour (controller), the presentation (view) and the plugins you use (directive).

If you want to replace or disable pickadate, you only do it in that one central directive. And if another input field should have a date picker too, all you have to do is set the attribute.

Even better: the frontend doesn't even need to know which date picker is going to be used.

But what if a date picker is the central input field of the web app, and different controllers have to open it?


## Communicating through services

This is where the next basic concept of AngularJS comes in: **services**. They let you share logic across several parts of the application.

A date picker, for example: `pickadate` provides an API to control the picker. We want to store it in a service.

```javascript
App.directive('uiDatepicker', function(DatePicker) {
	return function($scope, elem, attrs) {
		$(elem).pickadate();
		DatePicker.use($(elem).pickadate('picker'));
	};
});
```

In the definition, the service `DatePicker` is defined as a dependency. On initialisation, the API is made available to the service.

In the HTML, a call could then look like this

```html
<div ng-controller="irgendwas">
	<input type="button" ng-click="changeDate()">
</div>
```

The controller has to define the function in the `$scope`.

```bash
App.controller('irgendwas', function($scope, DatePicker) {
	$scope.changeDate = function() {
		DatePicker.request().then(function(date) {
			$scope.date = moment(date).format('DD.MM.YYYY');
			$scope.$apply();
		});
	};
});
```

That already looks very elegant. The `DatePicker` service encapsulates the function for talking to the actual date picker.

Here is a suggestion for implementing the service.

```javascript
App.service('DatePicker', function(Deferred) {
	var picker = false;
	return {
		use: function(p) {
			picker = p;
		},
		request: function() {
			var dfd = Deferred();
			picker.clear().open().on('set', function(date) {
				dfd.resolve(date.select);
			});
			return dfd.promise();
		}
	};
});
```

The `Deferred` service is nothing but the jQuery Deferred function. Again wrapped in a service, so that you can easily replace this one too.

```javascript
App.service('Deferred', function() {
	return $.Deferred;
});
```

That's it. Nobody is tied to anybody forever, everyone is free and can be tested and reused individually.


## Conclusion

I'm sure there's plenty of room for improvement. For example, you should create separate modules for directives and services to make them easier to reuse. And of course you need a bunch of unit tests so that you can rely on the functionality.

But I think it's a nice introduction, and it shows how cleanly AngularJS applications can be built. Always fighting the spaghetti code from callback hell!
