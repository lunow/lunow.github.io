---
title: "JSONP and Cross Server Scripting"
abstract: "We're getting more and more connected and our various services are starting to spread across all sorts of servers on the internet, so suddenly we keep stumbling over this error message:\nAccess to restricted URI denied\"  code: \"1012\nHere's how to persuade jQuery to stop producing this annoying error: the secret is **JSONP and passing parameters via GET**."
categories: "jQuery"
redirect_from: "2008/08/28/jsonp-und-das-cross-server-scripting/"
---

The cause of this error is that scripts may only be loaded from the same server. From the same server, with the same URL and the same port. That's security.
However, you can include JavaScripts from any server you like. And this is where JSONP comes in. jQuery creates a script and expects a specified function, so that it can then return the JSON object inside. Brilliant! (The P stands for padding, by the way)
This is what the Ajax request looks like:

```php
$.ajax({
  dataType: 'jsonp',
  jsonp: 'jsonp_callback',
  url: 'http://www.interaktionsdesigner.de/stuff/json.php',
  success: function (j) {
    alert(j.response);
},
});
```

Besides _dataType: 'jsonp'_, the important part is _jsonp: 'FUNKTIONS\_NAME'_ (function name).
On the server side you also need a small change, so that the JSON code gets wrapped in a function:

```php
<?
  $data = json_encode(Array("response" => "Thanks for the Fish!"));
  echo $_GET['jsonp_callback'] ."(". $data .");";
?>
```

The second line is especially important here. It's what makes all this worldwide requesting possible in the first place.
**But:** The request **only works with** the **GET** method! After all, it includes a script, and you can't send POST data to a script.
[Remy Sharp described it](http://remysharp.com/2007/10/08/what-is-jsonp/) short and sweet. I've had his [current version of Visualjquery](http://remysharp.com/visual-jquery/) permanently open in my tab bar for a while now.
