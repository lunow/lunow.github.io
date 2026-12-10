---
title: "entireHtml 2.0"
abstract: "I've written about this before. The function **$(\".test\").html()** doesn't return the complete HTML, only the **innerHTML**. My [previous post](http://www.interaktionsdesigner.de/2009/05/06/das-komplette-html-eines-elements-mit-jquery-auslesen/ \"entireHtml on Paul's blog\") already makes it very easy to get the complete HTML of an element, and that's exactly the problem: **of one element**. With a few more lines in the plugin it also works with as many objects as you like. Here's how:"
categories: "Allgemein"
redirect_from: "2009/09/23/entirehtml-2-0/"
---

## The requirement
...is an old friend. You have the following HTML:

```html
<div class="test">
    Wir sind <strong>wichtig</strong>
</div>
```

If you want to read out this HTML and only know that the target element has the class _test_, the following attempt fails:

```javascript
$('.test').html(); //funktioniert nicht
```

It doesn't work, because the result isn't complete.

```
Wir sind <strong>wichtig</strong>
```

My little [plugin entireHtml](http://www.interaktionsdesigner.de/2009/05/06/das-komplette-html-eines-elements-mit-jquery-auslesen/ "entireHtml on Paul's blog") comes to the rescue and returns the complete HTML, as expected. But this is where it gets annoying:

```html
<div class="test">
    Wir sind <strong>wichtig</strong>
</div>
<div class="test">
    und das ist <strong>schön</strong>.
</div>
```

The function _entireHtml_ only returns the HTML of the **first** div.

## The solution
Inside the plugin, all objects are available in the variable _this_. If there's more than one element on the stack, the plugin has to go through **every** element and return the complete HTML.
And without further ado, here's the **complete plugin**:

```javascript
/*
 *  entireHtml
 *  Ein kleines, nettes Plugin um das komplette HTML eines Selectors zu bekommen.
 *
 *  Mehr Infos unter http://www.interaktionsdesigner.de
 */

(function($) {
  jQuery.fn.entireHtml = function() {
    if(this.length == 1) {
      return this.clone().wrap('<div></div>').parent().html();
    }
    else {
      var html = '';
      $(this).each(function() {
        html+= $(this).entireHtml();
      });
      return html;
    }
  }
})(jQuery);
```

## Conclusion
Nice, isn't it? Works as expected. One more answer: **what do you need it for?** At the moment we're working on an interactive tool for creating PDFs. The form comes from the TYPO3 extension Powermail and is maintained by a team of editors. But in the frontend, certain options should only show up on request.
So an editor adds file upload fields and saves. jQuery "notices", takes out the complete HTML, packs it into a box, hides the fields and adds a link along the lines of "Click here if you want to upload a file".
All I'm saying is: client projects...
