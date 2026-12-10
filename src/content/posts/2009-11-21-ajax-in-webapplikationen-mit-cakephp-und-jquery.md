---
title: "Ajax in Web Applications with CakePHP and jQuery"
abstract: "Every web developer knows that users no longer want to wait for a page to reload. Especially not in web applications, when it's about adding, editing or removing elements. For example in a tool with extensive export options that is being developed right now by a [young, dynamic agency](http://www.kiwi-service.de \"My young dynamic agency!\"). In the program you create an export script and assign various export files to it, which are then created dynamically when it runs. With Cake this simple 1:n relation is quickly baked, extended with a few lines and up and running. But it's spread over several pages. Luckily Cake gives us simple ways to avoid that. In this post I want to write down how you can turn practically any Cake project into a cool Web 2.0 application, together with everybody's favourite JavaScript framework jQuery."
categories: "CakePHP, jQuery"
redirect_from: "2009/11/21/ajax-in-webapplikationen-mit-cakephp-und-jquery/"
---

## Basics
I'll assume you have a running Cake application. It has the table Export and the table Exportfiles. The two are linked by a 1:n relation, the application has been baked and you have the normal CRUD functions.
_If you'd be interested in a tutorial on that, a short mail would be nice._

## The AppController
Cake already comes with the nicest part: the **RequestHandler**. It helps you to react to Ajax requests. First you have to include it in the file **app/app\_controller.php**:

```php
$components = array('RequestHandler');
```

After that, **$this-\>RequestHandler** gives you plenty of options in every controller. It gets especially great in the callback **beforeRender()**. You define it in the AppController, and Cake calls it automatically once the logic in the respective controller is done.
Here's the killer function:

```php
function beforeRender() {
    if($this->RequestHandler->isAjax()) {
       Configure::write('debug', 0);
       if($this->RequestHandler->prefers() == 'json') {
          die(json_encode($this->viewVars));
       }
       else {
          $this->layout = 'ajax';
       }
    }
}
```

What happens here is pretty much self-explanatory: if it's an asynchronous request **if($this-\>RequestHandler-\>isAjax())**, the first thing we do is forbid any debug output. Make sure you remember that, or you risk freaking out because **debug()** "suddenly" doesn't output anything any more. On the other hand, you can't work with a JSON string in JavaScript when it has a database log stuck to its backside, right at the closing bracket. _So don't forget!_
Once Cake knows that it's handling an Ajax request, we check which response is expected: **$this-\>RequestHandler-\>prefers()**. If it's JSON, all **viewVars**, meaning all variables that were set in the controller with **$this-\>set()**, are returned as a JSON object. That gives JavaScript all the information that is normally processed in the view. Great, isn't it?
I don't find this **die(json\_encode())** quite as elegant as all the rest of Cake, but it does its job. Maybe somebody has a nicer approach?!
If the request doesn't expect JSON, we switch from the default layout to the Ajax one. You'll find it in the file **app/views/layouts/ajax.ctp**, and it's only one line:

```php
<?php echo $content_for_layout; ?>
```

## Default layout
To avoid problems when the base URL changes, I've made it a habit to use the **base** tag in the default layout, so that jQuery can get at the URL quickly. For that, add the following line to the file **app/views/layouts/default.ctp**:

```php
<base href="http://<?=$_SERVER['HTTP_HOST']?><?=$this->base?>/" host="http://<?=$_SERVER['HTTP_HOST']?>" />
```

I know, the attribute **host** means that it doesn't fully validate. But in some cases I only need the host and in others the complete base URL, because the forms created with **$form-\>create(...)**, for example, already contain the base URL.
You'll see that in a moment.

## jQuery action
In just a few lines we've laid a powerful foundation, and now we want to make the most of it with jQuery at our side. In the form for creating a new export I have a button "Neue Exportdatei" (new export file). On click it loads the form for saving a new file into the container **div\#new**. Nothing easier than that:

```javascript
$ajax({
    url: $('base').attr('href')+'exportfiles/add/export:'+$('#ExportEditForm').attr('rel'),
    dataType: 'html',
    success: function(form) {
        $('#new').html(form);
    }
};
```

The ID of the current export is passed as a named parameter. In the controller this information is available in the array **$this-\>params\['named'\]**. From there it goes to the view and, if it's set, we create a hidden form field instead of the baked list of existing exports.
Thanks to the Ajax layout and **dataType: 'html'**, the variable **form** in the success function contains exactly the form that was defined in the view.

## Using JSON
When the form has been filled in, you have to catch the submit. Unfortunately the **live** function doesn't support the **submit** event yet, so we have to make do with a click on the submit button.

```javascript
$('#new .submit input').live('click', function() { ... });
```

The really exciting part here is the Ajax request again, and the secret is **dataType: 'json'**.

```javascript
$.ajax({
    url: $('base').attr('host')+$form.attr('action'),
    data: $form.serialize(),
    type: 'POST',
    dataType: 'json',
    success: function(content) {
      if(content.saved) {
          $form.closest('fieldset').prev().find('ul')
              .find('li.empty').remove().end()
              .append('<li>Neuer Eintrag <b>'+$form.find('input[type=text]:first').val()+'</b> angelegt.</li>');
      }
      else {
          alert("Leider ist ein Fehler beim speichern aufgetreten.");
      }
    }
});
```

The variable **$form** holds the jQuery object for the form that was just submitted. Since you need it again and again, it makes sense to put it in a variable and save some processing time.
Thanks to the _AppController_ and the _RequestHandler_, the variable **content** now contains all view variables. Because we read the **action** attribute of the form, you don't even have to think about where the form gets processed. The only important thing is that the respective function sets a status:

```bash
$this->set('saved', true);
```

## Conclusion
Deleting works on exactly the same principle, and so does any other use case you can think of. Right now I'm thrilled once again by these two great frameworks and their almost endless possibilities.
Soon, hopefully, I'll get to present a finished tool. Until then I'm happy about questions and suggestions. Thanks a lot for reading!
