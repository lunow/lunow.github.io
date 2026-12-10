---
title: "Prettier Local Development"
abstract: "With [simple tools](http://www.mamp.info/de/index.php) you can install a web server on your own computer and start developing exciting projects. For local development, the directory listing of the Apache web server is really handy. It just doesn't look very nice. But that's easy and quick to change, and then you'll happily surf through your own folder structure."
categories: "Entwicklung"
redirect_from: "2008/08/09/schoner-lokal-entwickeln/"
---

Here's one way to do it:
**Change the default font in the browser.** With two and a half clicks you've set it to Verdana or Arial, which looks much nicer on unstyled pages. In Firefox, go to _Preferences_ \> _Content_ \> _Fonts & Colors_.
**Adjust the htaccess in your home directory.** The Apache web server gives you plenty of options to adjust the listing. It gets especially interesting with your own header and footer files. Mine looks like this:

```php
# Serversignatur ausschalten. Ich weiß ja schon was ich für einen Server installiert habe.
ServerSignature Off

# Anzeigen vom Verzeichnisinhalt, sofern keine index.html/index.php vorhanden ist.
Options +Indexes

# Jetzt wirds verschönert!
IndexOptions HTMLTable FancyIndexing

# Einen eigenen Header einbinden. In dem ist Platz für CSS und JavaScript
HeaderName /server/header.html

# Wir brauchen überhaupt keinen Footer.
IndexIgnore footer.html

# Verhindern das die Tabelle in eigene Bodytags verschachtelt wird
IndexOptions SuppressHTMLPreamble

# Manchmal will man auch die kleinen Icons anklicken.
IndexOptions IconsAreLinks

# Zeigt die HTML Titel in den Beschreibungen an.
# Kommt aber selten zum Einsatz, da meistens eine index Datei vorhanden ist
IndexOptions ScanHTMLTitles

# Die Spalte Beschreibung soll lang genug sein
IndexOptions DescriptionWidth=*

# Und eine Standardsortierung. Die zickt aber manchmal rum...
IndexOrderDefault Ascending Name
```

That's it! And the whole thing already looks much nicer.
You can find in-depth information about all possible htaccess settings at [trash.net](http://www.trash.net/faq/htaccess.shtml) (de) or directly from the [makers](http://httpd.apache.org/docs/2.0/howto/htaccess.html) (en).
If you don't feel like creating the files yourself, download [this archive](http://www.interaktionsdesigner.de/stuff/htaccess.zip) and unpack it into the home directory of your web server. The _header.html_ contains the styling that adds colour to the output.
