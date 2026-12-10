---
title: "Drawing Attention to Content: Kiwi Teaser"
abstract: "May I introduce? My latest extension, the **Kiwi Teaser**. It makes it really easy to present existing content on a page. You create a teaser display and decide how many teasers it should show. The teasers are either **teaser records** (with title, content, image and link), **whole pages** or single **content elements**. Done! On the home page, the editor can now decide exactly which content the users should notice and in which order. You can get the extension from the [TYPO3 repository](http://typo3.org/extensions/repository/view/kiwi_teaser/current/ \"Kiwi Teaser in the TYPO3 repository\") or on [GitHub](http://github.com/kiwi-service/Kiwi-Teasers \"Kiwi Teaser on GitHub\") - so far it's live on our [company website](http://www.kiwi-service.de \"Kiwi Service\")."
categories: "Kiwi Teaser, TYPO3"
redirect_from: "2009/12/17/auf-inhalte-aufmerksam-machen-kiwi-teaser/"
---

## Why it exists
The obvious choice would of course be tt\_news. But first the editor tells me to hide the date, because there isn't any regular news. Next they want to change the order, and I say, just adjust the date to match the order. Sure, that works, but it's not exactly genius.
Besides, most of the teasers point to pages on the same website or to external links, or they're just a short note. Now there's a more elegant way.

## Content
You can present different kinds of content. The extension comes with its own records, which hold title, content, image and a link. But you can also tease pages or page content.

## Installation
Either you get the stable version from the repository or the latest, red-hot one from my first project on [GitHub](http://github.com/kiwi-service/Kiwi-Teasers "Kiwi Teaser on GitHub"). A great platform!
The rest of the installation is the same as always. By default, the Kiwi Teaser **includes jQuery in your project** to make a few cool extras possible.

## Configuration
TypoScript gives you lots of settings. All of them under **plugin.tx\_kiwiteaser\_pi1** in the template, of course - I won't write that down every time now. The TypoScript snippets shown are the default settings.

```
include.css.standard = 1
```

This instruction loads a minimal stylesheet, which makes sure that the boxes sit side by side with some space between them.

```
include.javascript.jquery = 1
```

Includes the current jQuery version. If you already have it in your project, you should definitely delete this property with **include.javascript.jquery \>** (you can prevent any include this way).

```
include.javascript.clickbox = 1
```

Brings my plugin Clickbox into the project, which makes **the complete teaser box clickable** and not just the little link. [There's more about Clickbox here](http://www.interaktionsdesigner.de/2008/04/22/mein-jquery-plugin-clickbox/ "Clickbox").

```
include.javascript.height = 1
```

Includes a script that makes sure **all teaser boxes have the same height**. Especially handy if you've set a border or a background colour.

```
template.file = EXT:kiwi_teaser/res/html/template.html
```

The path to the HTML template. You should definitely look at the default template and keep the class names, otherwise the scripts mentioned above get into trouble.

```
stdWrap
```

The stdWrap is a really lovely thing! It lets you **edit any content with TypoScript** before it's output. You can apply it to all fields: **title, image, link** and **content**. For example:

```
stdWrap.title.wrap = <b>|</b>
```

You can also set different options for different sources. Pages come from the table **pages**, page content from **tt\_content** and the default content from **tx\_kiwiteaser\_content**. Knowing that, you can control the output per table. So if you want the headings of pages in italics instead of bold, the following instruction is enough:

```
stdWrap.title.pages.wrap = <i>|</i>
```

This is especially important for **the link text**. You set it with the property **link.value**.

```
stdWrap.link.value = Mehr...
```

Before processing, the extension puts the generated or given value into the field **stdWrap.link.typolink.parameter**. You can still extend the typolink object, of course. If you want to open all teaser links in a new window, that's really easy:

```
stdWrap.link.typolink.target = _blank
```

## Mapping the content
To decide which data in a record is the title and which is, say, the content, there's a **mapping table in TypoScript**. In the default configuration, the subtitle of a page is used as the content. This setting does it:

```
tables.pages.content = subtitle
```

The key is the field in the teaser, and the value is the field in the target table. You can adjust that any way you need. If the property link is empty, the extension creates the link automatically, depending on the table.

## Template
Various markers are available in the template:

* **\#\#\#TITLE\#\#\#** A sample title
* **\#\#\#IMAGE\#\#\#** uplodas/media/picture.jpg
* **\#\#\#CONTENT\#\#\#** This depends on what you entered.
* **\#\#\#LINK\#\#\#** <a href="index.php?id=123"\>Mehr...</a\>
* **\#\#\#CLASS\#\#\#** teaser-first port1
**Image** contains the original content from the database, so ideally the path to the image. You still have to wrap it in an <img\> tag or process it further with JavaScript.
**Link** is a complete <a\> tag - generated with TypoScript.
**Class** is set automatically. Depending on the position of the teaser, it contains **first-teaser** or **last-teaser**. Every teaser also gets the class **portX**, where X stands for its current position. So you can target the second teaser like this:

    .tx-kiwiteaser-pi1 .port2 {
        font-size:200%;
    }

## Alpha
Today, on 17 December 2009, I finished the first version and started using it in my project. Next it will go into client projects and the editors will be let loose on it. I'm sure I'll build an extra feature or two along the way, **so expect several updates**. [To stay up to date, follow me on Twitter of course](http://twitter.com/paul_lunow/ "Der Interaktionsdesigner on Twitter").

## Outlook
The most important item on my list is **support for tt\_news**. Then you'll also be able to tease a nicely written news item. Of course it doesn't have to stop at tt\_news, **in principle it can contain any record you like**!
Beyond that, the plans are big of course, and so are the possibilities. I'm thinking of jQuery effects like fading content, integrating the [Kiwi Slider](http://www.interaktionsdesigner.de/category/kiwi-slider/ "The Kiwi Slider") or adapting the content dynamically.
**There's a lot more to come!**

## Conclusion
I don't want to program a second tt\_news, this really is just about teasing your own content and other people's. As comfortable and easy for the editors as possible.
I hope you can put the extension to good use - of course I'm happy about ideas, questions and suggestions, just write me. And if somebody wants to contribute on GitHub, consider yourself warmly invited.
And, very discreetly, let me mention my company - if you need the extension or something similar for your project, but can't or don't want to program it yourself, then the [Kiwi Service](http://www.kiwi-service.de "Kiwi Service") is a responsible and competent partner!
If you like this post and want to develop more solutions like this with us, believe in the internet and open source and are looking for a job in Berlin, then **apply to us**. [We're looking for new friends!](http://www.kiwi-service.de/jobs/ "Web developers wanted in Berlin")
_Thanks for reading, and happy teasing!_
