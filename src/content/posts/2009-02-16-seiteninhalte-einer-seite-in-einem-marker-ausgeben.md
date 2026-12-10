---
title: "Output the Content of a Page in a Marker"
abstract: "The title sounds a bit odd, but the function itself is **super practical**. What's it about? There are situations where the editor should maintain content that appears on every page, for example. We just had that with a copyright notice that \"had to\" show up on every page. The first idea was to simply write it into the template, but of course that's super impractical with several languages, and the editor's \"workflow\" is anything but ideal. So the content **of a hidden page is moved into a marker** and output in the template. Dead simple!"
categories: "TYPO3"
redirect_from: "2009/02/16/seiteninhalte-einer-seite-in-einem-marker-ausgeben/"
---

First you have to **create a page** that is hidden in the menu. Remember its ID (36, for example).
Then switch to the template and **insert the marker** (for example \#\#\#COPYRIGHT\#\#\#).
All that's missing now are a few **lines of TypoScript** in the root template.
    
```
COPYRIGHT = CONTENT
COPYRIGHT {
    table = tt_content
    select.pidInList = 36
    select.orderBy = sorting
    select.languageField = sys_language_uid
}
```

Of course you insert it in the right place, for example under _page.10.marks_. The statement _select.pidInList_ selects the page. _orderBy_ keeps the sorting from the backend, and with _languageField_ the content also stays in the right language.
Now just one sentence about it in the training session and **Bob's your uncle**!
