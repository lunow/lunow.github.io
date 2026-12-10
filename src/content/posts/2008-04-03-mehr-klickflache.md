---
title: "More Clickable Space"
abstract: "In the jQuery tips for designers I found a really useful script. It makes a whole div container clickable, using the address of the first link it finds."
categories: "jQuery"
redirect_from: "2008/04/03/mehr-klickflache/"
---

In the jQuery tips for designers I found a really useful script. It makes a whole div container clickable, using the address of the first link it finds. But what if there are several links in the container?
Then this little extension helps:

```javascript
$("div.entry").click(function(event){
	tar = $(event.target);
	$link = tar.is('a') ? $(tar).attr("href") : $(this).find("a").attr("href");		
	window.location=$link; return false;
});
```

**Explanation**

```javascript
tar = $(event.target);
```

Stores the clicked element in the variable _tar_

```javascript
$link = tar.is('a') ? $(tar).attr("href") : $(this).find("a").attr("href");	
```

With tar.is('a') we check whether a link was clicked. If so, the variable _$link_ gets filled with its address - otherwise _$(this).find("a")_ kindly hands us the first link in the container.
If that isn't an unobtrusive little code snippet that improves usability, I don't know what is. Have fun!
