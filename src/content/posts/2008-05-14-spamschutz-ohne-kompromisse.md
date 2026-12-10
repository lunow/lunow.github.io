---
title: "Spam Protection Without Compromise!"
abstract: "The most annoying thing is a database flooded with spam. And in second place: the techniques to prevent it! Annoying captchas, sums, questions; mostly easy to answer and still in the way. Here's a way to prevent spam in guestbooks and stay fully user-friendly. It all happens on the server, so the poor user doesn't get confused."
categories: "Entwicklung, Papyros"
redirect_from: "2008/05/14/spamschutz-ohne-kompromisse/"
---

**Now also available as a [WordPress plugin](http://www.interaktionsdesigner.de/2008/07/09/wordpress-plugin-spamkill/ "ID SpamKill prevents spam comments")!**

## A guestbook full of spam
The guestbook of [Papyros](http://www.papyros.org) is perfect for testing. Real people rarely write there, but bots are magically drawn to it. Before I switched it off, 30 to 40 entries a day got published. About 7000, on the other hand, were filtered out.

## Five simple rules
I apply the following rules to every new entry. The technical side comes further down.

1. **Time**
A spam bot wants to spread a huge number of messages, as quickly as possible. No human can do that, of course.
Even a time span of at least 5ms is too much for most bots.
2. **Swapped names**
Forms obviously get scanned in the simplest way possible, without looking at the labels. So we swap
the name and mail fields. As soon as an email address is entered in the "mail" field, we've got spam! (yes, that's confusing)
3. **Hidden field**
A hidden field (input type="hidden") has to stay empty for the message to be accepted.
4. **Number of links in the text**
Spreading links is what it's all about, of course. Users are allowed one link per message.
5. **Valid email address**
We check the email address with a very long regular expression. That works most of the time.

## Does it work?
Yes! The filter has been [in use](http://www.papyros.org/gaestebuch.html) for a good 24 hours now and has
already rejected 44 messages. All messages end up in the spam log and typically look like this:

```javascript
E-Mailadresse im Namenfeld
Zu viele Links im Text
Die E-Mailadresse ist nicht korrekt
---------------
Hi, The new changes to the site look great. <a href= <a href="http://www.flingblogger.com/hotfling6/senior-relationships-the-best-dating-site.html">senior relationships-the best dating [...]
```

I log the messages and the reasons for rejecting them, just for information.

## Technical implementation
**HTML**
Effective protection is very quick and easy to implement. The form only needs minor changes:

```php
<form method="post" action="gaestebuch.html**?s=<?=time()?>**">
	<input type="hidden" name="nachname" value="">

		<label for="mail">Name:</label>
			<input type="text" name="**mail**" value=""><br>

		<label for="name">E-Mail:</label>
			<input type="text" name="**name**" value=""><br>

		<label for="text">Eintrag:</label>
				<textarea name="text"></textarea><br>

		<label></label>
			<input type="submit" value="Eintragen!" style="width:auto">
</form>
	
```

The name and email fields are labelled internally. Might the "for" attributes of the label element get read out?
To measure the time, the current time is passed along as a GET parameter.
**PHP**
The rules above are nothing more than simple if statements. Error messages get written to an array,
and if it isn't empty, no entry is made in the guestbook. Here's what mine looks like:

```php
// === spam robot filter ===
$spam = Array();

// Wurde das Formular zu schnell ausgefüllt?
$pt = time() - $_GET["s"];
if($pt < 5)
	$spam[] = "Zu schnell ausgefüllt ($pt ms)";

// Vertauschte Bezeichnungen Name und Mail
if(ereg('^[-!#$%&'*+\./0-9=?A-Z^_`a-z{|}~]+'.'@'.'[-!#$%&'*+\/0-9=?A-Z^_`a-z{|}~]+.'.'[-!#$%&'*+\./0-9=?A-Z^_`a-z{|}~]+$', $_POST["mail"]))
	$spam[] = "E-Mailadresse im Namenfeld";

// Leeres Feld Nachname
if(!empty($_POST["nachname"]))
	$spam[] = "Eingabewerte im Hiddenfeld 'Nachname'";

// Anzahl Links im Text
if(substr_count($text, "http://") > 1)
	$spam[] = "Zu viele Links im Text";

// E-Mailadresse korrekt?
if(!ereg('^[-!#$%&'*+\./0-9=?A-Z^_`a-z{|}~]+'.'@'.'[-!#$%&'*+\/0-9=?A-Z^_`a-z{|}~]+.'.'[-!#$%&'*+\./0-9=?A-Z^_`a-z{|}~]+$', $_POST["name"]))
	$spam[] = "Die E-Mailadresse ist nicht korrekt";

	
```

Done!

## Problems
Apart from the fact that nobody writes guestbook entries any more, I haven't noticed anything critical yet. Maybe the timestamp could get messed up if you email the form, print it, scan it and upload it.

## Extensions
If the bots ever manage to get entries through, I have a few more things I'd like to try. More on that when the time comes. So far it runs beautifully.

## Conclusion
Today of all days, the first spam comment came in on this blog. How do you write WordPress plugins?! [Here's a suggestion!](http://www.interaktionsdesigner.de/2008/07/09/wordpress-plugin-spamkill/)
