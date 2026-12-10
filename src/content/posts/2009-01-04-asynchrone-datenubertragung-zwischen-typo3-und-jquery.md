---
title: "Asynchronous Data Transfer Between TYPO3 and jQuery"
abstract: "After stumbling over the [appeal to web developers](http://coderesponsibly.org/de/ \"Appeal to web developers\") once again, I'm starting my first second post of the year with a great topic that I discovered between Christmas and New Year: **effective communication between TYPO3 and jQuery** thanks to **Ajax**. What makes it possible is the **eID** feature, around since **TYPO3 version 4**, and the brilliant way our favourite framework handles **JSON**. I used it in a great new extension that [we](http://www.5andfriends.com \"We are 5andfriends.com\") developed and that will hopefully see the light of day soon. That will get its own celebration."
categories: "jQuery, Tutorial, TYPO3"
redirect_from: "2009/01/04/asynchrone-datenubertragung-zwischen-typo3-und-jquery/"
---

## What is it about?
The user's input is passed to the server asynchronously, meaning without reloading the page. The server processes it and returns a result, which **jQuery** processes and displays.
You need this technique to show registered users, for example. I described something similar in the post about [loading complete page contents](http://www.interaktionsdesigner.de/2008/12/12/typo3-seiten-dynamisch-nachladen-mit-jquery/ "Previous post: loading pages"). There we created a new _page type_. The drawback is that the whole page has to be rendered. But we can stop the rendering process much earlier and get a result quickly.

## Preparations in TYPO3
First we prepare TYPO3 and create a **new extension** with the Kickstarter. I created a **front end plugin** and chose the usual language settings. So what you want is quickly clicked together.
And now it gets exciting: in the _ext\_localconf.php_ we register the _eID_ (the e stands for extension):

```php
$TYPO3_CONF_VARS['FE']['eID_include']['MEINE_eID'] = 'EXT:kiwi_database/pi1/MEINE_eId.php';
```

It's about the front end, and a new _eID_ is included for the extension we just created. Replace MEINE\_eID with a good name (the extension key, maybe).
The value of the variable is the path to the script that will be used. EXT: points to the folder where the extensions are stored, then on to our extension and to the particular file.
Once you have created _this file_, just save a **<? echo "Hallo Welt"; ?\>** in it and call it as a test, using the new parameter eID: www.mein-typo3-projekt.de/index.php?**eID=MEINE\_eID**. If that takes you to a white (super fast) page that greets the world, everything worked.
If not, have a look at the PHP **error log** and just keep trying (good luck).
Three things matter in the file _MEINE\_eId.php_:

### 1\. Security

```php
if (!defined ('PATH_typo3conf')) die ('Could not access this script directly!');
```

This line prevents the file from being called directly. Better safe than sorry.

### 2\. Database access

```php
$feUserObj = tslib_eidtools::initFeUser(); // Initialize FE user object
tslib_eidtools::connectDB(); //Connect to database
```

With these two commands, the **database connection** is available as usual in the global array **$GLOBALS\["TYPO3\_DB"\];**. It's very easy to test whether it worked:

```php
echo "<pre>", print_r($GLOBALS["TYPO3_DB"]), "</pre>";
```

This line not only tells you whether there is a connection, but also prints the last MySQL query that was run. Very handy ;)

### 3\. Your own extension
And that brings us to a limitation. There is **no cObj**, because no page was built. You can create one, much like the database, but that's not only complicated, it also defeats the purpose of the extension, because a complete page gets rendered again. As a result, you can't read the user settings from the TypoScript. I recommend moving them to the _localconf.php_.

```php
require_once('typo3conf/ext/meine_ext/pi1/class.tx_meineext_pi1.php');
$obj = t3lib_div::makeInstance("tx_meineext_pi1");
```

The first line includes the right file, the second creates a **new instance of your own extension**.

## Slowly towards JSON
Now the extension queries whatever has to be queried. You can access parameters passed in the URL with **$GLOBALS\["\_GET"\]\["PARAMETER\_NAME"\]**, for example.
In the end you should have an **array** that contains all the data. It gets converted to JSON:

```php
$response = $obj->getAnswer($GLOBALS["_GET"]);
echo json_encode($response);
```

## Done, on to the front end

```
page.includeJS.file1 = fileadmin/template/js/jQuery.js
page.includeJS.file2 = fileadmin/template/js/jquery.meineext.js
```

The **second file** is the interesting one. As usual, everything gets wrapped in the jQuery call that waits until the DOM is loaded. You probably all know what an HTML form looks like. Let's assume the form tag has the **ID** **assi** (for asynchronous) and contains exactly **one text field** for the input. The JavaScript has to _catch_ the form submit, _send_ the data, _process_ the response as a JSON object and _display_ it. Sounds complicated? Not with **jQuery**:

```javascript
$(document).ready(function() {
	// Das Abschicken des Formulars verhindern
	$("#assi").submit(function() {

		//Ajaxabfrage stellen
		$.ajax({
			url: "index.php",		// Achtung mit RealURL!
			type: "GET",			// Daten per GET verschicken
			data: {
				eID: "MEINE_eID",	// die erstellte eID
				input: $("#assi input[type=text]")	// Benutzereingabe
			},
			dataType: "json",		// das gibts zurück

			// Es hat funktioniert?
			success: function(response) {
				// Code der ausgeführt wenns geklappt hat
				// !! Wesentliches Ding !!
			},

			// Schade, es war ein Fehler
			error: function(error) {
				alert("Sorry, hat nicht funktioniert");
			}
		});

		//Damit das Formular nicht doch noch abgeschickt wird
		return false;
	});
});
```

I like jQuery code! After a while you get used to the wild brackets and can't stop any more. The comments explain the details, or [the official docs](http://docs.jquery.com/Ajax/jQuery.ajax#options "Official jQuery documentation on $.ajax") do. We'd rather turn to the **main thing**!

## Turning JSON objects into HTML with jQuery
To make the functions easier to follow, here's an example. A simplified version of the function _getAnswer()_ looks like this:

```javascript
function getAnswer() {
	$a = Array(
		0 => Array("name" => "paul", "like" => "Webstandards"),
		1 => Array("name" => "ramon", "like" => "Bier"),
		2 => Array("name" => "max", "like" => "Sport")
	);
	return $a;
}
```

As a JSON object that becomes something like this:

```css
[{"name":"paul","like":"Webstandards"},{"name":"ramon","like":"Bier"},{"name":"max","like":"Sport"}]
```

In the main part of the jQuery Ajax request, this string is now available as an object. You can test that in the **Firebug console** with _console.log(response)_. This and everything that follows takes place in the function **success(response)**!
Every array has the property **length**, so you can find out how many elements there are.

```
if(response.length > 0) {
}
```

I'll leave the _else_ up to you. Let's get to the super function **$.each()**. It expects two _parameters_: the object to go through (**response**) and a **function** that should be applied to each row.
Suppose there is a list (<ul\>) with the **ID answer** on the page, then we supply it with new list items:

```javascript
var new_content = "";
$.each(response, function(i, row) {
	new_content+= "<li><strong>"+row.name+"</strong> mag "+row.like+"!</li>";
});
$("#answer").html(new_content);
```

The function that is applied to each row expects two _parameters_: **i** is the index that contains the **current position**, **row** is the **current object**. The keys from the PHP array are the names of the properties here, wonderful, isn't it?

## Done!
So as not to leave out _visitors without JavaScript_, you still have to make sure that the extension creates the same output when it receives the data the "normal" way. I assume you know how to do that?!
To save yourself the stress with **a template**, my **new extension** will be out sometime in a few days! Until then I wish you **successful coding in 09**!
