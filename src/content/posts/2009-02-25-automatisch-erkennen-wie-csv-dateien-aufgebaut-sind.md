---
title: "Automatically Detect How CSV Files Are Structured"
abstract: "CSV files are **exports from databases or Excel**, for example. The name stands for _Comma-Separated Values_ and means that the values are separated by a comma. That makes it **easy** to import a CSV and process it further, in PHP for example. Well, of course it isn't easy, and every program creates **different CSV files**. I wrote a function that tries to detect **automatically** how a CSV file is structured. [Here is a demo](http://interaktionsdesigner.de/stuff/csv.php \"Automatic CSV detection\"), and in this post I explain how it works."
categories: "Entwicklung, PHP"
redirect_from: "2009/02/25/automatisch-erkennen-wie-csv-dateien-aufgebaut-sind/"
---

## Update July 2014

Times change. By now I wouldn't use PHP any more. I would write a highly specialised NodeJS program that runs both in the browser and in the cloud and is based on the great library [Papa Parse](http://papaparse.com/). Have fun!


## A solution with PHP

The function expects a string, for example
    
```php
"spalte1", "spalte2", "spalte3"
```

and returns an array with the keys _delimiter_ and _enclosure_. For the example above that would be
    
```javascript
Array(
    [delimiter] => ',',
    [enclosure] => '"'
)
```

Here comes the **complete function**, followed by a few words of explanation.
    
```bash
function csv_autodetect($string) {
    $str = trim($string);
    $char = '';
    $e = '';
    $d = array();
    $open = false;
    $strip = false;
    for($i = 0; $i < strlen($str); $i++) {
        $char = $str[$i];
        if(preg_match('=[W]=', $char) && ord($char) != 32) {            
            if($i == 0)
                $e = $char;
            
            if($char == '\')
                $strip = true;
            else
                $strip = false;
            
            if($char == $e && !$strip) {
                $open = $open ? false : true;
            }
            else {
                if(!$open && !$strip)
                    $d[$char]++;
            }
        }
    }
    
    asort($d);
    $dd = array_keys($d, array_pop($d));
    $return['delimiter'] = $dd[0];
    $return['enclosure'] = $e;
    return $return;    
}
```

After some variables have been given default values, the **string is examined character by character**. If it's a special character, the examination begins.

```php
if($i == 0)
    $e = $char;
```

If the first character of the string is a **special character** and not a space, then it's certainly the one that encloses the values (_e = enclosure_).

```bash
if($char == '\')
    $strip = true;
else
    $strip = false;
```

If it's a **backslash**, the next character is ignored. That makes cases like _"eine "Spalte"";_ (a "column") possible too.

```php
if($char == $e && !$strip)
$open = $open ? false : true;
```

So if it's the enclosing character and it hasn't been escaped with a backslash (_$strip_), the status of _$open_ changes. Keeping track of this makes it possible to use the delimiter inside a column name (for example _"spalte1", "spalte1,5", "spalte2"_). If it isn't the enclosing character, we have to think further:

```php
if(!$open && !$strip)
    $d[$char]++;
```

If the character isn't inside a column name and hasn't been escaped either, the array element _$d_ (_d = delimiter_) with the character as its key is increased by one.
The reason is that special characters might turn up in a column name without an enclosure (for example spalte1, spalte2&3, spalte4). In the end, the character that was **found most often** is assumed to be the delimiter. That does cause a problem with a string like _c&a, p&c, m&m_ - but then you just have to enclose your fields with a character.

## Conclusion

If you're now toying with the idea of turning this into a tool that **imports CSV files into a database**, I'd advise you to wait a few more days or send me an email. I've got something great in the works that will be published soon :).
If you have _ideas_, _problems_ or _suggestions for improvement_, feel free to write me.
