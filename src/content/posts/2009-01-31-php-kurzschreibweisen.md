---
title: "PHP Shorthand Syntax"
abstract: "Between **<? and ?\\>**, PHP lets you write whole programs, but also output values quickly and easily. That's especially handy for **templates with functions**, as used in **WordPress** and **TYPOlight** for example. Unlike in **TYPO3**, the content doesn't get into the HTML code through markers, but directly through **dynamic PHP code**. I really like this kind of template, because you can react to different conditions more easily than with TypoScript, for example. But templates like these also demand more discipline from the developer, because **presentation and logic should not be mixed**. Here comes an overview of the **handy shorthand forms** for use in your own projects, WordPress or TYPOlight."
categories: "PHP, Tutorial"
redirect_from: "2009/01/31/php-kurzschreibweisen/"
---

## Output
To output variables you use the **= sign**.
    
```php
<?=$welcome_msg?>
```

You could almost call this line a tag, and it means the same as
    
```php
<? echo $welcome_msg; ?>
```

## Conditions
The good old **if statement** can be written in two ways. **The first** is for cases where you want to output more content.
    
```php
<? if($user == "admin"): ?>
    Hallo <b>Admin</b>, hier sind deine <a href="#" class="admin">Optionen</a><br>
    <div id="status"><h1>Projektstatus</h1></div> <!-- usw. usf. -->
<? endif; ?>
```

The important part is the **colon**. It tells the parser that everything that follows belongs to this condition, up to the **endif;**
Of course you can build in alternatives too
    
```php
<? if($user == "admin"): ?>
    ... viele Ausgaben ...
<? elseif($user == "redakteur"): ?>
    --- andere Ausgaben ----
<? else: ?>
    ___ alternative Ausgaben ___
<? endif; ?>
```

That's a pleasant way to control HTML code with PHP. It's important and sensible to get the indentation right, so you don't lose track.
**The second** is even shorter. If you don't have any complex output and just want to print single words, for example
    
```php
<?=$owner == $user ? "meins" : "fremd"?>
```

returns the word "_meins_" (mine) if _$owner_ equals _$user_, otherwise "_fremd_" (someone else's).
The syntax takes some getting used to, but you learn it quickly: **The first block is the condition**. It ends with the **question mark**, which also introduces the block that runs when the condition is met. Last comes the **colon and the else statement**, which means the same as _else_. All parts have to be there, otherwise it doesn't work.
Written out in full, the condition means the same as:
    
```php
<? if($owner == $user) {
    echo "meins";
}
else {
    echo "fremd";
}
```

A practical example would be inside a loop:
    
```php
<li class="<?=$i%2 == 0 ? "even" : "odd"?>"><=$content?></li>
```

Everybody remembers the [modulo operation](http://www.interaktionsdesigner.de/2009/01/27/modulo-verstehen-und-benutzen/ "Understanding modulo on Paul's blog")?
Good, then let's go on with

## Loops
The syntax for loops is basically exactly the same. The **for loop**:
    
```php
<? for($i = 0; $i < 10; $i++): ?>
    Zeile <?=$i?> von 10
<? endfor; ?>
```

has the same syntax as the **foreach loop**:
    
```php
<? foreach($array as $key => $value): ?>
    Array: <?=$key?> = <?=$value?><br>
<? endforeach; ?>
```

And of course the **while loop** mustn't be missing either:
    
```php
<? while($row = mysql_fetch_object($hdl)): ?>
    Zeile <?=$row->uid?> gehört <?=$row->name?><br>
<? endwhile; ?>
```

## Conclusion
That was **shorthand syntax in PHP**. It's nice and slim and can make for a tidy template, as long as the hard-working developer sticks to the indentation and doesn't mix logic with presentation. _Happy thinking!_
_UPDATE:_ Because of an endless number of incomprehensible Russian spam comments I have closed the comments. If you have questions, just get in touch with [Ape Unit GmbH](http://www.apeunit.com "Web development Berlin").
