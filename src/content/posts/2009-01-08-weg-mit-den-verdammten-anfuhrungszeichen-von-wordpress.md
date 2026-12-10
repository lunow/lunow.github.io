---
title: "Away with Those Damn WordPress Quotation Marks"
abstract: "As we all know, WordPress changes all the quotation marks in a post and so wrecks every little piece of code. But it doesn't have to be that way! This line has to go into the functions.php."
categories: "WordPress"
redirect_from: "2009/01/08/weg-mit-den-verdammten-anfuhrungszeichen-von-wordpress/"
---

As we all know, WordPress changes all the **quotation marks** in a post and so wrecks every little piece of code. But it doesn't have to be that way!

```
remove_filter('the_content', 'wptexturize');
```

Copy this line into the _functions.php_ and they are history!
Finally. The tip came from the [10 Killer WordPress Hacks](http://www.smashingmagazine.com/2009/01/07/10-killer-wordpress-hacks/) at Smashing Magazine. Thanks, keep it up!
