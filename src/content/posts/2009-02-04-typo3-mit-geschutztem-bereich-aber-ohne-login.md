---
title: "TYPO3 With a Protected Area - but Without a Login"
abstract: "For one of our clients we needed a simple page, plus a few subpages, to document how the project was going. Nothing complicated and nothing super secret, but hidden well enough that visitors and search engines don't find the content. So we came up with this: if you call the special subpage with the additional parameter \"login=passwort\", the content is shown. If not, you get a friendly apology. The whole thing works with one single extension template. Without extensions and without jQuery. Have fun reading!"
categories: "TYPO3"
redirect_from: "2009/02/04/typo3-mit-geschutztem-bereich-aber-ohne-login/"
---

The first step is to create the page, with a bit of content and an extension template. This is where we check for the password.
    
```
[globalVar = GP:login = passwort]
[else]
page.10.marks.INHALT >
page.10.marks.INHALT = TEXT
page.10.marks.INHALT.value = Sorry, aber das ist nur für interne Zwecke geeignet.
[end]
```

And that's the simplest password protection in the world!
But it's not perfect yet. If the protected page has subpages, they are always shown (no matter which password), and clicking on one gets you access denied.
The additional parameter has to be appended to the links automatically. That's done in the configuration, in the first part of the condition above.
    
```
[globalVar = GP:login = einherzfuerkunden]
config.linkVars = login
```

Below that you can show or hide areas, as you're used to from TypoScript. Same thing in the else branch of the condition.
    
```
page.10.marks.SUBNAV >
page.10.marks.SUBNAV = TEXT
```

An alternative would be to change the entry point and show the submenu of a different page to visitors who aren't logged in.
That's it. We are happy about how little work it was, and the client is happy about the "super secret information" that he finds quickly and comfortably, without having to remember yet another password.
