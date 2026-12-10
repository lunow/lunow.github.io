---
title: "An RTE Runs Through It"
abstract: "I'm currently developing my first big TYPO3 extension, which is meant to make updating content easier for editors and administrators. More on that soon - for now it's about **configuring the RTE**. It's unbelievable how many different approaches there are, how deeply you can nest the configuration and how incredibly annoying that can get. But I found a few approaches that work."
categories: "Entwicklung, TYPO3"
redirect_from: "2008/07/28/aus-der-mitte-entspringt-ein-rte/"
---

## Extending the TSconfig
Normally we define the **RTE** in the TSconfig field of the root page. But since the user of the extension shouldn't have to do that, we take care of it in the **ext\_localconf.php** of our extension.
Here you can add a variable, e.g. $rte\_config, to the TSconfig:

```
t3lib_extMgm::addPageTSConfig($rte_config);
```

In my particular case I defined another tag, _hivar_, which I want to format separately. This is what finally did the trick:

```
RTE.default {
  ignoreMainStyleOverride = 0
  mainStyleOverride = hivar { color:darkred; usw. usf. }
}
```

You can put all sorts of things after **mainStyleOverride**, of course, but the second line is especially important. Without it nothing happens, no matter what you do!

## Images via CSS in the RTE
If you want to **include images via CSS**, you have to go up two levels to end up in the root directory of the project. From there it's best to go straight to your own extension:

```css
background-image:url(../../typo3conf/ext/hivars/ext_icon.gif)
```

## Adding your own tags
The relatively new function **addToList** is also especially nice, because it saves you from completely overwriting the existing setting:

```
allowTags:=addToList(hivar)
```

## Outlook
Soon, or in urgent cases on request, you can have the whole RTE configuration. Before that I have to extend and complete a few things and look into how it interacts with existing settings. Luckily we have several projects where I can test, and watch the confused editors when something stops working.
Hopefully it won't stay this hot forever...
