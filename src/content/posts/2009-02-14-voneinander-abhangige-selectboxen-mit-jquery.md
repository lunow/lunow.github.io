---
title: "Dependent Select Boxes With jQuery"
abstract: "Here's the scenario: a client has a very extensive form with lots of input options that depend on each other. For example, choosing \"monthly\", \"quarterly\", \"half-yearly\" or \"yearly\" changes the select box of months (0-11). If you choose \"half-yearly\", only 0 or 6 may be selected. **Nothing easier than that**, I said, jQuery can do anything after all. Shall we kill Internet Explorer? _No_, we can't do that (blah blah), so it gets a bit more complicated."
categories: "jQuery"
redirect_from: "2009/02/14/voneinander-abhangige-selectboxen-mit-jquery/"
---

## Preparations
The form contains **two select boxes**:
    
```php
<select name="frequency" id="select-frequency">
    <option value="1">monatlich</option>
    <option value="3">viertelj&auml;hrlich</option>
    <option value="6">halbj&auml;hrlich</option>
    <option value="12">j&auml;hrlich</option>
</select>
<!-- und die zu beeinflussende Box-->
<select name="months" id="select-months">
<?
    for($i = 0; $i < 12; $i++) {
        echo "<option value='{$i}'>{$i}</option>";
    }
?>
</select>
```

To keep it simple I left out all the HTML bells and whistles. It's only about these two, after all.

## Thinking
My first thought was to simply hide the option tags in the select box (**hide()**). But that (of course) doesn't work in IE.
So we have to make a copy of the box (_class="active"_) and remove the superfluous options from that. The old box gets hidden and serves as the raw material again when the function is called the next time.

## jQuery

```javascript
$("#select-frequency").change(function() {
    new_frequency = $(this).val();
    form = $(this).parents("form");
});
```

The event handler fires as soon as the content of the first select box changes. The variable _new\_frequency_ stores the selected value and _form_ gets the context.
Context? The function for selecting elements lets you pass two parameters: $(_selctor_, _context_). You know selectors. The context gives the engine a hint where we expect the element to be. On a long page that makes it much faster.
But there is another decisive advantage: if you have several parts of a form with an identical structure, for example, a context makes it clear which part you're working in.

```javascript
    $("select[name=months]", form)
        .clone().hide().insertAfter("select[name=months]").end().addClass("active")
        .find("option").filter(function(i) { return i%new_frequency == 0 ? false : true; }).remove();
```

So this selects the select box with the name _months_ in the same form.
Next it's copied with **clone()**, hidden with **hide()**, and then inserted again right behind itself (the clone).
**end()** removes the clone from the element stack, and then the visible select box gets the class _active_.
_First part done!_ After that, all option tags are loaded onto the element stack and sorted out with the function **filter()**. You can pass **filter()** not only a property, for example **filter("span")** or **filter(".active")**, but also a function! It has to return _true_ for the element to stay in the stack. So here we have a modulo operation ([yippee](http://www.interaktionsdesigner.de/2009/01/27/modulo-verstehen-und-benutzen/ "Finally understand modulo!")) that checks whether the current month fits the selected frequency. If it doesn't, the element stays in the stack and is then removed with **remove()**.
Now this works exactly once. Nice, but people can never make up their minds. So we add another check before the statement I just showed you:
    
```javascript
    if($("select.active", form).length > 0) {
        $("select[name=months]", form).filter(".active").remove().end().show();
    }
```

If the current form contains a select box that has already been copied (and is therefore incomplete), both are selected (that is, put on the element stack), and the active one is picked out and removed. **end()** resets the selection, so only the hidden original is left in the stack, and that one is shown.
Then the function from above can do its job and change the box depending on the selection.

## Conclusion
This works brilliantly in _Internet Explorer 6_ and _7_ and in Firefox. Other browsers will be tested when needed.
