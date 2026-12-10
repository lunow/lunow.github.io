---
title: "Loading CSS Files on Demand With jQuery"
abstract: "This time a really practical tip, short and sweet! As a responsible web developer I of course create a print.css and try to explain to the client that a printout of the page looks different, but super good, and that this is the current web standard and absolutely should be used. But then the answer is: \"Nobody will understand that. Can't you just add a button that shows the preview? In my experience that should be easy to do.\" Yeah, yeah... don't get upset. Better to be happy about the new task and blog about it: **how and why to load a CSS file dynamically**. Tested in Firefox, Safari, IE6 and 7\\."
categories: "jQuery"
redirect_from: "2009/02/13/css-dateien-mit-jquery-nachladen/"
---

## Why
With [TYPO3](http://www.interaktionsdesigner.de/category/typo3/ "The most beautiful CMS in the world on Paul's blog") it's easy to show only the _print.css_ with an additional parameter. There's your preview. But what if you want to print **dynamically loaded content**? Or rather, see it in the print view first? Then you would need a whole lot of additional parameters.

## Load it!
That's why a prepared file is simply loaded with _jQuery_. If you're expecting a long and complicated script now, I'm sorry to disappoint you.
    
    
```javascript
$("#getcss").click(function() {
    $.get("new-style.css", function(css) {
        $("head").append("<style>"+css+"</style>");
        $("#getcss").fadeOut();
    });
});
```

**$.get** loads any file you like with Ajax and passes the content as a parameter to the attached function.
The function **append()** adds additional HTML to the selected element (**$("head")**). In this case it's plain and simple a _<style\> tag_ that contains the content that was read.

## Done!
**$("\#getcss").fadeOut()** hides the button, so that eager clickers don't press it twice. I love jQuery!
PS: JavaScript files can be loaded with the function **$.getScript("new-script.js")**.
