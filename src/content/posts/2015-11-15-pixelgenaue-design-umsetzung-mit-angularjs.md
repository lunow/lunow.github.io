---
title: "Pixel-Perfect Design for AngularJS Apps"
abstract: "This website has to look exactly like my Photoshop file. Every developer should answer this with a clear: not possible. The internet isn't made for showing layouts exactly like that. Unless... This post shows one way to do it."
categories: "AngularJS"
background: "coming-and-going"
---

## Pixel-perfect implementation

A pixel-perfect implementation is impossible! The internet is a rapidly evolving landscape of devices and browsers. Insisting on an identical layout on all of them would be economic madness and a huge disadvantage for usability.

From my point of view there are two exceptions: it's an application that runs on exactly one well-defined system, for example in an intranet. Or a big team works on different parts of the frontend and you need a quick overview of the changes.

In this case the developer has to come up with something.


## The classic way

I have seen it often in my career and used it a few times myself: plugins and extensions put a half-transparent layout on top of the website, and the willing developer pushes the elements into place, pixel by pixel.

It's difficult to distribute the latest drafts, and a good developer will always make suggestions along the way to improve the layout. And no designer will feel like rebuilding these improvements in the graphics program.

Luckily there is a better way.


## The better way: PIPTER!

May I introduce: the **Pi**xel**p**erfect frontend **te**ste**r**! The idea goes like this: an automatic script reads all AngularJS states, opens each one and takes a screenshot. It's compared with a reference image. If they don't match, either the developer has to step in or the new image is saved as the reference.

This has lots of advantages: the screenshots are taken automatically. You can integrate the tool into a continuous integration environment, where it gives you a first look at whether the application works as expected. And everybody in the team can use it, even without programming skills.

With Selenium, Webdriver and NodeJS, a first prototype is quickly put together.


## Building PIPTER

To build it, we use the tools that normally run E2E tests. Let's start with the most exciting task: opening an Angular application and reading its states. In this example, it has to use the UI Router.


### Webdriverjs-angular

Luckily there is a version of [Webdriver](https://github.com/webdriverio/webdriverjs-angular) prepared for Angular. Install it with `npm install --save webdriverjs-angular`.

The Webdriver gets configured in a Node script, I call it `runner.js`.

```javascript
var webdriverjs = require('webdriverjs-angular'),
client = webdriverjs.remote({
	desiredCapabilities: {
		browserName: 'chrome'
	},
	ngRoot: 'body'
});
```

Then we create a client.

```php
client
	.init()
	.setViewportSize({ width: 1280, height: 800 })
	.url('http://localhost:8100')
	.execute(function() {
		//this runs in the browser!!!
	});
```

The code is a pleasant reminder of good old jQuery and speaks for itself. The `execute()` function runs in the browser, so none of the NodeJS variables are available here, but those of the Angular application are.

The target URL `http://localhost:8100` and the window size are hardcoded here. Not particularly pretty, but of course it works.

From this we read all the UI Router states and generate the absolute URL for each one that isn't abstract.

```javascript
//inside the execute() function:
function() {
	var urls = [];
	var $state = angular.element('body').injector().get('$state');
	_.each($state.get(), function(state) {
		if(!state.abstract) {
			urls.push({
				url: $state.href(state.name, {}, { absolute: true }),
				name: state.name,
				state: state
			});
		}
	});
	return urls;
}
```

I'd like to point out the line `angular.element('body').injector().get(Service)` once more. You can use it on the console too, to easily get any service, talk to it and debug it.

The Webdriver passes the return value on to the next function. The parameter is an object, and its property `value` holds the list of URLs from above.

```javascript
.execute(function() { /* see above */ })
.then(function(response) {
	async.forEachOfSeries(response.value, function(state, key, callback) {
		//save screenshot...
		client
			.url(state.url)
			.saveScreenshot(__dirname + '/screenshots/current/'+state.name+'.png')
			.then(function() {
				//screenshot saved, goto next one
				callback();
			});
	}, function() {
		//all screenshots saved!
		client.end();
	});
});
```

This callback is interesting. The great library [async](https://github.com/caolan/async) lets you iterate over a list where each entry waits until the one before is done, and then runs itself. At the end it calls the callback in the second parameter.

```
async.forEachOfSeries(array, callback_for_each_item, callback_when_done);
```

Async has many more functions to control a sequence and escape callback hell. It's really worth a closer look!

`client().url().saveScreenshot()` takes a screenshot of every state and saves it under the name of the state in the folder `screenshots/current/`.

Done!


### Selenium Server

The Webdriver talks to a Selenium server. You install it with NPM.

```
$ npm install selenium-standalone@latest -g
$ selenium-standalone install
```

And once it's installed, you have to start it too.

```
$ selenium-standalone start
```

Then make sure that a web server is running and serves the app (at http://localhost:8100, unless you changed it above).



### Express Server

The rest of the application is quickly put together. `express` sets up a server. To keep it simple I make the whole `node_modules` folder accessible, and also the screenshots and a folder `client` for the frontend.

```javascript
var express = require('express');
var app = express();

app.use(express.static('client'));
app.use(express.static('node_modules'));
app.use(express.static('screenshots'));
```

Now start the server and open the page in your browser.

```javascript
app.listen(4040);
console.log('Pipter Server is running on Port 4040');
console.log('http://localhost:4040');
```

First we need to show a list of all screenshots. The user can accept an image as new or run a test again. For that, Express provides three API calls:

```javascript
app.get('/api/index', function(req, res) {
	//send all screenshots to browser
});

app.get('/api/refresh', function(req, res) {
	//rerun the given state
});

app.get('/api/accept', function(req, res) {
	//copy the current screenshot to reference folder
});
```

Implementing these functions is a good exercise. If you'd rather not, there is a link to my implementation at the end of the post.


### Pipter frontend

Of course I use Angular for this application too. Here is the heavily shortened HTML structure.

```html
<html ng-app="Pipter">
	<body ng-controller="main">
		<diff-view ng-repeat="image in references" image="image"></diff-view>
	</body>
</html>
```

This needs an Angular app to go with it.

```javascript
angular.module('Pipter', []);
```

For effective communication with the API, I always recommend encapsulating the access in a service.

```javascript
angular.module('Pipter').service('Pipter', function ($http, $q) {
	var my = {};
	var that = {};

	that.list = function () {
		var dfd = $q.defer();
		$http.get('api/index').then(function (response) {
			my.references = response.data;
			dfd.resolve(my.references);
		});
		return dfd.promise;
	};

	that.refresh = function(image) {
		var dfd = $q.defer();
		$http.get('api/refresh', { params: {image: image} }).then(function(response) {
			dfd.resolve(response.data);
		});
		return dfd.promise;
	};

	that.accept = function(image) {
		var dfd = $q.defer();
		$http.get('api/accept', { params: {image: image} }).then(function(response) {
			dfd.resolve(response.data);
		});
		return dfd.promise;
	};

	return that;
});
```

Very simple. I already wrote about the structure with `my` and `that` [here](http://www.interaktionsdesigner.de/2012/ein-einfacher-einstieg-in-modulares-javascript-mit-requirejs/#ordentliche-module) - and I can still recommend it.

The `MainController` requests the complete list from the server.

```javascript
angular.module('Pipter').controller('main', function ($scope, Pipter) {
	Pipter.list().then(function (images) {
		$scope.references = images;
	});
});
```

I know, by now the `controller as` syntax is preferred, but it's good enough for a first shot.

So the list of images is fetched from the server and passed to the main controller, and the view iterates over the entries.

The directive `diffView` provides the right HTML for each entry, loads the images and compares them. For that I used [JS-ImageDiff](https://github.com/HumbleSoftware/js-imagediff) by HumbleSoftware. It works well enough.

The directive is the biggest part of the client. Here it is, heavily shortened.

```javascript
angular.module('Pipter').directive('diffView', function ($q, $parse, $rootScope, Pipter) {

	var difference = function(a, b, c) {
		//compare two images and return true / false for qualitity
	};

	var loadImg = function($img) {
		//return a promise object and resolve it, if image is loaded
	};

	var compare = function($scope, $elem) {
		//compare two images inside the scope
		var imgs = [];
		imgs.push(loadImg($elem.find('.reference img')));
		imgs.push(loadImg($elem.find('.current img')));
		
		//wait until both images are laoded
		$q.all(imgs).then(function(images) {
			//check the difference and send to the scope
		});
	};


	return {
		restrict: 'E',
		templateUrl: 'diffview.html',
		link: function ($scope, elem, attrs) {
			//compare the two images
			
			//on refresh, use pitper service to take a new screenshot
			$scope.refresh = function() {
				Pipter.refresh(this.image).then(function(image) {
					//add timestamp to trick the browser cache
					$scope.image = image + '?'+ new Date().valueOf();
				});
			};

			//accept the current screenshot as new reference image
			$scope.accept = function() {
				Pipter.accept(this.image).then(function(image) {
					//inform the scope about the changes
				});
			};
		}
	};
});
```


## Done!

Add a few more lines of HTML and a bit of CSS on top, and the alpha 0.01 version of Pipter is ready!

You find my complete, unshortened implementation on Github: [lunow/pipter](https://github.com/lunow/pipter).


## Next steps

This first shot is interesting for understanding how the different tools are structured, for seeing how quickly you can build a first prototype, and above all for finding out if anybody in the team or the rest of the world is interested.

If so, there is a lot to add, of course. The settings should be configurable, the core functions need tests, the documentation has to get better, the speed needs work and the client has to grow.

But first it has to prove itself at this stage. Have fun playing around with it.


## Working iteratively

Do you like this technology and this approach? Then let's [work together](http://nepos.io/jobs/).
