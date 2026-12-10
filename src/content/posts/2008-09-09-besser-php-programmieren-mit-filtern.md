---
title: "Better PHP Programming with Filters"
abstract: "Today [Nettuts](http://nettuts.com/), a blog worth reading, has the post [10 Principles of the PHP Masters](http://nettuts.com/articles/10-principles-of-the-php-masters/). It's packed with interesting links and valuable insights from the PHP gurus. Definitely a nice read. New to me and really useful are PHP's [filter functions](http://www.php.net/manual/de/book.filter.php). How handy is that? Here's a quick start."
categories: "PHP"
redirect_from: "2008/09/09/besser-php-programmieren-mit-filtern/"
---

## Checking whether filters are available
The functions in question only arrived with PHP 5. So before using them, you should check whether they're available at all:

```php
if (!function_exists('filter_list')) {
  die('Sorry, dieses PHP ist zu alt.');
}
```

(If not, we'll just leave out the filters - haha)

## Oh, and which ones are there?
Okay, we didn't die. With a few simple lines we can print which filters the system has:

```php
$filters = filter_list();
foreach ($filters as $filter) {
  echo "- ".$filter."<br>";
}
```

With shining eyes we then discover gems like **int**, **email** and **url**. Sounds good already.

## Using filters
PHP has a simple function for checking a variable. It's called [filter\_var](http://www.php.net/manual/de/function.filter-var.php)($daten, FLAG). The variable ($daten) holds the data to check. FLAG is a constant that says what gets checked. Here's a simple example that checks whether the input is an integer:

```php
if(filter_var($_GET["input"], FILTER_VALIDATE_INT)) {
  echo "Es ist eine Zahl!";
}
```

The last part, after the underscore, is the name of the filter (see the list above). With FILTER\_VALIDATE we tell the function to check the variable. But that's not all!

## Changing data with filters
You can also **change** the data you pass in. To do that, just use SANITIZE instead of VALIDATE. An example:

```php
echo filter_var($_GET["input"], FILTER_SANITIZE_STRING);
```

With this super function, the call

```javascript
index.php?input=<script>alert("Böse!");</script>
```

outputs nothing more than **alert("Böse!");** (evil!). Nice, isn't it?

## More information
That's it - summed up very briefly so I don't forget all this stuff. You can find detailed information, and an announced second part, at [Devolio](http://nettuts.com/articles/10-principles-of-the-php-masters/) or directly in the [PHP manual](http://www.php.net/manual/de/book.filter.php).
