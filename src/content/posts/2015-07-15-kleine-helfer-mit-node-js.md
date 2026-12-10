---
title: "Little Helpers with NodeJS"
abstract: "Everybody talks about automating tasks. But which ones? And above all, how? As a JavaScript developer you have a powerful tool at hand with NodeJS, one that makes almost everything possible."
categories: "AngularJS"
background: "spanien"
---

## What should I automate?

That's the biggest and most central question of this post, and I won't even give you a satisfying answer to it. But I can get you a bit closer, because of course you have to answer it yourself.

The first answer in your head has to be: **everything**! Everything that follows a fixed routine and happens more than once a week.

Next: **piece by piece**. It makes no sense at all to identify every step now and think up a hundred automations, only to forget 90% of them right away and never finish the rest. The key is to spot one task, automate it and make it part of your normal work rhythm.

And finally: **simple**! Make the script as simple and small as possible. Slap it together, ugly, as long as it works. If it turns out to be useful and it fits into your working day, you can extend it in the next step.


## How should I automate?

This blog is for programmers, so with NodeJS of course. With this JavaScript environment you can write simple applications that you use in the terminal.

And npm, the Node Package Manager, is a great tool to make your own scripts available. First to yourself, then to the whole world.


## An example

It doesn't take much time, but it keeps holding me up: what was the postal code for this address again? Open the browser, switch to Google Maps, wait for a huge web app to initialise, type in the address, wait for the map to load, there it is.

With my little helper `plz` (short for Postleitzahl, the German postal code), I do it like this from now on:

<img src="/img/plz.gif">

On the console, NodeJS gives you a great interface that is quick to reach. No distraction, no loading times, just there.


### The Node script

The script is really very small. Create a central folder with an `index.js` inside. This is where everything happens.

The goal is to provide a global program `plz` that passes all input to the Google Maps API and shows the results.


#### Make it callable from the terminal

For reading parameters comfortably I recommend the npm module [commander](https://www.npmjs.com/package/commander). There are plenty of other ways, but I find Commander the easiest to grasp.

```javascript
var app = require('commander');
app.version('1.0.0').parse(process.argv);
```

That's it! Call `node index.js -V` and you get the version number, call `node index.js -h` and you get an automatically generated help. Cool!

Commander has lots of other great features, the docs will help you there. But we keep it simple and small. All parameters should always call the same function.

```javascript
app
	.version('1.0.0')
	.action(function() {
		console.log('hello world!');
		console.log(app.args);
	})
	.parse(process.argv);
```

With this addition, calling the script **with parameters** runs the callback in the function `action()`. The variable `app.args` contains all the arguments. The last entry is a `Commander object`. It has to go.

```javascript
var input = [];
app.args.forEach(function(arg) {
	if(typeof arg == 'string') {
		input.push(arg);
	}
});
console.log('searching', input.join(' '), '...');
```

Good enough for our purpose! It gives you all the parameters as one complete string. Using `Commander` only makes limited sense here, but it's a good foundation to extend later.


#### Talking to Google Maps

There is nothing that doesn't exist, and almost everything finds somebody who loves it. So of course there is a way to talk to the Google Maps APIs from NodeJS. For example with the [geocoder](https://www.npmjs.com/package/geocoder).

```javascript
var geocoder = require('node-geocoder')('google', 'http', {});

geocoder.geocode('Friedrichstr. 12, Berlin', function(err, res) {
	console.log(res);
});
```

This gives you an array of objects with the addresses it found. Including country names, coordinates and fully written addresses. Wonderful!

The rest is just combining a few strings. And colours!


#### Coloured terminal output

Of course there is an npm module for that too: [colors](https://www.npmjs.com/package/colors). Once included, it extends the `String Object` and lets you print formatted output to the terminal.

```javascript
var colors = require('colors');

console.log('Hello World'.red.bold);
```

Extremely elegant. Now you only have to combine these three building blocks.


### Make your own scripts available globally

One question remains: how do you get your own cool command? The script should be reachable from anywhere in the terminal by calling `plz <input>`.

npm and its global modules will help. The script has to be executable, so add the following comment as the first line:

```javascript
#!/usr/bin/env node
```

Create a `package.json` file with `npm init` and add two entries:

```json
"preferGlobal": true,
"bin": {
	"plz": "index.js"
}
```

Then, still in the same folder, install your own script globally on your system:

```
npm install -g .
```

Done! As simple as that.


## Conclusion

Writing these little helpers is really great fun. It's not much work, but the time you save grows with every good helper.

The complete script is [here on GitHub](https://github.com/lunow/plz).

Have fun coming up with ideas and optimising the daily madness!
