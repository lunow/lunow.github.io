---
title: "Dependent Select Boxes with jQuery and CakePHP"
abstract: "**CakePHP is brilliant**, and not only when it comes to building forms. But unfortunately the built-in AjaxHelper requires Prototype, and as a **dedicated jQuery user** that's out of the question for me. Now my current project has the following problem: a project is assigned to a client, and every project gets a contact person. This contact person is stored in the user database and has an ID pointing to a client. When you create a new project and choose a client, only the matching contacts should be shown. **Nothing easier than that!** Here I present my very flexible way to do it with **jQuery** and **CakePHP**. _Basic knowledge required, though._"
categories: "CakePHP, jQuery"
redirect_from: "2009/04/11/mit-jquery-und-cakephp-voneinander-abhangige-selectboxen/"
---

## Preparations
_(All CakePHP paths are relative to the __app/ folder)_
**jQuery has to be included**. I want to use the **Ajaxhelper** for that. Since the whole project is supposed to work with jQuery, I included it for all controllers in one go, in the file _app\_controller.php_.

```php
class AppController extends Controller {
    var $helpers = array('Ajax');
}
```

The JavaScript files go into the folder _/webroot/js/_ and are then quickly included in the **default layout** (or whichever one you like) in the file _views/layouts/default.ctp_:

```php
echo $javascript->link(
    array(
        'jquery.min.js',
        'jquery.action.js',
    )
);
```

To make the absolute path of the application available in the JavaScript file, the tag **<base\>** is set in the layout. It is read out later:

```php
<base href="http://<?=$_SERVER['HTTP_HOST']?><?=$this->base?>/" />
```

## The form
I don't want to maintain two forms, one for creating and one for editing projects. So I moved the form into an **element**. It now lives in the file _views/elements/projectform.ctp_ and is included in the views _add.ctp_ and _edit.ctp_ with the command

```php
echo $this->element("projectform");
```

The file itself, shortened, consists of the following lines:

```php
$c = array('') + $customers;
echo $form->input('customer_id', array(
    'class' => 'relation',
    'rel' => 'ProjectContact',
    'data' => 'users|customer_id',
    'options' => $c
));
echo $form->input('contact', array(
    'options' => $contacts
));
```

The first line takes the array **$customers**, which was set in the controller, and adds an empty element at the beginning. Next come a few additions to the generated HTML element, which jQuery will access dynamically.
'class' =\> '**relation**' is the basic hint for jQuery that something should happen here.
'rel' =\> '**ProjectContact**' is the ID of the select that displays the dynamic content.
'data' =\> '**users|customer\_id**' has two parts: **users** is the model the data is taken from, **customer\_id** is the column that gets compared with the value of this select box.
'options' =\> **$c** then just assigns the new array to the element.

## jQuery action
On we go in the file _webroot/js/jquery.action.js_. First, the base URL has to be read out.

```javascript
if($("base").length == 1)
    BASEURL = $("base").attr("href");
else {
    alert("Keine BaseUrl gefunden!!!");
}
```

Next comes the **concentrated action for the select box**. First the whole fat block of **jQuery beauty**, then the explanation line by line. For further dynamic select boxes you won't have to touch this code again:

```javascript
$("select.relation").each(function() {
  //Vorhandene Elemente entfernen
  target = "#"+$(this).attr("rel");
  $(target).find("option").remove();

  //Eventhandler binden
  $(this).change(function() {
    $(target).find("option").remove();

    //Ajaxanfrage abschicken
    data = $(this).attr("data").split("|");
    val = $(this).val();
    if(val > 0) {
      $.ajax({
        url: BASEURL+data[0]+'/get/',
        data: {field: data[1], value: val},
        dataType: 'json',

        success: function(j) {
          $.each(j, function(i) {
            $(target).append('<option value="'+i+'">'+this+'</option>');
          });
        },
        error: function(e) {
          alert("Fehler bei der Ajaxanfrage! Siehe Konsole.");
          console.log(e);
        }
      });
    }
  })
});
```

**$("select.relation").each(function() {** Every select box with the class **relation** acts as a trigger and needs special treatment.
The variable **target** stores the ID of the select box to change, for later use: **"\#"+$(this).attr("rel");**
**$(target).find("option").remove();** removes the existing entries.
Now the select box gets an event handler, which runs as soon as the content of the select box changes: **$(this).change(function() {**.
If it's the second change, the existing content has to be removed **$(target).find("option").remove();** and new content loaded via Ajax. The variable **val** stores the current selection and **data** holds the information from further up. If a valid ID was selected, the Ajax request is sent.
**url: BASEURL+data\[0\]+'/get/'**, we are looking for the _function get_ in the controller **data\[0\]** (in the example = _users_).
**data: {field: data\[1\], value: val}**, for the data query, **field** and **value** are passed via GET by default,
and a JSON string is expected in return: **dataType: 'json'**.
If the request was successful, this function is executed: **success: function(j) {**
**j** contains the JSON array we received. We go through it step by step **$.each(j, function(i) {** to add a new option to the **target** element **$(target).append('<option value="'+i+'"\>'+this+'</option\>')**;
After that there's an _error handler_, which you can design however you like, but by and large it's not that interesting.
That's it already. Now on to the User controller in _controllers/users\_controller.php_.

## In the controller
In the URL I called the function **get**, so that's what has to be defined here:

```php
class UsersController extends AppController {
    function get() {
    }
}
```

First, as usual, a **list of data** is pulled from the model:

```php
$list = $this->User->find('list', array(
    'conditions' => array(
        'User.'.$this->params['url']['field'] => $this->params['url']['value']
    )
));
```

And now it gets exciting, with the help of the **RequestHandler** component, which is included in the file _app\_controller.php_ or _constrollers/users\_controller.php_.

```php
var $components = array('RequestHandler');
```

Now the object **$this-\>RequestHandler** is available. With its help you can check, for example, whether the incoming request was sent via Ajax. If it was, there must be **no more debug output** and the list should be returned as a **JSON string**. And this is how CakePHP understands it too:

```php
if($this->RequestHandler->isAjax()) {
    Configure::write('debug', 0);
    $this->autoRender = false;
    return json_encode($list);
}
```

Done! jQuery now gets a JSON string back from the function and can insert it into the select box as described.

## Conclusion
_This solution is just a suggestion_, and I'm sure there are many different ways to do it. One thing is insanely important: **security was not considered here one bit**. You should **not use this example unchanged on a live site**!
I'm also not sure whether the way I chose is the best one. So this time I'm **especially** happy if you write me with notes and additions.
**Happy baking!**
