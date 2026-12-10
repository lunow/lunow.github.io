---
title: "Using the WordPress Shortcode API"
abstract: "Just now I was looking for a way to banish those damn \"quotation marks\" from my source code. I was also annoyed that I constantly have to switch to the source view to write the endless **<pre\\><code class=\"bla\"\\>** tags for syntax highlighting. It's a pain, but it doesn't have to be! With a few simple functions, the _functions.php_ can take quite some work off the busy blogger's hands. **I'm thrilled!** And this is how it works:"
categories: "WordPress"
redirect_from: "2009/01/03/shortcode-api-von-wordpress-benutzen/"
---

The **Shortcode API** lets you create your own short commands. The author writes them in square brackets, and they can stand alone (e.g. _\[datum\]_) or wrap around text (e.g. _\[wichtig\]_this is it!_\[/wichtig\]_). You can also extend the shortcode with attributes, as in \[datum _undzwar="gestern"_\].
So let's wrap the <pre\><code...\> blather in a handy shortcode: **\[ code lang="php" \]**. The PHP code for it, saved in the _functions.php_, looks like this.

```php
function code_func($atts, $content = null) {
    extract(shortcode_atts(array(
        'lang' => '',
    ), $atts));    
    return "<pre><code class='{$atts["lang"]}'>".do_shortcode($content)."</code></pre>";
}
add_shortcode('code', 'code_func');
```

The function is called with an array (**$atts**) that contains the attributes. The variable **$content** is filled with the enclosed content. The rest is up to the developer!
The **return value** is shown in the blog post. To allow more shortcodes inside, the content is chased through the function _do\_shortcode()_ once more.
Just one problem: the editor throws out multiple spaces and tabs. So back to the file to add another shortcode: **\[ tab \]**.

```php
function tab_func($atts) {
    return str_repeat("&nbsp;", 2);
}
add_shortcode('tab', 'tab_func');
```

Wonderful! A quick search and replace before copying from the editor, and done! And now the function _do\_shortcode()_ makes a whole lot more sense too ;)
That leaves the problem with the annoying quotation marks. But WordPress probably has a solution or two for that as well. There is an [official description](http://codex.wordpress.org/Shortcode_API "Shortcode API") too, of course.
PS: No sooner do you blog about WordPress than your feed reader gets flooded with useful posts, like this one: [40+ Most Wanted Wordpress Tricks and Hacks ](http://www.hongkiat.com/blog/40-most-wanted-wordpress-tricks-and-hacks/).
