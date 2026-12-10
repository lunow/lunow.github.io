---
title: "Chained Functions and Checkboxes with jQuery"
abstract: "At last I got to spend some long and intense hours with jQuery again. It was about a form that should react differently to different answers. If you choose that you are no. 1, the required fields that follow are different from those for no. 2, and so on. I was smiling the whole time, because working with jQuery is **so much fun**. And of course I don't want to keep that from anyone. A single line is enough to run a whole series of actions in all browsers (_even IE6_). It's very easy to check whether checkboxes are ticked or not. I also discovered a great function that keeps expanding elements from ending up outside the visible area. Have fun with it!"
categories: "jQuery, Tutorial"
redirect_from: "2008/11/28/verkettete-funktionen-und-checkboxen-mit-jquery/"
---

## Using chained functions
To write unobtrusive JavaScript, it's important to assign the event handlers to the elements only when the script runs. That way, visitors without JavaScript don't get confused.
So there is a form that works without JavaScript and gets even better with it. Here is a simplified HTML structure:

```html
<form>
	<fieldset>
		<label for="auswahl">Auswahl</label>
		<select name="auswahl" id="auswahl">
			<option>Bitte auswählen...</option>
			<option value=1>Nr 1</option>
			<option value=2>Nr 2</option>
		</select>
	</fieldset>

	<fieldset class="step2">
		<label for="name">Name</label>
		<input type="text" name="name" id="name">

		<label for="stadt">Stadt</label>
		<input type="text" name="stadt" id="stadt">

		<label for="cool">
			<input type="checkbox" name="cool" id="cool" value="true"> Ich kann jQuery
		</label>
	</fieldset>
	<input type="submit" value="Eintragen" class="submit">
</form>
```

The requirement: only users who choose _Nr 2_ (no. 2) should enter their name and city. Users without JavaScript can fill in everything.
And now the magical jQuery enters the stage:

```javascript
$(document).ready(function() {
	$("form").
		.find(".step2").hide().end()
		.find("#auswahl").change(function() { step2($(this).val(); ) }).end()
		.find(":input:first").focus().end()
		.submit(function() { step3(); return false; });
});
```

Isn't that beautiful? What happened here? Basically, **$("form")** selects the complete form and all the elements in it. The function **find()** picks the elements we want out of this stack, and the functions that follow are applied to them.
**end()** at the end of each line undoes this selection, so the stack contains all the elements again.
The **first line** hides the second fieldset, or rather everything inside the form that has the class _.step2_.
**Line two** puts an event handler on the select box with the ID _auswahl_. To keep things tidy, I moved what happens then into another function.
**Line three** is really cool. The colon introduces pseudo-classes. _:input_ stands for all input fields and _:first_ for the first element. So we select the first input field in the form and give it the focus. But be careful, input fields of type _hidden_ count too. You have to keep that in mind.
**After that**, the form gets an event handler that catches the submit. The _return false;_ is important here, so that the form isn't really sent.
Wonderful, isn't it?

## The right way to handle checkboxes
When you click the checkbox, something should happen. My first thought was to put an event handler on the checkbox: _change()_. If it changes, run an action. But that only half works in Internet Explorer, because the event isn't fired until the element loses the focus.
**Solution**: don't use change(), use **click()**. That was easy.
A function gets called, but you don't know whether the box is ticked or not. So I simply ask for the content with _$(this).val()_, but no such luck: it's always the same!
**Solution**: We use the pseudo-classes. The brilliant jQuery comes with the pseudo-class _:checked_ on the one hand and the function _is()_ on the other. Wouldn't they go great together?

```javascript
$("#cool").click(function() {
	if($(this).is(":checked"))
		//Ist angehakt - mach was
	else
		//Ist nicht angehakt - machs wieder rückgängig (bitte)
});
```

Firefox plays along, but Internet Explorer always believes that the expression is true (gullible). Luckily the _workaround_ is simple:

```javascript
if($(this).is(":checked") == "true")
```

And now IE joins in too. Thank you very much!

## Conditions in the selectors
One little thing was left: the client wanted a different description for one of the fields, depending on the selection. No problem, because with jQuery you can query any attribute in the selectors:

```javascript
if($("#einfeld").val() == "bla")) {
	$("label[for=anderesfeld]").text("Andere Bezeichnung");
}
else {
	$("label[for=anderesfeld]").text("Diese Bezeichnung");
}
```

## Scrolling automatically
Okay, _fieldset.step2_ should unfold when the right option is selected. The problem on small monitors: it unfolds beautifully, but the user doesn't notice, because it's outside the visible area.
But there is nothing that jQuery can't do. **The solution:** Every object has a function **scrollIntoView()**. We simply call it when the animation is done.

```javascript
function step2() {
	$(".step2").slideDown(function() {
		$(this)[0].scrollIntoView();
	});
}
```

Note the _\[0\]_, because the function only exists on a single object, not on a whole stack of objects. If you're not sure, just use _console.log($(this));_ and click around until you find the function (in Firebug).
Since the fieldset is full of input fields, we can make the line even a little nicer:

```javascript
$(this).find(":input:first").focus()[0].scrollIntoView();
```

Can it get any more effective?!?!?! I doubt it. And now back to work with a smile.
