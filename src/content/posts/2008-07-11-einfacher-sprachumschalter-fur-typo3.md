---
title: "A Simple Language Switcher for TYPO3"
abstract: "As I mentioned in the post about the [simple print function](http://www.interaktionsdesigner.de/2008/07/04/einfache-druckfunktion-fur-typo3/ \"A simple print function with TypoScript\"), I like to solve simple tasks with the standard tools of TYPO3. That saves us loads of extensions and update hassle. This time, visitors should be able to switch the language of the website. And stay on the same page, of course. Usually you do this with two little flags. There's an endless heap of solutions on the web, and here comes one more."
categories: "TYPO3"
redirect_from: "2008/07/11/einfacher-sprachumschalter-fur-typo3/"
---

## How to do it
1\. **Two markers** are defined in a suitable place in the template. In my example, DEUTSCH (German) and ENGLISCH (English).
2\. TypoScript fills the markers with an image, wraps a link around it and changes the language with one more parameter (**additionalParams**). This is what it looks like:

```
page.10.marks.DEUTSCH = IMAGE
page.10.marks.DEUTSCH {
  file = fileadmin/template/img/lang-deAktiv.jpg
  stdWrap.typolink {
    additionalParams = &L=0
    parameter.field = uid
  }
}
page.10.marks.ENGLISCH = IMAGE
page.10.marks.ENGLISCH {
  file = fileadmin/template/img/lang-enInaktiv.jpg
  stdWrap.typolink {
    additionalParams = &L=1
    parameter.field = uid
  }
}
```

3\. To highlight the **selected language**, we check which one it is and change the URL of the image accordingly.

```
[globalVar = GP:L=1]
page.10.marks.DEUTSCH.file = fileadmin/template/img/lang-deInaktiv.jpg
page.10.marks.ENGLISCH.file = fileadmin/template/img/lang-enAktiv.jpg
[global]
```

## Conclusion
TypoScript gives you so many options, and I think it makes a lot of sense to exhaust them before you start wildly installing all sorts of extensions.
The print function, at any rate, works stably and reliably, and I haven't found a reason yet that would justify using an extension.
