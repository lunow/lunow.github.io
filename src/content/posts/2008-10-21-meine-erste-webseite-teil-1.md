---
title: "My First Website, Part 1"
abstract: "Everybody needs a website these days, and many people feel that what we (web workers) do every day is some kind of incredible black magic. It may look complicated, but it isn't! At first there seems to be no end to it, but I believe that with a good start it becomes quite easy. And that start is exactly what I want to give you here. I don't claim to be complete or to teach endless background knowledge. Somebody who has never made a page should get the chance to build their first one with modern technologies. Along the way, dear reader, you should start to enjoy these new technologies, question certain techniques and research further on your own. We will use HTML, CSS, JavaScript and PHP, do as little work as possible and learn as much as we can. Have fun!"
categories: "Tutorial"
redirect_from: "2008/10/21/meine-erste-webseite-teil-1/"
---

## Preface
I want to describe a path that covers the aspects of modern web development. That's why I don't want to use an editor where you can cobble a page together like in Word, without understanding what you are doing. The path ahead is longer and has a few nasty spots, but at the end you'll have a website that meets all modern requirements, is ready for the future and uses cool technologies and effects.
After that you can create templates for systems like TYPO3 or WordPress and understand how websites work. So: don't despair. Grit your teeth, google, read and above all: try things out!

## Preparations

### Important websites
The first and most important source is [Selfhtml](http://de.selfhtml.org). Just have a look, and go there whenever a tag is unclear or you are searching for a function (set a bookmark now).
Next comes the [W3C validator](http://validator.w3.org/). It shows you when there are errors in your HTML structure. It only works with pages that are accessible on the internet, though. Mac users can turn to [Validator S.A.C.](http://www.interaktionsdesigner.de/2008/09/30/offline-validieren-mit-validator-sac/), which can check local pages too.

### Programs
To write the page we use an HTML editor. On the Mac I recommend [Smultron](http://tuppis.com/smultron/), on Windows I've had the best experience with [Weaverslave](http://www.weaverslave.ws/weaverslave.5.html) (both free).
Then we need an FTP program to put our data on the internet. For Mac users that's [Cyberduck](http://cyberduck.ch/), or, if you want to invest a little money, the top dog [Transmit](http://www.panic.com/transmit/). On Windows, [FileZilla](http://www.filezilla.de/) is there for you.
And logically, to look at the pages, a browser. Preferably [Firefox](http://www.mozilla-europe.org/de/firefox/).

### Web space
If you want to present yourself on the internet, you need web space. That's storage on the internet that you upload your files and images to.
If you don't want to show yourself to the world just yet, install a local web server on your computer. It lets you view web pages on your own machine. There are programs that do this for you and are quick to install. Mac users take [MAMP](http://www.mamp.info/de/index.php), the alternative for Windows is [XAMPP](http://www.apachefriends.org/de/xampp-windows.html) (stands for Windows=operating system, Apache=web server, M=Mysql=database and P=PHP=programming language).
Once your web space is available on the internet or the local web server is installed, you can reach your own page through the domain on the internet or locally at http://localhost/. When you've got that working, the worst is over.

## The basics
A website always consists of the same parts. For the first page we create the following files and folders:

* _index.php_ - Contains our home page and a few PHP scripts for loading other pages.
* _style.css_ - Stores the rules for styling the content
* _img_ - A folder for images
* _content_ - A folder for more content

### index.php
This is our home page. **Every web application** needs this file so the visitor gets served something. The first step is to open this file and insert the basic HTML skeleton:

```html
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
     "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<html>
	<head>
		<title></title>
		<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	</head>
	<body>
	</body>
</html>
```

It looks more complicated than it is, and it's always the same. It starts with the DOCTYPE, which tells the browser how to display the page.
Then comes the first tag of every page: **<html\>**. Tags are always enclosed in angle brackets and tell the browser what to expect next.
They end with a closing tag: **</html\>**. Or they are single-line tags, and then they have the slash before the closing bracket, e.g. the meta tag: <meta /\>.
On with the source code: now that the browser knows it's dealing with an HTML page (<html\>), the head of the page follows with more instructions for the browser (enclosed in <head\>...</head\>). This is where you find the **title tag**. Its content is displayed as the name of the window.
After the head comes the body of the page. Here you find all the content that is later shown on the page (<body\>...</body\>).
**Task 1: **Give your page a meaningful title and write this into the body: **Hallo Welt** (hello world). In programming languages you always start by printing "Hello World". Open your very first page in the browser and enjoy the friendly greeting!

## Theory stuff
Unfortunately we still have to talk about two theoretical but extremely important points. I'll try to keep it short.

### 1\. Semantics
By now a website is far more than just nicely designed content. Screen readers and search engines want to understand the page, it should show up on the PlayStation as well as on the iPhone and in Internet Explorer. That's why it's incredibly important to tell these programs what kind of data is being displayed.
For this purpose there is a whole range of HTML tags that help us and "tell" the interpreting programs what they are displaying right now. Whenever you write something on your page, you have to take care to wrap it correctly and semantically.

### 2\. Redundancy
Wikipedia says: _Redundancy basically describes a state of overlap or excess_. When you build websites, this means values and functions that are written down twice. We are lazy by nature and don't want to write too much. That's why this is (almost) always true:
Once we have written something, we have to reuse it again and again, and not write it a second and third time!
This is incredibly important and sometimes takes quite a lot of thinking, but it's worth it. You get a clear, small page that is easy to extend and maintain (which is absolutely what we want!).
So once again: beware of writing things down twice! If you notice that you keep writing the same thing, you really have to think about how to avoid it.
To get you ready for the next task, let me briefly introduce the most important tags for the content:

## HTML tags
As mentioned above, the tags tell the browser what it is displaying right now (semantics). Here's a short list of a few tags:

* _a_ - Describes a link
* _i_ - Displays text in italics
* _b_ - For highlighted (bold) text
* _h1_ - First-level headings, this goes down to _h6_
* _p_ - Describes a paragraph
* _ul_ - Unordered list (contains several list items)
* _li_ - A list item
* _div_ - Groups several elements together
Tags are always enclosed in angle brackets and consist of an opening tag and a closing one. In between is the text they mark up. There is a whole range of [other tags](http://de.selfhtml.org/html/referenz/elemente.htm) that we'll get to know in the course of this tutorial.
Here's a little example of how to use the ones above:

    <h1>Paul Lunow</h1>
    <p>Hallo, das ist meine <b>erste</b> Webseite!</p>
    <h2>Einleitung</h2>
    <p>Ich freue mich das ihr auf meiner Seite gelandet seit. Ich hoffe es macht Spaß. Folgende Dinge kann ich schon:</p>
    <ul>
      <li>Einen Webserver installieren</li>
      <li>Ein FTP Programm bedienen</li>
      <li>HTML Seiten erstellen</li>
    </ul>
    
    <div class="menu">
      <ul>
        <li><a href="index.php">Startseite</a></li>
        <li><a href="index.php">Fotos</a></li>
        <li><a href="index.php">Kontakt</a></li>
      </ul>
    </div>

This example goes into the body of the page and creates a first rough structure. You can clearly see the indentation of the elements, and you should always stick to it. It shows you at a glance which element belongs where.
One more important point (and then that's it for now): **attributes**. Attributes describe HTML tags in more detail. They consist of their name, an equals sign and a value in quotation marks (always!).
For a link, an attribute gives the target it points to: <a href="ZIEL DES VERWEISES"\> (link target). And we give the div container a class so we can address it later: <div class="KLASSENNAME"\> (class name). But don't worry, this too is easier than it looks at first.
So, on to **task 2**: replace the _Hallo Welt_ in the body of your page with the content you want to show (only the home page for now, and only the texts). Pay attention to correct semantics and keep things tidy in the text editor. No styling goes in here yet, just writing down and marking up the content.

## Conclusion and outlook
That's it for now. I know it was quite a lot, but it doesn't take long until it becomes second nature. So don't let it discourage you!
Next up we'll deal with CSS and the design of the page. We also want a few images, and we'll take the first steps with PHP! [On to part 2](http://www.interaktionsdesigner.de/2008/10/27/meine-erste-seite-teil-2/ "My First Website, Part 2").
_PS: Didn't understand a term? Google and Wikipedia are happy to help ;)_
