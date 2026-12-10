---
title: "processDatamap_postProcessFieldArray()"
abstract: "Sometimes you hate TYPO3 for these function names. Then you figure out what they mean, and you fall in love with the giant CMS all over again. In this post I want to explain how hooks and the TCEMain object get you into TYPO3's internal save functions. You need that for your own extensions, or when you want to manipulate the data before it gets saved."
categories: "Entwicklung, TYPO3"
redirect_from: "2008/09/25/processdatamap_postprocessfieldarray/"
---

Let me say up front that Robert Lemke has already written a [detailed tutorial in English](http://typo3.org/development/articles/how-to-use-existing-hooks/) that explains the whole thing very well and clearly. If you don't have that much time or don't feel like reading English: have fun!

## Your own class
We need a new file to hold our own functionality. It needs one single function, the one already mentioned in the title: **processDatamap\_postProcessFieldArray**.

```php
class tx_EXTNAME_tcemainprocdm {
	function processDatamap_postProcessFieldArray($status, $table, $id, &$fieldArray) {
		// ACTION!
	}
}
```

Here and in everything that follows, replace _EXTNAME_ with your own.
So we create a function that takes a whole bunch of parameters. In Robert Lemke's version it also has a **&$this** as the last parameter, but on my machine it moaned about that.
**$status** contains the chosen action (e.g. "update" or "insert").
**$table** holds the table in question.
And **$id** identifies the record concerned. That's enough for my purposes.

## Registering the hook
For this we switch to the file **ext\_localconf.php** and add a line that references our class:

```php
$GLOBALS["TYPO3_CONF_VARS"]["SC_OPTIONS"]["t3lib/class.t3lib_tcemain.php"]["processDatamapClass"][] = "EXT:EXTNAME/class.tx_EXTNAME_tcemainprocdm.php:tx_EXTNAME_tcemainprocdm";
```

So our hook is assigned to the file **t3lib\_tcemain.php**. Make sure that you add a new element to the array. Thanks to the construct _file path**:**class name_ you don't need to include anything with _require_. Handy!

## That's it!
Couldn't be easier. If you echo something in your own function, it shows up above the bar with the save buttons after you save a record. So don't be shy, and have fun with the logic monster TYPO3!
