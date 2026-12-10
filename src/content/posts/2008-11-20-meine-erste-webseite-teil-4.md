---
title: "My First Website, Part 4"
abstract: "Now there's a real website on the net, it has a main menu and you can tell the whole world what you think. Congratulations! You belong to the roughly 3% of \"creators\", i.e. people who provide content on the internet. But pure content isn't everything. The page should get better, and the visitors should get something for their visit. So this post is all about how to make a page better. There are a few **tips and tricks** and guides that have proven themselves in everyday \"net life\"."
categories: "Tutorial"
redirect_from: "2008/11/20/meine-erste-webseite-teil-4/"
---

## My new friend Firebug
Firebug is an extension for our favourite browser: Firefox. It lets you inspect a page, explore the source code and see the CSS rules that apply. You can also disable rules, change them or add new ones (and a lot more, but I can't describe it all here).
So: [install Firebug](https://addons.mozilla.org/de/firefox/addon/1843)! Then you'll have a little icon at the bottom right of the browser's status bar. Click it and the window opens.
The most useful tool in here is called **Untersuchen** (inspect). Click on it and then on an element in the web page, and it shows you the element, its path and, on the right-hand side, the CSS rules that go with it. A very handy tool to see how other people pulled something off.
It's definitely worth playing around with this thing. It's the perfect tool for learning a lot and trying things out.

## Faking static pages
A great program for building websites is **mod\_rewrite**. It's a module for the Apache web server, and it lets you change the addresses of a page. Right now you reach the contact page, for example, at the following address:

```
http://www.domain.de/index.php?page=kontakt
```

But it would be much nicer if it looked like this:

```
http://www.domain.de/kontakt/
```

right? And that's exactly what **mod\_rewrite** is for. We turn dynamic URLs into static ones. To do that, we have to create a new file in the _root directory_ (where index.php is). The new file is called **.htaccess**. Note the leading dot, it means the file is hidden. You may have to tell your FTP program to show hidden files.
Once that's done, open the new file and copy these lines into it.

```
RewriteEngine on
RewriteRule ^([a-z0-9_-]*)/?$ index.php?page=$1
```

Here's what happens: the first line switches the module on. After that you can add as many rules as you need.
Rules always start with **RewriteRule**, then a regular expression that is applied to the requested address, and a result that gets displayed. So if you want to turn _hallo_ into _hello_, all you need is **RewriteRule hallo hello**.
But of course we won't make it that easy for ourselves! The rule above passes all requests on to _index.php_. You can support subpages too:

```
RewriteRule ^([a-z0-9_-]*)/([a-z0-9_-]*)/?$ index.php?page=$1&subpage=$2
```

This writes the first part into the variable **page** and the second into **subpage**. Search Google for tutorials and information and you'll find plenty.
To check what is passed to PHP, you can print the _global array GET_:

```php
<?
  echo "<pre>", print_r($_GET), "</pre>";
?>
```

The result should look something like this:

```javascript
Array
(
    [page] => fotos2
    [subpage] => bla
)
1
```

Depending on what you requested.

## Defining an absolute path
If you have included an external CSS file or images, you will notice that they stop working once URL rewriting is active. That's because the HTML page now "thinks" we are in a folder on the web server (http://www.domain.de/fotos/ looks as if "fotos" were a folder).
To prevent that, we have to use an **absolute path** for all resources that are included from external sources. It always starts with **http://** and should be defined only once, right at the beginning of _index.php_:

```php
<?
  define("PFAD", "http://www.domain.de/");
?>
```

With this PHP command we define a **constant PFAD** (path) that is now available everywhere. It's important to remember whether you write a slash at the end or not ;)
Now go through the page and find all links and external resources. Here are two examples:

```html
<link rel="stylesheet" href="style.css">
<a href="index.php?page=kontakt">Kontakt</a>
```

Both elements are included **relatively** (they don't start with http://). To print the **constant PFAD** we use the **PHP short syntax**. It starts with the familiar PHP tag <?, followed by an equals sign =, the name of the constant and a closing tag.

```php
<link rel="stylesheet" href="<?=PFAD?>style.css">
<a href="<?=PFAD?>kontakt">Kontakt</a>
```

This simply prints the address we entered above in the right place, and just like that all links are **absolute**. To test whether it works, make the change and look at the source code of the page. Note the changed address of the link as well (just _kontakt_ now - cool, isn't it?).
_Why not just write the domain everywhere?_ In the first parts we learned **not to write anything twice**. If it says http://www.domain.de everywhere, and then you realise that you were supposed to replace domain.de with your own address, you'll be annoyed about hundreds of places you have to change. Same thing when you get a new domain.
So it's much better to make the change once, in the first line of your _index.php_, and it's done for the whole website.
So don't forget: put this short syntax in front of all your links!

## Highlighting the current page
We have our mini CMS, which means that it's really always the same page that gets called, and only new content is included dynamically. Still, we have to tell our dear visitors which page they are on right now.
For that we use the PHP short syntax again and check for every link whether it was called. If it was, we add a class "**aktiv**" (active) to the link, and with that class you can format the link in CSS.

```php
<a href="<?=PFAD?>kontakt" class="<?=$_GET["page"]=="kontakt" ? "aktiv" : ""?>">Kontakt</a>
```

So, that does look fairly complicated, but you get used to it. From the beginning:
**<?=** is the opening short syntax for a PHP command.
**$\_GET\["page"\]** is the variable we specified in the URL rewriting. It contains the name of the current page.
**==** is a comparison operator. It links two values and returns true if both values are equal (that's a science in itself).
**"kontakt"** is the current link and the value the variable is compared with.
**?** "asks" whether the expression before it is true. If so, the next expression is returned:
**"aktiv"** is the value that is returned if the variable contains kontakt.
**:** marks the alternative part, i.e. when the expression is not true.
**""** is simply an empty expression, because if the page isn't the one being called, the link doesn't get a class.
**?\>** ends the PHP command again.
Then another rule in the CSS file defines what the active link looks like.

```css
a.aktiv {
  font-weight:bold;
  font-size:20px;
}
```

So in this example, bold and absolutely huge.

## Counting visitors
As a webmaster you want to know how many people are hanging around on your page. For that I recommend [Google Analytics](http://www.google.com/analytics/de-DE/). Rumour has it that using Google Analytics improves a page's ranking, but be that as it may, it's a really good program with many interesting possibilities.
**The first step** is to create a Google account and activate it for Google Analytics (with the data kraken this is all easier than it sounds).
**Once that's done**, you have to create a new website profile with your own domain (just follow the instructions).
**Finally** you get a JavaScript code that you put into your page, right before the closing body tag.
**Done!** Google needs a few hours to index the pages, but then the counting starts.
The GA help is well made and offers lots and lots of information. If you have a few minutes, you really should have a look.
_That's it for today._ Have fun trying things out and optimising your website! If anything is missing, write me, and maybe it'll be covered in the next episode :)
