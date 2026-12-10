---
title: "Paul's Blog Got Prettier 2"
abstract: "**A warm welcome** to the new, pretty Interaktionsdesigner! The new year starts with a completely new theme, away from green and over to bright red. Very much in the style of [Ape Unit GmbH](http://www.apeunit.com/ \"Ape Unit GmbH Berlin\"). The theme was designed by our graphic designer [Tim Herzog](http://www.apeunit.com/tim-herzog \"Tim Herzog\") and built by me. My post [how a developer sets up a WordPress blog](http://www.interaktionsdesigner.de/2010/10/02/wie-ein-entwickler-einen-wordpress-blog-aufsetzt/ \"WordPress tutorial for developers\") was very helpful, of course. But there are some new features too. And naturally I don't want to keep a few highlights, and how I built them, to myself."
categories: "Ich"
redirect_from: "2011/01/12/pauls-blog-ist-schoner-geworden-2/"
---

## Sticky posts
With the visibility setting in the backend you can mark a post as "sticky". You get those posts with the function `get_option('sticky_posts')` - you then pass the return value to the `WP_Query Object`. Like this, for example:

```php
$sticky = new WP_Query(array(
    'post__in' => get_option( 'sticky_posts' ),
    'caller_get_posts' => 1,
    'orderby' => 'modified',
    'showposts' => 6
));
```

But when you query the latest posts, the sticky posts are shown at the very top of the list, regardless of their date. You can prevent that:

```php
$newest = new WP_Query(array(
    'showposts' => 15,
    'ignore_sticky_posts' => 1,
    'caller_get_posts' => 1
));
```

Actually `ignore_sticky_posts` should be enough, but for me only `caller_get_posts` had the desired effect.

## Code and source
Source code now looks prettier. I did that with [Google Code Prettify](http://code.google.com/p/google-code-prettify/). Line numbers and syntax highlighting are created dynamically on the spot.

```php
function code_func($atts, $content = null) {
    $content = strip_tags($content, 'a,strong');
    $content = "<pre>".$content."</pre>";
    while(stristr($content, '    ')) {
        $content = do_shortcode($content);
    }
    return $content;
}
add_shortcode('code', 'code_func');
```

Pretty, isn't it? I built tabs with the shortcode \[ tab \]. Without the spaces, it gets replaced by two non-breaking spaces. So that several tabs in a row work too, the `while` loop chases the content through the `do_shortcode()` function until no more \[ tab \] is found.
jQuery gives every `pre` element the class **prettify** and then starts the syntax highlighter.

```javascript
$('article.single pre').addClass('prettyprint linenums');
prettyPrint();
```

The shortcode \[ pre \] fulfilled another long-cherished dream of mine: at last I can put source code in the middle of the text. The implementation is very simple, defined in the file `functions.php`.

```php
function pre_func($atts, $content = null) {
    return '<pre>'.$content.'</pre>';
}
add_shortcode('pre', 'pre_func');
```

## The monkey
In the single view our little mascot stands below the sidebar and draws the visitor's attention to our company. When the user scrolls down, he clings to the bottom edge of the screen until the comments are reached, and there he settles down. A super effect, done with jQuery.
The trick is the `Scroll Event` and switching between `position:relative` and `fixed`. I wrote a function that positions the monkey:

```javascript
function posTheApe() {
    bottom = $(window).scrollTop()+$(window).height();
    if(bottom-336-45 <= aside_y) {
        $nav.css({
            position: 'absolute',
            top: aside_y+350
        });
    }        
    else if(bottom >= footer_y) {
        $nav.css({
            position: 'relative',
            top: ''
        });
    }
    else if($nav.css('position') != 'fixed') {
        $nav.css({
            position: 'fixed',
            bottom: 0,
            top: ''
        });
    }
}
```

Line 2 measures the distance from the bottom edge of the window to the top of the page. `footer_y` and `aside_y` were set before and contain the distance of the footer and the sidebar from the top of the page. Everything else is just comparing the values.

## Twitter
The sidebar dynamically shows my latest Twitter messages. That's done with the great plugin [Tweet!](http://tweet.seaofclouds.com/) What I find interesting is how the callbacks are implemented. What you're used to is passing a function in the configuration object:

```javascript
$("body").plugin({
    callback: function() {
        //do something
    }
});
```

But **Tweet!** doesn't have this option. In the source code, though, I found several calls of `trigger('loaded')`, and this is how it works:

```javascript
$("body")
    .plugin()
    .bind('loaded', function() {
        //do something
    });
```

And it does work! The callback `loaded` recalculates the height of the sidebar so that the monkey can be positioned correctly. Works perfectly!

## Conclusion
Tim had a few more little details in mind, which I'll add over time. Next up, I finally want to publish some new and updated **TYPO3 extensions** again, including the long-awaited **Kiwi Slider 2.0**!
So stay tuned and subscribe to the [RSS feed](http://www.interaktionsdesigner.de/feed/). And don't forget to write me some **feedback**!
