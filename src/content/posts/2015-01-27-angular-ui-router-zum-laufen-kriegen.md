---
title: "Getting Angular UI Router Up and Running"
abstract: "It's about building single page applications whose state can be reached by the browser URL. You can't do without it if you want to support your users' back and forward buttons. The UI Router makes it possible. A little introduction to the topic."
categories: "AngularJS"
background: "ol-boot"
---

## UI Router

Angular comes with a simple router, but it quickly reaches its limits, and [extensive improvements](https://github.com/angular/router) are already planned for the next versions. Until then I use the [UI Router](https://github.com/angular-ui/ui-router). It doesn't define single addresses that link a controller to a template when you open them in the browser. It works with an application state.

You define one state after the other and decide for each one whether it's reflected in the URL. The states of the application can build on each other. More on that later, first we have to install the new router.

```
bower install --save angular-ui-router
```

Include the file `bower_components/angular-ui-router/release/angular-ui-router.js` in your `index.html` and define the dependency in the global app.

```javascript
angular.module('App', [
	'ui.router'
]);
```


## My first state

The UI Router comes with a directive, a service and its provider. With the provider you define the first state of the app in the `config()` phase of the application.

```javascript
angular.module('App').config(function($stateProvider) {
	$stateProvider.state('hello', {
		url: '/hello',
		template: '<div>Hello {{name}}.</div>',
		controller: function($scope) {
			$scope.name = 'World';
		}
	});
});
```

In the HTML template you have to connect two things. First, the connection to our application

```html
<html ng-app="App">
```

And second, a container where the UI Router can load the template that belongs to the view.

```html
<body ui-view>
```

Then start a little test server, open the `index.html` - nothing happens - add `#hello` to the URL - hit Enter, and we are greeted by every developer's two favourite words:

```
Hello World.
```


## Get rid of the hash

If you want to get from an "Ajax application" to an extremely cool SPA, you have to remove the hash from the URL. Luckily that's easy. Tell Angular to generate the addresses without the hash:

```bash
angular.module('App').config(function($stateProvider, $locationProvider) {
	//weg mit der raute
	$locationProvider.html5Mode(true);

	//...
```

The server, and this is the crucial point, has to send all requests, or rather all requests for URLs of our SPA, to the `index.html` file.

For demo purposes I use a simple Node script. In an agency or a startup, this would now be the right moment to make a plan with the server administrator or the backend developers on how to implement this best.

The ideal solution sends all routes to the `index.html` file, but not all the other files, like static resources! That is worth gold during development, because it prevents typos and recursive calls.

A simple Node server with Express is the cheap version for this tutorial:

```javascript
var express = require('express');
var fs = require('fs');

var app = express();
var dir = __dirname;
var port = 8044;

app.use('/', express.static(dir+'/'));

//redirect index.html on every request
app.all('/*', function(req, res) {
	fs.readFile(dir+'/index.html', { encoding: 'utf8' }, function(err, file) {
		res.send(file);
	});
});

console.log('server started on port', port);
app.listen(port);
```

Sadly this post is not about Node, so only very briefly: the script uses the folder it's called from as the static resource of the server, so it delivers whatever is requested (for example the Bower components). Everything that isn't found ends up in the `app.all()` callback, which reads the `index.html` and returns it.

Start the script with `node index.js`, open the browser and go to http://localhost:8044/hello. There lies our wonderful SPA, waiting for the next state.


## Nesting states

The UI Router can handle several `ui-view`s. To keep everything clear and easy to follow, I suggest nesting the states.

A good way to cut big applications into manageable pieces is to group them by function.
You create a separate module for each independent part of the application. For example the user management, `User`.

```javascript
angular.module('User', []);

angular.module('User').config(function($stateProvider) {

	$stateProvider.state('user', {
		abstract: 'true',
		url: '/user',
		template: '<div class="user" ui-view></div>'
	});

	$stateProvider.state('user.index', {
		url: '/index',
		template: '<ul><li ng-repeat="user in users">{{user}}</li></ul>',
		controller: function($scope) {
			$scope.users = ['Peter', 'Paul', 'Mary']
		}
	});

});
```

Besides `ui.router`, the application now has to require the new user module too.

```javascript
angular.module('App', ['ui.router', 'User']);
```

The first state sets the key `abstract` to `true`. This defines a state that can't be opened directly. Instead, other states can build on it.

`user.index` defines the entry point of the user module. Its address is built from both state definitions. It's http://localhost:8044/user/index and shows a list of all users.

This gives you a simple way to create a namespace for each module, so the addresses don't get mixed up.


## Navigating between states

The UI Router comes with a few helpers to send the user back and forth between the states of the app.

The easiest one is a direct link in the HTML with the directive `ui-sref`. You pass it the name of a state.

```html
<a ui-sref="user.index">Show all users</a>
```

The router does the rest.

To redirect the user in a controller, or to create a link in your own directive, use the service `$state`.

```bash
angular.module('App').controller('redirect', function($state) {
	if(everything_ok) {
		$state.go('user.index');
	}
});
```

That's it. You can already build a menu with this.


## Passing parameters in the URL

Now there is not only the list of users but also single user profiles. The username in the URL should identify the right record.

```php
$stateProvider.state('user.view', {
	url: '/view/:name',
	controller: 'UserViewCtrl'
});
```

The controller is mentioned by name, so it has to be defined. The service `$stateParams` gives you access to the data from the URL.

```bash
angular.module('App').controller('UserViewCtrl', function($scope, $stateParams, API) {
	API.User.byName($stateParams.name).then(function(user) {
		$scope.user = user;
	});
});
```

Now that's a lean controller!

In the HTML you may also have to link to the profile of a user now and then.

```html
<a ui-sref="user.view('paul')">View Pauls Profile</a>
```

This one is static. The value of `ui-sref` is evaluated with the current scope, so you can also build it dynamically.

```html
<ul>
	<li ng-repeat="user in users">
		<a ui-sref="user.view(user)">{{user}}</a>
	</li>
</ul>	
```


## Conclusion

That was only a little scratch on the surface of the UI Router. The documentation and the rest of the internet show all the other things you can do with this powerful tool.

I recommend thinking about the different states of your new SPA right from the start. Even if they are not reflected in the URL, it's a sensible way to connect the individual parts of the app.

And always remember, when docs, Stackoverflow and Google don't help: [RTFC](https://code.google.com/p/rtfc/).


### More topics

I planned much more for this post, but it just wouldn't get finished. If you are interested in one of the following topics, or have completely different questions, please drop me a line.

- Building multi-language apps with the UI Router
- Automating `ui-sref` with your own directive
- Redirects for every situation in life
- Loading asynchronous data while opening a new state
- Protecting states with a backend user management
