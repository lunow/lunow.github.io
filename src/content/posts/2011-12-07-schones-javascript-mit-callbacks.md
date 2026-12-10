---
title: "Beautiful JavaScript with Callbacks"
abstract: "Every jQuery user knows callbacks. From `onClick` to `onResize`, web developers bind loads of logic to predefined events. In my opinion that's a pleasant way to program and easy to follow, because the code stays readable, as long as you don't overdo it. If you write your own applications that are based on JavaScript and should allow various extensions later, it makes good sense to offer callbacks of your own. Be it in a jQuery extension or in your own application."
categories: "Entwicklung, jQuery, Tutorial"
redirect_from: "2011/12/07/schones-javascript-mit-callbacks/"
---

## The requirement
For my current requirement I created a JavaScript class that can be created with the operator `new`:

```javascript
var myObject = new FunkyObject();
```

Perfect for the first requirement. But as soon as other developers get involved, or you even publish parts of the application as open source software, it would be nice if people didn't mess about in your code but stayed neatly in their own script:

```javascript
var myObject = new FunkyObject({
    onLoad: function() {
        //do crazy custom things
    }
});
```

Looks tidy and explains itself without comments: crazy things are done on load. But what does the FunkyObject do to call the callbacks?

## A JavaScript class
Strictly speaking, a JavaScript class is nothing more than a function that returns itself and is created with the `new` operator. My foundation looks like this:

```javascript
var FunkyObject = function(args) {
    var defaults = {};
    this.args = $.extend(defaults, args);
    this.goCrazy();
    return this;
};
```

This code requires jQuery, which provides the function `$.extend`. It fills up the `args` object that was passed in with the values from `defaults`, if they are missing. So you can set a default behaviour for the `onClick` event:

```javascript
var FunkyObject = function(args) {
    var defaults = {
    onLoad: function() {
        //default behavior
    };
    this.args = $.extend(defaults, args);
    this.goCrazy();
    return this;
};
```

The function `goCrazy()` runs as soon as the class is initialised. To let the next developer override this function too, all the basics are defined in the `prototype` property of the class:

```javascript
var FunkyObject = function(args) { /* ... */ };
FunkyObject.prototype.goCrazy = function() {
    // do the init stuff
};
```

With this construct a developer could override that class in his own script without touching the actual source code.

```php
myObject.goCrazy = function() {
    // custom constructor
}
```

That's just a little side note, our declared goal is a comfortable way to call the `onLoad` event. Of course you could simply call the function with `this.args.onClick()`, but does that look nice? Is it flexible?
The answer is no.

## Beautiful and flexible
It's much cooler to write a totally beautiful and flexible `trigger()` function that looks for a callback in the parameters and runs it if there is one.

```javascript
FunkyObject.prototype.trigger = function(action) {
    var callback = 'on'+this.ucfirst(action);
    if(typeof this.args[callback] == 'function') {
        this.args[callback]();
    };
}
```

In the `goCrazy` function the call then looks like this:

```javascript
var FunkyObject = function(args) { /* ... */ };
FunkyObject.prototype.goCrazy = function() {
    this.trigger('load');
};
```

The `trigger` function builds the event name from an `on` and the parameter `action`, and then checks whether a function with that name exists. If it does, it gets executed.
Sadly there is no JavaScript function called `ucfirst`, but you can upgrade the String object through its prototype property:

```javascript
String.prototype.ucfirst = function() {
    return this.substr(0,1).toUpperCase() + this.substr(1,this.length);
};
```

With these two functions you very quickly have a foundation for writing flexible scripts that can be extended completely.

## Parameters for the callback
Often the callback has to be told about a certain state. In our example, that could be whether loading was successful. The callback has to accept a parameter in its definition:

```javascript
var myObject = new FunkyObject({
    onClick: function(success) {
        alert(success ? 'hat geklappt!' : 'fehler');
    }
});
```

The `goCrazy` function has to pass the status on to the `trigger` function:

```javascript
FunkyObject.prototype.goCrazy = function() {
    success = true;
    this.trigger('load', success);
};
```

Let's assume it's basically going to be a success. And it will be, provided that the `trigger` function learns what to do with additional parameters:

```javascript
FunkyObject.prototype.trigger = function(action) {
    var callback = 'on'+this.ucfirst(action);
    if(typeof this.args[callback] == 'function') {
        this.args[callback](arguments.shift());
    };
}
```

That's not a lot of changes. The predefined variable `arguments` holds all the parameters of the function call. The array function `shift` removes the first element from the array and returns the rest. So the callback doesn't pointlessly get its own name, but all the other parameters. This way you can also send more than one value to the callback:

```javascript
FunkyObject.prototype.goCrazy = function() {
    success = true;
    this.trigger('load', success, 'ready', {hello: 'world'});
};
```

## Conclusion
I like callbacks. With a good basic framework you can react to every event individually. And if a callback that you need really urgently and right now doesn't exist, you can override the `prototype` function to add new callbacks at short notice and move them into the core application later.
But make sure you don't cram endless scripts into your callbacks. After 20 lines at the latest you should think about splitting the code into bite-sized pieces.
And on my own behalf, a warning against thoughtless copy and paste: because I signed the NDA, I had to rename all the functions. So think, and use good function names.
