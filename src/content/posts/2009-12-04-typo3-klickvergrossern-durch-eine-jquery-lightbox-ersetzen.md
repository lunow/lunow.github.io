---
title: "Replacing TYPO3's Click-Enlarge with a jQuery Lightbox"
abstract: "If jQuery is included on a page (e.g. through the cool extension [Kiwi Slider](http://www.interaktionsdesigner.de/2008/09/09/typo3-extension-kiwi-slider-2/ \"Kiwi Slider\")), it doesn't get along with other JavaScript frameworks like MooTools or Prototype. In general you should stick to one framework. If you absolutely need both, it's worth looking for jQuery's [noConflict mode](http://docs.jquery.com/Core/jQuery.noConflict \"jQuery noConflict\"). But if that _absolutely_ only comes from a lightbox, you should sit down for a moment, pick a suitable clone ([here's the big lightbox matrix](http://planetozh.com/projects/lightbox-clones/ \"Lightbox clone matrix\")) and replace **TYPO3's click-enlarge** with it. That's quick, effective and explained in this post."
categories: "jQuery, TYPO3"
redirect_from: "2009/12/04/typo3-klickvergrossern-durch-eine-jquery-lightbox-ersetzen/"
---

## Preparations
For my current project I picked the lightbox clone [TopUp](http://gettopup.com/ "TopUp"). Looks very promising. So, whichever clone you choose: **download the files** and **include them in your project**. That means at least jQuery and the plugin itself, and in many cases a CSS file too. Firebug tells you in the _Script_ tab whether it worked.
TopUp doesn't need a CSS file, but it does need **an images and a players folder**. The latter contains SWF files for playing various media. You can adjust the paths with JavaScript:

```php
TopUp.host = 'http://www.kiwi-service.de/';
TopUp.images_path = 'fileadmin/template/img/topup/';
TopUp.players_path = 'fileadmin/template/flash/';
```

## Including the JavaScript
TopUp has one special feature: it loads the JavaScript files it needs dynamically. For that it needs the **complete javascripts/jquery folder**. This has to be in the same folder as **top\_up-min.js**.

```
fileadmin/template/js/top_up-min.js
fileadmin/template/js/jquery/...
```

## Test
All the files we need are included and visible in Firebug. To test whether it works, I add a content element of type HTML and put my own image in it. There are test images in the _images_ folder.

```html
<a href="fileadmin/template/img/topup/photos/1.jpg" class="top_up">
    <img src="fileadmin/template/img/topup/thumbnails/1.jpg">
</a>
```

It works, wonderful! If not, compare your own page with the [examples](http://gettopup.com/examples "TopUp examples").

## TypoScript
Now we only have to drive that ugly JavaScript popup out of **TYPO3**. Here's my configuration for **version 4.3**

```
temp.imageLinkWrap = 1
temp.imageLinkWrap {
enable = 1
typolink {

parameter.cObject = IMG_RESOURCE
parameter.cObject.file.import.data = TSFE:lastImageInfo|origFile
parameter.cObject.file.maxW = {$styles.content.imgtext.maxW}
parameter.override.listNum.stdWrap.data = register : IMAGE_NUM_CURRENT

title.field = imagecaption // title
title.split.token.char = 10
title.if.isTrue.field = imagecaption // header
title.split.token.char = 10
title.split.returnKey.data = register : IMAGE_NUM_CURRENT
parameter.cObject = IMG_RESOURCE
parameter.cObject.file.import.data = TSFE:lastImageInfo|origFile
ATagParams = target="_blank"
}
}

tt_content.image.20.1.imageLinkWrap >
tt_content.image.20.1.imageLinkWrap < temp.imageLinkWrap 
```

First we create and configure the temporary object **temp.imageLinkWrap**. The last setting, **ATagParams**, is the interesting one - it gives every link the class _top\_up_, so that the plugin takes care of the images.
Then we overwrite the default enlargement in **tt\_content.image.20.1.imageLinkWrap**. **Clear the cache** and reload the page, done!

## TopUp specialities
This TopUp really is a lovely thing. With the function **addPresets()** you can define presets for links in certain areas of the DOM. For example, to group all images that belong to **one content element**:

```css
TopUp.addPresets({
".csc-textpic-imagewrap a": {
group: "images"
}
});
```

That means all TopUp links in the div **.csc-textpic-imagewrap** are assigned to the group _images_. In the overlay you then get previous and next arrows.

## Conclusion
How you initialise and configure a lightbox varies, of course. But there are some nice and elegant tools that are worth using. Especially together with the brand new TYPO3 version 4.3 - a great step with nice improvements. Make sure you take a look. And include TopUp!
