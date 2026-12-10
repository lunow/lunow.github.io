---
title: "The Killer Application with Node.js, Socket.io and AngularJS"
abstract: "Now that's what I call a development stack! JavaScript from the server all the way to the web app. This post describes how to get started."
categories: "Javascript, AngularJS, Node.js"
background: "beethoven"
redirect_from: "2013/04/28/die-killerapplikation-mit-node-js-socket-io-und-angularjs/"
---

## Node.js

The next generation of servers isn't based on a question-and-answer game any more, like good old Apache. Instead, they are a constant conversation partner who is always ready.

[Node](http://nodejs.org) runs on the server and, for development, on your own computer. The installation is done quickly with the official installers: http://nodejs.org/download/

On OSX you open a Terminal window and type the following command:

```
node --version
```
The application reports its version number, which should be somewhere around 0.10.


### NPM

NPM, the Node Package Manager, was installed together with Node. A magnificent piece of software that makes downloads and updates easier. We'll use it quite a few more times in the course of this tutorial.

NPM also reports its current version number if everything worked:

```
npm --version
```
Google is happy to help with cryptic error messages!


### The first Node program

Node programs are applications written in JavaScript that can communicate with all kinds of systems. It doesn't have to be a web server. It can also be a program that controls your home or takes care of tedious jobs in the terminal.

I'd suggest creating a new directory with the following structure:

```
killerapp
	client
	server
		server.js
		
```
For a start! We'll extend it later. In your favourite editor, add the first line of Node to the file `server.js`:

```javascript
console.log("Hallo Node!");
```
In the terminal, switch to that directory and start Node:

```
cd killerapp/server
node server.js
```
Node's first cheerful reaction appears in the terminal: **Hallo Welt!** (Hello world!).


### The first Node server

As you could see, Node closed itself again straight away. Job done, program over. For the conversation partner I mentioned at the start, that's not exactly polite behaviour.

The goal is to write a Node server. It should be started, listen for incoming connections from the browser and answer them with a `Hallo Browser` (Hello browser).

Of course you could hack all of that in by hand. But a good programmer first(!) evaluates existing tools and modules that already do the job perfectly. My current favourite is called `connect` and comes from the same developers who brought `express` into the world. The quasi-standard in Node. But of course `connect` is much newer, faster and better.

Thanks to NPM you get the necessary files with one line:

```
npm install connect
```
NPM downloads all the modules that `connect` needs and, if you call it as above, puts them into the `server` directory. Then you can include the module in `server.js`:

```javascript
var connect = require('connect');

var server = connect().
	use(function(req, res) {
		res.end('Hallo Browser!');
	}).
	listen(8080);
	
console.log("Server started and listen to http://127.0.0.1:8080");
```
Now start the server with `node server.js` - the console tells you which URL the browser listens on. Open it and there you go: **Hallo Browser!**.

That was easy! A few points on this (especially mind the last one!!):

* I'd recommend typing the lines yourself instead of copying them. Same as with all shorter examples on the web, you learn better that way. And hunting for mistakes trains you and sharpens your eye.
* When you work with JavaScript you should install a JSLinter, so you hear about syntax errors or bad practices right away.
* It's very nice to leave a message in the console saying where to go next.
* **WARNING**: Node doesn't restart the server when you've changed the file!!

That last point has cost me a few confused minutes more than once. Luckily there's a solution called `forever`. It restarts the server automatically as soon as one of the files has changed. Install it with NPM:

```
sudo npm install forever -g
```
This time it's installed as a global module, which means it's available on the entire machine and not just in the current project. So that NPM gets the write permissions it needs, you run the installation as administrator with `sudo`.

Then you start the server with `forever`:
	
```
forever --watch server.js
```
Now the server is restarted automatically with every change. You can stop the process with `[CTRL] + [C]`.


### Serving static files

Even with Node nobody wants to do without HTML, CSS and JavaScript files. `connect` offers a very handy function for serving static files:

```javascript
var server = connect().
	use(connect.static(__dirname+'/../client')).
	listen(8080);
	
```
Put a nice HTML5 skeleton into `client/index.html`, let `forever` restart the server automatically, refresh the page in the browser and you're greeted by the `index.html` you just created. It's that easy!

The server implementation is finished, on to the frontend.


## AngularJS

A magnificent framework that saves you a whole lot of annoying work when building a web application. Its stated goal is to create a new way of developing that produces less code, better code and above all testable code. And it does that very well indeed.

I've already described the first steps in a [post](http://www.interaktionsdesigner.de/2013/ein-einstieg-in-angularjs/), and you'll find loads of tutorials on the official site - it's worth working through the official [tutorial](http://docs.angularjs.org/tutorial) with the Git repository that goes with it. It doesn't take long and covers all the important topics.

Unfortunately the beginners' tutorial pollutes the global namespace with the controllers, which are defined like this:

```javascript
var HelloCtrl = function($scope) {
	//content...
}
```

But as a JavaScript developer it's your duty to keep the namespace clean and stay out of the way of conflicts. Of course Angular has a solution here, and I want to use it from now on:

```javascript
angular.module('App', []);

angular.module('App').controller('HelloCtrl', function($scope) {
	//content goes here
});
```
You define an Angular module with the function `module()` and two parameters: the name of the module and an array with the dependencies. If you leave out the second parameter, the function acts as a getter and returns the given module.


### Hello Angular

Include the JavaScript file. If you always work online, you're welcome to take it from the [Google CDN](https://ajax.googleapis.com/ajax/libs/angularjs/1.2.26/angular.min.js). Then create the file `client/js/app.js`, and put the following HTML structure into `client/index.html`:

```html
<!DOCTYPE HTML>
<html ng-app="App">
<head>
	<meta charset="UTF-8">
	<title>KillerApp</title>
</head>
<body>
	
	<div ng-view></div>
	
	<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.0.6/angular.min.js"></script>
	<script src="js/app.js"></script>
</body>
</html>
```

With the attribute `ng-app` in the HTML tag we tell Angular that the entire page is an application called `App`. Angular automatically uses the `DIV` container with the attribute `ng-view` to display a view of the application.

Of course the app has to exist. The first thing it should do is greet the user personally. I'll call that the `frontpage`. For this we create a new file, `client/partials/frontpage.html`, with some simple content:

```html
<h1>Hallo {{name}}</h1>
```

It should be loaded and shown automatically when you open `http://127.0.0.1:8080/#/frontpage`. A controller should be called too, which replaces the placeholder `name` with the name of the programmer. If there's no hash, you should be redirected to the front page.

That doesn't sound like an impossible task, but it does sound like a bit of work, some tests and a template engine. Luckily we've got AngularJS.

This is what the whole application looks like, and it does everything listed above:

```javascript
//define a global application
angular.module('App', []);

//create an app router for url management and redirect
angular.module('App').config(function($routeProvider) {
	$routeProvider.when('/frontpage', {
		templateUrl: 'partials/frontpage.html',
		controller: 'frontpage',
	});
	$routeProvider.otherwise({redirectTo: '/frontpage'});
});

//frontpage controller
angular.module('App').controller('frontpage', function($scope) {
	console.log('Hello from the Frontpage Controller');
	$scope.name = 'Paul';
});
```

Nice, isn't it? Angular comes with the magic to analyse the function call and automatically insert the given dependency, e.g. `$routeProvider`, into the callback. So with the `config()` function you can define any number of routes. When called, they're loaded automatically and call the given controller, which in turn can talk to the template through the dependency `$scope`.

Angular functions always start with a dollar sign, so you can tell them apart from your own functions. As a developer you respect that and **don't** start your own modules with a dollar sign.

You can already do quite a lot with this structure. For example by adding a route `view` including a controller and an HTML template (view), and linking to it in `frontpage.html`:

```html
<a href="#/view">view something</a>
```
Have fun experimenting! Once that's in place, we move on to the next basic feature of today's killer applications: communicating with the server.


## Socket.io

Angular comes with an `$http` service that makes it easy to send Ajax requests to the server or an API. But that doesn't sound particularly cool. It's much better to set up a connection to the server that lets frontend and backend have a chat.

The brilliant thing about this chat, and the big difference to the "classic" Ajax request, is that with Socket.io the server can tell the client all by itself as soon as something has changed! So there's no need to ask the server every second, you simply wait for a signal to arrive.


### The server

You install the necessary module with NPM:

```
npm install socket.io
```
After a few seconds it's available and you can include it in the server, meaning in `server.js`. The module has to be connected to the `connect` server created above, so that requests on the defined port can be answered. Sounds complicated? It isn't.

```javascript
var socket = require('socket.io');
var io = socket.listen(server);
```
If you start the Node server now, `socket.io` leaves a log message telling you that it has started.

When a client connects, the event `connection` is triggered. After this event you have a `socket` that you can use to communicate with the client. In JavaScript it looks like this:

```javascript
io.sockets.on('connection', function(socket) {
	console.log('client connected!');
});
```

This sits very nicely next to the routes defined with Express.
	

### The client

The Socket.io library has to be included in the frontend as well. The Node server delivers it when you open the right URL. You can test that very easily with the following lines:

```html
<script src="/socket.io/socket.io.js"></script>
<script>
	var socket = io.connect();
</script>
```
After you reload the browser, the line we entered above is printed in the terminal: **client connected!**


#### Reacting to events

The variable `socket` is now available both in the frontend and in the backend. On both sides you can register event handlers with the function `on()`.

```javascript
socket.on('hello', function() {
	console.log('Ohh, hello!');
});
```

The callback receives as parameters all the data that was given when the event was triggered.


#### Triggering events

The key to this is the function `emit()` - it sends an event on its way.

```javascript
io.sockets.on('connection', function(socket) {
	socket.emit('hello', 'Paul');
});
```

There's one special thing on the server side. Once the connection is set up, the object `socket` is connected to exactly one client. To reach the **other** clients you have to use the flag `broadcast`.

```
socket.broadcast.emit('hello', '@all');
```

This sends an event to all connected clients except the sender. So it's a magnificent function when one informs all the others.

If everybody should be informed, including the sender, use the `io` object:

```
io.sockets.emit('processing', { remaining: 342342 });
```


The `emit()` function has a callback function too. You send an event and pass a function as the third parameter:

```javascript
socket.emit('event', {some: 'data'}, function(err, response) {
	//do something when the callback is called
});
```
The event handler that reacts to it has to call the function:

```javascript
socket.on('event', function(data, callback) {
	//do something with the data
	//call the callback
	callback(false, {response: 'something'});
});
```

Everything that needs a direct response can be handled quickly and elegantly this way.



## Socket.io and AngularJS

At the moment there's a new global variable again, called `socket`. All Angular controllers could work with it, but that's not the nice way.
	
In Angular you can define `Services`. Those are individual modules that the controllers can request as a dependency and use, just like `$scope`.

The service for communicating with the server by websocket looks like this:

```javascript
angular.module('Services', []).
	factory('Socket', function($rootScope) {
		var socket = io.connect();
		return {
			on: function(eventName, callback) {
				socket.on(eventName, function() {
					var args = arguments;
					$rootScope.$apply(function() {
						callback.apply(socket, args);
					});
				});
			},
			emit: function(eventName, data, callback) {
				if(typeof data == 'function') {
					callback = data;
					data = {};
				}
				socket.emit(eventName, data, function() {
					var args = arguments;
					$rootScope.$apply(function() {
						if(callback) {
							callback.apply(socket, args);
						}
					});
				});
			},
			emitAndListen: function(eventName, data, callback) {
				this.emit(eventName, data, callback);
				this.on(eventName, callback);
			}
		};
	});
	
```
To keep things simple I copy the service into `app.js` - alternatively you could create a file `services.js` and include that too.

What's happening here?

1. A new module with the name `Services` is defined.
2. The method `factory` creates a module with the name `Socket`.
3. There's a bit of initialisation, in this case setting up the connection with `io.connect()`.
4. An object with three functions is returned: `on`, `emit` and `emitAndListen`. These three functions are available when you include the service.

The function `emit()` examines the parameters it gets. That means you can pass data and a callback, or just a callback. Both are properly forwarded to the server.

`emitAndListen()` is a little experiment of mine. It sends an event to the server and at the same time registers a handler for the same event. So in one place you actively request certain data, for example the number of all messages, and you also get told when that number changes on the server side.



### Using the Socket service

First we have to tell the application that the module `Services` should be used. So it's a dependency of the whole application. The handy thing about it is that you can of course define all your other useful little helpers in the service too.

```javascript
angular.module('App', ['Services']);
```
Next, the `Frontend Controller` should use the `Socket` service. It's passed to the callback as the second parameter:

```javascript
angular.module('App').controller('frontpage', function($scope, Socket) {
	//Socket is usable!
});
```
That's it! The connection is up and ready to use.


## A little example

Now is the right time to build your own killer app. Or a todo list app. If it's not quite clear yet how everything fits together, maybe this example will help. It's really rudimentary and only meant to give you a starting point and show how it works.


### The server

Two simple functions are defined in the `connection` callback:

```javascript
io.sockets.on('connection', function(socket) {
	
	setTimeout(function() {
		socket.emit('hello', 'paul');
	}, 1000);

	socket.on('ready', function() {
		socket.broadcast.emit('ready');
	});

});
```
With the `setTimeout()` I simulate an insanely complicated API request that returns the name `paul`.

When a client sends the event `ready`, it's passed on to all the other clients.


### The controller

The `Frontend Controller` gets extended as well:

```javascript
angular.module('App').controller('frontpage', function($scope, Socket) {
	$scope.loading = true;
	$scope.readys = [];

	Socket.on('hello', function(name) {
		$scope.name = name;
		$scope.loading = false;
	});

	Socket.on('ready', function() {
		$scope.readys.push('Ready Event!');
	});

	$scope.setReady = function() {
		Socket.emit('ready');
		$scope.readys.push('I AM READY!');
	};

});
```

In the `Scope` the variable `loading` is defined. When the event `hello` arrives, it's set to `false`. The name passed by the server is also defined in the `Scope`.

When the event `ready` is received, a new entry is added to the array `readys`.

Finally, a function is defined in the `Scope`: `setReady()`. It sends the `ready` event to the server and also extends the `readys` array.

All that's missing now is an HTML view to show the data.


### The HTML view

Everything defined in the `Scope` is available in the HTML file `frontend.html` and can be used with the magic functions of AngularJS. This is what the HTML structure looks like:

```html
<div ng-show="loading">
	<i>loading...</i>
</div>

<div ng-show="!loading">
	<h1>Hallo {{name}}</h1>
	<p>
		Are you ready?
		<button ng-click="setReady()">YES!</button>
	</p>
	<ul>
		<li ng-repeat="ready in readys">{{ready}}</li>
	</ul>
</div>
```
With the directive `ng-show` you can validate an expression. If it's true, the HTML element is shown. So you define a preloader with really very little effort. Isn't that lovely?

If `loading` equals `false`, the second DIV container is shown. This is where the user is greeted. With `ng-click` the button gets a click handler with the function `setReady()` we just defined.

And finally, `ng-repeat` iterates over the array and prints all entries in a list.

When all of this is in place and neither the server nor the frontend reports any errors, open the page `127.0.0.1:8080` in two browser windows and admire how the list grows in almost real time.


### The next step

If you're still reading instead of developing your killer app, here's a suggestion:

Add a text field to `frontend.html` and give it a name with `ng-model`:

```html
<input type="text" ng-model="msg">
<button ng-click="submit()">submit</button>
```

Define the function `submit()` in the controller:

```javascript
$scope.submit = function() {
	$scope.readys.push($scope.msg);
};	
```
Now the input from the text field ends up in the array `readys` and is immediately shown in your own browser window. All that's missing are two events on the server side:

```javascript
Socket.emit('send', $scope.msg);
```
and

```javascript
Socket.on('reveive', function(msg) {});
```
and your own chat is finished. Have fun building it!



## Conclusion

Node.js, Socket.io and AngularJS are magnificent frameworks for building complex applications in no time at all.

As always, this guide only scratches the surface. It's worth looking at the brand-new directive `ng-animate`, which brings your web application to life.

You should also write unit tests as well as end to end tests, to keep your own product free of errors and easy to extend.

And if you haven't done so yet: while you're at it with all these new things, you should definitely start using `SASS` too. [CSS on the next level](http://www.interaktionsdesigner.de/2013/css-level-zwei/).

The brave new world of web development has come up with a whole lot of great things. It's worth getting on board and staying on the ball.

When your own sense of order takes over and you start splitting the application into files, let an [automated Gulp process](http://www.interaktionsdesigner.de/2013/css-level-zwei/) lend you a hand.

And as for directives, a topic I haven't even scratched here: luckily there's already something about that in the blog too. [Using AngularJS Directives Properly](http://www.interaktionsdesigner.de/2014/angularjs-directives-richtig-nutzen/).

All that's left to say is: **Less Code, more Fun!**
