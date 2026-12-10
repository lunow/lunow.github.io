---
title: "TYPO3 Extension: Kiwi Slider!"
abstract: "[**Yippee yeah: there's a new version!**](http://www.interaktionsdesigner.de/2008/09/09/typo3-extension-kiwi-slider-2/) We did it! Together with Matthias Haack I've published my first extension in the TYPO3 [repository](http://typo3.org/extensions/repository/view/kiwi_slider/1.0.1/). With the new extension kiwi\\_slider it's very easy to add a slider in the style of [Coda](http://www.panic.com/coda/) to your own website. [Even a better one](http://jqueryfordesigners.com/coda-slider-effect/)! Without JavaScript the slider stays pleasantly usable! Tested in Firefox 3, Internet Explorer 6 and 7, Safari and Opera. Explanations and details follow, or **[download it right away](http://www.interaktionsdesigner.de/stuff/T3X_kiwi_slider-0_0_2.zip).**"
categories: "Kiwi Slider, TYPO3"
redirect_from: "2008/08/16/typo3-extension-kiwi-slider/"
---

## 1\. Installation
Very easy. Download the extension and install it via the extension manager. One field has to be added to the table "tt\_content".

## 2\. Adding it to the page
Create a new content element of the type "Plugin" and select the Kiwi Slider in it. You then get a field where you choose the pages to show in the slider. The titles of the pages appear in the list above the slider, their entire content in its content area. That's it!

## 3\. Configuration and customising
A simple default look is stored in plugin.tx\_kiwislider\_pi1.\_CSS\_DEFAULT\_STYLE and can be edited or replaced.
If your project already has jQuery, you have to stop the plugin from including it again:

```
plugin.tx_kiwislider_pi1.insert.jQuery >
```

You can easily adjust the size with TypoScript. These values override the ones in the CSS file.

```
plugin.tx_kiwislider_pi1 {
  width = 800
  height = 300
}
```

Alternatively, you could change the CSS rules in question. To customise the whole layout, you should move the CSS into an external file.

## 4\. Outlook
We'd love to hear about your experiences, and we have lots of ideas for further tweaks. Subscribing to the RSS feed is recommended.
