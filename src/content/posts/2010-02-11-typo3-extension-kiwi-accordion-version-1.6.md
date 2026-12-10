---
title: "TYPO3 Extension Kiwi Accordion Version 1.6"
abstract: "After several mails and forum posts I already had a stomach ache and felt bad, because my fine little extension [**Kiwi Accordion**](http://typo3.org/extensions/repository/view/kiwi_accordion/current/ \"Kiwi Accordion in the repository\") disabled the \"Rahmen\" (frame) property of content elements. But that's over now! **The new version** puts its containers around the content independently of the frames. Available in the repository shortly. There's a demo on my [personal website](http://www.paul-lunow.de/kiwi-accordion \"Web developer from Berlin\"), and here are a few technical explanations."
categories: "Kiwi Accordion, TYPO3"
redirect_from: "2010/02/11/typo3-extension-kiwi-accordion-version-1-6/"
---

## For editors
For editors it's **very simple**. In the page properties you decide whether several panels may be open at the same time.
Each content element in turn has two properties, **Aufklappbar** (collapsible) and **Offen** (open).
The first option initialises the effect, the second opens the content element when the page loads. That's it! There's an example on my [personal website](http://www.paul-lunow.de "Web developer from Berlin").

## For techies
The smaller part of the work is done by the TypoScript that comes with it. The properties **tt\_content.stdWrap.innerWrap.prepend** and **append** put a DIV container around the content (**div.ka-panel**) and add the class **open** or **close**, depending on the chosen properties.
In version 4.3 this part has changed fundamentally. Content elements are now always output inside a DIV container, which I find much better than those annoying links like **<a href="\#c123"\></a\>**. Unfortunately it means that in older versions, **tt\_content.stdWrap.innerWrap** only runs if a frame has been selected. To prevent that, the extension adds a default value, so that the property always takes effect. It does so by checking which TYPO3 version is in use.

```
[compatVersion < 4.3]
tt_content.stdWrap.innerWrap.cObject.default = TEXT
tt_content.stdWrap.innerWrap.cObject.default.value = |
[end]
```

The larger part of the work happens in a jQuery script. The Kiwi Accordion works with jQuery, **but doesn't bring the framework along itself**. During development I assumed that it's part of every project.
The script looks at every container with the class **ka-panel** and prepares it for further use. With **$(':header:first', '.ka-panel')** it finds the first heading and uses it as the handle. All elements after the heading are wrapped in a container (**div.ka-content**) and shown or hidden on click.
On mouse contact the panel also gets the class **hover**, so you can show arrows or change colours, whatever you need.
If something goes wrong during initialisation, the extension prints a few hints in the Firebug console. I hope that helps. Otherwise, have a look at the [demo on my website](http://www.paul-lunow.de/kiwi-accordion "TYPO3, extensions, web standards").
I tested the extension with TYPO3 versions **4.3**, **4.3.1** and **4.2.6**. I'm very happy about more compatibility notes, questions and suggestions, of course.

* [Kiwi Accordion in the TYPO3 repository](http://typo3.org/extensions/repository/view/kiwi_accordion/current/)
* [Kiwi Accordion 1.6.0](http://www.interaktionsdesigner.de/wp-content/uploads/2010/02/T3X_kiwi_accordion-1_6_0.t3x)
* [Demo on paul-lunow.de](http://www.paul-lunow.de/kiwi-accordion "Paul's website")
Thanks for all the mails and the kind words! Happy folding.
