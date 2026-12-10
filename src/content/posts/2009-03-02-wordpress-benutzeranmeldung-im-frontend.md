---
title: "WordPress User Registration in the Frontend"
abstract: "New users can comfortably sign up with WordPress if the right checkbox is ticked in the settings. But they can only sign up in the backend, and that's anything but elegant. Also, users can only enter their name and an email address. No other data is asked for and the password is generated automatically. **Suboptimal**. There is the plugin [Register Plus](http://skullbit.com/wordpress-plugin/register-plus/ \"WordPress plugin Register Plus\"), which lets you extend the registration form in many ways (even with your own fields). But the thing still lives in the backend. **It doesn't have to stay that way, though**."
categories: "WordPress"
redirect_from: "2009/03/02/wordpress-benutzeranmeldung-im-frontend/"
---

First, the theme you use needs a **new page template**. Duplicate the file _page.php_ and insert the following PHP comment at the very top:
    
```php
<?php
/*
Template Name: Frontend Registrierung
*/
?>
```

Then you can create a **new page** and select the page template _Frontend Registrierung_ (frontend registration, or whatever you entered) in the right-hand column.
Now the file only needs **the functionality**. Open the duplicated file in your favourite editor and insert the following content wherever you want the form to appear.
    
```php
<form name="registerform" id="registerform" action="<?=site_url('wp-login.php?action=register', 'login_post')?>" method="post">
    <p>
        <label><?php _e('Username') ?><br />
        <input type="text" name="user_login" id="user_login" class="input" value="<?php echo attribute_escape(stripslashes($user_login)); ?>" size="20" tabindex="10" /></label>
    </p>
    <p>
        <label><?php _e('E-mail') ?><br />
        <input type="text" name="user_email" id="user_email" class="input" value="<?php echo attribute_escape(stripslashes($user_email)); ?>" size="25" tabindex="20" /></label>
    </p>
    <?php $register_plus->RegForm(); ?>
    <input type="submit" value="Registrieren!">
</form>
```

What happened? We create a perfectly normal **HTML form** with the same target page as the registration form in the backend. **site\_url()** makes the form independent of the base URL.
The two fields _Username_ and _E-mail_ have to be created by hand, the plugin **register plus** takes care of the rest. The plugin initialises the variable _$register\_plus_ with the class, so it's available in the template. The function _RegForm()_ returns the form according to the settings in the backend.
Add a **submit button** below and you're done! _There is only one ugly thing_: the response from the script is shown on the normal registration page. That's not quite perfect yet, but maybe somebody has a tip(?), or part 2 of this tutorial will follow some time soon.
Happy blogging!
