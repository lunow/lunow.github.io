---
title: "Defeating PDF Forms in Acrobat"
abstract: "(Damned) Acrobat lets you create interactive forms. And as soon as somebody creates a form, they think of all sorts of dependencies and special features that have to go in. Luckily you can use JavaScript to react to the input dynamically, but that doesn't exactly make things easier. Here is a little guide on how to check that a field contains only letters and spaces, and how to make several \"Kontrollkästchen\" - also known as checkboxes - depend on each other."
categories: "Entwicklung"
redirect_from: "2008/09/10/pdf-formulare-im-acrobat-besiegen/"
---

## The basics
There are two objects in the JavaScripts that interest me.

```
this
```

Refers to the whole document and contains, among other things, all form fields.

```
event
```

Contains the current element, the one that was clicked, and lets you set its status.

## 1\. Checking the content for "real characters"
We have a text field for entering form data. Double-click it and you get to the field properties. Behind the button "Validierung" (validation) there is an option to run a "Benutzerdefiniertes Validierungsscript" (custom validation script). Perfect. We'll take it, and this is what it looks like:

```javascript
if(event.value.search(/[^a-z ]/gi) == -1) {
    event.rc = true;
}
else {
  event.rc = false;
  app.alert("Bitte geben Sie nur Buchstaben ein.");
}
```

The property **event.value** gives us the content of the form field after the input (the PDF takes care of that for us). With the function [search()](http://de.selfhtml.org/javascript/objekte/string.htm#search) I apply a regular expression to the content. _\[a-z \]_ matches all letters and the space. The "i" ignores upper and lower case, and "g" searches the string to the end. The caret (^) negates the selection - so if nothing but letters and spaces is found, all is well and the **Return Code (rc)** becomes positive; the content has passed the validation ([AddedBytes has a good cheat sheet on regular expressions](http://www.addedbytes.com/cheat-sheets/regular-expressions-cheat-sheet/)).
If that is **not** the case, we negate the return code, which stops the user from leaving the field, or rather sets the default value. **app.alert()** also tells the user about it (it doesn't work without **app**).

## 2\. Dependencies between checkboxes
The problem: if one checkbox is ticked, a whole bunch of **other** fields must **not** be ticked. Everyday stuff...
Checkboxes have no validation, so we add a new action: on _"Maustaste loslassen"_ (mouse up) a piece of JavaScript is run, namely this one.

```javascript
if(this.getField("FELDNAME_1").value == "VALUE_1") {
  this.resetForm(["FELDNAME_2"]);
}
```

Meaning: **this.getField().value** gives us the content of the first checkbox (called FELDNAME\_1), the one that should trigger the dependency. If it isn't ticked, it has no content (VALUE\_1) either.
If it is, **this.resetForm()** restores the default. The parameter is the field name, passed as an array. So you could reset several fields as well with _resetForm(\["FELD\_1", "FELD\_2"\])_ - mind the brackets.

## Conclusion
All in all a rather exhausting business, but I think it works. Information on the net is scarce, but the endless PDF [JavaScript in Acrobat API](http://www.adobe.com/devnet/acrobat/javascript.html) did help me. The [official Acrobat help](http://help.adobe.com/de_DE/Acrobat/9.0/Standard/WS58a04a822e3e50102bd615109794195ff-7e1e.w.html) gets you started - and, happily, it uses jQuery :)
