---
title: "Getting a Grip on tt_content Elements"
abstract: "TYPO3 stores all content in the database **tt\\_content**. It gets read and an output is created. And that's what we have to style and get into the right shape. My best experience has been with a wrap around each element that has a class and a specific ID. And of course TypoScript gives us everything we need for that."
categories: "TYPO3"
redirect_from: "2008/11/08/tt_content-elemente-im-griff/"
---

As you can see in the (slightly shortened) screenshot, we pass the ID from the database on as the ID of the div container. You read it the usual way:

```
page.10.subparts.CONTENT {
        20 = CONTENT
        20 {
          table = tt_content
          select.orderBy = sorting
          select.where = colPos = 0
          select.languageField = sys_language_uid
        }
      }
```

And now comes the trick, thanks to stdWrap:

```
tt_content.stdWrap {
  insertData = 1
  wrap = <div class="inhalt" id="box-{field:uid}">|</div>
}
```

With **insertData = 1** the wrap is parsed, and anything in angle brackets is replaced with the current data.
Then the body tag gets a class as well:

```
page.bodyTag = <body class="shop">
```

And there we are: with CSS we can now **address every single element**. Sure, tying yourself to the IDs isn't all that universal. But most of the editors in our projects don't create new content, they only update what's there, so this approach works brilliantly. Especially for requests like: couldn't you just quickly put a border around this text...
All the TypoScript is written at root level, i.e. tt\_content is addressed directly.
With a container around the marker in question, you can also address the content nicely bundled:

```css
#left .inhalt {
  width:100px;
  font-size:10px;
}

#content .inhalt {
  width:80%;
  font-size:12px;
}
/* usw. usf. */
```
