---
title: "A Nice Addition to Any Menu with jQuery"
abstract: "There's hardly a menu left that doesn't use a **mouseover state** to tell users where they are. So far, so good. Usually it goes like this: the user clicks the menu item, the mouseover state disappears, the page disappears, the page builds up again and the menu item just clicked is permanently highlighted. Perfectly normal. But: with a bit of jQuery you can **lock the mouseover state on click**. It looks good and almost feels as if the page were loaded dynamically. You can see this effect here in the main menu, for example, or on the website of [Isabel von Roon](http://www.freies-herz.de \"Isabel von Roon\"). How to build in the effect, what **find()**, **filter()** and **siblings()** mean and how to highlight the active menu item is what this post is about."
categories: "jQuery"
redirect_from: "2009/07/27/nette-erweiterung-fur-jedes-menu-mit-jquery/"
---

## The HTML basis
The example above is too simple, so let's make it a bit more complicated, with a nested menu.

```html
<div id="menu">
<ul>
<li><a href="#">Punkt 1</a></li>
<li>
<a href="#">Punkt 2</a>
<ul>
<li><a href="#">Punkt 2.1</a></li>
<li><a href="#">Punkt 2.2</a></li>
<li><a href="#">Punkt 2.3</a></li>
</ul>
</li>
<li>
<a href="#">Punkt 3</a>
<ul>
<li><a href="#">Punkt 3.1</a></li>
<li><a href="#">Punkt 3.2</a></li>
<li><a href="#">Punkt 3.3</a></li>
<li><a href="#">Punkt 3.4</a></li>
</ul>
</li>
<li><a href="#">Punkt 4</a></li>
</ul>
</div>
```

It's clear how it should work: a click in the menu may only change that particular menu (the neighbours). If we simply removed the active class everywhere and assigned it to the clicked item, then a click in the submenu would make the item above lose its active class.
[Demo: see here what I mean](http://interaktionsdesigner.de/stuff/mainmenu.php "Paul's blog jQuery demo menu").

## Lovley jQuery
If you're now thinking of a complicated and lengthy script, you haven't worked with jQuery enough. Because all this needs just **one single line**:

```javascript
jQuery(function($) {
    $('#menu a').click(function() {
      $(this).blur().parents('li').siblings('li:has(.active)').find('a').removeClass('active').end().end().end().addClass('active');
      return false;
    });
});
```

Let's go through what happened here piece by piece:
**jQuery(function($) {})**
This function is called as soon as the DOM has finished loading. The jQuery framework is passed as a parameter and stored in the variable **$**. Written this way, you have less stress when a colleague gets the idea of including a second JavaScript framework (_Grrr..._)
**$('\#menu a').click(function() {})**
This statement selects all links in the element with the ID _menu_, and each of them gets an event handler: _click_.
Inside the function, the clicked link is in the variable _this_.
**$(this)**
This construct turns the clicked menu item into a jQuery object, and it's the only thing on the element stack.
**.blur()**
removes the dotted border around the link. Alternatively you could put **outline:none** in the CSS. Whatever you prefer.
**.parents('li')**
Now it gets exciting! This function selects all parent elements. With the restriction that they are of type _li_.
**.siblings('li:has(.active)')**
Siblings are the neighbours. This function only finds adjacent elements. So if you click a submenu, after **siblings()** the stack contains all the LI elements of _this_ list.
By passing a selector you can narrow down the neighbours right away. **li:has('.active')** stands for all LI elements that contain an object of class _.active_.
Alternatively you could use the function **filter()**. **siblings('li')** selects all neighbouring LI elements. Then **filter(':has('.active')')** checks whether they contain an active link. And that's exactly the difference between filter() and find():
**Filter()** _filters_ the elements in the stack. **Find()** _searches_ inside the elements in the stack. Logical, isn't it?
With **siblings('li:has(.active)')** we save ourselves one statement, and the stack contains all neighbouring elements with an active link. On we go.
**.find('a')**
Inside the LI element we now look for the active link and select it.
**.removeClass('active')**
Removes the class from the link. (Please remember not to put a dot in front of the class!)
**.end()**
The function **end()** undoes a change in the element stack. Each **end()** always refers to the _most recent change_.
So the first **end()** undoes the **find('a')**, and the stack again contains the LI elements with a (formerly) active link.
**.end()**
Next, the neighbours get thrown out of the stack. (_siblings_)
**.end()**
And now out with the parents as well and back to the child: **$(this)**. We're right back at the start of the selection, and there's just one function left:
**.addClass('active')**
This function assigns the right class to the clicked link, so that the whole game can start again with the next click.

## That's it!
In the example I also added a **return false;**. This statement stops the browser from doing its default thing (for links, opening the page you clicked). In a real environment you must not have that in there, of course.
I hope you could take something away from this post. I'm happy to cover more jQuery **questions** and **sample solutions** on request. Just write me.
Happy chaining!
