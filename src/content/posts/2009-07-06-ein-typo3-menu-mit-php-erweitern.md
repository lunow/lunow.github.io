---
title: "Extending a TYPO3 Menu with PHP"
abstract: "As [you have all probably read already](http://twitter.com/paul_lunow/status/2497087195 \"Paul Lunow tweets\"), my latest extension can **extend** the **TYPO3 main menu** with any items you like. I needed this because records of the new extension should be reachable through the main menu. Now that's a really nice task again, and thanks to the genius of **TypoScript** it's easily done, too. _And this is how it works._"
categories: "TYPO3"
redirect_from: "2009/07/06/ein-typo3-menu-mit-php-erweitern/"
---

It starts with a completely **normal menu**.

```javascript
MENU = HMENU
MENU {
    special = directory
    special.value = 1
    noBlur = 1

    1 = TMENU
    1.NO = 1
    1.NO.wrapItemAndSub = <li>|</li>
    1.NO.ATagParams = class="first" |*| class="" |*| class="last"

    1.ACT = 1
    1.ACT < .1.NO
    1.ACT.wrapItemAndSub = <li class="activ">|</li>
    1.ACT.ATagParams = class="first activ" |*| class="activ" |*| class="activ last"

    1.wrap = <ul>|</ul>

    2 < .1
}
```

This TypoScript generates a nested menu. The links and the Li tags around them also get a few classes to make them easier to style.
Once that works, we come to the exciting part. The **StdWrap** property loads a **PHP script**, which can be anywhere in the project. For example in the folder _fileadmin_.

```
page.10.marks.MENU.1.NO.stdWrap.outerWrap
page.10.marks.MENU.1.NO.stdWrap.outerWrap {
    cObject = PHP_SCRIPT
    cObject.file = fileadmin/script_mainmenu.php
}
```

The script inserts a submenu, that's why I use **outerWrap**. If you only want to edit the link text, **innerWrap** will do. Now **a valid value** has to come out of the PHP script, one that wraps the current entry.

```
$content = "Hallo Menüpunkt: |";
```

The script's return value has to be in the variable _$content_ so that it can be processed further. The script is included directly with _include_, so a lot of data is available. A small, handy selection:

* **t3lib\_div::\_GP($key)** to react to parameters.
* **$this-\>data** contains the complete database row of the page whose menu item is being rendered.
* **$GLOBALS** with all the usual values, e.g. **$GLOBALS\['TYPO3\_DB'\]** to access the database.

In my case, something should only happen for **one particular page ID**. Let's say it's **ID 123**. Then the script looks roughly like this:

```php
if($this->data['uid'] == 123) {
    $content = '|<ul><li>Weiter...</li></ul>';
}
else {
    $content = '|';
}
```

**Tip 1**
That's how you can extend the menu any way you like with a PHP script. You can also pass variables directly to your script, simply by adding more parameters to the **cObject**:

```
page.10.marks.MENU.1.NO.stdWrap.outerWrap.cObject.hallo = Welt
```

In the script you'll then find them in the variable _$conf_.
**Tip 2**
If you don't want the script to end up in the cache (which it does by default), you have to say so:

```
$GLOBALS['TSFE']->set_no_cache();
```

Forget this line and it can get quite confusing when you react to user input.
That's it! Hope it helps somebody.
