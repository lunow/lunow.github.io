---
title: "Slim CSS with CSSTidy"
categories: "CSS"
redirect_from: "2008/04/11/schlankes-css-mit-csstidy/"
---

The [Pixelgangster](http://www.pixelgangster.de/) pointed me to a lovely tool called [CSSTidy](http://csstidy.sourceforge.net/index.php). It has plenty of options for compressing and cleaning up stylesheets. You can get it as software for Windows, Linux and OSX, but also as a PHP script (my choice). This is what it looks like:

  
After the "cleaning" you get a clear log of the changes it made:

  
With the settings shown above, the CSS file of [Papyros](http://www.papyros.org "Papyros literature platform") shrank by 22%, which I don't see as the main reason for using it. What's much handier: you can comment like crazy during development (little messages to your fellow developers are always a source of joy, too) and throw it all out when you go live.
