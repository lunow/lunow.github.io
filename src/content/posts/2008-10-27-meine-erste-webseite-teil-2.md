---
title: "My First Website, Part 2"
abstract: "The first part is done. We have learned the basics and have a little spot on the net where we can let off steam. Now it's time to make it prettier! We'll discover the basics of CSS, put images into our page and dare to take the first step with PHP. This will be fun!"
categories: "Tutorial"
redirect_from: "2008/10/27/meine-erste-webseite-teil-2/"
---

## Referencing files
When you build websites this is always a bit of a thing: every technology you use (CSS, HTML, PHP) has its own rules for addressing other files. There are **relative paths** and **absolute paths**.
**Relative paths** are relative to the file they are used in.
**Absolute paths** always start with http:// and can also point to files on other servers.

## Including an external CSS file
In the head of the page you can use the link tag to connect other files with the document and tell the browser to interpret them. We use it for our external stylesheet (the file **style.css**).

```html
<link rel="stylesheet" href="style.css" />
```

The attribute **href** holds the relative link to the file. To test whether it worked, we open the file **style.css** and add the first CSS rule:

```css
body {
  background-color:black;
  color:white;
}
```

Save it and reload index.php in the browser. If the background is black and the text is white, everything worked. If not, run the page through the [W3C validator](http://validator.w3.org/) to find out what's wrong.

## CSS basics
There are thick books about CSS. It's a very complex topic, so this section won't be nearly enough, but it will do for a first look and for the work ahead.
CSS files contain rules for displaying HTML elements. A rule always starts with the **selector**, which picks the element you want to style. There are three options here:

1. **A tag**, we used one in the example above: body
2. **A class**, we will use these very often. Marked with a leading dot (e.g. _.item_)
3. **An ID**, marked with a hash (e.g. _\#menu_)
You can give classes and IDs to any HTML element. Class names may appear as often as you like, but an ID only a single time!
After the selector comes the **declaration block**. Here you list any number of declarations in curly brackets (e.g. _color_ for the text colour or _background-color_ for the background colour). Selfhtml lists them, various blogs discuss them and I'll introduce one or two as we go along. I suggest we go for learning by doing here, because you can hardly describe them all.
What you should remember: **HTML is for marking up the content semantically, CSS is for displaying it**.

## Adding an image
There are two ways. Either directly in HTML with the [img tag](http://de.selfhtml.org/html/grafiken/einbinden.htm#allgemeines) (img = image), good for images that really are images. Or with CSS, for images that contain information. A graphical header is one of those. It should not only look nice but also tell visitors which page they are on. And visitors are not only the "normal" users, but also search engines and screen readers.
To offer these groups exactly the same information, we replace our first heading (h1), which contains the title of the page, with an image. This technique is called **image replacement**.
Couldn't be easier: to select the first heading, we give it a unique ID in the **HTML document**:

```html
<h1 id="title">Meine Webseite</h1>
```

Made a nice graphic? Then remember its size and put it into the folder **img/**. Now open the CSS file and add the following:

```css
#title {
  display:block;
  background:url(img/header.jpg) no-repeat left top;
  width:800px;
  height:75px;
  padding:0;
  margin:0;
  text-indent:-9999px;
}
```

What happened here? Let's go through it line by line:

* **display:block** tells the browser to display this element as a block. The alternative would be an inline element, but you can't give that any margins (for example).
* **background** sets a background file (url), relative to style.css - we also add a few more attributes that are explained wonderfully at [Selfhtml](http://de.selfhtml.org/css/eigenschaften/hintergrund.htm).
* **width** and **height** set the size of the block (doesn't work with inline elements)
* **padding** and **margin** are the inner and outer spacing of the block. We set them to zero. If you'd like some space around the content, feel free to play around a bit.
* **text-indent**: This is the trick behind _image replacement_. To make the text invisible for graphical interfaces (the browser, that is), the text indent is set to -9999px, which is guaranteed to be outside the visible area. That leaves us with just the image, while search engines and screen readers (which ignore this setting) still see the text.
That wasn't so hard, and it's red hot in web design. On to the next hot topic.

## PHP: PHP Hypertext Preprocessor
PHP has become a proper programming language by now, but it was originally developed as a toolbox - handy little helpers that make it easier to deal with the page. And that's exactly what we want to use it for.
The problem: if we created different pages, we would have to put a complete HTML document into every one of them. With head, body and footer. But if the page title changes or we want to include another stylesheet, we'd have to make changes on every page, and that is what we absolutely want to avoid. **Besides, we have learned that we don't want to write anything twice**!
The solution: we use the handy PHP tools. PHP scripts are put into the HTML between **<?** and **?\>**, so the PHP parser runs them before anything is sent to the browser.
A few easy steps to an interactive website:

1. Create a new file in the folder **content/**: **start.php**
2. Spot the dynamic part of the website and put it into a div container.
In my example that would be the second-level heading, the paragraph and the unordered list.
3. Cut out the dynamic part and put it into the new file **start.php**.
The page now has a container that looks something like this:

    <div class="content"></div>

And this is where our PHP script goes:

```php
<?
  $page = "content/start.php";
  if(is_file($page)) {
    include($page);
  }
  else {
    echo "Die Seite konnte leider nicht gefunden werden.";
  }
?>
```

Line by line again: first we create a new variable with the name **page**. In PHP, variables always start with a dollar sign.
Next the function **is\_file()** checks (if) whether the file named in the variable **$page** exists. If it does, it is included with the command **include()**.
If the file doesn't exist (else), the function **echo** prints a message.
Of course one important point is still missing: the dynamic part. There are two different ways to pass variables to PHP dynamically: **GET** and **POST**. We use the first one: a GET variable is simply written into the address of the website. A question mark separates it from the file name (**index.php**).
So we want a dynamic variable **page**. We extend the call of our page like this:

```
http://www.meine-domain.de/index.php?page=start
```

Looks familiar, doesn't it? To access this variable there is the global array **$\_GET**. It stores all the variables that appear in the URL. So the variable **$page** becomes:

```php
$page = "content/".$_GET["page"].".php";
```

We fix the folder and the file extension. Only the file name is dynamic, which makes our website more secure. We also check that the file exists before we include it. That protects us from various mean attacks by hackers.
Let's test whether it all works: create another file (e.g. **infos.php**) in the folder **content/**. Write any content into it and call the page with: _index.php?page=info_. If it works, you can start creating a file for every page you want to have on your website and link to it in the index file:

```html
<ul class="menu">
  <li><a href="index.php?page=start">Start</a></li>
  <li><a href="index.php?page=infos">Infos</a></li>
  ....usw.
</ul>
```

Done! No... what's missing? There is one crucial weak spot: if the page is called with **index.php**, so without any variable **page**, we get the text "_Die Seite konnte nicht gefunden werden_" (the page could not be found). That's not the idea, of course, because without it the users should end up on the home page.
What to do? We check whether the variable **$\_GET** is set. If it isn't, we give it a default value. Here's the code snippet. Your task is to put it in the right place in the PHP script.

```php
if(empty($_GET["page"])) {
  $_GET["page"] = "start";
}
```

## Congratulations!
You have programmed your very own first **mini CMS**, added a graphical header and built a search engine optimised page. Not bad for a start, is it?
Next up we'll deal with the page layout and even more CSS techniques. [Have fun carrying on with part 3](http://www.interaktionsdesigner.de/2008/11/07/meine-erste-webseite-teil-3/ "My First Website, Part 3").
