---
title: "A Simple Print Function for TYPO3"
abstract: "I'm no fan of installing hundreds of extensions and throwing tons of other people's code into my own project. At 33MB, TYPO3 already brings enough of that along. So I want to solve simple tasks with simple on-board tools. The print function, for example. As a responsible web agency we dutifully create a print.css. But despite all our explanations, [the client](http://www.degi.com) doesn't want to do without the little printer icon and the preview. Here's the solution I'd suggest, without extensions, just a few lines of TypoScript."
categories: "TYPO3"
redirect_from: "2008/07/04/einfache-druckfunktion-fur-typo3/"
---

**1\. In the template** we place a marker PRINT and define it as a link to the same page with one more parameter: print=1

```
PRINT = TEXT
PRINT.typolink {
    value = drucken
    parameter.data = page:uid
    additionalParams = &print=1
    target = _new
}
```

Very nice. On to including the CSS files.
**2\. The standard CSS file** is simply left empty when we include it:

```
page.includeCSS {
    file1.media = screen
    file2 = fileadmin/template/css/print.css
    file2 {
        title = Druckversion
        media = print
    }
}
```

And at the end of the TypoScript we get to number three.
**3\. With a simple condition** we check our parameter and set the CSS file "file1" accordingly:

```
# Standard CSS Datei - wird ggf. überschrieben
page.includeCSS.file1 = fileadmin/template/css/style.css
[globalVar = GP:print=1]
# Wenn &print=1 an die Adresse angehängt wird, läd das Print.css
page.includeCSS.file1 = fileadmin/template/css/print.css
[global]
```

**That's it!** And there we have a simple and effective print function. Without extensions, without a print template, new windows and JavaScript.
And TypoScript has so much more to offer. For example, we can add the variable "print" to the general linkVars. TYPO3 then drags the parameter through all properly generated links, and we can surf around in the print version as if it were a website of its own:

```
config.linkVars = L, print
```

Speaking of "L". **Multiple languages** are no problem either, of course, unless you hide the link text with image replacement.

```
[globalVar = GP:L=1]
  page.10.marks.PRINT.value = print
[global]
```

Self-explanatory...
A style switcher is just as easy to build.
