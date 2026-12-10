---
title: "The Simplest Dummy Text Generator"
abstract: "The trend is to stop designing websites exclusively in Photoshop and to push development forward right in the browser. The advantage: interactive ideas can be built faster and communicated better. And what's missing? **Loads of dummy text!** We've just started a new project this way, so we faced exactly this problem. Here's a simple solution in PHP."
categories: "Entwicklung"
redirect_from: "2008/08/07/der-einfachste-blindtextgenerator/"
---

If you were expecting loads of text now, I have to disappoint you. I wrote a mini PHP class: _Blindtext_ (dummy text).
It has exactly one function: _get()_. You can call the function without creating a new object of the class, and control it with two parameters. The values in brackets are the defaults.
**$length** (= 100) - number of characters the dummy text should contain
**$dot** (= true) - puts a full stop at the end of the dummy text if true
That simple! What's special about the class is the dynamic output. It stores a string (Lorem ipsum...) and randomly cuts off the first characters. So you don't always get the same dummy text.
Here's how:

```php
<?
  include("blindtext.php");
  echo blindtext::get(200);
?>
```

I'll spare myself writing down the output as an example.
Here's the [download](http://www.interaktionsdesigner.de/stuff/blindtext.zip).
