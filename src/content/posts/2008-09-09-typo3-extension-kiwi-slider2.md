---
title: "TYPO3 Extension Kiwi Slider"
abstract: "The first beta of my TYPO3 extension **Kiwi Slider** is out, and it now carries the proud version number 1.1.0\\. As a reminder: with this extension you can create a content slider quickly and easily, in the style of the [Coda website](http://www.panic.com/coda/). It is based on [jQuery](http://www.jquery.com) and the tutorial by [jQuery for Designers](http://jqueryfordesigners.com/coda-slider-effect/). [Download it here](http://typo3.org/extensions/repository/view/kiwi_slider/1.1.0/)."
categories: "Kiwi Slider, TYPO3"
redirect_from: "2008/09/09/typo3-extension-kiwi-slider/"
---

The new version has more settings and integrates the JavaScript files better. With TypoScript you can explicitly include or leave out every single plugin it needs.

```
plugin.tx_kiwislider_pi1 {
  include.jQuery >
}
```

In this example the JavaScript framework jQuery is not included. You control _localScroll_, _serialScroll_ and _scrollTo_ in just the same way.
The **arrows** setting controls the arrows.

```
plugin.tx_kiwislider_pi1 {
  arrows.hide = 1
}
```

This setting hides the arrows completely. In **arrow.left** and **arrow.right** you can specify new image files.
Another new property is **showRecords**. If you set it, only that number of page elements gets loaded into the slider. So to show just the first content element, this is all you need:

```
plugin.tx_kiwislider_pi1 {
  showRecords = 1
}
```

Easy, isn't it?
You can download it from the [TYPO3 Extension Repository](http://typo3.org/extensions/repository/view/kiwi_slider/1.1.0/). There is more information in the docs. Have fun!
