---
title: "Reading the Complete HTML of an Element with jQuery"
abstract: "Sounds odd, but it's quite useful now and then. What is it about? In **jQuery's element stack** there is an element that should be inserted again in **another place**. This is what the _HTML element_ looks like: \\[code lang=\"html\"\\]<a href=\"\\#\" id=\"ein-interner-link\"\\>Ein <span\\>wichtiger</span\\> Link</a\\> Naturally you select the element and read the HTML with the function [html](http://docs.jquery.com/Html \"jQuery documentation for html()\"). \\[code lang=\"javascript\"\\]$(\"\\#ein-interner-link\").html(); But what this returns is: \\[code lang=\"html\"\\]Ein <span\\>wichtiger</span\\> Link That's not the entire HTML, only the **innerHTML**. In this post you'll find **the solution**. Or go straight to the [improved solution](http://www.interaktionsdesigner.de/2009/09/23/entirehtml-2-0/ \"entireHtml 2.0\")."
categories: "jQuery"
redirect_from: "2009/05/06/das-komplette-html-eines-elements-mit-jquery-auslesen/"
---

## The complete HTML code
The element in question is **wrapped in a container**. We select that container, and then its _innerHTML_ _property_ contains the complete HTML code of the element.
With jQuery it looks like this:

```javascript
$("#ein-interner-link").wrap("<div></div>").parent().html();
```

This does return the correct HTML code, but it has two problems:
**1\. The original link is now inside a DIV container**. If you use this function several times, you end up with a whole row of DIVs around the link.
**The solution** is simple again: copy the element before wrapping it:

```javascript
$("#ein-interner-link").clone().wrap("<div></div>").parent().html();
```

**2\. The solution is so inelegant.** And not very jQuery-like. If anybody knows a better way, bring it on. Until then I have moved the functionality into the plugin **entireHtml**:

```php
(function($) {
    jQuery.fn.entireHtml = function() {
        return this.clone().wrap('<div></div>').parent().html();
    }
})(jQuery);
```

That looks nicer, and when the message turns up that saves the day and explains everything, I only have to change one place. This is how you use it:

```javascript
$("#ein-interner-link").entireHtml();
```

Now that's quite nice again. **What do you think?**
**[By now there is an improved solution in Paul's blog.](http://www.interaktionsdesigner.de/2009/09/23/entirehtml-2-0/ "entireHtml 2.0")
**
