---
title: "Cool Template System for PHP"
abstract: "I put a few hours into a **template system for PHP**. Before that I had a look at Smarty and many other solutions, of course, but none of the approaches made me really happy. Wrapping markers in \"made-up\" characters, like in TYPO3, only to learn a new syntax for loops and conditions afterwards, is too complicated for me. Besides, I've already said nice things on this blog about [PHP's shorthand syntax](http://www.interaktionsdesigner.de/2009/01/31/php-kurzschreibweisen/ \"Shorthand syntax in PHP\"). So of course it's only a small step to a working class that fills a PHP template with content. In this post I present my **easy** to use solution. It's my first attempt at templates, and I'm very happy about suggestions for improvement!"
categories: "Allgemein"
redirect_from: "2009/03/17/cooles-templatesystem-fur-php/"
---

## First considerations
Many projects end in a **variable HTML view**. The client doesn't have to create any templates, they just have many different requirements for one and the same data. The developer is able to write PHP scripts and has **fun** doing it. So why not PHP templates?
Of course it's dangerous when it comes to the **separation of layout and logic**, and you need to be especially careful there. But you get rewarded with very fast results and very flexible uses.

## The template
The PHP template accesses the variables of the object through the variable **$this**. An example:
    
```php
<h1><?=$this->title?></h1>
<? if(isset($this->subtitle)): ?><h2><?=$this->subtitle?></h2><? endif; ?>
<p><?=$this->text?></p>
<small><?=$this->footer?></small>
```

This is a very simple template, saved in the file _einfaches-template.php_.

## The call
To use this template in the PHP script, you **only have to create a new template object**:
    
```php
$content = array(
    "title" => "Hallo Welt",
    "subtitle" => "Die Welt zu Gast im Template",
    "text" => "Lorem Ipsum usw."
);
include("class.template.0.2.php");
$output = new template("einfaches-template.php", $content);
echo $output;
```

As you can easily see, the template class makes use of a lot of object-oriented techniques, such as the function _\_\_toString()_ to output the parsed template.

## Alternatives
I tried to build the class as simply and logically as possible. So you can also pass in data one by one while the program is running:
    
```php
$output = new template("einfaches-template.php");
$output->title = "Hallo Welt 2";
$output->text = "Ich bin auch möglich.";
echo $output;
```

## Automatic processing
To make automatic processing of the markers possible, the class remembers the keys that were requested! After parsing, the function _$output-\>keys()_ can return an array of the keys used. The function accepts two parameters: **'set'** or **'unset'**. So if you add one line to the second example:
    
```php
echo "<hr><pre>".print_r($output->keys(), 1)."</pre>";
```

you get the following output:

```javascript
Array
(
    [0] => title
    [1] => text
)
```

And with the parameter **'unset'**:

```javascript
Array
(
    [0] => footer
)
```

Very handy for getting information automatically when you use new templates.

## Dynamic extension
We just had a project at the agency where a certain word always had to be shown in italics. With my template class I found what I think is a very elegant way to do this, without losing the ability to update the class. Take the word _Welt_ (world), for example. The trick is a new class that overrides the function _$this-\>afterParse()_:
    
```php
class custom_template extends template {
    function afterParse() {
        $this->_output = str_replace("Welt", "<i>Welt</i>", $this->_output);
    }    
}
```

The only challenge is to recognise and edit the variable _$this-\>\_output_. For the example above you then only have to adjust the template call:
    
```php
$output = new custom_template("einfaches-template.php");
```

And just like that, every occurrence of Welt is in italics!
Functions that want to be overridden are:
**function afterParse()** - called after parsing. The parsed content is in _$this-\>\_output_.
**function beforeParse()** - called before parsing starts. All available variables are in _$this-\>\_data_.
**function out($value, $set)** - called when a placeholder in the template should be replaced. In this function you define what is output when content doesn't exist (_$set_ is _false_ then). The default function looks like this:
    
```php
function out($value, $set) {
    if(!$set)
        return '{'.$value.'?}';
    
    return $value;
}
```

## Limitations
Internal variables in the class **always start with an underscore**. That's why you may neither set them nor query them in the template. Both lead to an error message.
Apart from that I haven't discovered any limitations yet. Many interesting things are possible, like **loops**, **conditions**, **dynamic reactions** to content and so on. Of course that tempts you to mix logic and layout. **Please always think twice** about where a function belongs.

## Conclusion
I'm pretty thrilled with my solution and find working with this class **very pleasant**. I'm very happy about any hints! You can [look at](http://www.interaktionsdesigner.de/stuff/class.template.0.2.php.html "Paul's PHP template") the complete class or [download it as a zip file](http://www.interaktionsdesigner.de/stuff/class.template.0.2.php.zip "Download Paul's PHP template"). Of course I don't guarantee that it works correctly, but have fun trying it out and extending it!
If you see a use for it in your own project, the one condition is a short message to [me](mailto:info@interaktionsdesigner.de "Mail to Paul's blog"), thank you very much!
