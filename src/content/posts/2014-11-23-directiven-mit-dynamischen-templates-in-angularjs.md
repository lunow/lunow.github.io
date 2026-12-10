---
title: "Directives with Dynamic Templates in AngularJS"
abstract: "How can you control the presentation dynamically and still use the magic and effectiveness of AngularJS? Easy, with the tools AngularJS already has on board."
categories: "AngularJS"
background: "maul"
---

## The task

In my current project, a great, huge single page application, the question came up of how to display dynamic content. Maintained by the editor in several languages, extended by various systems and delivered by an API.

Displaying a finished HTML string is out of the question. Backend and frontend may only exchange content. No information about how that content is displayed or structured. All HTML and CSS has to be generated and managed in the frontend.


## The solution

Luckily the solution is slim and effective. We agreed on a data structure that every element consists of:

```javascript
$scope.content = {
	type: 'text',
	data: {
		content: 'Hallo Welt'
	}
};
```

And an AngularJS directive to display individual elements:

```html
<content-element element="content"></content-element>
```

The directive renders the data you pass in.


## One big HTML template

The obvious solution is a `switch` statement in the HTML template:

```html
<div ng-switch="type">
	<!-- layout for text display -->
	<div ng-switch-when="text">
		<p>{{content}}</p>
	</div>

	<!-- layout for images -->
	<div ng-switch-when="image">
		<img ng-src="{{src}}">
	</div>
</div>
```

No problem for one content type. You can squeeze in a second one too, but at some point it gets annoying, especially when individual content types start bringing their own logic.

There must be a better way. Luckily there is.


## Dynamically loaded templates

The goal is to provide a separate HTML template for each content type and let Angular compile and display it. First, we define a minimal HTML skeleton.

```html
<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.2.27/angular.min.js"></script>
<script src="https://code.jquery.com/jquery-2.1.1.min.js"></script>

<div ng-app="cms" ng-controller="ctrl">
	<content-element element="content"></content-element>
</div>
```

It includes a current AngularJS and the new jQuery version from the big content delivery networks.

There has to be a demo application called `cms` that provides the controller `ctrl`. Don't forget to load jQuery before Angular, so that the latter already works with it internally.

```bash
angular.module('cms', []);

angular.module('cms').controller('ctrl', function($scope) {
	$scope.content = {
		type: 'text',
		data: {
			content: 'Hallo Welt'
		}
	};
});
```

Nothing exciting so far, the variable `content` is made available to the scope so that our new directive can load the right template.

The directive is more interesting.

```javascript
angular.module('cms').directive('contentElement', function() {
	return {
		restrict: 'E',
		link: function($scope, elem, attrs) {
			var $elem = $(elem);
			$scope.$watch(attrs.element, function(now) {
				if(now) {
					render($elem, now);
				}
			});
		}
	};
});
```

`restrict: 'E'` says that this directive may only be used as an HTML element. The `link()` function is called as soon as the Angular compiler finds the element in the DOM tree.

In the HTML, the attribute `element` was given the name of the variable that holds the object describing the content. Instead of simply reading it, or even worse, reading it straight from the scope, we put a `$watch()` function on the variable name. As soon as the content changes, the callback is called.

Don't forget that Angular goes through a whole series of watch cycles. When a variable changes, Angular has to try to find out whether that has changed anything else. Luckily we are spared the details. We only have to check whether the parameter `now` contains anything at all, because on the first run the callback is called with the value `undefined`.

If `now` is set, a `render()` function gets called. And this is where the magic slowly begins!

```javascript
angular.module('cms').directive('contentElement', function($http) {

	var render = function($elem, data) {
		$http.get('template-'+data.type+'.html').then(function(response) {
			$elem.html(response.data);
		}, function() {
			console.error('template', data.type, 'not found.');
		});
	};

	//...
```

Okay, medium magical. The Angular Ajax service `$http` loads an HTML file based on the type you pass in. In this example the file `template-text.html`.

All network functions in AngularJS return a promise object - it promises to do something eventually, either successfully or with an error. We can react to that by registering callbacks with `then()`.

```
PromiseObject.then(successfull, failed);
```

So in this example, the content of the network request `response.data` is loaded into the element as HTML.

A little tip on the side: name your anonymous callback functions! Not only does the code become much more readable, the error console also prints the name instead of endless `error in anonymous function line:2`.

```javascript
$http.get('template-'+data.type+'.html').then(
	function templateLoaded(response) {
		$elem.html(response.data);
	}, 
	function templateNotFound() {
		console.error('template', data.type, 'not found.');
	}
);
```

The template looks like this:

```html
<p>{{content}}</p>
```

And once everything is put together properly, you see exactly this output in the browser window:

```
{{content}}
```

It all worked, but the HTML code wasn't compiled.


## Compiling templates at runtime

First we have to create a new scope. Luckily you can do that from any existing scope.

```javascript
var elementScope = $scope.$new(true);
angular.forEach(data.data, function(value, key) {
	elementScope[key] = value;
});
```

The `true` creates an isolated scope so that the newly included template doesn't accidentally read or write parent elements.

`angular.forEach` iterates over every property of the object `data` and adds it to the new scope.

The service `$compile` turns an HTML string into a part of the Angular application. It expects HTML code and returns a template function, which you call with a scope.

```
$compile($elem.contents())(elementScope);
```

The scope we created above gets linked to the template we loaded even further above. All in all, the directive now looks like this:

```javascript
angular.module('cms').directive('contentElement', function($http, $compile) {
	var render = function($elem, $scope, data) {
		var elementScope = $scope.$new(true);
		angular.forEach(data.data, function(value, key) {
			elementScope[key] = value;
		});

		$http.get('template-'+data.type+'.html').then(function(response) {
			$elem.html(response.data);
			$compile($elem.contents())(elementScope);
		}, function() {
			console.error('template', data.type, 'not found.');
		});
	};

	return {
		restrict: 'E',
		scope: true,
		link: function($scope, elem, attrs) {
			var $elem = $(elem);
			$scope.$watch(attrs.element, function(now) {
				if(now) {
					render($elem, $scope, now);
				}
			});
		}
	}
});
```

And after a reload, a wonderful **Hallo Welt** (hello world) greets us in the browser. Not quite working for you? [Have a look at the example here](http://www.interaktionsdesigner.de/demo/angularjs-dynamic-directives.html).

It looks like a lot of effort for two sentences, but if you think a bit further, this approach gives us an extremely flexible and easily extensible content structure. The beautiful thing about it: the loaded templates can in turn use directives themselves.


## Nesting

Suddenly we are asked to support articles. What is an article made of? No idea, that hasn't been defined yet, but it has to be ready by tomorrow!

Panic? No. An article has a heading and any number of other content elements. The structure looks like this:

```bash
$scope.article = {
	type: 'article',
	data: {
		headline: 'Hallo Welt',
		content: [
			{
				type: 'text',
				data: {
					content: 'Wie geht es Dir?'
				}
			},
			{
				type: 'text',
				data: {
					content: 'Mir geht es gut.'
				}
			}
		]
	}
};
```

If you're afraid you'll have to go deep into the JavaScript code again, you can be happy, or annoyed, because creating a new template is all it takes. For the content element text and for all the others that may still come.

And did I mention that we only have to add four lines of code?

```html
<div class="article">
	<h1>{{headline}}</h1>
	<content-element ng-repeat="element in content" element="element"></content-element>
</div>
```

The great `ng-repeat` iterates over all elements in the `Content Array` and creates a new directive `content-element` for each of them. That one loads the template it needs, and so on and so forth.


## Conclusion

Adding new content elements becomes child's play. And they can be as complex as you like. Sliders and tabs can be built with pure HTML code this way. If an element needs a bit more logic, you simply create another directive for it.

You can test and use it on its own, and it's still perfectly integrated.

Styling the elements is a pleasure, because the developer has full control over the HTML code.

If you make use of the [Angular cache](https://docs.angularjs.org/api/ng/service/$templateCache), the user doesn't have to wait, and Google is working flat out to get content generated with JavaScript into its search index too.

Sounds like the future to me. Or like a totally cool AngularJS CMS. Because if displaying content is this easy, editing it is just as easy!

Have fun creating content pages and thinking ahead.
