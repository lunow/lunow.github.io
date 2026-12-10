---
title: "Replacing Special Characters in a MySQL Database"
abstract: "Sometimes you need to get the special characters out of a database, quickly and without any fuss. There are many reasons, and before it all turns into a terrible mess, I'd rather put an [htmlspecialchars](http://www.php.net/htmlspecialchars) in before saving and chase the following statements across the database."
categories: "Allgemein"
redirect_from: "2008/08/29/sonderzeichen-in-mysql-datenbank-ersetzen/"
---

UPDATE tabellenname SET spaltenname = REPLACE (spaltenname, 'ß', '&szlig;');
    UPDATE tabellenname SET spaltenname = REPLACE (spaltenname, 'ä', '&auml;');
    UPDATE tabellenname SET spaltenname = REPLACE (spaltenname, 'ü', '&uuml;');
    UPDATE tabellenname SET spaltenname = REPLACE (spaltenname, 'ö', '&ouml;');

Found at [Sven Wappler's](http://www.wappler.eu/zeichen-in-mysql-datenbank-ersetzen/). Thank you.
