---
title: "Forbidding Portrait or Landscape Mode in Web Apps"
abstract: "In a perfect world every interface would adapt perfectly to the available space. And nobody would use `$.browser` to find out which browser is being used, but check for the function they need with feature detection. jQuery will push us in that direction and remove support for the function in jQuery 1.9. But there are plugins, after all. And there are decisions that force the good web developer to release his web app for landscape mode or portrait mode only. Because of tight schedules, for example, or thoughtless designers, whatever! There is a solution."
categories: "jQuery, Javascript"
redirect_from: "2012/06/23/hoch-oder-querformat-in-webapps-verbieten/"
---

## The problem

The interface of a new web application should only be used in landscape mode. Unlike in native applications, JavaScript gives you no way to prevent the display from changing. But there is the global property `window.orientation`, which tells you how the mobile device is being held.


## The event

The property `window.orientation` only exists in environments that allow different orientations (so iPad, iPhone and so on). When the value changes because the user turns the device, the event `orientationchange` is fired. That gives us all the information for a first attempt:

```javascript
$('body').bind('orientationchange', function(e) {
	alert("Ui, ich wurde gedreht!");
});
```

This construct uses jQuery to bind an event handler to the event `orientationchange`, which shows an alert box on every change. Just try it out.


## The solution

Knowing this, the final solution is no longer a problem. If the device is held in a position that isn't supported, the interface gets locked.

```javascript
jQuery(function($) {
	$('body').bind('orientationchange', function(e) {
		check_orientation();
	});
	check_orientation();
});
```
When the DOM is ready `jQuery(function($) { /* bereit */ })`, the event is bound and passed on to the function `check_orientation()`. To make sure the view is also checked when the page is first opened (nothing changes at that point), the function is then called once.

So the function `check_orientation()` checks whether it has any work to do and, if it does, whether the device is being held the "wrong" way and has to be locked.

```javascript
var check_orientation = function() {
	if(typeof window.orientation == 'undefined') {
		//not a mobile 
		return true;
	}
	if(Math.abs(window.orientation) != 90) {
		//portrait mode
		$('#orr').fadeIn().bind('touchstart', function(e) {
			e.preventDefault();
		});
		return false;
	}
	else {
		//landscape mode
		$('#orr').fadeOut();
		return true;
	}
};
```

What's happening here?

1. If the property `window.orientation` doesn't exist, the function doesn't have to do anything.
2. `Math.abs(window.orientation)` returns 0 = landscape mode or 90 = portrait mode.
3. If portrait mode was detected, the container `div#orr` is shown and the event `touchstart` is prevented. This makes zooming or scrolling impossible.
4. Otherwise, in landscape mode, everything is fine and the `div#orr` is no longer needed.

Very nice! Now you just need a container in the HTML:

```html
<div id="orr">Bitte drehen Sie Ihr Gerät!</div>
```

And a few lines of CSS:

```css
#orr {	
	display:none;
	position:fixed;
	width:100%;
	height:100%;
	left:0;
	top:0;
	background:rgba(0,0,0,0.75);
	z-index:1999;
}
```
The background colour `rgba(0,0,0,0.75)` gives you a semi-transparent background that covers the entire interface.

## Conclusion

As a responsible developer you plan your projects so that they work regardless of resolution and aspect ratio. If need be, you use these tricks and push the real solution to version 2.0.

Have fun!
