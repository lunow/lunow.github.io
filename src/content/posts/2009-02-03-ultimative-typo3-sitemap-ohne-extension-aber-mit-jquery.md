---
title: "Ultimate TYPO3 Sitemap Without an Extension but With jQuery!"
abstract: "TYPO3 gives you an **easy way to create a sitemap** for your project. You add a new content element to any page and pick the starting point. Done: there's your nested and not very pretty list. Now there are plenty of extensions that start from here to bring in a bit of interactivity. But why so complicated? If jQuery is included, all you need is one additional HTML element, a few lines of JavaScript and some CSS. Here comes a **tutorial** for an **interactive**, **multilingual sitemap** that stays usable without JavaScript and uses CSS sprites. Tested in Firefox, Safari, Internet Explorer 6 and 7\\. Works with any nested list, [with a dynamic demo](http://interaktionsdesigner.de/stuff/sitemap.php \"Sitemap demo\")."
categories: "jQuery, TYPO3"
redirect_from: "2009/02/03/ultimative-typo3-sitemap-ohne-extension-aber-mit-jquery/"
---

## The basics
Adding a sitemap to a page is of course the basic requirement. With the default settings TYPO3 creates a nested list, for example like this:
    
```html
<div class="csc-sitemap">
    <ul>
        <li>
            <a href="index.php?id=8">Oberseite</a>
            <ul>
                <li>
                    <a href="index.php?id=15">Ein Unterpunkt</a>
                    <ul>
                        <li><a href="index.php?id=342">Ein Unterunterpunkt</a></li>
                        <li><a href="index.php?id=598">Noch ein Unterunterpunkt</a></li>
                    </ul>
                </li>
            </ul>
        </li>
        <li><a href="index.php?id=345">Bla bla</a></li>
    </ul>

</div>
```

In "reality" the list is of course much longer and has no line breaks. Never mind, Firebug shows it all nice and tidy.
For the interaction you have to remember: if an item has sub-items, there is a list **inside** the list element. The [demo](http://interaktionsdesigner.de/stuff/sitemap.php "Sitemap demo") creates a new list on every call.
The list is multilingual all by itself. To offer a button at the top that expands or collapses all items, you have to add a content element with the following source code:
    
```html
<a href='#' id='sitemap-toggleAll' class='open' style='display:none'>
    Alle
    <span class='open'>auf</span>
    <span class='close'>zu</span>
    klappen
</a>
```

Translated accordingly on the English page. The important parts are the span elements with the classes _open_ and _close_, which jQuery shows and hides at the right moment.
Speaking of hiding: the inline style **display:none;** is also very important, so that _visitors without JavaScript_ don't get a useless link.

## And now, finally, action!
I recommend creating a new JavaScript file and including it on the page in question. Inside the familiar function **jQuery(function($)** { /\* here! \*/ }); we start with the basics:
    
```javascript
var container = ".csc-sitemap";
var toggleAll = "#sitemap-toggleAll";

$(container+" ul li>ul").css({display:"none"});
```

First, two variables are defined. _container_ holds the selector for the element the sitemap lives in. Normally <div class="csc-sitemap"\>, but you never know.
The variable _toggleAll_ stores the selector for the link that expands or collapses all items.
Then all lists that are inside a list element get hidden.
That was the easy, tidy part. Now on to the icons for expanding and collapsing single page elements. A page can be _expanded_, _collapsed_ or have _no further subpages_. In that last case, a click on the icon should load the page.
So **all list elements** have to be examined. The function _each()_ handles the elements one after the other. Don't be scared, it's easier than it looks.
    
```javascript
$(container+" ul li").each(function() {
    if($("ul", this).length > 0) {
        $(this).prepend("<a href='#' class='folder closed'>auf</a>").find(".folder").click(function() {
            if($(this).is(".closed")) {
                //Submenü aufklappen
                $(this).text("zu ").removeClass("closed").addClass("opend").parents("li").find(">ul").slideDown();
            }
            else {
                //Submenü zuklappen
                $(this).text("auf").removeClass("opend").addClass("closed").parent("li").find(">ul").slideUp();
            }
            return false;
        });
    }
    else {
        $(this).prepend("<a href='#' class='page'>seite</a>").find(".page").click(function() {
            window.location = $(this).next().attr("href");
        });
    }
});
```

Nice, isn't it? But what happened?
**Step by step:** First we check whether there is a list inside the list element: _if($("ul", this).length \> 0)_.
If so, a new link is inserted at the beginning of the element: _$(this).prepend("<a href='\#' class='folder closed'\>auf</a\>")_.
Then the new link is selected _find(".folder")_ and an action is defined that runs on click _click(function()_.
The keyword **this** no longer refers to the list element now, but to the clicked link. Here we check whether the page is closed, meaning it has the class "closed" _if($(this).is(".closed"))_.
The link text is changed from "auf" (open) to "zu" (close), so you can see right away that something happened (before the text gets hidden with CSS). _$(this).text("zu")_, then the class "_closed_" is removed and "_opend_" is added instead _.removeClass("closed").addClass("opend")_.
Then it gets fun: **this** still refers to the clicked link. So we move to the surrounding element, look for the list directly inside it and show it: _parents("li").find("\>ul").slideDown();_
Wow, and all that in a few lines! Collapsing is exactly the opposite, that should be clear.
Finally, _return:false_ cancels the default behaviour of the browser.
If the list element doesn't contain another list (**this** now refers to the list element again), a different link is added, selected and given an event handler: _$(this).prepend("<a href='\#' class='page'\>seite</a\>").find(".page").click(function()_. The function that follows is simple. It assigns the address of the next link _$(this).next().attr("href")_ to the address bar of the browser _window.location_.
That was the sitemap itself. What's missing is the **ToggleAll** button above the list.
    
```javascript
$(toggleAll).show().find("span.close").hide().end().click(function() {
    if($(this).is(".open")) {
        $(container+" ul li a.folder").removeClass("closed").addClass("opend")
        $(container+" ul li ul").show();
        $(this).removeClass("open").addClass("close").find("span.open").hide().end().find("span.close").show();
    }
    else {
        $(container+" ul li a.folder").removeClass("opend").addClass("closed");
        $(container+" ul li ul").hide();
        $(this).removeClass("close").addClass("open").find("span.close").hide().end().find("span.open").show();
    }
    return false;
});
```

Just this one block, then you've made it. _Don't give up_!
The variable **toggleAll** stores the **ID of the link**. Since it was hidden with an inline style, it has to be shown again first _$(toggleAll).show()_.
Because the list is closed on a fresh load, the text in the element has to be adjusted _find("span.close").hide().end()_. The function _find()_ narrowed down the element stack. To get back to the original one (that is, the complete link element and not only the _span_ with the class _close_), the function _end()_ is called.
After that the whole link gets an event handler, and a function is defined for it _click(function()_.
_if($(this).is(".open"))_ can almost be read and understood as a sentence if you leave out all the special characters.
So the list is expanded, which means the links in front of the lists have to change (open the little folder icons) _$(container+" ul li a.folder").removeClass("closed").addClass("opend");_
And if the icon has already changed, all the lists have to be shown too _$(container+" ul li ul").show();_
Last, the link itself (toggleAll) is changed _$(this)_.
The class **open** is swapped for **close**, so that something happens on the next click _removeClass("open").addClass("close")_.
Then the right span elements are found and hidden or shown, so that the label is correct _find("span.open").hide().end().find("span.close").show()_.
**Done!** The if branch is closed, and the else statement does the same thing the other way round.

## Improvements
A few days have passed now, and of course there are some things that could be improved or that should be mentioned for the sake of completeness:

* Instead of the function _is(".open")_ you could also use _hasClass("open")_. The latter only checks for a certain class (that's why there is no dot in front of the class name). The function _is()_ can do a lot more, for example test what kind of element it is _is("div")_ or even _is(":visible")_.
* If you didn't need the classes to style the elements, it would be more elegant to store the attributes with the jQuery function _data()_. _$("\#toggleAll").data("status", "open")_ binds the variable **status** to the element. With _$("\#toggleAll").data("status")_ you get the status back.
* Since **jQuery 1.3** there is the function _closest()_. It finds the next element as seen from the selected one. _$(this).parents("li").find("\>ul")_ could then look like this: _$(this).closest("ul")_.
Any more suggestions?
