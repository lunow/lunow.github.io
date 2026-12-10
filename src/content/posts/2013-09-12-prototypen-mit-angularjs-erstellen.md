---
title: "Building Prototypes with AngularJS"
abstract: "As a keen web developer you talk to a lot of people about a lot of projects. Everybody knows different things beforehand, and everybody switches off at a different level of jargon.\nThat's why it's a good idea to build a prototype for bigger projects. You can use it to show concrete problems and decide on the next tasks together.\nAngularJS gives you a powerful tool that gets prototypes up and running within a few hours."
categories: "AngularJS"
background: "lady"
redirect_from: "2013/09/12/prototypen-mit-angularjs-erstellen/"
---

## Preparing the concept

Even a prototype can quickly fall victim to featuritis, a common disease among developers. Meaning: you get lost in details and features instead of showing the three really important tasks properly. That's why you absolutely have to write down what you want to show before you start working. A list of user stories is a good way to do it:

1. User creates a new contact
2. User writes a new message
3. User changes their privacy settings

The prototype should show these three points properly. Nothing more. It's also important not to implement persistent storage, even though there's no technical reason not to. All changes and user interactions should be gone after a reload.

Because the biggest problem is the unsuspecting client who is thunderstruck at the end of the prototype demo because the implementation will take several more weeks. Preferably with the words: "But why? It's finished. I want it exactly like that!"


## Preparing the technology

Enough chatter. The first thing you should install is [Bower](http://bower.io). It pulls the most important resources from the web with one terminal command. I should also mention [Yeoman](http://yeoman.io/) here, but so far I haven't really warmed to it.

My current workflow for a new prototype looks like this (in the terminal):

```bash
> cd ~/Projekte/Prototypen
> mkdir KillerApp2000
> cd KillerApp2000
> bower install angular#1.2.0-rc2
> bower install angular-route#1.2.0-rc2
> bower install jquery
> subl .
```
The last command opens [Sublime Text 2](http://www.interaktionsdesigner.de/2012/12/11/der-beste-editor-aller-zeiten-sublime-text-2/) with the given folder. Here you create an `index.html` file and an `app.js` and link the resources.

It also makes sense to use a CSS layout framework. I've just been using [UI Kit](http://getuikit.com/), but [Bootstrap](http://getbootstrap.com) and thousands of others will do just as well.


## The main menu

Usually there are a number of menu items and matching subpages. People should be able to click around a bit. No problem, thanks to AngularJS.

First, the HTML tree has to be connected to AngularJS.

```html
<html ng-app="App">
```
Done! Next you need a main menu.

```html
<nav>
	<ul>
		<li><a href="#/main">Start</a></li>
		<li><a href="#/settings">Einstellungen</a></li>
	</ul>
</nav>
```

Just as easy. Now you have to tell Angular where to display the content it loads. That's what the `ng-view` attribute does.

```html
<div id="content" ng-view></div>
```

That's it for the preparations in the HTML. Next, switch to `app.js` and create the Angular application referenced above:

```javascript
var App = angular.module('App', ['ngRoute']);
```

Then you configure a router that connects the address to an HTML file.

```php
App.config(function($routeProvider) {
	$routeProvider.when('/', {
		templateUrl: 'views/index.html'
	});
	$routeProvider.when('/main', {
		templateUrl: 'views/main.html'
	});
	$routeProvider.when('/settings', {
		templateUrl: 'views/settings.html'
	});
});
```

Of course you still have to create those files, but then you can already navigate through the prototype! The Ajax request, the URL handling, replacing the HTML and so on and so forth - Angular does it all for us!


## Interactive elements

Building everything from separate pages is boring. After all, Bootstrap and friends offer great widgets. Tabs, for example. These are usually based on a list of links, one of which gets the class `active` and therefore looks different from the others. Each menu item should show its own content.

There are various implementations from various plugins, and you have to work your way into each of them again and again. Writing a little function with jQuery wouldn't be a problem either.

But all of that is nonsense when you have the great AngularJS. It comes with a whole range of `Directives` that give you exactly this functionality. The key, and for me the unbeatable advantage, is that you define JavaScript variables in the HTML. Sounds creepy, but hey, this is about a prototype.

Around the tab widget there is a container that sets the initial state.

```html
<div class="tabs" ng-init="tab = 0">
```

Next comes the menu with the links

```html
<ul class="uk-tab uk-tab-left">
	<li ng-class="{'uk-active': tab == 0}"><a href="#" ng-click="tab = 0">Tab 1</a></li>
	<li ng-class="{'uk-active': tab == 1}"><a href="#" ng-click="tab = 1">Tab 2</a></li>
	<li ng-class="{'uk-active': tab == 2}"><a href="#" ng-click="tab = 2">Tab 3</a></li>
</ul>
```

That's it! The tab navigation works. With `ng-class`, the class `uk-active` is assigned to the element when the given condition is met.

The `ng-click` directive sets the variable `tab` when you click on an element.

To display the right content for each menu item, use `ng-switch`. It gives you a simple structure that more or less explains itself:

```html
<div ng-switch on="tab">
	<div ng-switch-when="0">Tab 1 angeklickt</div>
	<div ng-switch-when="1">Hallo Tab 2</div>
	<div ng-switch-when="2">Ich bin der Dritte im Bunde</div>
</div>
```

Done! There is one little problem left, though. If you click on one of the links, the browser follows the `href="#"` and jumps back to the home page.

That's why I always define a `prevent-default` directive that suppresses exactly this behaviour by disabling event bubbling. In the link it looks like this:

```html
<a href="#" prevent-default ng-click="alert('hello')">Say hello</a>
```
And in `app.js` you define the directive:

```javascript
App.directive('preventDefault', function() {
	return function($scope, elem) {
		$(elem).on('click', function(event) {
			event.preventDefault();
		});
	};
});
```

You can use it everywhere, whenever you want to suppress the browser's default behaviour.



## Advanced functionality

Now, not every prototype can get by with these simple means. Here and there you might have to query an API or access an existing interface.

In the example above, that could be the settings page. To get a JavaScript function that runs when the page is opened, you add the property `controller` to the router.

```php
$routeProvider.when('/settings', {
	controller: 'settings',
	templateUrl: 'views/settings.html'
});
```

And in `app.js` you define the controller:

```javascript
App.controller('settings', function($scope) {
	//some magic
});
```

And there's the bridge to the good old Model-View-Controller pattern. Well, almost. We'll talk about the model when we get back to "real" web apps.


## Conclusion

With a CSS framework and AngularJS you can build fully working prototypes within a few hours, and they are a magnificent foundation for discussions and concepts.

In my eyes that's far more effective than fiddling around with drawings or Photoshop layouts.
