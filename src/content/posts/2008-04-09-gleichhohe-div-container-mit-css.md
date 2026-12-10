---
title: "Equal Height Div Containers with CSS"
abstract: "We need several div containers that TYPO3 fills dynamically. The designer, mean as he is, decided that the columns should always have the same height and a nice background colour."
categories: "CSS"
redirect_from: "2008/04/09/gleichhohe-div-container-mit-css/"
---

We need several div containers that TYPO3 fills dynamically. The designer, mean as he is, decided that the columns should always have the same height and a nice background colour.  
The editor can decide whether a content element takes up one quarter or two. This is the HTML that comes out:

```html
<div class="wrap">
	<div class="box">Bla bla bla</div>
	<div class="box">Blu blu blu</div>
	<div class="box">Bingo Bongo</div>
</div>
```

**Solution:** I discovered an exciting approach at [Ejeliot](http://www.ejeliot.com/blog/61). The columns get a lot of padding and a negative margin at the same time! The trick is in the surrounding container. With _overflow:hidden;_ the excess space gets cut off! The CSS looks roughly like this:

```css
.wrap {
  overflow:hidden;
}
.box {
  float:left;
  padding:5px 5px 2005px 5px;
  margin-bottom:-2000px;
}
```

Thanks to the 5 pixel difference in the padding, the boxes get the same spacing at the bottom as on the other sides. As nice and effective as this is, there are unfortunately a few [problems](http://www.positioniseverything.net/articles/onetruelayout/appendix/equalheightproblems) (Position is everything). I wonder when they'll keep me up for a whole night...  
  
Before that happens, have a look at the little SuperMario game by [nihilogic](http://blog.nihilogic.dk/2008/04/super-mario-in-14kb-javascript.html), written entirely in JavaScript. Without any external graphics! Wonderful.
