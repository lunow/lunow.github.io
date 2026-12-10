---
title: "CakePHP and the Paths in CSS Files"
abstract: "I had to think about the title for a long time, roughly as long as I'd been fiddling around in my Cake application before I finally found out the correct paths to images in a CSS file!"
categories: "CakePHP"
redirect_from: "2008/08/08/cakephp-und-die-pfade-in-css-dateien/"
---

Here's the situation: my CSS file is in the folder **vendors/css/**
The images for the web output, on the other hand, are in **app/webroot/img/**
Please don't ask me why; it worked that way in a tutorial or on the first try, so I left it like that for now. But now the question is how to connect the two.
Luckily the solution is simple once again. For the web output, the CSS from the vendor folder gets copied to the **webroot** folder, or rewritten there via URL rewriting. Either way, from that folder you can link the images relative to the CSS file:

```css
background-image:url("../img/edit.png");
```

Sadly I don't have the time to write about Cake in detail, but I'd really love to and I'll get round to it one day!
