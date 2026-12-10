---
title: "Updating Many Elements Dynamically"
abstract: "A current project interacts very heavily with the user. Besides a customisable interface, that means the user is **constantly kept up to date** on the status of various objects. And different objects can influence each other. jQuery does offer a great Ajax construct, so getting data from the server is no problem. But in the long run it gets a bit annoying to type it again and again. And because **\"object-oriented JavaScript\"** and building things yourself is so much **fun**, I came up with an alternative solution: in suitable places in the project, _elements_ are created that contain all the information needed. These are registered in an _updater_, which takes care of the regular requests. That was the theory, and now comes the **practice**."
categories: "Entwicklung, jQuery"
redirect_from: "2009/07/24/viele-elemente-dynamisch-aktualisieren/"
---

## The element
An element consists of **a URL** on the server, **the type** of the data expected in return and **a function** that is called when the action was successful. In the source code it looks like this:

```javascript
var Paul = new element('count/paul', 'json', function(j) {
    alert("Paul hat "+j.count+" Einträge.");
});
```

These elements can be created anywhere in the project. Alternatives to _json_ are all the types that jQuery's Ajax function knows: _Html_, _Text_ and _Jsonp_.

## The updater
Right at the beginning (or at the end, depending on your taste) the updater is initialised:

```javascript
var Updater = new updater();
```

The updater accepts two settings:

```php
Updater.intervall = 1000; // Zeit bis zur nächsten Abfrage
Updater.baseurl = "http://kleiner.test.com/"; // String der vor jede URL geschrieben wird
```

And it has a handful of functions for working with the object dynamically:

```php
Updater.start(); // Startet den Vorgang sofern Elemente vorhanden sind
Updater.stop(); // Stoppt die Aktualisierungen
Updater.isRunning(); // Prüft ob sich der Updater in Aktion befindet
Updater.log(); // Schreibt alle gespeicherten Elementen in die Konsole
Updater.register(Element); // Fügt ein neues Element hinzu
Updater.remove(Element); // Entfernt ein Element
```

## How to use it
You pass **as many elements as you like** to the updater, even at runtime:

```
Updater.register(Paul);
Updater.start();
```

That's it! The function in the element you passed is now called every 1000 milliseconds, if successful.

## The technical side of the element
This is what the element looks like:

```javascript
function element(url, dataType, successFunction) {

  //einstellungen
  this.url = url;
  this.data = {};
  this.type = 'get'
  this.dataType = dataType || 'html';

  //callback um die daten zu bekommen
  this.getData = function() {
    return this.data;
  }

  //callback um an die URL zu kommen
  //erster parameter ist die im Updater gespeicherte baseurl
  this.getUrl = function(BASEURL) {
    return this.url;
  }

  //callback wenn eine antwort vorliegt
  //erster Parameter ist die Antwort vom Server, zweiter der Updater an sich
  this.success = successFunction || function(html, Updater) {
    console.log('Anfrage #'+Updater.counter);
    console.log(html);
  }

  //callback wenn ein fehler aufgetreten ist
  //erster parameter ist der Updater an sich um dieses Element daraus zu entfernen
  this.error = function(Updater) {
    //bei einem fehler entfernt sich das objekt selbstständig aus dem updater
    Updater.remove(this);
  }

}
```

Two functions are important: **getData()** is called before the request is sent to the server. The function's return value is sent to the server.
So this makes it possible to react to **changes in the frontend**. For example:

```javascript
Paul.getData = function() {
    return {relation: $('body').attr('rel'), project: $('#project_selector').val()};
}
```

Nice, isn't it? Of course you can come up with a lot more. With the URL, for instance, which is fetched from the element with the function **getUrl()**. I hear there are cases (_CakePHP_) where it's easier to pass data in the URL:

```javascript
Paul.getUrl = function(BASEURL) {
    return BASEURL+this.url+'/'+$('#team .paul').attr('rel');
}
```

The functions **success(return, Updater)** and **error(Updater)** speak for themselves, and they always get the surrounding element as a parameter. That's why the object can even remove itself if there's an error. It could also change the interval, add a new object, or whatever!

## The technical side of the updater
First the whole block of source code:

```javascript
function updater() {

  //einstellungen
  this.intervall = 1000;
  this.elements = new Array();
  this.active_element = 0;
  this.baseurl = BASEURL;

  this.running = false;
  this.counter = 0;
  this.timeout = '';

  //alle elemente anzeigen
  this.log = function() {
    console.log(this.elements);
  }

  //neues element hinzufügen
  this.register = function(element) {
    this.elements.push(element);
  };

  //ein element entfernen
  this.remove = function(element) {
    for(i in this.elements) {
      if(this.elements[i] == element) {
        //delete this.elements[i];
        this.elements.splice(i, 1);
        return true;
      }
    }
    return false;
  }

  //elemente durchgehen
  this.process = function(active_element) {
    this.active_element = active_element || 0;

    if(this.elements[this.active_element]) {
      _this = this;
      _elem = this.elements[this.active_element];

      //ajaxaufruf
      $.ajax({
        //einstellungen
        url: _elem.getUrl(_this.baseurl),
        data: _elem.getData(),
        type: _elem.type,
        dataType: _elem.dataType,

        //hat funktioniert!
        success: function(result) {
          _elem.success(result, _this);
        },

        //ein fehler
        error: function(error) {
          //das object soll entscheiden wie es weitergeht
          _elem.error(_this);
        },

        //wie auch immer soll das nächste element aufgerufen werden
        complete: function() {
          _this.next();
        }
      });     

    }
    else {
      this.active_element = 0;
      this.next();
    }
  };

  //ruft process erneut auf, verzögert um intervall mit dem activen element
  this.next = function() {
    if(this.isRunning()) {
      //nur so zum spaß
      this.counter++;

      //zeit die bis zum nächsten aufruf vergehen soll
      var _intervall = 0;

      //nächstes element suchen
      this.active_element++;

      //schon am ende angelangt?
      if(this.active_element >= this.elements.length) {
        this.active_element = 0;

        //längerer intervall bis es wieder los geht
        _intervall = this.intervall;
      }

      //erneut aufrufen
      _this = this;
      _this.timeout = window.setTimeout(function() {
        _this.process(_this.active_element);
      }, _intervall);
      return true;
    }
    else {
      return false;
    }
  }

  //startet den vorgang
  this.start = function() {
    this.active_element = -1;
    this.running = true;
    this.counter = 0;
    this.next();
  }

  //stoppt das updaten
  this.stop = function() {
    this.running = false;
    window.clearTimeout(this.timeout);
    return this.counter;
  }

  //prüfen ob der Updater läuft
  this.isRunning = function() {
    return this.running;
  }
}
```

Nice, right? What happened? The settings should be clear. The variable **timeout** stores the current timeout. That way you can cut all connections when you cancel, instead of having to run one more.
**Log()**, **register()** and **remove()** aren't interesting in themselves. Except for one thing: the operator _delete_ does remove an element, but it doesn't renumber the array afterwards. Then you have lots of "_undefinied_" lying around. That's why I used **splice()**. Works great.
It gets exciting in the function **process()**. It is called for each element. As a parameter it expects the **key** of the active element. If there is an element, the Ajax request is executed.
Inside the function Ajax(), _this_ gets a new meaning. That's why I had to keep it in _\_this_.
So depending on the circumstances, the function calls **success()** or **error()** and hands control over to the element. But in any case **\_this.next()** is called by the function **Ajax.complete()**. It runs after every Ajax request, whatever the status.
The function **next()** looks for the next object. If the updater is running, **isRunning()**, the counter is increased and the interval is set to zero. That's because all registered elements should be called immediately one after the other, and only then do we wait for the time given in _this.intervall_.
When all elements have been worked through, the **index is set to zero** and the **interval to the configured time**.
After that there's a classic **window.setTimeout()** to start the whole game all over again.
**Start()**, **stop()** and **isRunning()** speak for themselves again, and that's the end of the show!

## Conclusion
The next big step is to collect all requests in the updater and send them to the server **in one packet**. The updater can then pick the response apart and hand the pieces out to the various elements.
But for that the server has to be prepared first, and so far there aren't many users yet. But I think it's a **solid foundation** that can easily be extended.
That was also the intention of this post. Do you have a **suggestion**? **Criticism**? A **hint**? Write me, I'm happy about inspiration. Thanks for your attention.
