---
title: "CSS: Level Two"
abstract: "Everybody knows good old CSS. Endless lines full of styles that lead to different results in every browser. This post doesn't describe how to get that problem under control, but how to work with CSS today.\nThe Emmet plugin together with the Sass compiler takes working with CSS to a new level: level two!"
categories: "CSS, Sublime"
background: "wolken"
redirect_from: "2013/05/13/css-level-zwei/"
---

## Sass

Sass and LESS are two CSS compilers. That means you write your CSS as usual, but spiced up with extras like variables, calculations and functions. Before the file is delivered to the browser, the dialect is turned into normal CSS.

SASS or LESS? As always, opinions differ. Since the great [Chris Coyier in his article](http://css-tricks.com/sass-vs-less/) ranks well and has decided on Sass, I'll follow his suggestion.


### Installation

You install it with Ruby, and the [official website](http://sass-lang.com/tutorial.html) describes it in detail.

Then create a file `sass/style.scss` and start the Sass compiler from the terminal:

```css
cd /path/to/css
sass --watch sass:compiled
```
Ruby now reports that it is watching the complete folder `sass` and that it will put a compiled file into the folder `compiled` after every change.

You include that one with an HTML tag as usual.

```html
<link rel="stylesheet" href="css/compiled/style.css">
```
And this opens the gate to the wonderful world of **syntactically awesome style sheets**. Yeah!


### The new possibilities

I don't want to repeat all the examples from the Sass website. Just a few highlights and tips.

**1.** Always add a comment to your `*.scss` file that reminds you to start the Sass compiler! Nothing is more frustrating than a project that suddenly stops reacting to changes in the CSS.

Of course you can also use a graphical program instead, but I prefer the terminal.


**2.** Sass lets you nest rules. So endlessly long selectors are a thing of the past. I would recommend being strict about keeping the order of your SASS styles exactly the same as in the HTML, so you don't lose track.

```html
<div id="head">
	<a href="#">Home</a>
</div>
<div id="body">
	<a href="#">Welcome</a>
</div>
```

This HTML structure results in the following stylesheet

```css
#head {
	a {
		color: blue;
	}
}

#body {
	a {
		color: red;
	}
}
```
Now all links in the header are blue and the ones in the body of the page are red. Nice, isn't it?


**3.** The good old principle **DONT REPEAT YOURSELF** applies to Sass too, of course. And Sass has a great feature for it called `Mixin`.

It lets you define blocks of rules that you can reuse. For example to give all links a different font and a background colour.

```css
@mixin link {
	background: silver;
	font-family: Verdana;
	font-size: 12px;
	color: white;
}

#head {
	a {
		@include link;
		color: blue;
	}
}
```

Rules in the actual selector override the rules from the mixin, as long as they are defined after it. Just like in CSS.


**4.** Sass lets you define variables. That means never again looking up how to write that damn colour code. Or replacing it in 100 places as soon as the blue isn't blue enough for the designer.

```php
$blue: #34527e;

#head {
	a {
		color: $blue;
		
		&:hover {
			color: lighten($blue, 20);
		}
	}
}
```
Apart from the variables, there are two more things to notice in this example: with the `&` character you create subsets of the current selector. So in this case you define the mouseover state.

```css
div {
	&.blue {
		color: $blue;
	}
}
```

This selector matches all `Div` containers with the class `.blue`.

The functions `lighten()` and `darken()` change the colour value you pass in by a percentage. Very handy!

(Besides, it's really funny to change the colour values and upload them just before the deadline - designers and PMs will go nuts! Haha.)


Of course Sass has a lot more to offer. Their blog is definitely worth a look. But the simple features already get you very far. And so does the following tool.


### Responsive layouts with Sass

Besides `lighten()` and `darken()` you can of course define your own functions. For example to style elements depending on the available screen width.

Put the following function into the `*.scss` file:

```css
@mixin respond-to($media) {
	@if $media == phone {
		@media only screen and (max-width: 480px) { @content; }
	}
	@else if $media == tablet {
		@media only screen and (max-width: 979px) { @content; }
	}
	@else if $media == desktop {
		@media only screen and (min-width: 980px) { @content; }
	}
	@else if $media == widescreen {
		@media only screen and (min-width: 1200px) { @content; }
	}
}
```

This magnificent mixin creates a media query from the keyword you pass in. The sizes are borrowed from Bootstrap.

```css
div.hide-on-phone {
	display: block;
	
	@include respond-to(phone) {
		display: none;
	}
}
```
Isn't that lovely? To my eyes it's much more readable and easier to remember than those wretched media queries. And when the resolution changes yet again with the Nokia Lumina 928, the keen developer reacts by adjusting one single central value.

You should only define the keyword `desktop` in exceptional cases. In my last project I used it as the default and reacted with the media queries accordingly.

```css
h1 {
	font-size: 40px;
	
	@include respond-to(widescreen) {
		font-size: 60px;
	}
	
	@include respond-to(tablet) {
		font-size: 30px;
		text-align: center;
	}
	
	@include respond-to(phone) {
		display:none;
	}
}
```
This saves you a whole lot of scrolling through stylesheets in extensive responsive layouts.


### Call to action

Start using Sass or LESS now! The installation only takes a few minutes and the results are great!!

Then read on.


## Emmet

I have already written about the best editor of all time: [Sublime Text 2](http://www.interaktionsdesigner.de/2012/12/11/der-beste-editor-aller-zeiten-sublime-text-2/). **Emmet** is an extension for it that really packs a punch.

The [official website](http://emmet.io/) explains the installation and all the possibilities. I'll describe the highlights here.


### HTML

It makes working with HTML so much easier: you type CSS selectors, and one key press generates the matching HTML structure.

```
.blue>h1+p
```
turns into this after pressing `Tab`

```html
<div class="blue">
	<h1></h1>
	<p></p>
</div>
```

You can also add the text content right away:

```
h1{Hello World}
```
turns into

```html
<h1>Hello World</h1>
```
It also supports attributes:

```javascript
a[ng-click=hello()]
--> 
<a href="#" ng-click="hello()"></a>
```
And groups:

```javascript
(.head>h1)+(.body>h2)
--> 
<div class="head">
	<h1></h1>
</div>
<div class="body">
	<h2></h2>
</div>
```

Really a magnificent tool! But that's not all.


### CSS

Emmet also helps you write CSS rules. You use the first letters of the selectors and values, press Tab, and Emmet expands the rule.

As above, the arrow `->` stands for Tab:

```sql
ttc -> text-transform: uppercase
dib -> display: block
posa -> position: absolute
l0 -> left: 0
l30 -> left: 30px
l25% -> left: 25%
tac -> text-align: center
```

Sublime helps too, with autocompletion and a popup that shows which selector your letters currently match.

There are many more possibilities hidden in here, and above all they are easy to remember.


## Conclusion

To take writing CSS files to the next level, you only have to install two tools. Of course Sass and Emmet support many more features than I described here, but I think a few highlights are enough to get started.

Once you use these confidently and without thinking, have a look at the docs, Twitter or the blogs to get even more out of the tools.

So, please install them and build a beautiful frontend for the [next killer application](http://www.interaktionsdesigner.de/2013/04/28/die-killerapplikation-mit-node-js-socket-io-und-angularjs/).
