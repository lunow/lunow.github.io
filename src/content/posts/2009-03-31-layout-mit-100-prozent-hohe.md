---
title: "A Layout With 100 Percent Height"
abstract: "This time it's about the **height of div containers**. Resourceful designers came up with the idea of a layout with a footer that **always sticks to the bottom of the screen**. Unless the content is bigger, then the footer has to slide down with it. So far no problem; a while ago I found a [nice example](http://www.xs4all.nl/~peterned/examples/csslayout1.html \"100% height with CSS\") that solves exactly this problem, in all browsers and only with CSS. But what if the page was built with the [**960 Grid System** CSS framework](http://www.960.gs \"960.gs CSS framework\") and doesn't have just one footer, but **two**? To be precise, the CSS framework limits the width to 960 pixels and the footer with its content sits inside the surrounding container, but the background image should **span the full width**. Impossible? Never! Here comes a **sketch**, the **solution** and a few words about **960.gs**."
categories: "CSS, jQuery"
redirect_from: "2009/03/31/layout-mit-100-prozent-hohe/"
---

## The requirement
This sketch should make the problem clear. The white area is the content, which grows in height and takes up all the space.
But the header and footer should span the full width, while their content has to line up with the main content, because the whole page is centred.
"_Have fun_", said the designer, and I did!

## The 960.gs
Everybody is talking about **CSS frameworks**, and they really do let you build layouts quickly and easily. For this project I decided against [YAML](http://www.yaml.de "YAML is a CSS framework too"), which is more complicated but also more flexible, because it seemed like overkill to me.
With 960.gs you choose a **12** or **16 column** layout and name the surrounding container accordingly:

```html
<div class="container_16"></div>
```

Inside it, the classes **grid\_1** to **grid\_16** (or grid\_12) give you any number of ways to arrange the content. **Integrating it into TYPO3** is of course no problem at all either. For the project described above, my template looks like this:

```html
<div class="outerwrap">
    <div class="container_16 wrap png_fix">
        
        <!-- KOPF -->
        <div class="grid_11 top">
            <ul class="menu sf-menu">
                ###MAIN_MENU###
            </ul>
        </div>
        
        <div class="grid_4 top logo">
            ###LOGO###
        </div>
        
        <!-- TEASER (Bild) -->
        <div class="grid_11 teaser left">
            ###TEASER###
        </div>
        
        <div class="grid_4 teaser right png_fix">
            ###LOGIN###
        </div>

        
        <!-- CONTENT -->
        <div class="content_wrap">
            
            <!-- ganze spalte -->
            <div class="grid_11 left">
                <div class="content">
                    ###CONTENT_LEFT###
                </div>
            </div>
            
            <!-- Rechts vom Inhalt -->
            <div class="grid_4 right png_fix">
                ###CONTENT_RIGHT###
            </div>
            
            <div class="clear"></div>
        </div>
        
        
        <!-- FOOTER -->
        <div class="footer_wrap">
            <div class="grid_11 footer">
                ###COPYRIGHT###
            </div>
            
            <div class="grid_4 footer">
                <ul>
                    ###FOOTER_MENU###
                </ul>
            </div>
            
            <div class="clear"></div>
        </div>
    </div>
</div>
```

This template also shows you a general problem of CSS frameworks: **CSS frameworks tend towards divitis**. In return, they take a lot of CSS hassle off your hands. You should take a critical look at how much traffic the page can expect and how much time is planned for building it.

## 100% height no. 1
The smaller task is to stick the **footer to the bottom of the page**. With the tutorial from [xs4all](http://www.xs4all.nl/~peterned/examples/csslayout1.html "100% height with CSS") that's really easy: the container _wrap_ gets a relative position and a **minimum height of 100%**.
The _footer\_wrap_ gets an **absolute position** and is placed at the bottom edge of _wrap_ with _bottom:0_. To keep the content from overlapping the footer when there's a lot of it or the browser window is small, the container _content\_wrap_ gets an inner spacing (_padding_) at the bottom that equals the height of the **footer plus spacing**. That's the trick!

## 100% height no. 2
Now the footer doesn't have a background image yet. To make it span the full width, the container _outerwrap_ gets it. But that one has a problem: at 100% height the bar always hangs at the **bottom edge of the browser**. If the content is longer, the bar simply stays where it is. In the picture, the black frame represents the browser window.
Since **jQuery** is included in any good **standard TypoScript** anyway and gets used for all sorts of things, our favourite framework can be of loyal service here:
**Visitors without JavaScript** simply don't get to see a bar. The background image is taken away from the container _outerwrap_ again and given to the class _balken_ (bar) instead. A function is added to the jQuery script: _fix\_outerwrap\_bug()_.
    
```javascript
function fix_outerwrap_bug() {
    $(".outerwrap")
        .addClass("balken")
        .css("height", $(document).height());
}
```

This gives the container _outerwrap_ the class _balken_ (if it doesn't have it yet; jQuery checks that on its own) and the **height of the document**. The function has to be called when the page loads:

```
jQuery(function($) {
    fix_outerwrap_bug();
});
```

Works perfectly, but only when the page first loads. The resourceful internet user who changes the **size of the browser window** gets to see nonsense. So add one more line:

```javascript
$(window).resize(function() { fix_outerwrap_bug(); });
```

It's actually self-explanatory: when the size of the window (_$(window)_) changes (_resize()_), the function _fix\_outerwrap\_bug()_ is called. That's it!

## Conclusion
Of course it's not so nice that it doesn't work without JavaScript, but for a small detail in the design you can live with it. If you disable JavaScript, it's your own fault. **Thanks to jQuery** it's really easy, and it validates too, so why not?
If you want to see the **solution in action**, I warmly recommend a visit to [http://www.arminiusfunds.com](http://www.arminiusfunds.com "ArminiusFunds"). **Have fun** and happy investing!
