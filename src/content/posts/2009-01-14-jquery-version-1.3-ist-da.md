---
title: "jQuery Version 1.3 Is Here!!!"
abstract: "Wonderful news: a new jQuery version is out!!!"
categories: "jQuery"
redirect_from: "2009/01/14/jquery-version-1-3-ist-da/"
---

Wonderful news: **a new jQuery version is out**!!! Have a look at the [blog post](http://blog.jquery.com/2009/01/14/jquery-13-and-the-jquery-foundation/ "jQuery 1.3 blog post") and the [release notes](http://docs.jquery.com/Release:jQuery_1.3 "Release notes jQuery 1.3"), and then be happy about the new, even **better version**.
The nicest news for me is the new function **live()**. I've been meaning to write about the [Livequery plugin](http://brandonaaron.net/docs/livequery/ "Livequery plugin") for ages, which does the same thing. But now there's no need.
The function **live()** binds events to elements, and I mean _to all elements_. That includes the ones that are _loaded later_ via Ajax.

```javascript
$("button").live("click", function() {
    alert("Button "+$(this).attr("name")+" gedrückt!");

});
```

This code shows a message when you click a button, even if the button was **loaded dynamically**. Wonderful!
And there's another "new" insight that I don't want to keep from anyone. The much-used expression

```javascript
$(document).ready(function() { /* alles geladen! los gehts */ });
```

is not that good at all! Quite the opposite, it's actually bad.
**The reason** is _working together with other JavaScript frameworks_, which may also make use of the dollar function.
**The solution**, luckily, is simple:

```javascript
jQuery(function($) { /* alles geladen, ohne Konflikte!!! */ });
```

The function jQuery is passed a custom function. This one gets the complete framework as a parameter - which is then assigned to the dollar sign.
Sounds odd, but that's how it is, and it saves you annoying error messages and discussions with colleagues.
