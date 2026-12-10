---
title: "Interesting jQuery Discoveries"
abstract: "This post is not a tutorial or a guide to jQuery. Picking up a new technology is usually quite easy, and when it's one as brilliant as jQuery, it's even real fun! But at some point you want to know more, so you bury yourself in books and profound (endlessly long) blog posts, and dig up quite a few things that make your work much easier. As a public memory aid, I'm writing down my discoveries from the highly recommended book [jQuery in Action](http://www.manning.com/bibeault/) here."
categories: "jQuery"
redirect_from: "2008/08/19/interessante-jquery-erkenntnisse/"
---

As I said, I don't claim to explain anything here, nor that it's complete or makes sense. I was simply happy about all the things you can do, and notes quickly get lost in the note monster (my desk).

```javascript
$("element").filter(function() { ... })
```

I always used the **filter** function with an expression, e.g. _:empty_. But you can also pass it a function, which has to return _true_ for the element to stay in the stack.

```javascript
$("iframe").contents()
```

Returns all elements of an iframe. THE way to get at them. Wonderful!

```
parent() vs parents()
```

The first function is well known. The second one returns not only the parent element, but all the nodes above it.

```javascript
$("div").css("width", function({ return $(this).width() + 200 + "px"; }));
```

The **css()** function is well known and used often enough. But as the second value you can also pass a function, and its return value is set as the new property! So in the example above, every div container gets 200 pixels wider, depending on its previous width.
This also works with the **attr()** function.

```javascript
$("p:first").is(".abstract") = $("p:first").hasClass("abstract")
```

Both functions do the same thing and return **true** if the first paragraph has the class "abstract". Internally the second is turned into the first, so it's a matter of taste which one you use.

```javascript
$("div").after("<p>Neuer Div als Absatz</p>").remove();
```

This beautiful line replaces every DIV container on the page with the paragraph you pass in. Because the **after()** function doesn't change the element stack, you can then simply remove it with **remove()**.

```javascript
$("[name=radioGroup]:checked]").val();
```

Returns the content of the selected radio button in a group of radio buttons. But like this it only works with radio buttons.
Those were the first two chapters - the basics - and I'm full of confidence that I'll learn many more interesting things. If you have more great tips, write me!
