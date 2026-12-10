---
title: "Using AngularJS Directives the Right Way"
abstract: "The great framework AngularJS has kept me busy through a whole series of web apps now. And I'm still thrilled. Once you have internalised how things are divided up and you follow the Angular conventions, you are rewarded with a clean, logical and extensible application.\nDirectives play a central role here. This post explains which ones there are and how best to handle them."
categories: "AngularJS"
background: "marktplatz"
---

## The beginner's mistake

I admit it, I was in exactly the same situation. Your first Angular project is growing and thriving, and suddenly you run into this problem: how do I get access to my HTML elements in the controller? The answer: you don't. That's exactly what directives are for.

Controllers take care of the logic and of connecting the template (HTML) with the logic (services). Everything to do with presentation belongs in the template and gets extended by directives.


## The basics

There is an element in my app that should show the current status in a nice way. The status is set by the controller.

```javascript
App.controller('something', function($rootScope) {
	$rootScope.status = 12;
});
```
You'll notice that I'm using the `$rootScope` here, not the `$scope` you would normally use. The reason is the following HTML tree:

```html
<div ng-app="App">
	<div id="head">
		<span>Status: {{status}}</span>
	</div>
	<div id="content" ng-controller="something">
		<!-- stuff for changing status -->
	</div>
</div>
```
So the `$scope` refers to the div container `#content`. But my status display lies outside of it, because all controllers should be able to access it.

The example already works like this. But instead of just printing the status, I want to give it a fancy animation. For that you define a `Directive`.

```javascript
App.directive('uiStatus', function($rootScope) {
	return function($scope, elem, attrs) {
		var $elem = $(elem); // <--- yeah, access to the dom element!
	};
});
```

By the way: for this to work, jQuery has to be included **before** AngularJS.

The name `uiStatus`, defined in CamelCase, lets you address the directive in the HTML. The callback, i.e. the function you pass in, accepts dependencies, so you can use all `Services`.

This callback is called once at the start, as soon as Angular finds the directive in the HTML tree. The returned function runs every time something changes in the element's scope. So be careful not to start any expensive processes here.

```javascript
App.directive('name', function() {
	console.log('just running for one time!');
	var x = 0;

	return function() {
		x++;
		console.log('running for each element', x);
	};
});
```

As expected, and depending on how often you use the directive, the log shows:

```sql
just running for one time!
running for each element 1
running for each element 2
running for each element 3
```

For the directive to take effect, you write it as an attribute in the HTML.

```html
<div id="#head">
	<span ui-status></span>
</div>
```

This gives you an extremely clean separation between logic and presentation. Both functions, controller and directive, can be tested, used and shared on their own. The HTML template connects the two.

A very clean affair in my eyes. And that was just the beginning. Now comes the stuff that's really fun!


## Configuring directives

In one web app I developed a `Button Directive`. It makes any HTML element clickable. The simplest use case is redirecting to a certain URL.

```html
<a href="#" ui-button="{url: '/home'}">Home</a>
```
That already looks quite nice. And getting at the data is extremely elegant. The short form of the directive looks like this:

```javascript
App.directive('uiButton', function($parse, $location) {
	return function($scope, elem, attrs) {
		var defaults = {
			url: undefined,
			callback: undefined
		};
		var opts = angular.extend(defaults, $parse(attrs.uiButton)($scope));
		var $elem = $(elem);
					
		$elem.on('click', function(event) {
			event.preventDefault();
			if(opts.url) {
				$location.path(opts.url);
				$scope.$apply();
			}
		});
	};
});
```
There's a lot going on here. First, the default settings are stored in the object `defaults`. That way the attributes that the rest of the application relies on are always there in the `opts` object.

The `$parse` service turns any string into an object. The function `$parse("{hello: 'world'}")` in turn returns a function that expects a scope object as its parameter. Written a little more clearly, it looks like this:

```javascript
var template = '{hello: "world"}';
var parsed = $parse(template);
var result = parsed($scope);
```

The variable `result` now contains an object with the attribute `hello` and the property `world`. That doesn't sound very special, but it is, because Angular comes with its own parser, so you can do without the evil `eval()` function. And you get all the filters and the usual Angular goodies.

And it respects the scope. So this works too:

```javascript
$scope.hello_value = 'world';
var template = '{hello: hello_value}';
var parsed = $parse(template);
var result = parsed($scope);
```
The result is the same as above. Still not impressed? Then maybe after the following extension.

With the `$parse` service you can fit your own directive completely into the usual Angular structures. The attentive reader will have spotted the `callback` attribute already. Instead of simply redirecting to a URL, the button should also be able to run a function of its own.

```javascript
App.controller('index', function($scope) {
	$scope.greet = function() {
		alert("Hello!");
	};
});
```

So far, so normal. The directive gets initialised in the HTML template.

```html
<button ui-button="{callback: 'greet()'}">Say hello</button>
```

Now the directive only has to react to the callback.

```javascript
if(opts.callback) {
	$parse(opts.callback)($scope);
}
```

Done. You have to pass the callback as a string, otherwise it would be executed the first time it is parsed. And not only when somebody clicks the element.


## Your own HTML elements

You can use directives not only as attributes, but also as HTML tags of their own. Only for modern browsers, of course. An example could look like this:

```html
<gallery>
	<img src="img1.jpg">
	<img src="img2.jpg">
	<img src="img3.jpg">
</gallery>
```

In the directive you can then either write a gallery script yourself or initialise an existing jQuery plugin.

For Angular to recognise the tag, you have to use the longer notation for a directive. The difference is the return value. Instead of a function you return an object. That gives you all kinds of settings.

```javascript
App.directive('gallery', function() {
	return {
		restrict: 'E',
		link: function($scope, elem, attr) {
			var $gallery = $(elem);
		}
	};
});
```

The exciting part here is the property `restrict`. It tells Angular in which ways the directive can be included. There are plenty of other options, but I find the two I've shown you the most useful.

There are many more settings too. You can find the complete list in the [Directive Guide](http://docs.angularjs.org/guide/directive).



## Reacting to changes

Here comes the section that drove me closest to despair. Of course nobody wants to define the image elements from the example above by hand in a template. In reality it looks more like this:

```bash
App.controller('gallery', function($scope) {
	$scope.images = [
		'img1.jpg',
		'img2.jpg',
		'img3.jpg
	];
});
```

And in the HTML template

```html
<gallery>
	<img ng-repeat="image in images" ng-src="{{image}}">
</gallery>
```

Reload the browser and all images are displayed correctly. But the directive we defined no longer works.

```javascript
App.directive('gallery', function() {
	return {
		restrict: 'E',
		link: function($scope, elem, attr) {
			var $gallery = $(elem);
			console.log('images: ', $gallery.find('img').length);
		}
	};
});
```

This gives us a big fat `images: 0` in the console. A breakpoint in the `Link` function shows why: our directive runs before `ng-repeat` has finished. So our `<gallery>` is rightly empty.

Luckily the solution is simple. Just like Angular itself, our directive has to watch for changes in the element.

```javascript
App.directive('gallery', function() {

	return {
		restrict: 'E',
		link: function($scope, elem, attr) {
			//make $(elem) available in name space
			var $gallery = $(elem);
				
			//create reusable functions
			var create = function() {
				console.log('images: ', $gallery.find('img').length);
			};
			
			//watch for changes
			$scope.$watch(elem.children(), create);
		}
	};
});
```

The last line is the crucial one. `$scope.$watch(elem.children(), create);` - this registers a callback that fires as soon as anything changes in the child elements. And just like that, the correct number of images is printed.

A lot of effort for relatively little? You might think so. But whenever something changes, for example when the controller modifies the images in `$scope.images`, all systems are informed immediately and can react. Automatically!

For a gift like that you can take the trouble to get used to the new logic. It's worth it.

You can watch variables in the scope in exactly the same way. The status from the example above, for instance. In that case you pass a string to the `$watch()` function.

```javascript
$scope.$watch('status', function(new_status, old_status) {

});
```

The callback receives both the new status `new_status` and the previous status `old_status` as parameters. Make something of it!


## A chain of directives

Sometimes you want to use other directives from within a directive. For example because you don't like the one you have, or because you want to combine two but only write it once in the HTML code.

Luckily the Angular service `$compile` provides exactly this feature.

In a big project with a special link structure, using the `uiRouter` with its directive `ui-sref` led to very redundant code.

So I set up a directive of my own, `my-ref()`, which adds the same old input automatically.

```javascript
App.directive('myRef', function($compile, mySpecialService) {
	return function($scope, elem, attrs) {
		var ref = mySpecialService.parse(attrs.myRef);
		elem.attr('ui-sref', ref);
		elem.removeAttr('my-ref');
		$compile(elem)($scope);
	}
});
```

Magnificent! My values are read, extended by my service and written into the element. Don't forget to remove your own attribute with `elem.removeAttr()`, otherwise you'll set off an endless loop.

Thanks to `$compile()`, the great Angular takes care of the rest.


## Conclusion

I left out the section about testing directives. If you feel up to writing it, you are warmly invited to send a pull request on GitHub, and I'll publish it right away.

Other than that, have fun encapsulating logic and presentation code. It's worth it!
