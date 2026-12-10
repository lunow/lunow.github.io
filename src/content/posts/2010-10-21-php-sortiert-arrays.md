---
title: "PHP Sorts Arrays"
abstract: "Today I once again had to **sort** an array. When you program, you have to sort arrays all the time. It gets really exciting with **multidimensional arrays** and your own conditions to sort by. And again and again you search for the same terms and land on the same pages. This post puts an end to that, **if you want to sort a multidimensional array with your own function**."
categories: "PHP"
redirect_from: "2010/10/21/php-sortiert-arrays/"
---

## Requirements
In my project I was faced with the following array:

```php
$data = array(
    array('title' => 'Ape Unit', 'value' => '5'),
    array('title' => 'faf', 'value' => '1'),
    array('title' => 'Kiwi Service', 'value' => '3')
);
```

This (dynamically generated) data is turned into a chart. The data comes from a **TYPO3 extension**, and the chart is included by an extension too. The editors can choose which records should be shown.
The values change all the time, but the corporate design says that the biggest value always comes first in the chart. So the request landed on my desk to **sort the records by their content**.

## First thought
No problem, PHP has plenty of [functions to sort arrays](http://de3.php.net/manual/en/array.sorting.php "The various sorting functions for arrays"). The function [usort](http://de2.php.net/manual/en/function.usort.php "Usort sorts arrays") lets you use a **user-defined function** for the sorting. It looks something like this:

```php
$data = array(); //siehe oben
function cmp($a, $b) {
    return $a['value'] > $b['value'] ? 1 : -1;
}
usort($data, 'cmp');
```

**Works.** But what if the next client's corporate design says that the lowest value should come first? And we do write reusable objects, so on to the second thought.

## Second thought
The sorting happens in a class that gets a variable on initialisation, which tells it the direction. But you can't easily get at this variable, because the user function for sorting is defined right before the call or has to be a static method of the object.
Luckily there's a solution for this too. The magic word, or rather the magic function, is [create\_function](http://de2.php.net/create_function "Create a PHP function"). It creates a PHP function on the fly, which you then pass to **usort** as a parameter:

```php
$cmp = create_function('$a, $b', 'if('.$order.' == 2) {
    return $a["value"] < $b["value"] ? -1 : 1;
}
if('.$order.' == 3) {
    return $a["value"] > $b["value"] ? -1 : 1;
}');
usort($table, $cmp);
```

**Nice, isn't it?** That was a difficult birth, and I'm not sure I find the result perfect. It doesn't look really pretty in the code. Maybe somebody has a better idea?
