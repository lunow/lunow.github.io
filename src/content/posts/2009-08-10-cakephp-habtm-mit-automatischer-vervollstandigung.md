---
title: "CakePHP HABTM with Autocomplete"
abstract: "If you can enter and save tags for any model you like, maybe because you followed [these instructions](http://www.interaktionsdesigner.de/2009/04/17/mit-cakephp-in-30-minuten-tags-zu-einer-tabelle-hinzufugen/#comment-375 \"Paul's blog explains HABTM\"), that's a nice step forward. But typos keep happening, and similar sounding terms end up in the tag cloud. Only one thing helps: **suggest matching tags** to the user right while they type. Autocomplete, like writing messages in the big social networks or searching on Google. Luckily, very smart people have already built various plugins that can handle a JSON string or a simple text list. [Autobox2](http://www.bigredswitch.com/blog/2008/12/autobox2/ \"jQuery Autobox2\"), for example. Take a look at the [demo](http://www.bigredswitch.com/blog/wp-content/uploads/2008/12/autobox.html \"jQuery Autobox2 demo\"), download it and then build it into your own project. **Here's how it works...**"
categories: "CakePHP, jQuery"
redirect_from: "2009/08/10/cakephp-habtm-mit-automatischer-vervollstandigung/"
---

## Preparation
I'm sure **jQuery** is already available throughout your project. If not, include it in _views/layouts/default.ctp_ with the help of the [Javascript helper](http://book.cakephp.org/view/207/Javascript "The Javascript helper in CakePHP"):

```bash
echo $javascript->link('jquery.min');
echo $javascript->link('jquery.action');
echo $scripts_for_layout;
```

The Javascript helper looks for the files **automatically** in the folder _webroot/js/_ and includes them if they exist. The file _jquery.action.js_ contains my own script, which controls the behaviour of the page.
Very important for the next step is the output of the variable _$scripts\_for\_layout_. Every view can add something to it. We need that in the view of the model's **edit/add method**:

```php
$javascript->link(array(
    'jquery.templating',
    'jquery.ui.autobox.ext.js',
    'jquery.ui.autobox.js'
), false);
```

This way the JavaScript files are **not included everywhere**, but only on the pages that really need them.
The Autobox CSS file is included in the same way, but with the [HTML helper](http://book.cakephp.org/view/205/HTML "HTML helper in CakePHP").

```php
$html->css('jquery.ui.autobox.css', null, array(), false);
```

And while we're at it, you might as well open this file and set the path to _close.gif_ in **line 66**. If everything is in the right folder, it's simple:

```css
background: url('../img/close.gif');
```

It will look good, but right now the script doesn't know where it is. To have the **base URL** available in JavaScript too, I've made it a habit to extend the base tag in the HTML skeleton:

```php
<base href="http://<?=$_SERVER['HTTP_HOST']?><?=$this->base?>/" host="http://<?=$_SERVER['HTTP_HOST']?>" />
```

With this line in the layout a lot of things get easier later on. Unfortunately it no longer validates with the host attribute, so if that matters to you, you'll have to think of another solution.

## jQuery action
Now we get going and initialise the plugin. I like to do that in the file _jquery.action.js_. For a quick test I simply copy the example from the demo. As in the last post about HABTM, my field is called **temp\_tags**. That results in the ID **ModelTempTags**:

```javascript
jQuery(function($) {
    
    var list1 = [{text: 'Curious George'}, {text: 'George of the Jungle'}, {text: 'Felix the Cat'}];
    
    $('#ModelTempTags').autobox({
        list: list1,
        match: function(typed) { return this.text.match(new RegExp(typed, "i")); },
        insertText: function(obj) { return obj.text },
        templateText: "<li>Hey: <%= text %></li>"
    });
});
```

Reload the page and... lovely! **It works**. Just one little thing: the existing tags don't show up. Luckily a single line fixes the problem. You set the default values (**prevals**) inside the Autobox configuration:

```javascript
prevals: $('#LinkTempTags').val().split(', ')
```

This line reads the content, splits it at the comma and passes it to the Autobox as default values. Now we can start with the **asynchronous data transfer**. The attribute **list** in the Autobox configuration is replaced with a URL:

```javascript
ajax: $('base').attr('href')+'tags/index',
```

This sends the user's input to the _Tags Controller_ in the parameter **val**. And that one has to react now.

## Answering with CakePHP
The **Tags controller** is responsible for generating a list. The user's input is available in the variable **$this-\>params\['url'\]\['val'\]**. You use it to start a database query:

```php
$tags = $this->Tag->find('all', array('conditions' => array('title LIKE' => $this->params['url']['val'].'%'), 'order' => 'Tag.title ASC'));
```

The **RequestHandler component** helps to recognise an Ajax call. For that you have to include the component in the **controller**.

```php
class TagsController extends AppController {
    var $components = array('RequestHandler');
```

In the **index function**, an Ajax call stops the rendering process and returns plain text.

```php
if($this->RequestHandler->isAjax()) {
    Configure::write('debug', 0);
    $this->autoRender = false;
    return '['.implode(',', Set::format($tags, '{text: "{0}"}', array('{n}.Tag.title'))).']';
}
```

The last line deserves special attention. _Implode_ gets an _array_ that comes from the core utility **Set**: [Format](http://book.cakephp.org/view/672/format "CakePHP Set::format()"). A great function that **reformats a nested array**. In this case into JSON objects, which are then joined with a comma.
That's it! Hard to believe, but one reload and the integration is complete. And the web developer is happy!

## Saving in the model
For every tag the plugin creates a hidden form field with the same name as the original field. For the data to be transferred, the name has to point to an array:

```php
echo $form->input('temp_tags', array('name' => 'data[Model][temp_tags][]');
```

The trick is the **two square brackets at the end**. With them the input is available in the model as an array:

```
debug($this->data['temp_tags']);
```
