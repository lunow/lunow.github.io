---
title: "WordPress Plugin SpamKill!"
abstract: "So, fed up with spam in your comments? I've packed my experience with those nasty spam bots into a WordPress plugin, and it's free to use. It's already running here on the blog, but hasn't had to fend anything off yet. [Straight to the download](http://www.interaktionsdesigner.de/2008/07/09/wordpress-plugin-spamkill/#download)."
categories: "Entwicklung, WordPress"
redirect_from: "2008/07/09/wordpress-plugin-spamkill/"
---

## How it works
[You can find the detailed description here.](http://www.interaktionsdesigner.de/2008/05/14/spamschutz-ohne-kompromisse/) I simplified the rules further. At the moment my plugin only checks 3 of the 5:

1. **Time**
A commenter has to take at least 5s to write a comment. Otherwise it's a machine.
2. **Swapped names**
In the HTML form, the names of the name and email fields are swapped. If there's an email address in the name field, it's pretty certainly unwanted advertising.
3. **Hidden field**
A hidden form field (<input type="hidden") has to stay empty. Spam bots usually fill in everything, senselessly.
If just one of the rules applies, the comment gets rejected.
A simple log file lets you follow what's going on. You should switch this off if you get a lot of spam.

## Installation
After downloading, move it to the folder _wp-content/plugins/_ and activate it in the WordPress backend.
Then you have to adjust a few things in the comment form. This differs from theme to theme, but usually you'll find it in the file _wp-content/themes/THEME-NAME/comments.php_.

1. **Action attribute of the form tag**
   I found no other way to step into the processing. So I replaced it. The action attribute has to point to the following file:

   ```php
   <?php echo get_option('siteurl'); ?>/wp-content/plugins/id-spamkill/id-comments-without-spam.php
   ```

2. **Swap the names**
   Swap the name and ID of the name and email fields. Don't forget to adjust the for attribute of the label as well. Mine now looks like this:

   ```php
   <p class="first">
   	<label for="email">Name <?php if ($req) echo "(erforderlich)"; ?></label>
   	<input class="styling" type="text" name="email" id="email" value="<?php echo $comment_author; ?>" size="22" tabindex="1" />
   </p>
   
   <p>
   	<label for="author">eMail <?php if ($req) echo "(erforderlich)"; ?></label>
   	<input class="styling" type="text" name="author" id="author" value="<?php echo $comment_author_email; ?>" size="22" tabindex="2" />
   	<span>(wird nicht veröffentlicht)</span>
   </p>
   ```

3. The hooks have to be processed inside the two form tags. Most themes should already have this too:

   ```php
   <?php do_action('comment_form', $post->ID); ?>
   ```

Last but not least, the file _wp-content/plugins/id-spamkill/id-spamlog.txt_ has to be made writable for the script (e.g. with chmod(0777)). That's it! Entries get filtered.

## Configuration
There isn't much to configure. Because there are so few settings, you can't reach them as "normal" settings in the backend yet, but you'll find them in the file _id-spamkill.php_. It starts at line 13:

```php
protected $logSpam = true;   // Spamlog speichern?
protected $logFile = "id-spamlog.txt";    // Datei in der das Spamlog gespeichert wird
protected $logSep = "n-----------------------------------------------n";    // Trennezeichen zwischen dein einzelnen Einträgen der Logdatei.
```

## Download
You can [download the plugin as an archive](http://blog.paul-lunow.de/wp-content/uploads/2008/07/id-spamkill-01.zip). If you use it, a short message would be nice.

## Conclusion
The plugin is a very early version and still has a lot of room for improvement. The complicated installation in particular bugs me a lot, but so far I haven't found another way to change the system this deeply.
I have a good feeling about it and warmly invite all visitors to watch with me which spam commenter is the first to get through.
If you have questions, problems or suggestions, I'm happy to help.
