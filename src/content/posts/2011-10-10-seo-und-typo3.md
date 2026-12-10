---
title: "SEO and TYPO3"
abstract: "We have built a few very nice TYPO3 websites, and now they should be easy to find on the internet too. So this issue is about **optimising a TYPO3 website** with as little effort as possible and quick results. One thing first: next to **on-site optimisation**, off-site optimisation plays an important role. But that one is like rowing against the current. If you let up, you drift back. Somebody said that, sadly I can't remember who, but it's true. So for lasting, successful search engine optimisation you have to reach into your pocket, like it or not, and hire [a good agency](http://www.apeunit.com \"I would even say the best agency\"). But there are a few tricks for the small budget too."
categories: "TYPO3"
redirect_from: "2011/10/10/seo-und-typo3/"
---

## RealURL or CoolURI
Readable URLs are insanely important, of course, and the foundation of any optimisation. The extension manuals and Google offer more than enough guides and tutorials.
Since RealURL has driven me up the wall several times in the past, I currently prefer [CoolURI](http://typo3.org/extensions/repository/view/cooluri/current/) for websites of a manageable size.
CoolURI keeps its entire configuration in one XML file. You find the basis for it in `typo3conf/ext/cooluri/test/CoolUriConf.xml`, and you have to move it from there to the `typo3conf/` folder. The configuration is quite manageable, commented and comes with decent defaults.
At root level you have to rename the `_.htacces` file that ships with TYPO3 to `.htaccess`. Then activate the extension in TypoScript:

```
config.baseURL = http://www.deineseite.de/
config.tx_cooluri_enable = 1
config.redirectOldLinksToNew = 1
```

Now clear the cache and reload the frontend - done. Beautiful URLs.

## Google Sitemap
Install the extension [mc\_googlesitemap](http://typo3.org/extensions/repository/view/mc_googlesitemap/current/). After the import and the database update, create a new page and put a content element "Menü / Sitemap" (menu / sitemap) on it.
Once that is selected, choose the type `Google Sitemap für Seiten` (Google Sitemap for pages) and the root page as the starting point. As simple as that! With Google Webmaster Tools you can have the sitemap checked and throw it straight into the search giant's hungry spider mouth.

## Google Webmaster Tools
To get some help from the almighty internet giant, sign up for Google Webmaster Tools and add your own website. Here you find useful information about errors, search queries and spider results.
[https://www.google.com/webmasters/tools/](https://www.google.com/webmasters/tools/)

## Meta tags
Various sources claim that Google no longer uses this data for indexing. Still, it appears as the description in the search results or when the page is shared on Facebook. The page properties already have fields so that the editor can fill them in. You only have to get them into the HTML output with a few lines of TypoScript:

```
page.meta.keywords.field = keywords
page.meta.description.field = description
```

## Page title
The closer a term is to the front, the more important it is considered to be. In TYPO3 there are two ways to change the default behaviour of the page title, "project name: page name".
Either with a TypoScript property:

```
config.pageTitleFirst = 1
```

Or by suppressing the default output and generating the title tag yourself:

```
config.noPageTitle = 2
page.headerData.10 = TEXT
page.headerData.10.field = subtitle // title
page.headerData.10.wrap = <title>| &nbsp; - deinedomain.com</title>
```

To fill the page title with keywords without making the menu explode, use the fields "Page Title" and "Alternative Navigation Title" in the backend. The first is output in the title tag, the second is used in the menu.
On top of that, RealURL offers the field "Speaking URL path Segment", which lets you influence the URL.

## Conclusion
**Search engine optimisation** is a long and laborious topic. [We](http://www.apeunit.com "The internet agency from Berlin") always sell "search engine friendly" websites. Besides putting the tips above into practice, you can't do without a clean HTML structure and confirmation from the W3C validator that it's free of errors.
Apart from collecting links from outside, what do you do to push your TYPO3 projects further to the front? Write me!
