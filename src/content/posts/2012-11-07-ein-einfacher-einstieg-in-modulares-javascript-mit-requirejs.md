---
title: "An Easy Start with Modular JavaScript and RequireJS"
abstract: "For a long time people smiled at JavaScript and associated it with annoying popups. Today it is going through a magnificent boom. With [Node.js](http://nodejs.org/) you develop server-side applications, with [Titanium](http://www.appcelerator.com/) native, cross-platform smartphone apps and with [RequireJS](http://requirejs.org/) modular applications. All in one and the same language. So better **get started** today than tomorrow, and then explore all those lovely possibilities.\nOne of them is what this post is **about**: **RequireJS**."
categories: "Javascript"
redirect_from: "2012/11/07/ein-einfacher-einstieg-in-modulares-javascript-mit-requirejs/"
---

## Introduction

**RequireJS** is a tool for loading files and modules dynamically. Modules are JavaScript files that ideally provide one piece of functionality and are used in the context of a bigger application. For example a class for creating objects that represent a single task in a task manager.

Complex web applications often come with large amounts of JavaScript. They are developed, and later developed further, by several developers with different skills and programming styles. (Sure, it all looks very different in the planning phase, but let's be honest.) Chaos and confusion follow quickly.

How wonderful that RequireJS hands you a tool for splitting JavaScript programs into individual modules. Each module can be **developed**, **tested** and **improved** on its own. In the worst case, replaced.

To make that possible, you have to stick to a few rules and understand RequireJS.


## The basics

The magnificent web application we're building here starts with a very simple HTML skeleton. It statically includes the last JavaScript file we will ever need to include that way: RequireJS.

```html
<!DOCTYPE html>
<html>
	<head>
		<title>Requirejs Demo</title>
	</head>
	<body>
		<noscript>Ohne Javascript, ohne mich.</noscript>
		<script data-main="init" src="js/require.js"></script>
	</body>
</html>
```

Open this page and you see an empty page. I would always recommend adding a `noscript` line right from the start. Nothing is worse than being greeted by an empty page in the morning and starting a panicky search for this mysterious bug, only because you tested that other project with JavaScript turned off the night before.

The script tag has a `data-main` attribute that points to an initialisation script. The path is relative to `index.html`, and the extension `.js` is added automatically.

In the network tab of the web inspector or in Firebug you can see very precisely when the browser tries to load which files from where. That should be your constant companion when working with RequireJS.

And we carry on right away in `init.js`.


## Initialisation

The initialisation of the web application should be kept as slim and elegant as possible. What am I saying? Every file should be slim and elegant! You can judge that (quickly) by these criteria:

* proper indentation
* only in exceptional cases does a single file have more than 500 lines
* a single function has no more than 20 lines
* a function contains no other functions
* a file can be read and understood from top to bottom

You could write a book about that (hey, [there already is one](http://www.amazon.de/Clean-Code-Refactoring-Patterns-Techniken/dp/3826655486/ref=sr_1_2?ie=UTF8&qid=1352321393&sr=8-2)), but back to the initialisation. Typical jobs are: checking the software in use, meaning the browser and its version. Then checking whether the necessary interfaces are available. And finally loading the required modules and starting them.

To get this done within the rules of elegance above, you need individual modules.


## A module

In RequireJS you define a module with the `define()` function. As a parameter you pass a function, which in turn returns the module. For example a module to detect which browser the user has:

```javascript
define(function() {

	var Browser = {
		okay: true
	};

	return Browser;

});
```

Inside the `define` function you can do pretty much whatever you like, as long as you return something. That "something" is then available to the other scripts.

So in this case, an object with the property `okay` and the value `true`. Everything okay!


## Loading dynamically

Using the modules is just as easy as defining them. Back in `init.js` it looks like this:

```javascript
require(['js/browser'], function(Browser) {
	if(Browser.okay) {
		alert("Dein Browser ist okay!");
	}
});
```

Interesting things are going on here. The first parameter of the `require` function is an array of strings with the paths to the modules. As the second parameter you pass a callback function, which runs as soon as those files have been loaded.

The callback gets the return values of the individual modules as its parameters, in exactly the same order. So here it's the browser object defined above, with its magnificent property `okay`.

That's all! Off you go, happily splitting your JavaScript code into simple, reusable modules.

But wait. After developing two very large web applications I have a few more improvements to suggest.


## Loading dynamically, but better

The callback receives what the modules return as parameters. That's nice with one dependency, but the next developer will add more modules, and then avoidable mistakes creep in quickly. For example:
	
```javascript
require(['js/application', 'js/browser'], function(Browser, App) {
	if(Browser.okay) {
		App.init();
	}
});
```

Looks nice and elegant, but sadly it doesn't work. The developer loaded the application in first place, but added the variable in second place in the callback. So `Browser` contains the app, and `App` contains the functions for detecting the browser.

With two functions that may look ridiculous. With twenty, and the deadline in two days, that changes very quickly!

Luckily RequireJS gives us a solution for free. If you call `require` inside the callback with a string as its parameter, you get access to the loaded modules as well. Refactored, our initialisation now looks like this:

```javascript
require(['js/application', 'js/browser'], function() {
	var Browser = require('js/browser'),
		App = require(js/application);

	if(Browser.okay) {
		App.init();
	}
});
```

And just like that, you can add, remove and change dependencies.


## Dependencies of dependencies

Before we properly get back to modules, here's a great feature of the `define` function. Just like `require`, it accepts an array of paths to other modules as its first parameter.

```javascript
define(['settings', 'js/header', 'js/content'], function() {
	// ... beste Implementierung aller Zeiten

	return Module;
});
```

So you can, for example, move the settings of your application into a module, and every module that builds on them can include that file.


## Proper modules

The browser module described above is okay, and you can extend it with any functions you like. But to get elegant and reusable modules, you have to follow a few rules:

* Build all modules following the same pattern
* Develop a clear interface
* Don't create global variables in modules
* Don't use global variables in modules

Even if everything still looks simple and tidy at the start of the project: at the latest when you introduce another programmer to it, these rules help you do that in a few hours instead of a few days.

So here are a few more words on each of those points.


### A foundation for every module

There is no perfect way that is always right, but I've had good experiences with the following structure:

```javascript
define(function() {

	var MyClass = function() {
		var constructor,
			that = {},
			my = {};

		constructor = function() {
			return that;
		};

		that.doSomething = function() {

		};

		my.helper = function() {

		};

		return constructor.apply(null, arguments);
	};

	return MyClass;

});
```

Piece by piece: the `define` function defines a module. First, three variables are created: `constructor`, `that` and `my`.

**The constructor** initialises the module and takes care of various fundamental jobs. By using a variable just for this, you can define the constructor at the beginning of the module, which makes it much more readable.

Because up there I demanded that a file can be read from top to bottom. The constructor runs first. That's why it has to be at the top.

The constructor returns the object `that`, which in turn is returned by the module. So these are the **public properties** of the module. Everything that should be used from outside has to end up in `that`. Like the function `doSomething`.

The `my` object, on the other hand, is only available inside the module and so represents the **private attributes**.

Calling the constructor at the end with the `apply` function makes it possible to use the passed parameters in the constructor.

You can tell from the first parameter `null` of the `apply` function that I don't use the keyword `this`. I would advise against it in class definitions too, because with the changing context it isn't always clear what `this` is referring to right now.


### A clear interface

Stick to the structure above and you already get an interface for free: `that`. Everything in this object can be used from outside.

So pay special attention to meaningful function names here, written in `CamelCased`. And leave a meaningful comment in the source code for every function.

And use functions. Avoid attributes that others can simply overwrite back and forth:

```
that.name = 'Paul';
```

This makes the name available globally, but anybody can change it, extend it or "accidentally" put an object in there.

```php
my.name = 'Paul';

//get the name from current user
that.getName = function() {
	return my.name;
}
```

Tidy. Beautiful. And safely protected from any access from outside.


### Global variables

Nasty topic. Global variables are very easy to create in JavaScript. The silliest example is this one:

```javascript
for(i = 0; i < 10; i++) {
	console.log(i);
}
```

You suspect nothing, but you have just put `i` into the global namespace and lost all control over it. That's why you use the keyword `var` to create a variable that is only visible in the current context.

```javascript
for(var i = 0; i < 10; i++) {
```

If a module creates global variables, that may lead to unpredictable errors, but it works (for a while). It's worse when a module relies on global variables.

Ideally you simply include a module and use it. Done. Without first having to provide a version number, settings or anything else globally.

You include settings as a module, and everything else is passed to the constructor or a special function.

```javascript
var Header = require('js/elements/header')();
Header.create({
	title: 'Komplexe Webapplikationen',
	version: 1
});
```


## Conditional dependencies

There's a problem when modules depend on each other. Because of the dynamic loading, **no order** of execution can be guaranteed. The following example makes it clear:

```javascript
require([
	'jquery.min',
	'jquery.plugin.avoid-widows'
], function() {

	});
```

At irregular intervals, and totally differently in different browsers, the jQuery plugin `avoid widows` reports that it can't find `jQuery`.

Because sometimes jQuery is loaded in time, and sometimes the plugin is faster. Nasty business!

But luckily there's a solution for that, called `shim`. It is especially suited to JavaScripts that haven't been prepared as a module with `define`.

You define it with the `Require.config` function:

```php
require.config({
	paths: {
		'avoid-widows': 'lib/plugins/jquery.plugin.avoid-widows'
	},
	shim: {
		'avoid-widows': {
			deps: [
				'lib/jquery.min'
			]
		}
	}
});
```

Perfect. This makes sure that jQuery is definitely loaded before the plugin. Whether you wouldn't have included jQuery anyway is another question, but let's leave that aside.

This is how you get conditional dependencies under control.


## Further points

As soon as the application has reached a **solid intermediate state**, you should definitely set aside a day to take a close look at `r.js`. This terrific tool analyses all dependencies and creates optimised and compressed JavaScript files.

In a large web application that takes you from 200 loaded files down to 10. A clear speed advantage! Especially in older browsers. Did I mention that RequireJS even works in IE 6?

There are more plugins for loading text or language files. CSS files unfortunately cause trouble, but the `r.js` optimiser tracks down all `import` commands and merges them into one big CSS file. So every module can also bring its own CSS file along.

The [website](http://requirejs.org/) will help you further.


## Conclusion

I absolutely recommend getting started with **RequireJS for web applications**. It's a huge win for clarity, for better code and for the chance to test and rework modules!

And winning is what we always want.
