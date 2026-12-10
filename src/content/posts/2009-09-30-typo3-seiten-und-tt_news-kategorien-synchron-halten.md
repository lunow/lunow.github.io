---
title: "Keeping TYPO3 Pages and tt_news Categories in Sync"
abstract: "A really lovely topic again today: it's about pages in a TYPO3 project and the news that belongs to these pages. The requirement is to keep **tt\\_news categories** up to date whenever pages are **created** or **changed**. If the editor creates a new page called \"_Zimmerschlacht_\", they could then switch to the list view and create a new **news category**. But try getting that across to a _DAE_ (the dumbest assumable editor, close relative of the dumbest assumable user). And why talk yourself hoarse when it can be done **automatically**?! TYPO3 gives you a way to step into the **saving of records** with a hook. And there you can go wild. It also works with **DAM categories** and any other **database requirement** you can imagine."
categories: "TYPO3"
redirect_from: "2009/09/30/typo3-seiten-und-tt_news-kategorien-synchron-halten/"
---

## Preparation
When the editor does something in a certain branch of the page tree (creates, edits or deletes a page), a script has to react to it. For that, create a file in your **favourite place** and remember both path and name. My suggestion:

```
fileadmin/template/hooks/class.tx_createCategories_tcemainprocdm.php
```

Later, TYPO3 looks in this file for a class. We can choose its name ourselves too.

```
class tx_createCategories_tcemainprocdm {
}
```

## Understanding hooks
Hooks are functions that get called while a script is running. Usually TYPO3 creates an **object of the class you passed**, and the script looks for a matching function with a **fixed name**.

## Finding hooks
Google is of course the number one place to go, but the **source code** of the file in question gives you good clues too. As the suggestions above already show, I'm after _class.t3lib\_tcemain.php_, which takes care of all database operations. The [Core API](http://typo3.org/documentation/document-library/core-documentation/doc_core_api/4.2.0/view/) is a good starting point. After some back and forth you know that the hook you need is called _processDatamap\_afterDatabaseOperations_.

## Registering hooks
The _$GLOBALS array_ is extended in the file _localconf.php_. You'll mostly find the exact names in the documentation or the source code. To react to changes to pages, add the following line:

```php
$GLOBALS["TYPO3_CONF_VARS"]["SC_OPTIONS"]["t3lib/class.t3lib_tcemain.php"]["processDatamapClass"][] = "fileadmin/template/hooks/class.tx_createCategories_tcemainprocdm.php:tx_createCategories_tcemainprocdm";
```

The value is split into two parts by a colon: the first is the **path to the file**, the second the **name of the class to initialise**.
**Don't forget to clear the cache!!!** Otherwise it will drive you up the wall!

## Adding the logic
All clear so far? TYPO3 creates a new page, then initialises the object we just named, looks in it for the function _processDatamap\_afterDatabaseOperations_ and runs it. So in the script in fileadmin you get going and do what you have to do:

```php
class tx_createCategories_tcemainprocdm {
    function processDatamap_afterDatabaseOperations($status, $table, $id, $fieldArray, &$reference) {
    }
}
```

The parameters are the exciting part:

* **$status** tells you what the user did. e.g. "new"
* **$table** says in which table the user did it. e.g. "pages"
* **$id** contains the UID of the record (but with limitations! See below).
* **$fieldArray** contains the new fields. If the editor only changed the title, then only the new title is in there, in an associative array.
* **$reference** is an object and contains any content that was already there.
Armed with this information you can already achieve quite a lot. You can also output data with an _echo_, no problem. It shows up above the form in the backend. Not pretty, but you can read something.

## Finding the right UID
The problem is that for a new record, the parameter _$id_ holds a temporary UID. Something like _NEW\_2352_. So definitely not an integer, but a **string**. But the hook runs after saving, so you have to get the right UID from _$reference_:

```php
if(!is_numeric($id)) {
    $id = $reference->substNEWwithIDs[$id];
}
```

I only picked that up on some mailing list. Self-explanatory is something else.

## Creating new categories
Back to the requirement. When an editor creates a new page, **a new category has to be created** too. So first we have to check whether a page was created at all and whether the title was changed:

```php
if($table == 'pages' && $id > 0 && !empty($fieldArray['title']) {
    //hier gehts weiter
}
```

This condition also has to make sure that the page is in the right place. You can do that with the **PID** or, as in my case, with your own page type. You'll find both in the array _$reference-\>checkValue\_currentRecord_.

```
if($status == 'new')
```

Something nice at last. Alternatively, you could react to the different operations with a switch. Whatever you prefer. So if a new page was created in the right position, all we do is save one row in the table _tt\_news\_cat_:

```php
$GLOBALS['TYPO3_DB']->exec_INSERTquery(
    'tt_news_cat',
    array(
        'pid' => 194,
        'title' => $fieldArray['title'],
        'shortcut' => $id
    )
);
```

## Renaming pages and categories
Here the array _$reference-\>checkValue\_currentRecord_ comes into play again. When a page is updated, it contains the old title, and _$fieldArray_ contains the new one. Nice thing, that, and only a handful of lines to **identify** and **rename** the matching category:

```php
$GLOBALS['TYPO3_DB']->exec_UPDATEquery(
    'tt_news_cat',
    'title = "'.$reference->checkValue_currentRecord['title'].'"',
    array(
        'title' => $fieldArray['title']
    )
);
```

After these two examples, deleting shouldn't cause you any trouble either. The editor won't even notice, but the efficient part of the web developer's heart is already beating faster.
If you have a bit of PHP experience, you should definitely take a closer look at **hooks**.
