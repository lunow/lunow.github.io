---
title: "CakePHP Expandable Behavior"
abstract: "May I introduce: my **CakePHP Expandable Behavior**. A simple, small script that lets you add new columns to any CakePHP model **without changing the database**. New columns are stored in one table and their contents in another. When you read the data, the results are merged so that the normal programmer doesn't notice any difference. You can find the latest version on [GitHub](https://github.com/lunow/Expandable \"CakePHP Expandable Behavior\"), and how to install and use it in this post."
categories: "CakePHP"
redirect_from: "2011/02/11/cakephp-expandable-behavior/"
---

## Requirements
The Expandable Behavior expects two tables, `Keys` and `Values`:


```sql
CREATE TABLE IF NOT EXISTS 'keys' (
    'id' int(3) unsigned NOT NULL AUTO_INCREMENT,
    'model' varchar(25) COLLATE utf8_bin NOT NULL,
    'key' varchar(50) COLLATE utf8_bin NOT NULL,
    PRIMARY KEY ('id')
) ENGINE=InnoDB    DEFAULT CHARSET=utf8 COLLATE=utf8_bin;

CREATE TABLE IF NOT EXISTS 'values' (
    'id' int(6) unsigned NOT NULL AUTO_INCREMENT,
    'key_id' int(3) NOT NULL,
    'model_id' int(6) NOT NULL,
    'value' text COLLATE utf8_bin NOT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB    DEFAULT CHARSET=utf8 COLLATE=utf8_bin;
```



You should also have the **Containable Behavior** enabled for the model. Then all that's missing is the file from the [repository on GitHub](https://github.com/apeunit/Expandable "CakePHP Expandable Behavior").

## Installation
A nice example is the model `Document`. In my project you can upload any kind of file, and every file has different properties that should be saved along with it. Now you could create all the columns and only fill in the ones you need, but that leads to an extremely unpleasant table. So I prefer the Expandable Behavior. The table `documents` has the following columns:


```
ID
created
modified
user_id
title
file
extension
is_hidden
```



For an OpenOffice document, the user should now be able to enter the number of pages. For a video that makes no sense, of course. This is where the Expandable Behavior comes into play.


```php
class Document extends AppModel {
    var $actsAs = array('Containable', 'Expandable');
}
```



Done!

## Saving
In the view you can now create a form with any fields you like, for example for a new OpenOffice document:


```php
<?php
echo $this->Form->create('Document');
echo $this->Form->input('title');
echo $this->Form->input('file', array('type' => 'file'));
echo $this->Form->input('pages');
echo $this->Form->end('Save');
?>
```



When you save, the field `pages` is recognised, a new entry is created in the database `keys` if necessary, and the contents are saved in `values`. As simple as that.

New fields are only created if `debug` is greater than 0.

## Validation
You can apply all the Cake validation rules to the dynamic fields, just like you're used to.


```php
class Document extends AppModel {
    $validate = array('pages' => array('rule' => 'numeric'));
}
```



## Reading
There is one thing to watch out for here. Normally the query looks like this:


```php
$document = $this->Document->find('first', array(
    'conditions' => array('Document.id' => $document_id),
));
```



Now this gives you an empty entry for every dynamically created key, because the contents aren't loaded automatically. You have to ask for them when reading:


```php
$document = $this->Document->find('first', array(
    'conditions' => array('Document.id' => $document_id),
    'contain' => array('Value')
));
```



The Containable Behavior reads all the related contents, the Expandable Behavior takes care of the rest.


```
$this->Document->getKeys();
```



The behavior's function `getKeys()` returns an array with all the dynamically created keys. Quite handy for building dynamic forms.

## ToDo
The work isn't quite finished yet.


* I tried everything in the `beforeFind()` callback, but I just can't get Cake to read the contents automatically as well.
* Of course it would be nice to use the `values` in the Paginator too. That still needs looking into.
* The keys should allow different types, e.g. for numbers, text or floats. At the moment everything is simply saved in one field of type `Text`.


## Conclusion
So far the behavior works great, but it's still at a very early stage of development. If you find a bug, you are warmly invited to send a patch via [GitHub](https://github.com/lunow/Expandable "CakePHP Expandable Behavior").

So far it's great fun to create new fields without giving the database a thought. Let's see what becomes of it.
