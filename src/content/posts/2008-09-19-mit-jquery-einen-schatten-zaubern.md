---
title: "Conjuring Up a Shadow with jQuery"
abstract: "To make a headline stand out, I wrote a small plugin that does the job automatically. Oh, what do I mean, small? You could call it tiny. Demos + [download](http://www.interaktionsdesigner.de/stuff/jquery.shadow.zip \"Download the jQuery shadow plugin\") in this post."
categories: "Allgemein"
redirect_from: "2008/09/19/mit-jquery-einen-schatten-zaubern/"
---

### Including it
To enjoy this insane effect you need the current version of jQuery (or the Dimension plugin), then the files jquery.shadow.js and jquery.shadow.css. After that, assign it to your headlines:

```javascript
$(document).ready(function() {
  $("h3.shadow").shadow();
});
```

### Options
There are two options: the colour of the shadow and the class that gets assigned:

```javascript
$(document).ready(function() {
  $("h3.shadow").shadow({
    class: "meinSchatten",
    color: "red"
  });
});
```

### How it works
The plugin wraps a div container (with the class _shadowWrap_) around the selected element and gives it that element's height. Then the element is copied (_clone()_) and moved into the background with CSS.
For the effect to work, the elements inside the div have to be positioned absolutely. With some constructs this might lead to unexpected results. Keep that in mind.

### Download
You can get the plugin and the CSS file as a handy [ZIP file](http://www.interaktionsdesigner.de/stuff/jquery.shadow.zip "Download the jQuery shadow plugin")!
