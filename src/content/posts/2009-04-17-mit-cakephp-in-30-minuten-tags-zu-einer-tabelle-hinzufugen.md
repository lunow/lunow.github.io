---
title: "Add Tags to a Table with CakePHP in 30 Minutes"
abstract: "In Web 2.0 nothing works without **tags** any more. And without a [rapid development framework](http://cakephp.org/ \"CakePHP\") that can get pretty hairy. Luckily **CakePHP** jumps into the breach with shining eyes (or were those the developer's eyes?) and delights us with a very simple implementation. With the following instructions **any model** gets the ability to store tags, including a **has and belongs to many relation**."
categories: "CakePHP"
redirect_from: "2009/04/17/mit-cakephp-in-30-minuten-tags-zu-einer-tabelle-hinzufugen/"
---

## Requirements
It should be possible to describe all entries of the database **Posts** (for example) with any number of **tags**. The tags are stored in their own database. The relations to the entries are stored in yet another database.
To make input comfortable, the **tags should be entered and edited separated by commas**. In the output, all tags should be available as an array.

## The databases
There already is a database that stores all the posts.
The tags get their own database with the columns **id** (_primary, auto\_increment_) and **name**.
To let CakePHP do its magic, the third table, the one that stores the relations, has to be called **tags\_posts**. It contains the columns **tag\_id** and **post\_id**.

## The model
The model for the tags is as simple as can be:

```php
<?
    class Tag extends AppModel {
        var $name = 'Tag';
        
        $hasAndBelongsToMany = array('Post');
    }
?>
```

The beauty is in the last line: **$hasAndBelongsToMany = array('Post');** tells the model that it belongs to the model Post, and accordingly the database **tags\_posts** is expected.
The model **Post** gets the same information, the other way round:

```php
$hasAndBelongsToMany = array('Tag');
```

## Saving tags
Now it gets exciting! The tags should be entered separated by commas and cut apart automatically when saving. To do that, we create a new element in the **view** of the posts' functions _add_ and _edit_. I call it **temp\_tags**.

```php
echo $form->input('temp_tags', array(
    'label' => 'Tags (mit Komma trennen)',
));
```

The field is processed in the **model of Post**, in the function **beforeSave()**. It runs before a record is saved.

```php
function beforeSave() {
    // hier gehts ab!
}
```

First we check whether the field **temp\_tags** exists at all. If it does, an array is stored in the variable _$tags_, split by comma. Then the variable **temp\_tags** is deleted from the record:

```php
if(isset($this->data[$this->name]['temp_tags'])) {
    $tags = explode(",", $this->data[$this->name]['temp_tags']);
    unset($this->data[$this->name]['temp_tags']);
```

I accessed the data via _$this-\>data\[$this-\>name\]_. That way you can copy the whole function into the next project without having to think about the names again.
Now the array _$tags_ is examined element by element. Spaces shouldn't get in the way ([trim](http://www.php.net/trim "Handy function")).

```php
foreach($tags as $tag) {
    $tag = trim($tag);
}
```

The first step is to find out whether the tag already exists and, if so, to get its ID for the new relation.

```php
$id = $this->Tag->findByName($tag);
```

If that didn't work, the model Tag is prepared to save a new entry (_create_), and then has to do so right away.

```php
if(!$id['Tag']['id']) {
    $this->Tag->create();
    $this->Tag->save(array('name' => $tag));
    $id['Tag']['id'] = $this->Tag->id;
}
```

Normally the variable _$id\['Tag'\]\['id'\]_ now definitely contains the ID of the tag. Either because it was read out, or because a new entry was created.
Now we tell the model about it

```php
$this->data['Tag']['Tag'][] = $id['Tag']['id'];
```

All that's missing is the parent method, if there is one, and a positive response.

```
parent::beforeSave();
return true;
```

## Done!

```
}
```

Reading the tags in the view happens all by itself, thanks to the habtm relation. A pure joy, this PHP cake. Don't forget to check and secure the data if you use this snippet on a public website!
Here again is the complete source code of the function **beforeSave()**:

```php
  function beforeSave() {
    //Kommaseparierte Liste von Tags als Tags speichern
    if(isset($this->data[$this->name]['temp_tags'])) {
     $tags = explode(",", $this->data[$this->name]['temp_tags']);
     unset($this->data[$this->name]['temp_tags']);

     foreach($tags as $tag) {
      $tag = trim($tag);

      //ID vorhanden oder nicht?
      $id = $this->Tag->findByName($tag);
      if(!$id['Tag']['id']) {
        //Tag neu anlegen
        $this->Tag->create();
        $this->Tag->save(array('name' => $tag));
        $id['Tag']['id'] = $this->Tag->id;
      }

      $this->data['Tag']['Tag'][] = $id['Tag']['id'];
     }
    }

    parent::beforeSave();
    return true;
  }
```
