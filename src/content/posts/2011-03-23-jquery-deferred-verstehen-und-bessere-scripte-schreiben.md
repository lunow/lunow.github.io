---
title: "Understanding jQuery Deferred and Writing Better Scripts"
abstract: "**jQuery 1.5** has been out for a while and brought along a great new concept that I really want to show you, because it helps you write better scripts that are clearer and work more reliably. It's called **Deferred** and it's actually very easy to understand. With **jQuery.Deferred** you can create objects that let you know when they reach a certain state, so that other objects can react to it. Sounds muddled, but it's quite simple: for example, images should be shown once they have finished loading."
categories: "jQuery"
redirect_from: "2011/03/23/jquery-deferred-verstehen-und-bessere-scripte-schreiben/"
---

## Without $.Deferred
Before jQuery 1.5 you had to get by with callbacks or `window.setTimeout()` to react to events.

```javascript
$('#elem').fadeIn(function() {
    // do something when #elem is visible
});
```

With one element that's easy, but when there are **several elements**, or you can't say exactly when an element has reached a state, things get tricky.

## With $.Deferred
The great functions are called `$.when()` and `$.then()`. In my last project I had to wait until several images were loaded. The call looks like this:

```javascript
$.when(loadImg('#img1')).then(function() {
    //do stuff, the image is loaded
});
```

Admittedly, you can have that more easily with `$('#img1').load(function() { /* action */ })`. It gets really nice with several images:

```javascript
$.when(
    loadImg('#img1'),
    loadImg('#img2'),
    loadImg('#img3'))
.then(function() {
    //do stuff, all images are loaded
});
```

The function `$.then()` only runs once all the functions in `$.when()` have given their okay. Brilliant, isn't it?
Of course the function `loadImg()` has to be prepared so that it can say okay.

```javascript
function loadImg(selector) {
    var dfd = $.Deferred();
    $(selector).load(function() { dfd.resolve(); });
    return dfd.promise();
}
```

A new **Deferred object** is created in the variable `dfd`. The function has to return that object's `promise()` function.
And when the function has reached its declared goal, the function `resolve()` is called. That tells the function `$.when()` that it can carry on, if nothing else is missing.

## Conclusion
jQuery magic at its finest! This was a very small introduction to this great concept. **Deferred** can do quite a bit more, and the [official jQuery documentation](http://api.jquery.com/category/deferred-object/ "Deferred in jQuery") tells you what.
Have fun programming, and enjoy your cool new scripts.
