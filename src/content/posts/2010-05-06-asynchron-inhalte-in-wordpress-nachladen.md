---
title: "Loading Content Asynchronously in WordPress"
abstract: "Besides founding a new company that takes care of web development and media production ([Ape Unit GmbH Berlin](http://www.apeunit.com \"Web development and media production\")), I've had a lot to do with **WordPress**. A good reason to bring some life back into this blog. It's about the hot shit, of course: **Ajax**. With JavaScript enabled, a click on a post should **load the post dynamically** instead of linking to the single view. With **TYPO3** and TypoScript you build another **page object** for this and adjust the output, [I've already written about that](http://www.interaktionsdesigner.de/2008/12/12/typo3-seiten-dynamisch-nachladen-mit-jquery/ \"Ajax and TYPO3\"). But there is no TypoScript in WordPress. My first thought was to use a URL parameter to load an alternative template that only shows the content. But none of the tutorials were much help. The next approach was to request the whole page and use jQuery to output only the container with the content. I find that a bit inelegant, though. And then, after sleeping on it, came the saving and **very simple idea**."
categories: "Tutorial, WordPress"
redirect_from: "2010/05/06/asynchron-inhalte-in-wordpress-nachladen/"
---

## functions.php
With my eyes spoiled by [CakePHP](http://www.cakephp.org "My favourite framework"), I'd compare functions.php to a kind of **controller**. Every request goes through this file, where you can set variables and define functions that are then available in the views.
And that's the whole secret. If the server variable **HTTP\_X\_REQUESTED\_WITH** is set, it's an asynchronous request:

```php
if(isset($_SERVER['HTTP_X_REQUESTED_WITH'])) {
    $ajax = true;
}
else {
    $ajax = false;
}
```

## The views
In the theme's usual suspects, by which I mean _single.php_, _page.php_, _index.php_ and so on, you now have the variable **$ajax**. Until now I didn't find it very elegant that WordPress makes you include header, sidebar and footer in every single file, but now I like it. Because if an Ajax call should return **only the content**, you simply leave out the superfluous HTML scaffolding:

```
if(!$ajax) {
    get_header();
}
```

## Conclusion
**That was easy.** WordPress is a great system and I can hardly wait to finally see the new version 3.0 stable. How all the jQuery around it works is explained in the [TYPO3 post](http://www.interaktionsdesigner.de/2008/12/12/typo3-seiten-dynamisch-nachladen-mit-jquery/) mentioned above. Happy blogging!
