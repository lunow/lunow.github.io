---
title: "Mobile Websites with jQuery Mobile and CakePHP"
abstract: "Two great frameworks, united to improve, enrich and change the mobile world. With **CakePHP** and the help of **jQuery Mobile** you can build a mobile application that looks good on all smartphones in just a few steps."
categories: "CakePHP, jQuery Mobile"
redirect_from: "2011/01/27/mobile-webseiten-mit-jquery-mobile-und-cakephp/"
---

## Preparing CakePHP
To know in every part of the application whether a mobile device is accessing the site, define a variable `$isMobile` in the AppController.

```php
class AppController extends Controller {
    var $isMobile = false;
}
```

In the function `beforeFilter()` the RequestHandler helps to detect the mobile device:

```php
function beforeFilter() {
    if($this->RequestHandler->isMobile() || isset($this->params['url']['mobile'])) {
        $this->layout = 'mobile';
        $this->isMobile = true;
    }
    $this->set('is_mobile', $this->isMobile);
}
```

The variable `isMobile` is set to `true` and the layout `mobile` is used. To test it in my usual environment I also allow the URL parameter `mobile`, so every view can be shown in the mobile layout with `?mobile=1`.
In a really good application, that's all the work done and every view also works in the mobile version. More realistically, you need different HTML for the mobile version and only offer part of the functionality. You do that with customised views.
The view can be changed in the function `beforeRender()`. My favourite function looks like this:

```php
function beforeRender() {
    if($this->isMobile) {
        $this->action = 'mobile/'.$this->action;
    }
}
```

Either you add this function to the `AppController` and redirect all views of the whole application to the mobile folder, or you only add it to the controllers that need it.
Once the function in the controller is done, the view is redirected to the mobile folder. For a call to `/users/login`, Cake now looks for the view in `app/views/users/mobile/login.ctp`.

## jQuery Mobile in the CakePHP layout
Now comes the nice part! Building a mobile application with jQuery Mobile. It starts with a basic HTML5 skeleton:

```html
<!DOCTYPE html>
<html>
    <head>
        <title>HTML5 Gerüst</title>
        <meta charset="utf8">
    </head>
    <body>
        <h1>Hallo Welt</h1>
    </body>
</html>
```

Of course you can use the usual variables from the CakePHP view as you like, I'm thinking of `$title_for_layout` and `$content_for_layout`. But what really matters is jQuery Mobile.
The download page has a handy copy and paste snippet to include jQuery and jQuery Mobile from the CDN:

```html
<!DOCTYPE html>
<html>
    <head>
        <title>HTML5 Gerüst</title>
        <meta charset="utf8">
        **<link rel="stylesheet" href="http://code.jquery.com/mobile/1.0a2/jquery.mobile-1.0a2.min.css" />
        <script src="http://code.jquery.com/jquery-1.4.4.min.js"></script>
        <script src="http://code.jquery.com/mobile/1.0a2/jquery.mobile-1.0a2.min.js"></script>**
    </head>
    <body>
        <div data-role="page">
            <div data-role="header">
                <h1>Hallo Welt!</h1>
            </div>
            <div data-role="content">
                <p>Meine erste mobile Seite</p>
            </div>
        </div>
    </body>
</html>
```

A lot in jQuery Mobile happens through the `data` attribute of an element. It declares page, header and content. By the way, reading these properties in jQuery is very easy with the `data()` function.

```javascript
$('div').data('role'); // returns string
$('div').data(); // returns object
```

## Configuration
There are default settings, callbacks and events you can react to in JavaScript. But you have to place your own code before you include jQuery Mobile! Here is what it looks like:

```html
<script src="jquery.min.js"></script>
<script>
    $(document).bind("mobileinit", function(){
        //apply overrides here
    });
</script>
<script src="jquery.mobile.min.js"></script>
```

## Forms
jQuery Mobile expects a container around the label and the input field. No problem, says the Cake developer at first, but then he notices that the container needs the data attribute `fieldcontainer`. Luckily that's no problem either, because you can pass default properties to the FormHelper when you create the form:

```php
echo $this->Form->create('User', array(
    'action' => 'login',
    'inputDefaults' => array(
        'div' => array('data-role' => 'fieldcontain')
    ),
));
```

Now jQuery Mobile takes care of the correct display all by itself. With plenty of space, label and input element are shown next to each other, with less space one below the other. Submit buttons automatically look smart.

## Conclusion
There is a lot to discover when you work with jQuery Mobile. It's great fun and works well across most mobile devices. The jQuery Mobile documentation is built with jQuery Mobile. Here's a trick: once you have found the page that shows exactly what you are looking for, remove the hash from the URL and then open the page source to understand how the feature is built.
Since everything gets loaded dynamically, then adapted and extended by the framework, Firebug distracts you with all sorts of stuff. So if you want to find out how searchable lists are built, navigate to the right page in the docs:

```
http://jquerymobile.com/demos/1.0a2/#docs/lists/lists-search.html
```

And remove the hash:

```
http://jquerymobile.com/demos/1.0a2/docs/lists/lists-search.html
```

And you see that it's built in an extremely simple, brilliant and future-proof way:

```html
<div data-role="page">

    <div data-role="header">
        <h1>Search filter bar</h1>
    </div><!-- /header -->

    <div data-role="content">
            <ul data-role="listview" data-filter="true">
                <li><a href="index.html">Acura</a></li>

                <li><a href="index.html">Audi</a></li>
                <li><a href="index.html">BMW</a></li>
                <li><a href="index.html">Cadillac</a></li>
                <li><a href="index.html">Chrysler</a></li>
                <li><a href="index.html">Dodge</a></li>
                <li><a href="index.html">Ferrari</a></li>

                <li><a href="index.html">Ford</a></li>
                <li><a href="index.html">GMC</a></li>
                <li><a href="index.html">Honda</a></li>
                <li><a href="index.html">Hyundai</a></li>
                <li><a href="index.html">Infiniti</a></li>
                <li><a href="index.html">Jeep</a></li>

                <li><a href="index.html">Kia</a></li>
                <li><a href="index.html">Lexus</a></li>
                <li><a href="index.html">Mini</a></li>
                <li><a href="index.html">Nissan</a></li>
                <li><a href="index.html">Porsche</a></li>
                <li><a href="index.html">Subaru</a></li>

                <li><a href="index.html">Toyota</a></li>
                <li><a href="index.html">Volkswagon</a></li>
                <li><a href="index.html">Volvo</a></li>
            </ul>
    </div><!-- /content -->
</div><!-- /page -->
```

Isn't that beautiful?
While writing I noticed a whole lot of topics that really need to be covered too: **links**, **Ajax** and **maps**.
What is your experience with jQuery Mobile? Write me!
