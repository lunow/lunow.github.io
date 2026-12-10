---
title: "My First Website, Part 3"
abstract: "You have your own web server or have found a little spot on the internet, and you've laid the first foundations for your page. The most important files are there and the mini CMS works as expected. You have some content in the folder content/ and can call it up. So let's get going with arranging the elements and taking a deeper look at CSS."
categories: "Tutorial"
redirect_from: "2008/11/07/meine-erste-webseite-teil-3/"
---

**A few links first:** the most important one is still [Selfhtml](http://de.selfhtml.org "SelfHTML"). For CSS, too, you'll find extensive tutorials, templates and a reference there. I also recommend [CSS4you](http://www.css4you.de/index.html "css4YOU"), where you'll find plenty of help.

## HTML
For now we'll settle for a very simple page layout. The classic:
This is the classic layout of a page. We start with a fixed width and a container that wraps around everything, so we can arrange the elements.
Before we really get going, one more hint: we don't want to write anything twice, and we want to write as little as possible! Always keep that in mind, so you don't make too much work for yourself and your page stays as efficient as possible. Why? The more efficiently we start, the less stress we have when changes come along later.
This is what the div containers look like (blue lines and their IDs):
**Your first task** is to apply these containers to your own page. So think about which areas belong where, and off you go!
Done? Very good. Then you should have something like this:

```php
<div id="wrap">

<!-- Kopfbereich -->
<div id="head">
  <h1>Paul Lunow</h1>
</div>

<!-- Inhaltsbereich -->
<div id="content">
  <p>Hallo, das ist meine <b>erste</b> Webseite!</p>
  <?
  $page = "content/start.php";
  if(is_file($page)) {
    include($page);
  }
  else {
    echo "Die Seite konnte leider nicht gefunden werden.";
  }
  ?>
</div>

<!-- Mein Hauptmenü -->
<div id="menu">
  <ul>
    <li><a href="index.php">Startseite</a></li>
    <li><a href="index.php">Fotos</a></li>
    <li><a href="index.php">Texte</a></li>
  </ul>
</div>

<!-- Fusszeile -->
<div id="footer">
  <a href="#">Kontakt</a> |
  <a href="#">Impressum</a>
</div>

</div>
```

What you notice right away is the order: it doesn't matter in our example. Ideally, at least. In the "real world" it does, mostly for the search engines. The higher up a keyword appears in the HTML document, the better the spiders rate it. But more on that later. Now we'll take care of the CSS, container by container.

## CSS
It's best to add every declaration one at a time and look at what happens. Put the editor and the browser side by side. With \[CMD\] + \[TAB\] (on the Mac) you can quickly switch back and forth between the windows without using the mouse. \[F5\] reloads the browser window. Let's go!
_First, the container around everything (Wrap)_. It holds all the elements together and gives the whole thing a width. Let's say 960 pixels. We position the container relative to the page. That way, absolutely positioned elements use it as their point of reference.
To check that it works, we give the wrap a border of one pixel, so we can see right away whether it did:

```css
#wrap {
  position:relative;
  width:960px;
  border:1px solid black;
}
```

_Next, the header of the page (Head)._ It is positioned absolutely, should span the full width and be 120 pixels high. **left** and **right** set the distance to the surrounding container. A grey background so we can see something. That results in the following CSS:

```css
#head {
  position:absolute;
  left:0;
  right:0;
  width:100%;
  height:120px;
  background:silver;
}
```

_Now the content._ At the moment it's still hidden by the header lying on top of it. So it needs some space at the top, and some space on the left to make room for the main menu. And to leave room for the footer too, the content gets some space at the bottom.

```css
#content {
  margin-top:130px;
  margin-left:200px;
  margin-bottom:25px;
}
```

_Now the main menu is still hanging sadly below the content._ We really have to change that. The menu is positioned absolutely, pinned to the left edge and moved down from the top so it doesn't disappear under the header. It also needs a certain width so it doesn't stick out into the content.

```css
#menu {
  position:absolute;
  top:130px;
  left:0;
  width:180px;
}
```

_And last but not least, the footer of the page._ It should always stick to the bottom edge and line up with the content. So let's go:

```css
#footer {
  position:absolute;
  bottom:0;
  left:200px;
  height:20px;
}
```

**Done!** That's all there is to arranging the elements. Easy, isn't it?

## A few tips
In case it doesn't work out right away:

* Make the element visible! Background colours and borders give you an idea of how the element behaves:

    border: 1px solid red;
    background:silver;

* Look at the source code in Firefox (\[CMD\] + \[U\]). If you find bold, red text, that's a sign that something is wrong there. Check the highlighted parts for correct quotation marks, attributes and opening and closing brackets.
* Run your page through the W3C validator. It tells you when something is wrong and also tries to explain what went wrong.

## Addressing elements efficiently
We try to keep everything as short and efficient as possible. In CSS above all, we have to keep that in mind. It's a good idea to split the file into two sections.
1\. Structure
That was the whole part above, which positions the individual elements on the page.
2\. Design
This section controls what the elements look like. Font, size, spacing, colours and so on.
To keep the different sections apart, and to still know later which declaration was meant for what, we have to comment everything, diligently and in detail. In CSS we put comments between /\* and \*/:

```php
/* Struktur */
#head { ... }
#content { ... }
```

CSS lets you write several selectors in a row. Say we want to make all links in the main menu black. You might get the idea of giving every link in the menu a class (e.g. <a href="\#" class="schwarz"\>) and styling that with CSS.
But wait! We didn't want to write anything twice, and we'd have to write this class="schwarz" (black) quite a few times. It's easier, and needs no change at all to the HTML source code, if we simply address all links in the menu container.

```css
/* Links im Container Menü schöner machen */
#menu a {
  color:black;
  text-decoration:none;
}
```

And that's how we'll carry on! When a new menu item comes along, we don't have to think about which class it needs to look exactly like all the others. Just by being in the menu, it already gets the right formatting.
That's worth thinking about.

## Conclusion
That's it for part three! You can now give your homepage a nice look, add images, set colours and so on. If you have certain ideas for the formatting, search Google and Selfhtml for the right declarations. I'm sure they exist.
The next chapter brings various tricks and knacks to make the page (even) better. [Have fun with the next chapter](http://www.interaktionsdesigner.de/2008/11/20/meine-erste-webseite-teil-4/ "My First Website, Part 4").
