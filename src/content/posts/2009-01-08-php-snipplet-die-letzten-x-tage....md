---
title: "PHP Snippet: The Last X Days..."
abstract: "This **Gregorian calendar** is known to have its pitfalls. Luckily, PHP offers a very simple way to go through **the last X days**. Without worrying about **new months**, **new years** and **leap years**."
categories: "PHP"
redirect_from: "2009/01/08/php-snipplet-die-letzten-x-tage---/"
slug: "php-snipplet-die-letzten-x-tage"
---

The secret is my current favourite function [strtotime($str)](http://www.php.net/strtotime "My favourite function: strtotime"). It tries to turn the string you pass it into a timestamp. That works not only with dates (10.03.1985 or 3/10/85) but also with **relative values**!!

```bash
for($i = 0; $i <= 10; $i++) {
    $timestamp = strtotime("-{$i} days");
    echo $timestamp." = ".date("d.m.Y", $timestamp). "<br>";
}
```

The **for() loop** goes from 0 to 10 and runs the following code. The parameter _"-{$i} days"_ takes us back day by day and generates a timestamp. You can process it as usual, e.g. with [date()](http://www.php.net/date "Quite nice too: date()"). The time stored in it is the current time.
That's easy to prevent! To get the timestamp of -X days **from 0:00 to 23:59**, you only need small modifications. The function strtotime() gets a timestamp with the current time as its second parameter. This helps: [mktime()](http://www.php.net/mktime "Can't do without it: mktime").

```bash
for($i = 0; $i <= 10; $i++) {
    $start = strtotime("-{$i} days", mktime(0, 0, 01));
    $ende = strtotime("-{$i} days", mktime(23, 59, 59));
    echo "Von ".date("d.m.Y H:i", $start). " bis ".date("d.m.Y H:i", $ende)."<br>";
}
```

Now you can use the timestamps beautifully to build statistical database queries, send emails or save text files; the sky's the limit. And other people take care of the calendar's pitfalls. Wonderful!
Does anybody know a better solution?
