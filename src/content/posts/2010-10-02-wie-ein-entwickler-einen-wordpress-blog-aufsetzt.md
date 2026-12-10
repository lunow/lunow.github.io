---
title: "How a Developer Sets up a WordPress Blog"
abstract: "When a client wants a blog, the developer thinks for a moment - \"I'll write the coolest blog system of all time\" - and then usually ends up straight at **WordPress**. The top dog among blog systems. Unfortunately I don't have enough time at the moment either to write the coolest blog system of all time myself, so I fall back on WordPress. How to get from an empty folder to a working system with **your own theme** is what this post is about."
categories: "WordPress"
redirect_from: "2010/10/02/wie-ein-entwickler-einen-wordpress-blog-aufsetzt/"
---

## Getting the files
We start with a whole bunch of downloads. Either you have a resources folder on your machine with everything in it, or you get it from the net. First of all [WordPress](http://wordpress.org/ "WordPress"), of course, and for a sensible layout in your own theme the [960 GridSystem](http://www.960.gs "960gs").
Since you're not writing the whole system yourself anyway, you can also save yourself the work on the theme basics and use a [naked theme](http://speckyboy.com/2010/03/22/10-blanknaked-wordpress-themes-perfect-for-development/). I use [Simon's Blank Theme](http://simonwebdesign.com/simon-wordpress-framework-blank-theme/), because it already has **960.gs** and **featured posts** built in.

## Installation
WordPress is a bit touchy when the **base URL** changes. So it makes sense to develop under the final domain from the start. But in most cases you begin locally, so create a folder, set up a database and unpack the WordPress archive into the folder.
The folder **wp-content/uploads/** has to be created if it isn't there, and the web server must be able to write to it.
The theme you picked goes into the folder **wp-content/themes/**. Then open the WordPress **index.php** and follow the installation.

## Setting up
WordPress has already sorted out the databases and necessary folders by itself. The first thing to do is check whether there are any updates (in my case Akismet). Either let WordPress install them automatically (I don't quite trust that), or grab them from the download page, unpack them and put them in the folder **wp-content/plugins/**.
In the frontend you now see the nice default theme, which can already do quite a lot. But we have our own layout to build. So activate it in the backend under **Appearance / Themes**.

## My theme
All the files you may change as a theme developer are in the folder **wp-content/themes/themename**. Name the folder whatever you like and then open the file **style.css**. In the comment at the top you can set the theme name, version, URL and author.

```
/*
Theme Name: Apeversity
Theme URI: http://www.apeunit.com
Description: Ape Unit Videotheme
Author: Paul Lunow
Author URI: http://www.paul-lunow.de
Version: 1.0
*/
```

Now the fun part of developing begins. **header.php** is a good starting point. A WordPress page is always put together from several parts. It starts with the header, then comes the actual content, the sidebar and then the footer.
The home page is generated in **index.php**. Here you'll find a WordPress tag to include the header:

```php
<?php get_header(); ?>
```

A great function is **bloginfo()**. It tells you loads about the installation and the paths. If you want to process the values further in your script, you get the info with **get\_bloginfo()**.
To include a JavaScript file from the theme folder, for example, use the following tag:

```php
<script type="text/javascript" src="<? bloginfo('template_directory'); ?>/action.js"></script>
```

But stop: don't get the idea of downloading a copy of jQuery and including it as described above. jQuery already comes along as the standard framework and just has to be enabled in **functions.php**:

```
wp_enqueue_script("jquery");
```

**functions.php** is included on every page request and is an ideal place for your own functions, shortcuts and configuration.
Ideally, the empty theme already brings a few practical CSS rules. So that you don't start writing things twice, click the element you want to style with **Firebug** and see if there's already a rule for it in the CSS files.
At this point you shouldn't shy away from **deep changes and restructuring** to adapt the CSS to your needs. Delete everything you don't like, and don't even think of building a second CSS structure with **important!** or other means.
If you haven't done so yet, now is the time to memorise the keyboard shortcut for jumping to a certain line in your favourite development environment. In Coda it's \[CMD\]+\[SHIFT\]+\[L\], in Eclipse \[CMD\]+\[L\].

## Custom menu
**WordPress 3** brings a few cool new features that you'll definitely want to use in your own theme. One of them is custom menus. It works like this:
In the theme (in **functions.php**) you tell WordPress that you support menus. You can define several menus (e.g. header, footer and sidebar). In the backend, the user can fill these placeholders with pages, posts, categories and links.
You tell the theme about it like this:

```php
function register_my_menus() {
    register_nav_menus(array(
    'header-menu' => __( 'Header Menu' )
    ));
}
add_action('init', 'register_my_menus');
```

In the backend under **Appearance / Menus** you can now create your own menu, fill it and assign it to the marker **header-menu**.
You output the menu with the function [wp\_nav\_menu](http://codex.wordpress.org/Function_Reference/wp_nav_menu). This is what it looks like:

```php
<?php wp_nav_menu( array('menu' => 'header-menu' ) ); ?>
```

To make the **home page** reachable from the menu too, as far as I can tell you have to add the link to the base URL as a link element. That's not exactly thrilling though, especially not if the base URL changes.

## Post thumbnails
Post thumbnails let the editor define a picture for a post, which you can then use in the output any way you like.
The good thing about them, compared with a "custom field", is the **image editing**. WordPress also takes care of serving and **validating** them.
To use post thumbnails, you have to activate them in **functions.php**:

```
add_theme_support('post-thumbnails');
set_post_thumbnail_size(215, 150, true);
```

After that, a field for it shows up in the right sidebar when you **write a post**.
There are two methods for the output. The first one checks whether there is a post thumbnail:

```
has_post_thumbnail();
```

The second function outputs the thumbnail directly:

```
the_post_thumbnail();
```

With **get\_** in front you get the HTML code back for further processing. In one strange case, however, I only needed the **URL of the post thumbnail**. I solved it with XML:

```php
$s = simplexml_load_string(get_the_post_thumbnail());
echo $s->attributes()->src;
```

## Custom fields
The post thumbnail is already taken care of. Still, it's very handy to be able to set various properties for each post individually.
In the backend you do that with the "custom fields". In the theme you read the contents with the function **get\_post\_custom\_values()**. But it returns the data in a rather confusing array.
So off to **functions.php** to create a new function **custom\_field()**:

```php
function custom_field($name) {
    $value = @array_pop(get_post_custom_values($name));
    if(empty($value)) {
    return false;
    }
    return $value;
}
```

In the theme, inside the post output (**The Loop**), you can now simply enter the name of the field and get its content:

```php
<h3><? echo custom_field('subheader'); ?></h3>
```

## Custom queries
In bigger projects you quickly get to the point where you only want to output posts that meet certain criteria. No problem!
WordPress has the class **WP\_Query** for that. You create a new object from it and pass it an array with [settings](http://codex.wordpress.org/Function_Reference/query_posts).

```php
$my_query = new WP_Query(array('category_name' => 'featured', 'posts_per_page' => 1));
```

The object **$my\_query** now holds the latest post with the category **featured**. You get to the posts by building the famous loop:

```php
while($my_query->have_posts()):
    $my_query->the_post();
    <div class="post"><? the_title(); ?></div>
endwhile;
```

Inside the while loop you now have all the [usual functions](http://codex.wordpress.org/Template_Tags) at hand. They can access the data because of the call to **the\_post()**.
What I was especially pleased about just now is that you can sort the posts by a certain **custom field**:

```php
$my_query = new WP_Query(array(
    'orderby' => 'meta_value',
    'meta_key' => 'episode',
    'order' => 'ASC'
));
```

## Social media and plugins
Who wants to be alone on their blog? So that you and all your visitors can see how many **fans and friends** you have, you need various buttons and functions, depending on what you're after.
Most of it already exists as a ready-made plugin. There's a good overview at [Ellen's](http://www.elmastudio.de/wordpress/18-der-angesagtesten-social-media-plugins-fur-deinen-wordpress-blog/), for example. When I choose one, it's always important to me that there's a function that lets me put the feature anywhere in my own theme.
You download a **ZIP file**, unpack it on your machine and move the complete folder into the directory **wp-content/plugins/**. Then activate the new entry in the list in the backend under Plugins.
The [Facebook Share Button](http://wordpress.org/extend/plugins/facebook-share-new/screenshots/) is very convenient. Once the plugin is installed, you'll find an options page with settings at the very bottom of the left menu. In the theme, you include the tag at a suitable place inside the loop:

```php
<?php echo fb_generate_button(); ?>
```

You find out which tag it is by looking at the **PHP files in the plugin folder**. Usually there's just one with everything in it. How well it's made and documented depends on the developer.
Facebook is up, next comes **Twitter**. This time we use the plugin [Topsy](http://wordpress.org/extend/plugins/topsy/). After the installation, the settings are hiding under **Settings / Topsy**. There are two tags for the theme:

```php
<?php echo topsy_retweet_small(); ?>
<?php echo topsy_retweet_big(); ?>
```

Have fun including them!

## Conclusion
WordPress is a great system for meeting all kinds of requirements. But you can also see that after a while it turns into quite a mess. Especially when several people work on a project without clearly defined rules.
But it's quick and it's fun. Our [company website](http://www.apeunit.com) is built in WordPress too. I'm curious to hear your suggestions for improvement.
