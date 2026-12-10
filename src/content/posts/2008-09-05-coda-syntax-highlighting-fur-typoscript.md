---
title: "Coda Syntax Highlighting for TypoScript"
abstract: "Thanks to the tireless work of Patrick Lischka, there's a new version of the very pleasant Coda extension [ts4c](http://t3dev.graustich.com/). Version 1.1.12 fixes some bugs and brings a whole list of new features. Working with TypoScript is suddenly more fun again. And he also had a valuable tip for me: with a few lines of TypoScript you no longer have to clear that annoying cache after every little change via FTP."
categories: "Allgemein"
redirect_from: "2008/09/05/coda-syntax-highlighting-fur-typoscript/"
---

## Moving TypoScript into a file
With the well-known line

```html
<INCLUDE_TYPOSCRIPT: source="FILE: fileadmin/#YourPath/#YourFile.ts">
```

we move the configuration into an external file. So far so good.

## No more clearing the cache
_Before_ it, we add a condition that checks whether a backend user is logged in:

```
[globalVar = TSFE : beUserLogin> 0]
config.no_cache = 1
[global]
```

The following line also has to go into the TSconfig field of the user:

```
admPanel.override.tsdebug.forceTemplateParsing = 1
```

That simple! All that's left to say: many thanks for the nice emails, the good tips and these wonderful extensions for lovely Coda. I can't wait for the next versions!
More information: [TypoScript syntax highlighting for Coda](http://t3dev.graustich.com/).
