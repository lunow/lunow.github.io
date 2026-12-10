---
title: "The One Line to a jQuery Tab"
abstract: "**jQuery** is a great **JavaScript framework**. With a single line you can build a complete **tab widget**. In my current project the user can choose from a large selection of elements. Every element belongs to a category. So wouldn't it be nice to click a category at the top and then see only the entries of that category?\nNothing easier than that! Of course there are great and not so great plugins for this, but you can **write it yourself in one line**. It's fun and it shows nicely how **chaining in jQuery** works."
categories: "jQuery"
redirect_from: "2011/01/17/die-eine-zeile-zum-jquery-tab/"
---

## The HTML scaffolding
That's always where it starts. Slightly shortened, it looks like this:


```html
<div class="categories">
    <ul>
        <li data-id="1">Kategorie 1</li>
        <li data-id="2">Kategorie 2</li>
    </ul>

    <div id="category_1" class="category">
        <!-- jede Menge Inhalt -->
    </div>
    <div id="category_2" class="category">
        <!-- noch  mehr Inhalt in Kategorie 2 -->
    </div>
</div>
```



So there's a wrapping container with an unordered list as the menu, and below that the individual categories. The list items carry the HTML5 attribute `data-id` to make clear which item they show.

jQuery works together with that brilliantly, more on this in a moment.

## One line of jQuery
Here it comes:


```javascript
$('.categories>ul li').live('click', function() { $(this).closest('.categories').find('.category').hide().filter('#category'+$(this).data('id')).show().end().end().end().siblings('li').removeClass('active').end().addClass('active');}).filter(':first').click();
```



Even though I talked big about one single line, I'd still recommend adding a few line breaks. In JavaScript, lines don't have to end with a semicolon, so you can write this line in a clearer way:


```javascript
$('.categories>ul li')
        .live('click', function() {
            $(this)
                .closest('.categories')
                    .find('.category')
                        .hide()
                        .filter('#category_'+$(this).data('id'))
                            .show()
                        .end()
                    .end()
                .end()
                .siblings('li')
                    .removeClass('active')
                    .end()
                .addClass('active');
        })
        .filter(':first')
        .click();
```



## Step by step
Here we go! jQuery is always based on a **stack of elements**. That means you select any number of elements with a CSS selector and apply any number of commands to them. In this example we select all the list items that sit in a list, which in turn is a direct child of an element with the class `.categories`.


```javascript
$('.categories>ul li')
```



If you left out the `>` character, the following instructions would apply to all the lists in the element `.categories`, which of course isn't what we want.

Every list item gets the event handler `click`:


```javascript
.live('click', function() {
```



Unlike `click(callback)`, the great function `live(event, callback)` also works with elements that were added to the DOM later.

Inside a callback, `$(this)` refers to the specific element that triggered the function call. In other words: the list item that was clicked. It's our starting point for loading the wrapping element `.categories` into the element stack:


```javascript
$(this).closest('.categories')
```



Starting from `$(this)`, the closest element is selected. If there are several elements with the class `.categories` on the page, this makes sure that we handle the right one.

Within the right element, all the elements with the class `.category` are found and hidden:


```
.find('.category').hide()
```



`find(selector)` searches inside the objects in the element stack. The function `filter(selector)`, on the other hand, goes through the elements in the stack and returns only those that match the selector.

The great method `data(key, value)` automatically accesses the `data` attribute from the HTML and makes it available.

Knowing this, the next step should be clear:


```javascript
.filter('#category_'+$(this).data('id')).show()
```



From all the selected and hidden `.category` elements, the one with the ID of the clicked list item is selected and shown.

`end()` resets a changed element stack. We now have `end()` three times, for `filter()`, `find()` and `closest()`. So we're back at the clicked list item.


```
.siblings('li')
```



This selects all the siblings of the list item, so all the entries in the list. No matter which one, none of them may have the class `active` any more:


```
.removeClass('active').end()
```



In the same go, the change made by `siblings(selector)` is reset too. All that's missing now is adding the class to the clicked element:


```
.addClass('active');
```



That's it inside the callback. When the page loads, all the categories are shown. That's not what a tab widget is for, but it's easy to solve. Remember: we selected all the list items and gave each of them a click handler.


```javascript
$('.categories>ul li').live('click', function() { /* lange zeile */ })
```



The `live()` function returns the element stack too, so we only need to append two more brilliant functions:


```
.filter(':first').click();
```



In jQuery speak that means: take the first element from your stack and click it. We've just discussed in detail what happens then. All the categories are hidden, the first one is shown again, and the first list item is marked with the class `active`.

**Done!** That was a tab widget in more or less one line.
