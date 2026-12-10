---
title: "Kiwi Teaser Version 1.1.0"
abstract: "Since yesterday the new version of my extension Kiwi Teaser is available in the [repository](http://typo3.org/extensions/repository/view/kiwi_teaser/current/ \"Kiwi Teaser in the TYPO3 repository\"). It brings an icon for the teaser content elements and fixes a small bug in the generated resource paths. But the really interesting new feature, the one that justifies this post, is that you can now do the **complete configuration via TypoScript**. That lets you include a teaser port directly via TypoScript and assign it to a marker, for example. On top of that, this handy extension can read **any table you like**!"
categories: "Kiwi Teaser"
redirect_from: "2010/03/04/kiwi-teaser-version-1-1-0/"
---

## Including it via TypoScript
After the installation you have the object **plugin.tx\_kiwiteaser\_pi1** in TypoScript. You can assign it to a marker and fill it with content using the properties **content** and **ports**.

```
page.10.marks.CONTENT < plugin.tx_kiwiteaser_pi1
page.10.marks.CONTENT {
    content = pages_21, tt_content_123, pages_22, tx_kiwiteaser_content_2
    ports = 4
}
```

And bam, in the frontend \#\#\#CONTENT\#\#\# is replaced by a cool Kiwi Teaser with four slots and the records you listed in **content**. The format is simple: name of the database - underscore - UID of the record. Teaser contents you created specially are in the database **tx\_kiwiteaser\_content**.

## Using any database
If you describe the contents via TypoScript, you can of course use any database you like. Yes, that works! So that the extension knows which columns to read, you have to tell it via TypoScript. For example, you could tease your best frontend users:

```
plugin.tx_kiwiteaser_pi1 {
tables.fe_users {
    title = name
    content = address
    image = image
}
}
```

The format should be self-explanatory. The content of the column name ends up in the marker \#\#\#TITLE\#\#\# and so on. Then you only have to assign the record to the teaser. Following the example above, like this:

```
page.10.marks.CONTENT.content = fe_users_1, fe_users_3, pages_12, tt_content_21
```

Nice, isn't it?

## More comfort for editors
To allow **more tables** in the teaser, and above all to select them in the backend, you unfortunately still have to get your hands dirty in the source code. In the file **typo3conf/ext/kiwi\_teaser/ext\_tables.php**, the array **$tempColumns** from line 33 on defines the field **tx\_kiwiteaser\_teasers** as a database relation field. Line 41 lists all the allowed database names under the key **allowed**. To let your editors select users, extend that entry:

```php
$tempColumns['tx_kiwiteaser_teasers']['allowed'] = 'tx_kiwiteaser_content,pages,tt_content,fe_users';
```

## Outlook and further development
If you look closely you'll notice line 40, which is commented out and still allowed tt\_news. We're working on that at the moment. What has to get better is the **linking to selected contents**.
Also on the list is a **dynamic display of teaser contents**. That means, for example, reading all pages below a starting point, or setting various conditions.
If you could use these features in your project or have more ideas, you're very welcome to talk to [us](http://www.apeunit.com "Web development from Berlin") about it.
