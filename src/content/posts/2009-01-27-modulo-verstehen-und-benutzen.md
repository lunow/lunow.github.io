---
title: "Understanding and Using Modulo!"
abstract: "_I dedicate this post to my computer science teacher, Herr Westphal, who tried so hard, but it just took another four years._ Admittedly, I'm not the biggest maths fan, and I'm mighty glad that so much on the internet works without it. But you shouldn't close your mind to knowledge, and once you get the hang of it, it's actually fun! That's what happened to me recently with **modulo**! I remember all those dark hours when I half-heartedly tried to understand it, but it just wouldn't do what I wanted. **But now I've got it**, and all I can say is: read this post if you don't know or understand this operation yet."
categories: "Tutorial"
redirect_from: "2009/01/27/modulo-verstehen-und-benutzen/"
---

Put simply, modulo means **dividing by whole numbers and getting back the remainder**. In PHP and JavaScript the operator is the percent sign (**%**). The result can look like this:
0 modulo 5 = 0
1 modulo 5= 1
2 modulo 5= 2
3 modulo 5 = 3
4 modulo 5 = 4
5 modulo 5 = 0
6 modulo 5 = 1
7 modulo 5 = 2
8 modulo 5 = 3
9 modulo 5 = 4
This is the PHP code that created it:

```php
<?
    for($i = 0; $i < 10; $i++) {
        echo "$i modulo 5 = ". ($i%5). "<br>";
    }
?>
```

If you can't think of a use for it straight away, try to work out what this code does:

```php
<?
    $a = 0;
    $class = "";
    for($i = 0; $i < 10; $i++) {
        $a++;
        if($a > 1)
            $a = 0;
        $class = $a == 1 ? "even" : "odd";
        echo "$i modulo 5 = ". ($i%5). " ($class)<br>";
    }
?>
```

Right, **every second row** gets special treatment. To do that, _$a_ is increased and set back to _zero_ when it reaches 2, and then a name is printed depending on the value (for zebra stripes, for example). It works, but it took a while to type, and it can be done much more easily. This is the output for modulo 2:
0 modulo 2 = 0
1 modulo 2 = 1
2 modulo 2 = 0
3 modulo 2 = 1
4 modulo 2 = 0
5 modulo 2 = 1
6 modulo 2 = 0
7 modulo 2 = 1
8 modulo 2 = 0
9 modulo 2 = 1
Is it dawning on you? _$i_ is divided by 2. That always leaves 1 or 0. No matter which number it is. Well then:

```php
<?
    $class = "";
    for($i = 0; $i < 10; $i++) {
        $class = $i%2 ? "even" : "odd";
        echo "$i modulo 2 = ". ($i%2). " ($class)<br>";
    }
?>
```

Wonderful, isn't it? Fast, effective, reliable and usable in every language. That's really all you need to know about it :)
But of course **lovely jQuery** spares us the maths. It has the pseudo-classes (they start with a colon) **:even** and **:odd**. They select every second or every first element.

```javascript
$("ul li:even").addClass("even");
```

Adds a class to **every second row**.
And if this function starts acting up when you want to change several lists, you have to realise that the selector _$("ul li:even")_ hits **all** second list items on the page. No matter which list they are in.
Once again the solution is simple: _$("ul")_ selects all the lists, **and then** we handle each list item individually:

```javascript
$("ul").find("li:even").addClass("zebra");
```

Have fun with maths and jQuery!
