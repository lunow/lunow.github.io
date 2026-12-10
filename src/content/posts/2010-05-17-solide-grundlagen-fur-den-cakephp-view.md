---
title: "Solid Foundations for the CakePHP View"
abstract: "At [Ape Unit GmbH](http://www.apeunit.com \"Web development and media production\") we have now built two big projects with **CakePHP**, and I was mostly responsible for the views. There are **a number of basics** I don't want to do without in a Cake project any more. What they are, how to set them up and how to use them is the topic of this post."
categories: "CakePHP"
redirect_from: "2010/05/17/solide-grundlagen-fur-den-cakephp-view/"
---

## In the app controller
Everything starts in the controller. The first thing I do now is always to create an **app controller**. It lives in the directory _/app/_ and defines a number of basics.

```php
class AppController extends Controller {
    var $components = array('Auth', 'Session', 'RequestHandler');
    var $helpers = array('Form', 'Html', 'Javascript', 'Time', 'Text', 'Layout');
}
```

You probably know the components **Auth** and **Session** well enough. The **RequestHandler** is my best friend, because it holds all the information about the current request. With its help you can tell, for example, whether you're dealing with **an asynchronous call** or a **mobile device**.
The helpers should be clear too, except for **Layout**. It isn't part of the core, but it's [available](http://bakery.cakephp.org/articles/view/anything_for_layout-making-html-from-the-view-available-to-the-layout "Template Inheritance in CakePHP") in the Bakery. With this helper in your project you get **template inheritance**. That means you define a block in the layout (_/app/views/layouts/default.ctp_), for example the **footer**.

```php
<div id="footer">
    <? $this->Layout->output($footer_for_layout, $this->element('default_footer')); ?>
</div>
```

The element **default\_footer** (_/app/views/elements/default\_footer.ctp_) contains the standard footer. And when you need to, you simply override it in a view:

```php
<?=$layout->blockStart('footer');?>
Ein <strong>neuer</strong> Footer!
<?=$layout->blockEnd();?>
```

Brilliant, isn't it? The content defined in the view is then output in the matching block in the layout. I saw this principle in **Django** and luckily I now have it in Cake too.
One more word about the **RequestHandler**. In the function **AppController::beforeFilter()** I use the following check to react to an asynchronous call:

```php
if($this->RequestHandler->isAjax()) {
    Configure::write('debug', 0);
    if($this->RequestHandler->prefers() == 'json') {
       die(json_encode($this->viewVars));
    }
    else {
       $this->layout = 'ajax';
    }
}
```

If it's an Ajax call, **$this-\>RequestHandler-\>isAjax()**, the first thing is to prevent any debug output, **Configure::write('debug', 0);** (remember that one!!). Then it checks which data type is expected in return.
If **JSON code** is requested, all the view's variables are returned in a JSON object. Otherwise the **Ajax layout** is used, which simply returns the view without all the HTML scaffolding.
When you use this check, it's important to remember **not to pass any sensitive data to the view** and only check there whether the user may see it. But since we all strictly follow the MVC pattern, that isn't even possible.

## The layout
Okay, **jQuery**, no question:

```php
echo $this->Javascript->link(array(
    'jquery.min'
));
```

You can save yourself the .js extension, Cake automatically looks for the files in the folder _/app/webroot/js/_.
To lay out the content nicely I now always use the [960.gs CSS framework](http://www.960.gs "A brilliant CSS framework"). There is a brilliant [configurator](http://www.spry-soft.com/grids/ "960.gs configurator") that helps you put together a suitable grid very quickly. You put the generated CSS file in the folder _/app/webroot/css/_ and include it with the **HTML helper**.
I also use the [CSS reset by Eric Meyer](http://meyerweb.com/eric/tools/css/reset/) to get the same starting point in all browsers. Depending on the complexity, I then include further CSS files in **layout.css** with **import url()**.

```php
echo $this->Html->link(array(
    '960',
    'reset',
    'layout'
));
```

To always have the right base URL for Ajax requests in jQuery, I use the base tag:

```php
<base href="http://<?=env('HTTP_HOST').$this->base?>/" />
```

## HTML scaffolding
**960.gs** asks for a wrapping container with the class **container\_XX**, where XX stands for the number of columns. Something else that has proved its worth is to output **controller** and **action** as classes, so you can style individual views with CSS. In my layout that leads to the following monster line:

```php
<div id="wrap" class="container_16 <?=$this->params['controller']?> <?=$this->params['action']?> <?=$this->params['controller']?><?=ucfirst($this->params['action'])?>">
```

All views of the controller **Blogs** now have the class **\#wrap.blogs**. And every single view can be targeted with **\#wrap.blogsAdd**. You can also target all the forms for adding new entries: **\#wrap.add form**.
That already makes you very flexible.
One more sentence about **960.gs**: you divide the content into columns by handing out classes. They always have the format **grid\_XX**, always followed by a container with the class **clear**.

```html
<div class="grid_8">Linke Hälfte</div>
<div class="grid_8">Rechte Hälfte</div>
<div class="clear"></div>
```

That divides the content into two equal parts. With the classes **pull\_XX** and **push\_XX** you can also add some spacing. Just play around a bit.

## Help and information
All the **core components** and **helpers** are sitting in your project, perfectly documented! To quickly find out what that damn function in the **RequestHandler** is called, simply open the right file in _/cake/libs/controller/components/_.
In the directory _/cake/libs/_, Cake is structured exactly like your own folder _/app/_. Always keep that in mind and use this **valuable source**. But: **never make any changes!!!** **NEVER**. Absolutely forbidden, because you'd lose the ability to update. All the files you may touch are in the _/app/_ folder. If there's really no way around it and you have to change something in the **Time helper**, for example, copy the complete file and put it in the folder _/app/views/helpers/_. Now you may change it, **if you absolutely must**.
At [http://www.cakephp.org](http://www.cakephp.org) you'll find plenty of useful links and resources, that goes without saying. For German-speaking Cake developers there is also the [CakeForum](http://www.cakeforum.de "CakePHP forum for German-speaking developers"), where [I](http://www.cakephp-forum.com/member/paul/ "Yours truly in the Cake forum") hang around now and then.

## Conclusion
**CakePHP is a brilliant framework**, the current version 1.3 is great fun and I can hardly wait for our projects to finally see the digital light of the internet.
You'll find bite-sized info on my [Twitter account](http://www.twitter.com/paul_lunow "Paul Lunow on Twitter"). Really good help and support comes from [Ape Unit GmbH](http://www.apeunit.com "Web development from Berlin"), in exchange for cash or a helping hand. And if you're looking for a job, I'd love you to visit our page with [open positions](http://www.apeunit.com/jobs "Web developers wanted in Berlin")!
Happy baking!
