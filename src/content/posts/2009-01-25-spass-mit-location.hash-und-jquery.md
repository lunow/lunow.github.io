---
title: "Fun with location.hash and jQuery"
abstract: "On we go with **tutorials for jQuery**! [The first part](http://www.interaktionsdesigner.de/2009/01/24/menu-tutorial-fur-jquery/ \"A simple jQuery tutorial\") was supposed to deal with navigation, and then I noticed that it makes no sense to write only _one_ tutorial about it. Because as simple as a plain list of links may look, there is all the more to say about it. So there will be a whole series of tutorials! This time it's about the **location hash**. That's the part of the URL that is separated from the rest of the address by a hash sign (\\#). You know it from jump marks (links within a page), and together with the latest JavaScript technologies it's becoming more and more important."
categories: "jQuery, Tutorial"
redirect_from: "2009/01/25/spass-mit-location-hash-und-jquery/"
---

## HTML basics
First a quick look at it _without_ JavaScript. The browser interprets the simple hash of a URL, and the visible area of the page jumps to the element with that ID. Handy for headings, for example.

```html
<h1 id="wichtig">Es ist wichtig</h1>
<p>bla bla bla ...</p>
<h1 id="unten">Weiter unten</h1>
<p>noch mehr bla bla ...</p>
```

If you fill up the _bla bla_ with more text or make the browser window small enough, you can jump back and forth between the headings with an HTML menu:

```html
<a href="#wichtig">Zur wichtigen Überschrift</a>
<a href="#unten">Zur unteren Überschrift</a>
```

This becomes important and handy in combination with another page.

```html
<a href="zweite-seite.html#irgendwo">Gehe nach irgendwo</a>
```

## Together with jQuery
Now our **favourite framework** comes into play! Here the value of the hash is available as an attribute! I'm using the same HTML as in the [first tutorial](http://www.interaktionsdesigner.de/2009/01/24/menu-tutorial-fur-jquery/#htmlgrundgeruest "HTML skeleton from the first tutorial") (note the jump mark ;)).

```javascript
jQuery(function($) {
    $(".menu a").click(function() {
        alert($(this).attr("hash"));
        return false;
    });
});
```

This code shows you the hash value of every link. The _return false;_ prevents a new page from loading, should there be one in the link.
And what are you supposed to do with that? **Build Ajax applications!!** If every link has a meaningful hash value, you simply pass it on to a server-side script, which can do with it whatever is necessary. I prefer the following: it simply prints all the variables it was given.

```php
<?
    echo "<pre>", print_r($_REQUEST), "</pre>";
?>
```

And now, without much talk, **the complete click function**.

```javascript
$(".menu a").click(function() {
    $(".menu a.active").removeClass("active");
    $(this).addClass("active").blur();
    
    $.ajax({
        url: "remote.php",
        data: {gib_mir: $(this).attr("hash").substr(1)},
        type: "POST",
        dataType: "HTML",
        
        success: function(remote_html) {
            $("#response").hide().html(remote_html).fadeIn();
        },
        error: function() {
            alert("Mist verdammter, etwas hat nicht geklappt :(");
        }
    });
});
```

Looks complicated? But it isn't at all! What happened?
The first two lines come from the first tutorial and are only there to make it look better.
Then comes the **Ajax request**. That's an object with a whole range of properties, namely:

* **url** is the file to call.
* **data** is a new object with all the data that should be passed on. jQuery takes care of packing and sending it correctly, depending on the type of request.
The object has one property: _gib\_mir_ (give me) is then available as a name in the PHP script ($\_POST\["_gib\_mir_"\]). The value is the hash attribute of the clicked link. _Substr(1)_ cuts off the first character - that's always the hash sign, and we don't need it any more.
* **type** is the way the data is transferred. You could say _GET_ for short content, _POST_ for long. [Google](http://www.google.de/search?q=unterschied+GET+POST "Google knows the difference between GET and POST too") has more information.
* **dataType** tells jQuery what kind of data to expect. You should never forget it, because it determines how the variable for the function behind _success_ is formatted.
* **success** is the function that runs when everything worked. Its parameters contain the response from the script, so here it's in _remote\_html_.
There is only one line in this function, and once again it shows all the beauty and power of jQuery. Piece by piece:
**$("\#response")** selects the element with the ID response (e.g. a DIV container)
**hide()** hides it
**html()** writes new HTML code into it
and **fadeIn()** gently fades it back in for the user.
* **error**, finally, is a function that is triggered when something didn't work.
That was **Ajax**! Really simple. The output looks like this, for example:

    Array
    (
        [gib_mir] => punkt4
    )
    1

What you notice right away is the missing _return false;_ in the click function. This way the browser writes the hash value into the URL. But if there is another file in the URL, it leads to a page change. Luckily, jQuery makes our work easier here too, and we add two lines to the function.

```javascript
$(location).attr("hash", $(this).attr("hash"));
return false;
```

## The great thing about it
Because the hash changes, you can send the URL, save it and link to it in your blog. The silly thing is that nothing happens when you open it.
**But don't panic**, two lines will help!

```javascript
if($(location).attr("hash"))
    $("a[hash="+$(location).attr("hash")+"]").click();
```

Translated, that means: if there is a hash value _if(...)_, find the link with that value and run the action as if somebody had clicked it. Wonderful, isn't it?
The **event functions** (let me call them that), e.g. _click_, _mouseover_, _mouseup_, _dblclick_ and so on, work in two ways: if you pass a function as a parameter, it runs when the user triggers the event (see _$("a").click(function() { alert("Hallo A!"); });_ above). If you pass no parameter, jQuery triggers the function - **as if the user had clicked it**.
And the result: **all the links work!** The page reacts to the hash, and nothing stops you from sending it around any more!

## Conclusion
With the location hash you can build Ajax applications that know at which point the user wants to get in. Was the tutorial easy to follow?
