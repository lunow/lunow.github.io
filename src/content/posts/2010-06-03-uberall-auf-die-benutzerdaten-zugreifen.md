---
title: "Access the User Data Everywhere"
abstract: "It's about our favourite framework: **CakePHP**. You know the settings, for example, which you can access from anywhere through the static class **Configure**:\necho Configure::read(\"Hello.World\");\nThat works from the model to the controller to the view. Wouldn't it be wonderful to access the **logged-in user** in the same way? I'm thinking of:\necho User::get(\"name\");\nYes, it would be, and it's very easy to do. The idea comes from [Matt Curry](http://www.pseudocoder.com/ \"CakePHP genius\") and is described in his [free Cake book](http://www.pseudocoder.com/free-cakephp-book \"Free CakePHP Book\"). Over time I've extended and adapted the functions."
categories: "CakePHP"
redirect_from: "2010/06/03/uberall-auf-die-benutzerdaten-zugreifen/"
---

## The User model
This is where the work starts. The basis is the function **getInstance()**, which stores the data and makes sure that you always get the right data back:

```php
function &getInstance($user = null) {
    static $instance = array();
    if ($user) {
        $instance[0] =& $user;
    }
    return $instance[0];
}
```

To add new data I created the function **store()**. You can call it from the controller as often as you like. New data replaces old content. With this function you can **add individual bits of data later on**.

```php
function store($data) {
    $user = User::getInstance();
    $user = Set::merge($user, $data);
    User::getInstance($user);
}
```

And of course the function to **read data**:

```php
function get($path = '') {
    $_user =& User::getInstance();
    if(empty($path)) {
        return $_user;
    }
    $path = str_replace('.', '/', $path);
    if (strpos($path, 'User') !== 0) {
        $path = sprintf('User/%s', $path);
    }
    if (strpos($path, '/') !== 0) {
        $path = sprintf('/%s', $path);
    }
    $value = Set::extract($path, $_user);
    if (!$value) {
        return false;
    }
    return $value[0];
}
```

As you can see, the function [Set::extract()](http://book.cakephp.org/view/1501/extract "Set::extract() in the Cake manual") reads from the stored data. The core utilities are simply great. Definitely have a rummage!

## In the app controller
This is where the data of the logged-in user is set. First, of course, the model has to be imported, whether somebody is logged in or not. So that all controllers can work with the data, the following code belongs in the function **beforeFilter()**.

```php
App::import('Model', 'User');
$User = new User;
```

Next we check whether the user is logged in. If so, the user data is written **from the session into the model**:

```bash
if($this->Session->check('Auth.User')) {
    $User->store($this->Session->read('Auth'));
}
```

If you've collected or calculated more information about the user while handling the request, you can simply add it:

```php
$User->store(array('is_cool' => true));
```

## Everywhere
Everywhere, in the view, the controller or the model, you can now access the **user data**:

```php
echo User::get('User.name');
echo User::get('email');
```

I like this form a lot! It's pretty, short and easy to remember. And you can extend it in all sorts of ways.

## A very nice extension
No sooner can users log in than they're supposed to have **different permissions** on a platform. The basics described above already get you very far. It gets even better if you add a function **check()** to the model that checks whether fields exist.

```php
function check($path) {
    $value = User::get($path);
    if (!$value || empty($value) || $value === false) {
        return false;
    }
    return true;
}
```

With that you can already write nicely readable checks.

```css
if(User::check('is_cool')) { /* usw. */ }
```

But it doesn't look really clean. And what happens if there are several roles the user can have? Then an **is()** function would be much nicer.

```php
if(User::is('cool')) //ist der benutzer cool?
if(User::is('cool', 'okay')) //ist der benutzer cool oder okay?
```

**That looks nice!** And the key/the function is easy to implement. Simply add the following to the **User model**:

```php
function is() {
    $roles = func_get_args();
    foreach($roles as $role) {
        if(User::check('User.is_'.$role)) {
            return true;
        }
    }
    return false;
}
```

The permissions are expected in the user array in the form **is\_Rechtename** (Rechtename being the name of the permission). So quickly add it in the controller:

```php
$User->store(array('is_cool' => 1, 'is_okay' => 1, 'is_bloede' => 0));
```

The function **is()** takes the name you pass, puts an **is\_** in front of it and checks whether the variable is set in the user data.

## Conclusion
I think this pattern is simply great and I don't work with anything else any more! I tried to pack the whole thing into a plugin so I don't have to copy the functions over from an old project every time. It failed because the User model, when called statically, of course no longer contains its behaviors (UserStorage). **Any ideas, anyone?**
