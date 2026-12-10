---
title: "Loading TYPO3 Pages Dynamically with jQuery"
abstract: "Here comes a wonderful Ajax effect: when you click a menu item, the content gently fades out, the new page is loaded from the server asynchronously and gently fades back in for the user. Wonderful, isn't it? None of this is a problem with **TYPO3** and **jQuery**. And all with on-board tools, without a single plugin. There is a demo on my private website at [Paul-Lunow.de](http://www.paul-lunow.de \"Lunow\"), and the detailed instructions are here in the blog."
categories: "jQuery, Tutorial, TYPO3"
redirect_from: "2008/12/12/typo3-seiten-dynamisch-nachladen-mit-jquery/"
---

## Preparing TYPO3
I already covered the technique in the post about the [automatic info window for TYPO3](http://www.interaktionsdesigner.de/2008/10/30/ein-automatisches-infofenster-mit-typo3-und-jquery/): we create a new page type with TypoScript, so that a request returns only the content.

```
nurinhalt = PAGE
nurinhalt {
  typeNum = 101
}
```

The new page is called **nurinhalt** (content only) and gets the number **101**. Just make sure you don't assign the same number twice!

```
nurinhalt.10 < page.10
```

This statement copies the content from the normal page into the new object.

```
nurinhalt.10.template.file = fileadmin/template/index-nurinhalt.html
```

Now we assign a new template to the page. You can play around a bit here and add some extras if you like, it's a perfectly normal template.
My version is only one line long:

```
###INHALT###
```

The content is all I want.
Once the TypoScript is saved, the new template created and the cache cleared, you should test the output: _www.meine-typo3.de/praesenz/index.php?type=101_. Does it work? Good.
There is one little thing, though: the page comes wrapped in the complete HTML skeleton. Luckily we can stop that:

```php
nurinhalt.config {
   #entfernt diverse header angaben
   disableAllHeaderCode = 1 

   #standard doctype deaktivieren
   disableCharsetHeader = 1

   #entfern die HTML Kommentare
   disablePrefixComment = 1
}
```

## Preparing the JavaScript
Back to the "real" front end. We have to include jQuery, and I recommend a file called **actions.js** for the script we are about to write. This happens in the default page type again (which is always _page_ for me).

```javascript
$(document).ready(function() {
	alert("Hallo!");
});
```

Reload the page. If we are greeted with a (cheerful) _Hallo!_, it worked and we replace the **alert** with our script.
In the first step we have to catch the click on a menu item and keep the new page from loading:

```javascript
$("#menu a").click(function() {
  url = $(this).attr("href");
  alert("Geklickt auf "+url);
  return false;
});
```

Three things happen when you click a link in the object with the ID _menu_:
The variable **url** gets the **href** attribute of the link, for later use (e.g. _index.php?id=123_).
**alert** checks whether it worked.
**return false;** keeps the browser from loading the page. Does it work?
Good! Then let's load the content from the server. For that we create a new function that expects a URL and loads it.

```javascript
$(document).ready(function() {
	//Zeug von oben...
});

function getContent(url) {
	//Hier kommt der Ajaxaufruf
}
```

The new function _getContent()_ replaces the alert statement from the previous step. The complete call then looks like this:

```javascript
$(document).ready(function() {
  $("#menu a").click(function() {
    url = $(this).attr("href");
    getContent(url);
    return false;
  });
});
```

On to the **Ajax**. It's just as easy:

```javascript
$.ajax({
	//erweitere aufzurufenden Link
	url: url+"&type=101",
	dataType: "html",
	//wenn es geklappt hat
	success: function(html) {
		//Inhalt reinschreiben und anzeigen
		$("#content")
			.css("display", "none")
			.html(html)
			.fadeIn();
	}
});
```

Now that looks a bit more professional again. We append _&type=101_ to the **url** we passed in, to get only the content out of TYPO3. The property **dataType** says that we expect an HTML page in return.
If that worked, the element with the ID _content_ is selected. Then comes the brilliant chain of functions:
- The element is **hidden** (hide() would work too)
- The element gets **new content** (which we have just loaded)
- And it **fades in**!
**Done!** What an experience for the user. And without JavaScript, the page still works as usual.
_Ummm... not quite?_ Then let's hunt for the bug: the most important place to start is of course [Firebug](http://www.interaktionsdesigner.de/2008/09/08/nichts-geht-mehr-ohne-firebug/). Activate the console and you can watch all the asynchronous data traffic. Maybe a URL is called that doesn't exist, or the server doesn't understand the request. Then you have to improve your Ajax request. You can find more information on the [official jQuery website](http://docs.jquery.com/Ajax) (and on dozens of [others](http://www.google.de/search?hl=de&q=jquery+ajax)).

## Improvement 1: Gentle fade-out
So that the old content doesn't simply vanish, we use a jQuery callback function: _ajaxStart_.

```javascript
$("#content").ajaxStart(function() {
	$(this).fadeOut(function() {
		$(this).addClass("loading");
	});
});
```

This function is called when an Ajax request starts. It fades out the content and adds the class **loading**, which is actually pointless because the element is hidden (but for the sake of completeness).

## Improvement 2: Bookmarks and back and forward buttons
The problem with dynamic loading is that the address bar doesn't change, so the browser doesn't notice that a new page was loaded. You can't link to a particular page either.
We have to change that! We use **anchors** for this, they are separated from the URL by a hash sign. The JavaScript object **location.hash** lets us write and read them.
Writing first: we add a line to the **success function** of the Ajax call.

```
location.hash = url;
```

This gives us the following address after new content was loaded:
_www.meine-typo3.de/praesenz/index.php?id=123\#index.php?id=321_
And we have to read it again when the page loads:

```
if(location.hash) {
	x = location.hash;
	getContent(x.slice(1));
}
```

If there is an anchor, it is assigned to the variable **x**. Then we call the function _getContent_ that we prepared earlier, and the content gets loaded!
The function _slice(1)_ cuts off the first character (or rather, cuts out everything else), because the hash sign would confuse our script.

## Improvement 3: Using RealURL
Yes, that's possible too, and it makes the page even nicer. The first step is to make the new page type reachable via **RealURL**. I'm thinking of something like
_www.meine-typo3.de/praesenz/start/ajax.html_
With **version 2.5** it is (finally) child's play: just add a few lines to the file **localconf.php**.

```php
$TYPO3_CONF_VARS['EXTCONF']['realurl']['_DEFAULT'] = array(
	'pagePath' => array (
		'type' => 'user',
		'userFunc' => 'EXT:realurl/class.tx_realurl_advanced.php:&tx_realurl_advanced->main',
		'spaceCharacter' => '-',
		'expireDays' => 3,
		'rootpage_id' => '1',
	),
	'fileName' => array (
		'defaultToHTMLsuffixOnPrev' => 1,
		'index' => array(
			'ajax.html' => array(
				'keyValues' => array ('type' => 101)
			),
		),
	),
);
```

Then there are a few things to change in the JavaScript. And because I'm slowly getting tired of writing, here comes the **complete script** with a few explanatory comments.

```javascript
$(document).ready(function() {
	//Auf den ggf. übermittelten Anker reagieren
	if(location.hash) {
		x = location.hash;
		getContent(x.slice(1)+".html");
	}

	//Links per Ajax nachladen
	//$("a:not([href^='http://'])").click(function() {
	$("#menu a").click(function() {
		url = $(this).attr("href");
		getContent(url);
		$(this).blur();
		return false;
	});

	//Informieren das etwas passiert
	$("#content").ajaxStart(function() {
		$(this).fadeOut(function() {
			$(this)
				.text("")
				.addClass("loading")
				.fadeIn();
		});
	});

});

/*
 *	Holt den Inhalt vom Server
 */
function getContent(url) {
	$.ajax({
	//erweitere aufzurufenden Link
	url: url.replace(/.html/, "/ajax.html"),
	//wenn es geklappt hat
	success: function(html) {
		//Inhalt reinschreiben und anzeigen
		$("#content")
			.removeClass("loading")
			.css("display", "none")
			.html(html)
			.fadeIn();
		//Adresszeile aktualisieren
		location.hash = url.replace(/.html/, "");
	}
	});
}
```

## Conclusion
Once again, **jQuery** and **TYPO3** offer everything you could wish for. There is a [working demo](http://www.paul-lunow.de "Lunow") on my website.
If you have suggestions for improvement, I'd love it if you write me.
Until then, happy coding!
