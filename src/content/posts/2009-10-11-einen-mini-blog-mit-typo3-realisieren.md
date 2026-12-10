---
title: "Building a Mini Blog with TYPO3"
abstract: "The [Kiwi Service](http://www.kiwi-service.de \"Computer and media service from Berlin\") (my company) has finished its latest project with great pleasure: the website of the [Lauscherlounge](http://www.lauscherlounge.de \"Kiwi builds the relaunch of the Lauscherlounge\") shines in a beautiful new design. With TYPO3 in the background it offers the usual comfort, the grief but above all the joy and efficiency! One of many nice little details is **Olis Notizblog** (Oli's notepad, with a g) on the right-hand side. It's a widget where new content can be added every now and then without any fuss. The special thing is that each piece of content consists of an image (the handwriting) and its transcript. In other words, **text with image**. That of course rings a bell with the trained TYPO3 ear. And that's exactly how the data is stored. **In content elements.** This tutorial describes the **setup**, **management** and **output** of a mini blog that's easy to maintain and presents information without a lot of features."
categories: "TYPO3"
redirect_from: "2009/10/11/einen-mini-blog-mit-typo3-realisieren/"
---

## Backend
Create a **page that isn't visible in the menu**, give the editor access to it and note down the ID (e.g. _50_). Now you should add some test content there. Very simple so far.

## TypoScript
Either you define **your own marker** in the template or, and this is what I'd recommend, you set up the marker for the right column as a **COA**. A COA is a collection of objects that are output one after the other. The first step is simply to output the **content of the right column** from the backend:

```
page.10.marks.RIGHT = COA
page.10.marks.RIGHT.50 = CONTENT
page.10.marks.RIGHT.50 {
    table = tt_content
    select.orderBy = sorting
    select.where = colPos = 2
    select.languageField = sys_language_uid
}
```

With this structure, which you can safely use for the left and the main column too, you have **absolute flexibility** on the subpages. Oli's blog only appears on the home page. So create an **extension template** and extend the marker _RIGHT_:

```
page.10.marks.RIGHT.40 = PHP_SCRIPT
page.10.marks.RIGHT.40.file = fileadmin/template/scripts/olis_notizblog.php
```

A **PHP script** is added to the marker, before the menu.

## PHP script
We're nearly there. Create a file at the path given above. There are two things to keep in mind:

1. Everything that should appear in the marker later has to be written to the variable _$content_
2. Even if the test server supports the PHP short tags _<? ... ?\>_, you shouldn't use them any more! They're supposed to be dropped in PHP 6, and plenty of configurations already forbid them now, so the code is simply output as text.
The first task is to read the newest element from the **tt\_content table**. So we have to sort by time, and the element has to be stored on the right page (_ID 50_). You get that by querying the column **PID**.

    $posts = $GLOBALS['TYPO3_DB']->exec_SELECTgetRows(
        'uid, header, bodytext, image',
        'tt_content',
        'pid = "50" AND deleted = "0" AND hidden = "0"',
        '',
        'sorting ASC',
        1
    );

The extremely handy command _exec\_SELECTgetRows_ expects the following parameters: the fields to read, the table you want, the WHERE condition, grouping if needed, the sort order and the number of results you expect.
That's hard to remember of course, but luckily there's [documentation](http://typo3.org/fileadmin/typo3api-4.2.6/ "TYPO3 API") to look it up.
Unlike _exec\_SELECTquery_, _exec\_SELECTgetRows_ doesn't return a database resource, but an object with all the rows it found. In our case that's only one, and it will always be just one, so you can always get at it like this:

```
$post = $posts[0];
```

Now it's just a question of what you need and a test output with _print\_r($post)_ to get a result:

```php
$content = '<div class="blog">';
$content.= '<h3>'.$post['header'].'</h3>';
$content.= '<p>'.$post['bodytext'].'</p>';
$content.= '</div>';
```

## Conclusion
And Bob's your uncle/**blog**! The newest element from the hidden page now always appears above the main menu. Sure, you could have solved the whole thing with pure TypoScript, but in my view this solution is more flexible. Maybe the content is supposed to appear on Twitter, Facebook, MySpace and SpiegelOnline soon. Then it's nice to have a script where you can go wild.
All that's left to say is: [listen to more audiobooks](http://www.lauscherlounge.de "Audiobooks, great literature at the Lauscherlounge!")!!!
