---
title: "Menu Tutorial for jQuery"
abstract: "The USA has a new president, his team updated the [White House](http://www.whitehouse.gov/ \"The White House uses jQuery too\") website right away (found at [Designtagebuch](http://www.designtagebuch.de/whitehouse-gov-relaunch/)), and [jQuery version 1.3.1](http://blog.jquery.com/2009/01/21/jquery-131-released/ \"New jQuery version!\") is out. So it's about time to freshen up the Interaktionsdesigner with a few jQuery tutorials. The first one is about menus, or navigations. The JavaScript is unobtrusive and gives the user a better experience with a few simple tricks. Users without JavaScript are not left out. It's about the functions **hover** and **click** and a bit of **CSS3**. Questions are welcome, and so is jQuery on every website!"
categories: "jQuery, Tutorial"
redirect_from: "2009/01/24/menu-tutorial-fur-jquery/"
---

## Setting goals
Before you start an IT project, it always makes sense to be clear about what you want to achieve. And if you work with clients, you should put it in writing and keep talking about it until everybody knows what is meant at which point. Difficult, but you **have to try**!
In this tutorial we want to improve the navigation, _unobtrusively_ and in a way that works for _any_ project. Along the way you get to know the **basic functions of jQuery**.

## The HTML skeleton
It starts with a menu, of course. With various image replacement techniques, other CSS bells and whistles and even IE compatibility in mind, I'll use the following universal skeleton. You should be able to get it out of any CMS, be it **TYPO3**, **Typolight** or **Drupal**.

```html
<ul class="menu">
    <li>
        <a href="#punkt1" class="active"><span>Punkt 1</span></a>
    </li>
    <li>
        <a href="#punkt2"><span>Punkt 2</span></a>
    </li>
    <li>
        <a href="#punkt3">Punkt 3</a>
    </li>
    <li>
        <a href="#punkt4">Punkt 4</a>
        <span>Ein Hinweistext!</span>
    </li>
</ul>
```

If you look closely, you'll spot a few fundamental differences that bring out the best in jQuery.
This menu should work without any JavaScript before you start. The same HTML as a **TYPO3 template** could look like this:

```bash
<ul class="menu">
    ###MAINMENU###
</ul>
<div id="content">
    ###CONTENT###
</div>
```

## The jQuery skeleton
After including the framework (for testing, or if you don't have a current version at hand, feel free to get it from the almighty Google server: [http://ajax.googleapis.com/ajax/libs/jquery/1.3/jquery.min.js](http://ajax.googleapis.com/ajax/libs/jquery/1.3/jquery.min.js "jQuery from the Google server")) you need a cosy spot for your own script. Either in the head of the HTML document or in an external file.
We always start with a simple **Hallo Welt** (hello world).

```javascript
jQuery(function($) {
    alert("Hallo Welt!");
});
```

The function _jQuery()_ is called as soon as the DOM is loaded. As its parameter it gets an anonymous function, which is then run. That function is automatically passed the jQuery framework as its only parameter. You can then work with the dollar sign as usual. The great thing about this syntax - unlike _$(document).ready(function() {});_ - is that it gets along with other frameworks without any problems.
If you reload the page and no cheerful alert box greets you, you have to check whether all the JavaScript files are loaded. The quickest way is Firebug with the script module activated. There you check one by one whether all the scripts are present.

## More classes
With **:hover**, **:active**, **:focus** and **:link** there are already a few options for links, but when it comes to all those list items, the fun is over again (in IE6, for example). But not with jQuery! The function **hover** gives us exactly what we need.

```javascript
$(".menu li").hover(function() {
    $(this).addClass("hover");
}, function() {
    $(this).removeClass("hover");
});
```

The function expects two more functions as parameters. The first one runs when the mouse touches the element, the second when the pointer leaves it again.
The keyword **this** holds the element that just triggered the function. Pass it to jQuery with **$(this)** and all the usual functions are available again.

## CSS3 selectors for every browser
The hint text in the span should only be shown on mouseover. That's quickly and easily done with CSS.

```css
li>span {
    display:none;
}
li:hover>span {
    display:inline;
}
```

By now the seasoned Internet Explorer 6 "optimiser" is tearing his hair out, the champions of web standards are happy and the designer says: "but that should fade in gently".
And the clients all surf with the ancient, bad browser from the company network, and it's not even their fault.
The first problem is the **\>** character. The rule applies to all span elements that sit directly inside a list item. If you left it out, it would apply to all span elements anywhere inside a list item. Then items 1 and 2 would disappear too.
The solution is super simple! jQuery supports most of the CSS3 features and takes care all by itself that they work in every browser.

```javascript
$("li>span").hide();
```

Reliably hidden.
To make the hint text visible again, we extend the hover function. Most functions return a jQuery object again, which means you can simply chain them. For mouseover it looks like this, for example:

```javascript
$(this).addClass("hover").find(">span").show();
```

**$(this)** refers to the current element.
**addClass("hover")** adds a class.
**find("\>span")** looks for a span inside the current element. The \> character makes clear that it has to sit directly in the list item, so not the span inside the a element (that would be _li\>a\>span_).
**show()** shows the element. To show off a bit, or to please the designer, you could also use _fadeIn()_.
The mouseout function looks exactly the same, except for the last function.

## The active menu item
If your CMS gives a link the class _active_ when its page is shown, it's a nice effect to assign this class even before the page reloads:

```javascript
$(".menu a").click(function() {
    $(this).addClass("active");
});
```

Now there are two active menu items, and the clicked one also has an ugly outline.

```javascript
$(".menu a").click(function() {
    $(".menu a.active").removeClass("active");
    $(this).addClass("active").blur();
});
```

The first line (inside the click function) removes the class from the current menu item. Then the clicked item gets the class, and the function blur() removes the outline.

## Conclusion
That was a little glimpse into the jQuery universe. I actually wanted to write much more, but this already took longer than planned. So I'd better stop here. I look forward to your questions and recommend every web developer to spend some time with jQuery. It's fun, and the next tutorial is coming soon!
