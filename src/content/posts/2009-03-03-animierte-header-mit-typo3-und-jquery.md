---
title: "Animated Headers With TYPO3 and jQuery"
abstract: "Many beautiful websites show large, high-resolution pictures. Of course our designers want that too. And so that the esteemed visitor gets some variety and the pictures can match the content of the page, the **website is built with TYPO3** and the header pictures are maintained by the client in the **page properties** (Resources / Files). So far no problem, and implemented a thousand times before. But what if the editor selects **several pictures**? That's obvious: they cross-fade very gently on the page (fadeIn, fadeOut). And sure, we do that with **jQuery** and the brilliant **plugin [innerfade](http://medienfreunde.com/deutsch/weblog/aus_der_praxis.html?nid=162 \"Innerfade plugin for jQuery\")** by [medienfreunde](http://medienfreunde.com/ \"medienfreunde\"). You can see this technique in use on the website for the exhibition about [Audrey Hepburn](http://www.timeless-audrey.de \"Audrey Hepburn exhibition in Berlin\"), for example."
categories: "jQuery, TYPO3"
redirect_from: "2009/03/03/animierte-header-mit-typo3-und-jquery/"
---

## TYPO3 template
Once a page has been given several files via _page properties_ / _Resources_ / _Files_, switch to the **HTML template** and add **a new marker**. I'll call it **rubrikBild** (section picture), with the ID _head_.
    
```html
<div id="head">###rubrikBild###</div>
```

Next the marker is defined with TypoScript. It's of **type COA** and should consist of a list of pictures.
    
```javascript
rubrikBild = COA
rubrikBild {
    10 = IMAGE
    10.file {
        import = uploads/media/
        import.data = levelmedia : -1, slide
        import.listNum = 0
    }
    10.wrap = <li>|</li>
    
    wrap = <ul>|</ul>
}
```

The first object **10** is defined as a picture **= IMAGE**. **10.file** addresses a file. **import** states where it comes from, **import.data** controls the _inheritance to subpages_. That way the picture of the parent page is shown if the page has none of its own. **import.listNum** selects the first picture from the list. Finally the generated img tag is wrapped in a list element **10.wrap = <li\>|</li\>** and the complete object in a list **wrap = <ul\>|</ul\>**.
Hm. With this code there's only one single picture in a list. Definitely not enough for cross-fading. So this code **has to be replaced with a loop**. To do that, the selected files are written into a text and taken apart with the function [split](http://www.typo3.net/tsref/functions/split/ "Split in the TypoScript reference"). Then each element can be handled separately.
    
```
rubrikBild = COA
rubrikBild {
    10 = TEXT
    10.data = levelmedia:-1, slide
    10.split {
        token = ,
        cObjNum = 1
        1 {
            10 = IMAGE
            10.file.import.current = 1
            10.file.import = uploads/media/
            10.wrap = <li>|</li>
        }
    }
    
    wrap = <ul>|</ul>
}
```

Reading the file and the wraps are the same as in the example above, but now **all the selected files** are read!

## CSS
How the list looks depends on the page layout, of course. In any case you should use _position:absolute_ to stack all pictures on top of each other, so that _users without JavaScript_ don't get buried under a heap of pointless pictures.

## JavaScript
Now **a few lines of jQuery** and the feature is done! First the **innerfade plugin has to be included**. With **TypoScript** in the **root template** of course, either via _page.10.headerData_ or _page.includeJS_, a matter of taste I'd say.
Then you need a file for your own scripts. I like to call it _action.js_ (included AFTER the jQuery core and all required plugins). It contains a function that is called as soon as everything has finished loading:
    
```javascript
jQuery(function($) {
    // ... hier gehts los ...
});
```

First we have to check **whether there is more than one picture at all**:
    
```javascript
if($("#head ul li").length > 1) {
    // ...hier gehts weiter ...
}
```

If so, all that's left is to **activate the innerfade plugin**:
    
```javascript
$("#head ul").innerfade({
    speed: 2000,
    timeout: 4000,
    containerheight: '250px'
});
```

Note that the function _innerfade_ is applied to the **surrounding container**, that is to the _<ul\>_, and not to the single elements. If you forget, I mean leave out, the **containerheight** setting, it doesn't work in Internet Explorer. **Keep that in mind!** Even more settings are documented in the source code of _jquery.innerfade.js_.

## Done
Now enjoy the **happy faces of your clients** in the training session and watch lots of beautiful cross-fades on your own pages. As soon as our new website is published, it will serve as an example here. Please be patient a little longer. The exhibition website [timeless-audrey](http://www.timeless-audrey.de "Audrey Hepburn exhibition in Berlin") uses this technique.
PS: _A link tip:_ the Firefox extension [Wappalyzer](https://addons.mozilla.org/de/firefox/addon/10229 "Wappalyzer for Firefox") tells you at a glance which systems a website uses. Very handy! Thanks [t3n](http://t3n.yeebase.com/ "t3n").
