---
title: "jQuery Plugin: Avoid Widows"
abstract: "When you work with content management systems you keep running into the same problems: most solutions are simple for us programmers, but for some reason the editors don't remember them. A shining example are [widows](http://de.wikipedia.org/wiki/Hurenkind_und_Schusterjunge) in headings. That means: the last word of a heading wraps and stands all alone on the next line. But that's over now!"
categories: "jQuery"
redirect_from: "2008/07/18/jquery-plugin-avoid-widows/"
---

The [Learning jQuery blog](http://www.learningjquery.com/2008/07/three-quick-ways-to-avoid-widows) has a very nice approach to prevent this, without any help from the editors. With our beloved jQuery you go through the headings and replace the last space with a non-breaking one ( ).
**That simple!** And to make it even simpler, I packed it into a little jQuery plugin. Using it couldn't be easier. Once you've included the [framework](http://jquery.com/) and the [plugin](http://www.interaktionsdesigner.de/stuff/jquery.avoidwidows.js), a single line is enough:

```javascript
$(document).ready(function() {
  $("h1, h2, h3").avoidWidows();
});
```

No settings, no tweaking, **no trouble**. And your web layout will love you for it.
[Download it here](http://www.interaktionsdesigner.de/stuff/jquery.avoidwidows.js) and enjoy prettier line breaks.
