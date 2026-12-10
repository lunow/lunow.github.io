---
title: "My jQuery Plugin: Clickbox!"
abstract: "In my [first post](http://www.interaktionsdesigner.de/2008/04/03/mehr-klickflache/) I already wrote about making the clickable area of elements bigger. The goal is to make visually highlighted boxes clickable as a whole. Inspired by the [WebDesignerWall](http://www.webdesignerwall.com/tutorials/jquery-tutorials-for-designers/), I extended the function a bit and packed it into a handy plugin: the **Clickbox!**"
categories: "jQuery"
redirect_from: "2008/04/22/mein-jquery-plugin-clickbox/"
---

## How it works

Once you've included jQuery and the Clickbox plugin, you assign the elements as usual:

```javascript
$(document).ready(function() {
	$("div.news").clickbox();
});
```

Now, on mouse contact, the plugin looks for the first link in the div container and sends it to the browser on click.  
**On top of that**, the element gets the class "hover" on mouseover. You can change that class, too:

```javascript
$(document).ready(function() {
	$("div.news").clickbox({hoverClass: "mo"});
});
```

But the plugin has a few more extras:

## First: several links

A div container can hold several links and still(!) the whole area should be clickable. On my site, for example, the boxes with new posts on the home page. But if you've already read the post, you should be able to go straight to the comments. The click target makes this possible, it gets passed along when the jQuery function is called.

```javascript
$(this).bind("click", function(event) {
	tar = $(event.target);
	[...]
```

**tar** holds the clicked element. Then we check whether it's a link:

```javascript
$link = tar.is('a') ? $(tar).attr("href") : firstLink;
```

## Second: undefined

There was an ugly redirect to "undefined" if there was no link in the container. That's why the plugin now looks for a link first and stores it in the variable **firstLink** before redirecting, and if in doubt it does nothing. No mouseover effects either!

## Third: table rows

The plugin works great with tables and gives you simple ways to style them:

```javascript
$(document).ready(function() {
	$("table.downloads tr").clickbox();
});
```

This turns every row into a Clickbox. A bit of CSS to make it pretty, and your download list is done!

```css
table.downloads tr td {
	background:white;
	color:black;	
	cursor:pointer;
}
table.downloads tr.hover td {
	background:yellow;
}
```

## Demo & downloads

You can find the Clickbox in all its clickability on the [demo page](http://www.interaktionsdesigner.de/demo/clickbox/).
  
  
And to [download](http://www.interaktionsdesigner.de/demo/clickbox/jquery.clickbox.js) as a direct link, of course. 

Questions and suggestions are very welcome.
