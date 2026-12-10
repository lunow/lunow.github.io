---
title: "An Automatic Info Window with TYPO3 and jQuery"
abstract: "Harder to find a title for than it actually is: the job was to point visitors of a current TYPO3 site to an important fact. The page should be darkened, with the new content centred on top. So an effect like the Imagebox. It got exciting because the editor was supposed to edit the content easily in the backend. So let's go: the TYPO3 project gets a new page type to display the content, jQuery is already included of course, and for the display I use the brilliant [NyroModal](http://nyromodal.nyrodev.com/)."
categories: "jQuery, TYPO3"
redirect_from: "2008/10/30/ein-automatisches-infofenster-mit-typo3-und-jquery/"
---

## Preparations
jQuery and NyroModal are included and ready to go. It's best to try them on a small test page first, so it doesn't fail because of the basics.

## New templates
To show the content without the frame around it, we treat the project to a new display type. You reach it with the variable **&type=XXX**, where XXX is any number. I'll take 101\.

```php
nurinhalt = PAGE
nurinhalt {
  typeNum = 101
}

# Alles kopieren
nurinhalt.10 < page.10

# Und das Template anpassen
nurinhalt.10.template.file = fileadmin/template/nurinhalt.template.html
```

We duplicate our standard output and make it accessible through **typeNum**. Each number may only be used once. Then we assign a new template that only contains the parts we need.

```html
<div class="only">
###CONTENT###
<span class="clear"> </span>
</div>
```

Clear the cache and you're done. With the parameter **&type=101** we now get any content without all the stuff around it. Be sure to test it with some ID: **index.php?id=123&type=101**. If it doesn't work, have a look in the Object Browser, which shows you what becomes of our TypoScript.

## JavaScript
The window should only appear on the home page. So set up an _extension template_ for that page and include an external JavaScript, or extend the head of the page directly in the template with _headerData_.

```javascript
$(document).ready(function() {
  $.nyroModalManual({
    type: "ajax",
    url: "index.php?id=123&type=101",
    width: 500,
    height: 400
  });
});
```

This is where **NyroModal** comes in. It offers a comfortable function with an endless number of settings (much better than Thickbox, which always annoys me when I want to open it manually). With the function _nyroModalManual_ we open a new window with our new content.

## NyroModalManual and the TYPO3 PageType for links
With just a few more lines we get a nice solution for links that should open a Nyro window.

```javascript
$("a.nyro").click(function() {
  url = $(this).attr("href");
  $.nyroModalManual({
    type: "ajax",
    url: url+"&type=101",
    width: 500,
    height: 400
  });
  return false;
});
```

When you click a link with the class "_nyro_", this script opens it in a nice window. If the user has no JavaScript enabled, the content is presented inside the normal page.
Wonderful! Now I like TYPO3 again. There are still a few little pitfalls, e.g. URL rewriting throws a spanner in the works. All that's left to say is: **thinking helps**!
