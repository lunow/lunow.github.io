---
title: "Managing Multiple Domains in One TYPO3 Project"
abstract: "Many small projects don't need their own TYPO3 installation. With this tutorial you can set up a simple website, for example with news, a few personal pages and a contact form - **without an installation**, a new database and yet another entry on the list for bugfix updates. But **with RealURL**! This tutorial is about TYPO3 **version 4.3**, but I suspect it works in all newer versions. Let's go!"
categories: "TYPO3"
redirect_from: "2009/12/08/mehrere-domains-in-einem-typo3-projekt-verwalten/"
---

## Preparations
A current TYPO3 installation with the extensions you need (RealURL above all) and a few domains that all point to the same directory. That's enough.

## The page structure
Right below the globe comes the **root page**. It contains the basic **TypoScript** that all domains share. It's worth building a simple layout and creating all the markers you need, so that you have something to show quickly later. You can also **preconfigure** tt\_news, mailformplus, kiwi\_slider or whatever else here.
Below root, **every domain gets its own page**. These have the following properties:

* Type: shortcut - to first subpage
* Hide in menu
* Page title same as the domain
* Exclude from speaking URL
Every page needs its domains assigned via **List** \> **New record** \> **System Records** \> **Domain**. It's best to start with the main domain, for example www.kiwi-service.de - **without a redirect**.
A second record then gets the domain kiwi-service.de **with a redirect** to www.kiwi-service.de. You should tick the checkbox for passing parameters on to the redirect URL, and save.

## TypoScript
It's worth building a complete template on the root page. I recommend creating the most important markers, like menu, content and sidebar, as **COA elements**, with the main content always included at level 50. Then you can simply extend the markers on the subpages.
You can control a lot with constants. The **start ID for the menu**, for example. You define any name you like in the constants:

```
menu.special.value = 123
```

In TypoScript you can then access these properties with the syntax **{$NAME}**. Simplified, it could look like this:

```
MENU = COA
MENU.50 = TMENU
MENU.50.special.value = {$menu.special.value}
```

This way you can control the basics of every website with constants. But don't overdo it. Ideally they cover the basic settings, so that you can see something and click around. All changes to structure and layout then happen specifically in the extension template of the page.
The most important thing is to set the **base URL**. Either with constants or directly in the template:

```
config.baseURL = http://www.kiwi-service.de
```

## RealURL
Now for the best part (_slight irony_), so that we can enjoy our nice domains: **RealURL**. Once it's installed, without automatic configuration, the most important task is to set the right **rootpage\_id** for every domain.
To write as little as possible twice, we start with a default configuration:

```php
$tx_realurl_config = array(
'init' => array(
'enableCHashCache' => true,
'appendMissingSlash' => 'ifNotFile',
'enableUrlDecodeCache' => true,
'enableUrlEncodeCache' => true,
'emptyUrlReturnValue' => '/',
),
'preVars' => array(),
'postVarSets' => array(
'_DEFAULT' => array(),
),
'pagePath' => array(
'type' => 'user',
'userFunc' => 'EXT:realurl/class.tx_realurl_advanced.php:&tx_realurl_advanced->main',
'spaceCharacter' => '_',
'languageGetVar' => 'L',
'expireDays' => 3,
),
);
```

It's the same for all of them and should also contain the configuration for tt\_news and other extensions. Now we assign it to every **main domain**.

```php
$TYPO3_CONF_VARS['EXTCONF']['realurl'] = array(
    'www.alexandrepeschel.de' => $tx_realurl_config,
    'www.kiwi-service.de' => $tx_realurl_config,
);
```

You can ignore requests without www, because TYPO3 redirects them. Next we set the **UID** of the respective TYPO3 start page for every domain. That's how RealURL understands which part of the page tree belongs to which domain.

```php
$TYPO3_CONF_VARS['EXTCONF']['realurl']['www.kiwi-service.de']['pagePath']['rootpage_id'] = 12;
$TYPO3_CONF_VARS['EXTCONF']['realurl']['www.alexandrepeschel.de']['pagePath']['rootpage_id'] = 34;
```

When you play around with it, remember that clearing the frontend cache does **not** clear the RealURL cache! You do that via **Info** \> **root page** \> **RealURL management**. There's some very interesting information hidden in there!

## Conclusion
That was quick and effective! If you want to see it in action, go to our new company website [www.kiwi-service.de](http://www.kiwi-service.de "The new agency from Berlin") and to [www.alexandrepeschel.de](http://www.alexandrepeschel.de "Alexandre Peschel"), the website of my dear colleague. Some of it is still under construction, and soon my personal website will move there too. But not until it's on the new server!
If you enjoyed this tutorial and feel like building **a lot more awesome shit** with us, then apply for a job! [We're looking for web developers with ideas and drive!](http://www.kiwi-service.de/jobs/ "Agency from Berlin is looking for cool people!")
