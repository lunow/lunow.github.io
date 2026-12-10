---
title: "What a Logger Should Look Like"
abstract: "When you program, you end up spending a lot of time with the log output of your own application. Producing it has to be elegant and save you time. And after 10 years of web development I have found my solution. In less than 100 lines of code."
background: "menschen"
---

## Peoples of the world, look upon this logger

It's always about making the behaviour of your own application as easy to follow as possible. And a clear, well-designed logger is the foundation for that.

In my daily work, that means using it has to be absolutely simple and lean. The result has to look tidy and be easy to filter. And if there is an error, I want it to get me to the bottom of the problem fast.


## The API

This is what my solution looks like.

```bash
//create your own logger, somewhere in a module
var log = Logger('module');

//and go, log something!
log('hello world');
```

Nothing special so far, nice and lean and elegant. But what if an error occurs? No problem:

```
log.error('that failed');
```

Print the stack trace for this error? No problem either:

```
log.error('that failed, again').trace();
```


## Styling

For some time now you can style the output in the Chrome DevTools with CSS. So my logger supports that too.

<pre><code class="js">//module name is blue
var blue = Logger('module', 'blue');

//module name has red background
var red = Logger('danger', 'background:red;color:white');

//this is more important
var bold = Logger('tracker', 'font-weight:bold');</code></pre>

There are no limits to your imagination!


## Everything is an object

To be honest, it took me years until I could build this API, because I was missing one crucial piece of the puzzle: everything is an object.

Really everything in JavaScript is an object. That means a function is an object too. That's the only reason why fun things like this logger are possible at all.

```javascript
var fct = function() {
	//a function, do something
	return { config: null };
};

fct.greet = function() {
	//wow, another function as attribute for the first function, crazy!
	return 'Hello';
};

fct(); //returns { config: null }
fct.greet(); // returns "Hello"
```

Wow, I think that's great. Once you know this, you can build the following logger in less than an hour.


## Source code

Basically it resembles the good old [module layout](http://www.interaktionsdesigner.de/2012/ein-einfacher-einstieg-in-modulares-javascript-mit-requirejs/) that I still like to use. The difference is that the public interface `that` is now a function you can call directly.

<pre><code class="js">(function() {
	//some default stylings for DRY
	var defaultStylings = {
		COMMUNICATION: 'color:#ED7A14',
		CACHE: 'color:#A6B3B3',
		AUTOUPDATE: 'color:#fff;background:#000',
		FRODO: 'color:#3A7E36;background:#F0FDEF',
		SETTINGS: 'color:#A0BB9D',
		TRACKER: 'color:#E1E1E1',
		USER: 'font-weight:bold'
	};

	var Logger = function() {
		var my = {};
		var that = function() {
			//magicly redirect to the log function as shortcut
			return that.log.apply(null, arguments);
		};

		my.construct = function(name, style) {
			my.name = name.toUpperCase() || 'unnamed';
			my.style = my.parseStyle(style);
			return that;
		};

		my.parseStyle = function(style) {
			//its a string without a doublepoint, so treat it as font color
			if(style && style.indexOf(':') === -1) {
				return 'color:'+style;
			}
			//search in the default stylings for a style
			if(defaultStylings[my.name]) {
				return defaultStylings[my.name];
			}
			//apply an overall default
			if(!style) {
				return 'color:silver';
			}
			return style;
		};

		my.getIdentifier = function() {
			return ['%c['+my.name+']', my.style];
		};

		my.toArray = function() {
			//my project uses lodash _.toArray(), but if you dont want the dependency, use that
			return Array.prototype.slice.call(arguments);
		};

		that.log = function() {
			var args = my.toArray(arguments);
			console.log.apply(console, my.getIdentifier().concat(args));
			return that;
		};

		that.warn = function() {
			var args = my.toArray(arguments);
			console.warn.apply(console, my.getIdentifier().concat(args));
			return that;
		};

		that.error = function() {
			var args = my.toArray(arguments);
			console.error.apply(console, my.getIdentifier().concat(args));
			return that;
		};

		that.trace = function() {
			console.trace(my.name+' trace');
			return that;
		};

		that.info = function() {
			var args = my.toArray(arguments);
			console.info.apply(console, my.getIdentifier().concat(args));
			return that;
		};

		return my.construct.apply(null, arguments);
	};
	
	//yeah, its public, hard, i know, but hey, its a global logger!
	window.Logger = Logger;
}());
</code></pre>

That's it! So simple, so fast, so straight to the point. Wonderful. And with a few lines of code you can extend this thing in a truly beautiful way.

For example to create a special logger per user.

```php
that.user = function(user_id) {
	my.user_id = user_id;
	return new Logger(my.name +' #'+user_id, my.color);
};
```

With this you can elegantly filter the path of one user through the whole log output.

```javascript
var comLog = Logger('communication');
comLog('init');

Communication.on('user_connect', function(user_id) {
	comLog.user(user_id).info('welcome');
});
```

Assuming you have an application, this produces the following log output

```css
[COMMUNICATION] init
[COMMUNICATION #3] welcome
[COMMUNICATION #4] welcome
```


## Conclusion and pro tip

In the Chrome DevTools all log output points to the file it came from, meaning the call of the `console.xxx()` function. That is always `logger.js:40`, of course.

You can easily change this by adding the script `logger.js` as a blackbox in the settings of the DevTools! Really simple, and you can read about it [here](https://developers.google.com/web/tools/chrome-devtools/debug/breakpoints/step-code), just jump to "Blackbox third-party code".

A great feature - everything is an object.
