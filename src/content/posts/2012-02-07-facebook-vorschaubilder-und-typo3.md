---
title: "Facebook Preview Images and TYPO3"
abstract: "When you share a page on Facebook, Facebook looks for a **suitable thumbnail**. The considerate developer gives the spider a hint with the `<link rel=\"image_src\">` tag. So far, so simple. Of course you can put that in the template and set the logo, but what happens when **tt_news posts** are shared? They usually have an image too, and it says a lot more than the normal site logo.\nThis post explains how to build a dynamic `link` tag that works well in every situation."
categories: "TYPO3"
redirect_from: "2012/02/07/facebook-vorschaubilder-und-typo3/"
---

## Default image

When you share any page, the site's logo is offered. Nothing easier than that with a few lines of TypoScript. To make it easy to replace later, you should use the following structure.

```
page.headerData.20 = TEXT
page.headerData.20.value = http://meine-domain.de/fileadmin/template/img/logo.png
page.headerData.20.wrap = <img rel="image_src" href="|" />
```

This sets the logo from the fileadmin folder, and Facebook picks it up automatically. To be on the safe side I use the absolute URL. Of course it's more flexible to move the base URL into a constant and include that, but for having a look this will do.


## Overriding it with tt_news

When you share the single view of a tt_news entry, the selected news image should be shown. Create an `Extensiontemplate` on the page in question and override the property in `page.headerData.20.value` with the value from the entry.

The problem is that the editor can attach as many images as he likes to the tt_news entry. Facebook should only get the first one. What needs to be done?

1. Read the current tt_news entry
1. Get the field `image`
1. Cut the contents apart at the comma `,`
1. Select the first value
1. Create the absolute URL to the upload

And TypoScript wouldn't be TypoScript if that weren't possible "without any problem". If you know how:

```
page.headerData.20 = RECORDS
page.headerData.20 {
	source = {GPvar:tx_ttnews|tt_news}
	source.insertData = 1
	tables = tt_news
	conf.tt_news >
	conf.tt_news = TEXT
	conf.tt_news.field = image
	conf.tt_news.split {
		token = ,
		cObjNum = 1
		returnKey = 0
	}
	conf.tt_news.wrap = http://meine-domain.de/uploads/pics/|
}
```

The element `RECORDS` starts a database query. The news ID that was passed in is used as the source. Then the `split` command cuts the result apart and the first piece is returned (`returnKey`).


## Conclusion

If you know how, TypoScript is a very powerful and comprehensive language for solving all possible and impossible tasks.

After many hours of practice you will get the hang of it eventually. Just don't give up!
