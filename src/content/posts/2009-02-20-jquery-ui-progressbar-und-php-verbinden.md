---
title: "Connecting the jQuery UI Progressbar and PHP"
abstract: "The latest [release candidate of the jQuery user interface 1.6](http://jqueryui.com/download \"jQuery UI 1.6\") is brilliant! I'm especially taken with the new element, [the progressbar](http://docs.jquery.com/UI/Progressbar \"jQuery UI Progressbar\"). It's very easy to use: you assign the progressbar to an element and the bar stretches automatically within the given proportions. **Wonderful**, and very easy to change with a loop in JavaScript. But how on earth do you get the bar to reflect the current status of a lengthy **PHP operation**? I tried things out for quite a while, and this is what came of it. Here is [the demo](http://www.interaktionsdesigner.de/stuff/progressbar/ \"PHP and jQuery UI Progressbar united!\"), and the description follows in this post."
categories: "jQuery, PHP"
redirect_from: "2009/02/20/jquery-ui-progressbar-und-php-verbinden/"
---

## First considerations
What you need in this situation is a **push function**. The website should open a connection to a server-side script and keep it open. When something happens in the script, the page gets told and can react to it. Opera already supports this and calls it [Event Streaming to Web Browsers](http://my.opera.com/WebApplications/blog/show.dml/438711 "Event streaming by Opera"), but unfortunately, or rather luckily, we develop **applications for all browsers**.
There is a PHP class, the [Progressbar by David Bongard](http://www.bongard.net/blog/2007/08/14/php-progressbar-update-auf-version-12/ "Progressbar by David Bongard"), which puts its own progressbar on the page. It's really good and works reliably, but it has two decisive drawbacks: first, the user always sits in front of an unfinished page (until the progressbar is fully loaded), and second, you can't easily use the UI progressbar with it.

## First idea
I copy the approach of David's progressbar and access the dynamically generated file with Ajax. Its content then changes depending on the progress.
But the output is forced with _flush()_, which does create output but doesn't tell the browser that the page has finished loading. This missing information makes jQuery wait until all steps have been executed, so until the file is completely loaded, and only then does it run the callback. Doesn't work, or rather jumps **from zero to a hundred**.

## Second idea
The PHP script has to create a new file that contains nothing but the current progress. jQuery can query this file and show the result on the progressbar.
**Let's go!**

## The PHP script
Of course the PHP script looks different for everybody. In the [demo](http://www.interaktionsdesigner.de/stuff/progressbar/ "Progressbar and PHP") it's just a loop with a sleep statement.
    
```bash
    ob_start();
    $filename = 'remote-bar-'.$_GET['fn'].'.temp';
    for($i = 1; $i <= 10; $i++) {
        echo $i.'0<br>';
        ob_flush(); flush();
        $fh = fopen($filename, 'w');
        fwrite($fh, $i."0");
        fclose($fh);
        sleep(1);
    }
    
    unlink('remote-bar-'.$_GET['fn'].'.temp');
```

I used the output cache and created some output, which is actually pointless, but handy for testing. The essential functions are the file handlers: _a file is opened_, its content _overwritten_ with the current step, and _closed_ again. Then the script waits for a second and starts the whole thing all over again.
The parameter **fn** will be set by JavaScript in a moment, so that not all users write to the same file.

## jQuery
A quick note: the HTML has to contain a container with the ID _bar_, logical, isn't it? The rest is more or less down to the current layout.
    
```javascript
var res = 0;
var fn = Math.random(0, 999)+"";
fn = fn.substr(5, 10);
```

It starts with generating a random number for the file name. Next comes the script that runs when the page loads.
    
```javascript
jQuery(function($) {
    $("#bar").progressbar({value: 0});
    $.ajax({
        url: "remote.php",
        type: "get",
        data: {fn: fn},
        success: function() {
            $("#watcher").html("Fertig!");
        }
    });
    get_remote();
});
```

When the DOM is loaded and the browser is ready _jQuery(function($) {_ the progressbar is initialised with a start value of 0 _$("\#bar").progressbar({value: 0});_. Then (or in a "real" application only after an event handler has fired) the PHP script is called. It starts the loop, creates a new file and isn't done until the whole process has been executed.
After that the function _get\_remote()_ is called, which checks the current status.
    
```javascript
function get_remote() {
    $.ajax({
        url: "remote-bar-"+fn+".temp",
        dataType: "text",
        ifModified: true,
        success: function(response) {
            $("#bar").progressbar('option', 'value', response);
            $("#watcher").html(response);
            if(response < 100)
                setTimeout("get_remote()", 100);
        }
    });
}
```

This function consists of one single **Ajax request**. The file _remote-bar-"+fn+".temp_ is called and a text is expected as the response _dataType: "text"_, but only if the content has changed _ifModified: true_.
If there is a return value _success: function(response)_, the following function is executed (the variable _response_ holds the current progress): the progressbar gets the value that was read, the value is inserted into the element with the ID _watcher_, and if it hasn't reached 100 (percent) yet, the function is called again in 100 milliseconds.
**That's it.**

## Conclusion
You can look at the result in the [demo](http://www.interaktionsdesigner.de/stuff/progressbar/ "Progressbar and a PHP script"), and I'm curious whether the server will collapse right away under the load of your eager and interested tests. I'm also not sure whether this was a sensible approach, because it doesn't seem really efficient to me.
But **it works**, and it's meant for an application that can't be called by several users at the same time (more on that soon!). If anybody has a suggestion for improvement, I'm open and grateful!
Until then, happy **experimenting** and **progressing**!
