---
title: "phpMyAdmin Quick Access"
abstract: "The problem is **about 120 databases** on my local test environment, and when I'm working I only ever want to get into one of them, quickly. But [phpMyAdmin](http://www.phpmyadmin.net/home_page/index.php \"Everybody knows phpMyAdmin\") takes its time loading the frame with all the databases. For ages I've been imagining that I just start typing the name and _-bam-_ get sent to the database. This is what it looks like:"
categories: "MySQL, PHP"
redirect_from: "2010/12/01/phpmyadmin-quick-access/"
---

## Installation
If you have no time or don't feel like reading about the technology behind it, download all the files from [GitHub](https://github.com/apeunit/pmaqa) and put them in a folder you can reach through your web server. Then enter the database login and the path to your local phpMyAdmin installation in **index.php**.
**Done!** But careful: there are absolutely no security measures in place. I would strongly **avoid** installing it on a server!!

## The technology
The complete page consists of the file **index.php**. At the top there are a few settings to make. Below that, [mysql\_connect](http://de3.php.net/mysql_connect) and [mysql\_list\_dbs](http://de3.php.net/mysql_list_dbs) read all the databases and store them in **$db\_list**. The function **mysql\_list\_dbs** returns an object that you can run through with a **while()** loop. In short:

```php
$connection = mysql_connect($daten);
$db_list = mysql_list_dbs($connection);
while($row = mysql_fetch_object($db_list)) {
echo $row->Database;
}
```

The really nice part is once again done by **jQuery**: the brilliant [Quicksearch plugin](https://github.com/riklomas/quicksearch) gives you lightning-fast search while you type. All the developer has to do is connect a **form field** with a set of data to search (e.g. a **table**):
`$('input#db').quicksearch('table tr');`
To give the form field the focus when the page opens, you extend the line with one more simple call:

```javascript
$('input#db')
.focus()
.quicksearch('table tr');
```


## Conclusion
Now that the first step is done, a whole lot of other ideas come to mind, of course:

* Navigation with the arrow keys
* Autocompletion
* Creating new databases

If you feel like joining in, you're very welcome on [GitHub](https://github.com/apeunit/pmaqa). Got new ideas or suggestions for improvement? Write me.
