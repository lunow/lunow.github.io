---
title: "Different Page Layouts"
categories: "TYPO3"
redirect_from: "2008/04/08/unterschiedliche-seitenlayouts/"
---

My current TYPO3 project has three different page types. They differ in the size of the header image and the way the content boxes are displayed. The editor should pick a layout when creating a page, and the rest happens by itself.
(So much for the theory of us programmers, I'm curious whether the editors will ever find this tiny field for choosing the layout...)
Anyway. **The technical side**: In the page properties in TYPO3 the editor gets the following options. The labels are set in the TSconfig field of the root page and look like this:

```
# Layout der Seiteneigenschaften
TCEFORM.pages {
layout.altLabels.0 = Standard
layout.altLabels.1 = Startseite groß
layout.altLabels.2 = Startseite klein
layout.altLabels.3 = Extra
}
```

Now the template only has to react to the different page layouts. To get by with as little HTML as possible, we add a specific class to the body tag depending on the layout. CSS uses that class to do the rest.

```
# Layout: Startpage klein
[globalVar=TSFE:page|layout=2]
page.bodyTag = <body class="small">
[global]

# Layout: Extraseite - was auch immer das wird...
[globalVar=TSFE:page|layout=3]
page.bodyTag = <body class="extra">
[global]
```

One thing to keep in mind: the \[global\] statements must not appear in the middle of things, they belong on the lowest level. But who am I telling this :)
