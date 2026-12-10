---
title: "Checking IMAP Mailboxes with CakePHP"
abstract: "For a current project the application had to access a **mailbox via IMAP** and **read the mails**. The only plugin I found was for CodeIgniter, but luckily it used few core functions, so it was possible to port it to **CakePHP**. That makes it very easy now to read the mails from a mailbox. This post shows you how."
categories: "CakePHP"
redirect_from: "2009/05/11/imap-postfacher-mit-cakephp-abfragen/"
---

## Basics
The installed [PHP has to support IMAP](http://www.php.net/manual/en/imap.setup.php "IMAP and PHP"). You can find out by calling the function _imap\_start()_. If the function exists, everything is fine.
The [IMAP component](http://www.interaktionsdesigner.de/stuff/imap-component.php "IMAP component for PHP") has to be saved in the folder _app/controllers/components/_ with the file name _Imap.php_.

## Usage
In any **controller** you load the component as usual.

```php
$components = array('Imap');
```

In a **shell program** (stored in _app/vendors/shells/_) the component has to be brought in via Import:

```php
App::import('Component', 'Imap');
$this->Imap = new ImapComponent();
```

## Connecting
The component expects an array with the login data for the mailbox.

```php
private $imap_config = array(
    'imap_user' => 'test@kiwi-service.de',
    'imap_pass' => 'total-geheimes-supersicheres-passwort',
    'imap_flags' => '',
    'imap_mailbox' => 'test@kiwi-service.de',
    'imap_server' => 'kiwi-service.de',
    'imap_port' => '143'
);
```

The keys speak for themselves. Now the component just needs to know them too. You do that by passing an array:

```
$this->Imap->items($this->imap_config);
```

Or one by one with

```php
$this->Imap->item('imap_user', 'test@kiwi-service.de');
```

Once all the data is set, we connect to the mailbox.

```
$this->Imap->connect();
```

The return value of this function is negative if it didn't work.

## Getting emails
The function **msg\_count()** returns the number of new messages.
The function **msg\_list()** returns a list of all messages. The result is a **multidimensional array**, and you can go through it in a loop.

```php
$messages = $this->Imap->msg_list();
foreach($messages as $message) {
    debug('Titel: '.$message['title']);
}
```

A good remedy for crazy special characters and encodings is the combination of _utf8\_encode_ and _quoted\_printable\_decode_. It displays most umlauts correctly.
For the text of the mail, that would be, inside the foreach loop

```
debug(utf8_encode(quoted_printable_decode($message['body'])));
```

## The end
Last but not least, you should close the connection again.

```
$this->Imap->close();
```

Here too, you get a negative return value if it didn't work.
The class offers some more functions, so if you're looking for something, have a peek inside.
Other than that, happy baking!
