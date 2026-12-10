---
title: "Getting Started with AngularJS"
abstract: "For a long time I favoured Backbone and only watched and tried Google's framework Angular half-heartedly. The idea of extending the HTML code with your own tags didn't seem particularly clean to me. After all, HTML is there to mark up information, not to store it.\nThen came my twentieth Backbone project in which I had to look up how the view spits out its HTML through the render method, and how the hell I had wired up the events so brilliantly in the last project. So I decided to take a closer look at Angular after all.\nAnd what do you know: it's brilliant! Amazing! Cool!"
categories: "Javascript, AngularJS"
background: "boot"
redirect_from: "2013/03/16/ein-einstieg-in-angularjs/"
---

## Introduction

I don't want to give a big introduction to AngularJS here. The key features have been covered plenty of times all over the web.

The reason for my enthusiastic opening is the `Two Way Data Binding`. While you have to connect Backbone to its HTML by hand, Angular does it fully automatically.

This post is meant to be a first, very small introduction to the Angular `Scope`. The namespace that is responsible for the magic.

Since we've all built dozens of todo lists with dozens of frameworks, I'll spare us that here. Let's work with a list of comments.


## Installation

The installation is really very easy. First you put together a nice HTML5 skeleton and include the current Angular version from the Google CDN:

```html
<!DOCTYPE html>
<html lang="de">
	<head>
		<meta charset="utf-8">
		<title>AngularJS</title>
	</head>
	<body>
		
		<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.2.26/angular.min.js"></script>
		<script src="app.js"></script>
	</body>
</html>
```
Then you create an app.js file, which for now holds the definition of the entire Angular application. That's it!


## My first $scope

Angular uses controllers to connect a script with a part of the HTML structure or with all of it. To keep the app and the individual controllers under control, you create a global namespace for the application in `app.js`:

```javascript
var App = {};
```
Now we can define the first controller. That sounds more exciting than it really is, or let's say, than it is right now:

```javascript
App.comments = function($scope) {
	$scope.comments = [
		{
			name: 'peter',
			text: 'Hallo Leute.',
			approved: 1
		},
		{
			name: 'marie',
			text: 'Hey Peter, wie gehts?',
			approved: 1			
		}
	];
};
```
`$scope` is filled in by Angular automatically through dependency injection. Angular checks the name of the parameter, so the order doesn't matter! The following two lines lead to the same result.

```javascript
App.comments = function($scope, $rootScope)
//equals
App.comments = function($rootScope, $scope)
```

So that Angular knows it has to get going, you need the `ng-app` attribute in the HTML tag.

```html
<html ng-app>
```

The reason is that an HTML page can also consist of several apps. But not in our case. All we want is a list of comments:

```html
<div class="comments" ng-controller="App.comments">
	<h1>{{ comments.length }} Kommentare</h1>
</div>
```
Save `app.js` and `index.html`, reload the page and the browser greets us with "2 Kommentare" (2 comments). That was easy.

By writing `ng-controller="App.comments"` you make Angular connect the HTML structure with that JavaScript function. Everything you define in `$scope` is available in the HTML structure.


## Printing a list

Creating a scope manually is easy, but Angular also does it automatically, and that's where it gets exciting. We print the list without changing a single line of JavaScript:

```html
<div class="comments" ng-controller="App.comments">
	<h1>{{ comments.length }} Kommentare</h1>
	<ul ng-repeat="comment in comments">
		<li class="comment">
			<strong>{{comment.name}}:</strong>
			<span>{{comment.text}}</span>
		</li>
	</ul>
</div>
```

The magic function `ng-repeat` goes through any array or object and outputs every child element once.

On top of that, using `ng-repeat` has given every single comment its own scope. That gets exciting when the list should become interactive for the administrator.

For testing there's another comment that hasn't been approved:

```javascript
$scope.comments = [
	{
		name: 'peter',
		text: 'Hallo Leute.',
		approved: true
	},
	{
		name: 'marie',
		text: 'Hey Peter, wie gehts?',
		approved: true
	},
	{
		name: 'rüpel',
		text: 'Ihr Schwachköpfe, ihr!',
		approved: false
	}
];
```

Of course the heading shows the right number of comments straight away. To tell the comments apart, we add a bit of CSS:

```html
<style>
	.comment {
		color:silver;
	}
	.comment.approved {
		color:black;
	}
</style>
```
Now all comments are grey. Luckily, with `ng-class` Angular has a very handy function for assigning classes based on properties. To use it, replace the `<li>` tag like this:

```html
<li class="comment" ng-class="{approved: comment.approved}">
```
As soon as `comment.approved` returns a positive value, the element gets the class. That's all the groundwork done.



## Communicating with the scope

Here's the requirement: if a comment isn't approved (`approved = false`), a link should be shown. A click on that link should approve the comment.

Doesn't sound hard, a few lines, a click event, you'll manage. With AngularJS you manage in four lines:

First we add the link:

```html
<a href="#" ng-click="approve()" ng-show="!comment.approved">approve</a>
```

A click should call the function `approve()`. With `ng-show` you hide the HTML element if the given condition isn't true, meaning: if the comment isn't approved.

Now we still have to define the function in the controller `App.comments()`. It is also defined in `$scope`, so it's automatically available in the template:

```javascript
$scope.approve = function() {
};
```

The nice and really brilliant thing is this: because a scope is defined automatically for every comment, that comment is available in the function.

```javascript
$scope.approve = function() {
	console.log(this.comment);
};
```

So a click outputs the comment that is about to be approved.

And thanks to `Two Way Data Binding` we only have to add one single line, and the comment is approved:

```javascript
$scope.approve = function() {
	this.comment.approved = true;
};
```

That's it! One click on the `approve` link and the comment is approved!

Deleting a comment is just as easy:

```html
<a href="#" ng-click="drop()">delete</a>
```

All the `drop()` function has to do is remove the clicked comment from the array:

```javascript
$scope.drop = function() {
	this.comments.splice(this.comments.indexOf(this.comment), 1);
};
```

And logically, adding a new comment is just as easy. The magic word here is `ng-model`, which makes an input field known inside the scope.

The form looks like this:

```html
<form>
	<label for="name">Name:</label>
	<input type="text" id="name" ng-model="name" />
	<label for="text">Comment:</label>
	<input type="text" id="text" ng-model="text" />
	<input type="submit" value="Submit Comment" ng-click="submit()" />
</form>
```

Nothing unusual so far. It gets especially nice in the controller. Here we have to implement the function `submit()`. It has to read the values from the form fields, create a new comment object with them, append it to the list of comments and show the list again. And of course the new comment must not be approved yet.

Sounds exhausting? Hardly. It's just three lines of JavaScript code:

```javascript
$scope.submit = function() {
	this.comments.push({ name: this.name, text: this.text, approved: false });
};
```

That meets all the requirements above. The new comment can be approved straight away with the function we built earlier.

All right, it would be nice if the form fields were emptied after saving. I guess we'll have to add two more lines:

```javascript
this.name = '';
this.text = '';
```

## Conclusion

This barely scratches the surface of what's possible with AngularJS. But it shows that the framework takes the tedious jobs off your hands in an extremely elegant way.

It's just as easy to load templates, include widgets, manage the URL and react to it.

A good place to start is the AngularJS tutorial, which explains all the important steps: [http://docs.angularjs.org/tutorial](http://docs.angularjs.org/tutorial).

By now there are a few posts about AngularJS in this blog, for example [How Directives, Services and Templates Work Together](http://www.interaktionsdesigner.de/2013/das-zusammenspiel-von-directives-services-und-templates-in-angularjs/) or [The Killer Application with Node, Socket.io and Angular](http://www.interaktionsdesigner.de/2013/die-killerapplikation-mit-node.js-socket.io-und-angularjs/). Have fun learning more!



## All in all

The "application" we developed above, in all its beauty. Or have a look at it in the browser: [demo/angularjs-comments.html](http://www.interaktionsdesigner.de/demo/angularjs-comments.html).

	
```html
<!DOCTYPE html>
<html lang="de" ng-app>
	<head>
		<meta charset="utf-8">
		<title>AngularJS</title>
	<style>
		.comment {
			color:silver;
		}
		.comment.approved {
			color:black;
		}
	</style>
	</head>
	<body>

	<div class="comments" ng-controller="App.comments">
		<h1>{{ comments.length }} Kommentare</h1>
		<ul ng-repeat="comment in comments">
			<li class="comment" ng-class="{approved: comment.approved}">
				<strong>{{comment.name}}:</strong>
				<span>{{comment.text}}</span>
				<a href="#" ng-click="approve()" ng-show="!comment.approved">approve</a>
				<a href="#" ng-click="drop()">delete</a>
			</li>
		</ul>
	<form>
		<label for="name">Name:</label>
		<input type="text" id="name" ng-model="name" />
		<label for="text">Comment:</label>
		<input type="text" id="text" ng-model="text" />
		<input type="submit" value="Submit Comment" ng-click="submit()" />
	</form>
	</div>
		
		<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.2.26/angular.min.js"></script>
		<script>
			var App = {};

			App.comments = function($scope) {
				$scope.comments = [
					{
						name: 'peter',
						text: 'Hallo Leute.',
						approved: true
					},
					{
						name: 'marie',
						text: 'Hey Peter, wie gehts?',
						approved: true
					},
					{
						name: 'rüpel',
						text: 'Ihr Schwachköpfe, ihr!',
						approved: false
					}
				];

				$scope.approve = function() {
					this.comment.approved = true;
				};

				$scope.drop = function() {
					this.comments.splice(this.comments.indexOf(this.comment), 1);
				};

				$scope.submit = function() {
					this.comments.push({
						name: this.name,
						text: this.text,
						approved: false
					});
					this.name = '';
					this.text = '';
				};
			};
		</script>
	</body>
</html>
```
