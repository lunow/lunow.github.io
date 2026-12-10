---
title: "Changing Select Boxes Dynamically"
abstract: "Handy as they are for choosing data, select boxes keep coming up as a topic. You run into them all the time, especially in all those new **beta Ajax web applications**. **The problem** with these things is changing them dynamically. A simple _$(\"select\").find(\"option:first\").remove();_ does work for removing, but adding options is trickier (**-evil look at Internet Explorer-**). And if the select box then has to depend on another one, things get hairy. **The solution** is to clone the \"original\" box and hide it. Then you can remove the unneeded options from the clone. And here comes the post about how to do that efficiently. Hand in hand with **jQuery**, of course."
categories: "jQuery"
redirect_from: "2009/09/03/select-boxes-dynamisch-verandern/"
---

## The problem
My current project had the following requirement: in the first select box you choose the frequency (monthly, quarterly and so on). The second box offers a choice of months to set the duration.

```html
<select name="frequency" class="frequency">
    <option value="1">monatlich</option>
    <option value="3">vierteljährlich</option>
    <option value="6">halbjährlich</option>
    <option value="12">jährlich</option>
</select>

<select name="months" class="months">
    <option value="0">0</option>
    <option value="1">1</option>
    <option value="2">2</option>
    <option value="3">3</option>
    <option value="4">4</option>
    <option value="5">5</option>
    <option value="6">6</option>
    <option value="7">7</option>
    <option value="8">8</option>
    <option value="9">9</option>
    <option value="10">10</option>
    <option value="11">11</option>
</select>
```

## In theory
Very easy to explain: the user picks "_halbjährlich_" (every six months) in the first box - and then only "_0_" and "_6_" are left in the month box. You can easily calculate which month to show with the **modulo operation**. [I've already gone on about that on this blog too.](http://www.interaktionsdesigner.de/2009/01/27/modulo-verstehen-und-benutzen/ "Paul's blog about the modulo operation")
The clone is marked with the class _active_ and has to be removed before the next change.

## In practice
Now it gets nice. jQuery is of course included in the project. As soon as the document has loaded, the frequency box needs an **event handler**.

```javascript
jQuery(function($) {
    $("select.frequency").onChange(function() {
    //hier gehts weiter!!
    });
});
```

This form is better than the _$(document).ready(function() {})_ you see everywhere, because the _$_ function no longer has to belong to jQuery. It's passed to your own code as a parameter instead.
Next I'll describe every step for changing the select box _$("select.months")_ one by one. After that you get the complete function again in one piece, without comments.

```javascript
new_frequency = $(this).val();
$form = $(this).parents("form:first");
```

The choice is stored in _new\_frequency_, and the form around it goes into the variable **$form**, so that we can get at it faster later.
The variable _$form_ starts with a dollar sign. That's how I mark variables that contain a jQuery object. It makes them easier to spot later on. I can **warmly recommend** doing it this way.

```javascript
if($("select.months.active", $form).length > 0) {
    $("select.months", $form).filter(".active").remove().end().show();
}
```

The instruction _$("select.months.active", $form).length_ looks for all select boxes with the class _active_. If there are any, **both select boxes** (the possibly hidden one and the clone) get selected.
From these, the function _filter(".active")_ picks the active select box, which is then removed. _end()_ resets the selection made by _filter()_, and _show()_ shows the select box that's left.
**jQuery power** in a single line! But it gets even better...
The select box with the class _.months_ has to be cloned, changed and shown, and the original box has to be hidden. Luckily that doesn't take more than **one line** either.

```javascript
$("select.months", $form).clone().hide().insertBefore("select.months").end().addClass("active").find("option").filter(function(i) { return i%new_frequency == 0 ? false : true; }).remove();
```

Looks more complicated than it is. You can pretty much read it piece by piece:

1. **$("select.months", $form)** looks for the select box with the class _months_ in the current form.
2. **clone()** copies the current selection and stores the copy _somewhere_. The selection is **not** the clone, but still the original selection.
3. **hide()** - that's why we can simply hide the selection, meaning the **first** select box. This happens after the cloning, so that we don't have to show the clone again.
4. **insertBefore("select.months")** inserts the clone before the select box.
5. **end()** resets the selection. Now the selection is the clone and no longer the original select box.
6. **addClass("active")** adds the class, so that we can recognise the clone later.
7. **find("option")** looks for all option tags inside the cloned select box.
8. **filter(function(i) { return i%new\_frequency == 0 ? false : true; })**
A great piece of jQuery that shows the full power of the _filter()_ function. You can pass it not only a **tag name**, an **ID** or a **class**, but also an **anonymous function**! It's used to check every element in the selection. If the function returns _true_, the element stays in the selection; otherwise it gets kicked out.
This function is just one simple calculation, and it kicks out all the months that match the stored frequency.
Nice, isn't it?
9. **remove()** then removes the options that are left.
**Done!** A single line clones and edits the options. And it does so as often as the user likes. Here's the whole function:

    $(".frequency").change(function() {
        new_frequency = $(this).val();
        $form = $(this).parents("form:first");
        
        if($("select.months.active", $form).length > 0) {
          $("select.months", $form).filter(".active").remove().end().show();
        }
        
        $("select.months", $form)
            .clone().hide().insertBefore(".plan:visible select.months").end().addClass("active")
            .find("option").filter(function(i) { return i%new_frequency == 0 ? false : true; }).remove();
    });

## Conclusion
I like jQuery. Do you know a better solution? Apart from plugins that do the whole thing with a confusing amount of overhead?
Otherwise, have fun with your _dependent_ select boxes.
