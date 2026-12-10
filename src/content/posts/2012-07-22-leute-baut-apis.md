---
title: "People, Build APIs"
abstract: "The term **API** has been storming through the internet for years. Facebook has one, Twitter, YouTube and many more. An interface for accessing the contents of a platform automatically. Facebook, for example, gives you a machine-readable format of your own profile if you call it through the so-called Open Graph API: [http://graph.facebook.com/paul.lunow](http://graph.facebook.com/paul.lunow).\nAll well and good, one CEO or another might say, but my company doesn't need that. Wrong! And this post explains why."
categories: "Allgemein"
redirect_from: "2012/07/22/leute-baut-apis/"
---

## What is an API

API stands for `Application Programming Interface` and describes a technique that lets computers communicate with each other. That means one program sends a message: "Hello, who are you?" and the recipient answers: "I'm Facebook and I'm working perfectly".

An API always consists of a unique address and a defined structure for the requests and their answers. The Facebook API can be reached at the address `graph.facebook.com` and accepts a user name after the slash.

For your own company you can make up anything you like: the API address is `http://api.meine-firma.de` and it allows the following request:

```
{
	action: 'list_trending_topics',
	limit: 2
}
```
This example is a JSON object. JSON is a notation for transferring data. The server at that address processes the request and sends back an answer:

```css
{
	success: true,
	items: [
		{
			title: 'Leute, baut APIs',
			source: 'blog',
			url: 'http://www.interaktionsdesigner.de'
		},
		{
			title: 'Facebook hacking made easy',
			source: 'forum',
			url: 'http://gulli.com'
		}
	]
}
```

The server always answers in the same form, so it only takes a few lines of code to build a page that shows the API's answer.

Let's say you run a company with a portal that makes it easier for people to borrow technical devices from each other. An API could let them send their own location:

```
{
	location: '13.4352345;61.2342342'
}
```

Your server searches the database for entries nearby and returns them:

```css
{
	success: true,
	response: [
		{
			title: 'Bohrmaschine',
			distance: '20 m'
		},
		{
			title: 'Mixer',
			distance: '50 m'
		},
	]
}
```

A clever programmer could combine this content with Twitter messages and create an interactive map of Berlin. And just like that, your company is part of a hip collection of information that spreads virally.

But that's not all! Because the formats are precisely defined, they can be processed further in any way you like. In an iPhone app, for example, or in a Samsung Smart TV application.

The interface is the communication channel between your users and your service.


## All well and good, but I don't need it

Wrong! If you are thinking now: "Twitter might need an API, but my data is super secret and my USP, and I'll be damned if I make it available to the whole world" - then you are missing an important piece of information: API doesn't necessarily mean public. The interface can easily be protected with a password, so that only authorised users have access. You can even go so far that only your own server may access it. So your data definitely stays in your hands and doesn't get out by accident.

For example, an innovative media monitoring company can provide your data via API. It lets you track how often your own company name appears in the media:

```
{ name: 'Angela Merkel' }
```

The server's answer might look like this:

```
{ tv: 12131, twitter: 242342, blogs: 93212, date: '2012-07-21' }
```

The numbers were collected with secret and innovative technology, and only those who work on the same server get access to the API. In other words, the web interface. And that turns the raw numbers into beautiful charts. If you want an iPhone app, nothing has to change on the server. Only the part that sends the requests to the API.

If you still think you could just skip all this API nonsense, let me convince you of the opposite with the following points.


## Clean separation between frontend and backend

Every application is divided into two areas. One takes care of the display and the user interaction (the frontend) and the other of processing and storing the data (the backend). In most cases, sadly, there is no clean separation between the two.

Sadly? Good backend programmers are excellent at handling data effectively and efficiently. You can tell by the frontend: it works and is insanely effective, but shows no trace of usability or elegance (compare the online banking interface of, for example, the Volksbank - yikes).

On the other side there is the web developer as a frontend programmer, with a magnificent interface in the presentation, and every click takes noticeable seconds because the backend system he developed doesn't work efficiently. And don't even get me started on security holes and extensibility (luckily I have no idea what that looks like at the Volksbank, but I'll just assume it's great).

Logical consequence: separate the two areas! The programmers provide an API that is fast and effective, and the web developers build one hell of an interface on top of it!


## Outsourcing projects

Once the separation is done, it's no problem to outsource parts of your application. If you only have a pro for one side on your team, have him specify an API and hire an agency or a subcontractor abroad to develop the other side.

It's better, of course, to have both frontend and backend developers on site and work with them to put together packages that can be outsourced. A perfect example is a smartphone app.

Your developers are fully booked implementing the latest features, but your investors would like to see an app? Then give a service provider an API and a wireframe and commission the app!

The contractors don't even have to access your live data, as long as they have the exact specification.


## Competitive advantage

Plan your API for yourself. Don't let anyone near it. But if you want to become really big and successful, you have to open up. If you have a solid API that you've been using for years, that's no problem at all.

It doesn't have to be released to the whole world, but licensed subcontractors could get access and wrap your product in an entirely new service.

Let's stick with the example of my dear bank, the Berliner Volksbank: I have a business account - no surprise there. And I have written a little accounting script that creates, manages and sends my invoices in an elegant way.

The only manual step is logging in to the bank interface, checking for incoming payments, switching tabs, finding the right line in the accounting program and marking it as "paid".

When I asked the bank about it, my adviser pulled a long face, of course. But just suppose the answer had been: "Sure, register here and you'll get an API key". Then I could connect my account to it and would be so thrilled that I'd tell everyone I know about it.

One or two of them would use the software too (okay, a few already do anyway, but it could be more) and spread the word in turn. Basic requirement: an account at the Berliner Volksbank.

And just like that, a marketing channel opens up that you never expected!

Because people register and you control the access, you can also see which user uses your interface how heavily. So the bank could come to me and say: "Listen, a thousand people are using our API through your program, now we want licence fees from you." A new source of income! (Of course a better answer would be: "How can we help you to get even better?")

Meanwhile Sparkasse, Commerzbank and so on wonder why they don't make any money in Web 2.0.

Taken to its logical conclusion, my accounting script has to offer an interface of its own, so that my tax adviser can fetch last month's invoices.

But what if I'm no longer happy with my bank?


## Exchangeable parts

Thanks to the separation and the precisely specified communication channels, you can easily swap any part of the chain. If the bank suddenly charges unreasonably high fees because of its technical innovation, you look for the next bank with an interface and connect that one.

You can also write an adapter. Let's assume it has worked like this so far:

```css
Anfrage: { action: 'get_last_income' }
Antwort: { date: '2012-07-18', amount: '100', currency: 'EUR' }
```

The next bank has come up with a different system and expects a request in this form:

```css
Anfrage: { cmd: 'income', limit: '1' }
```

One option would be to change your own logic accordingly, but it's nicer to put an adapter in between that reshapes the requests.

Bit by bit you can provide these adapters for every bank. And once your company has grown big enough, chances are high that new players on the market will build the adapters they need themselves.

But aren't you building a confusing web of error-prone programs? Not necessarily.


## Automated tests

Ever lain awake, afraid that something in your killer app might not work? Bugs are inevitable, but tracking them down has to become easier and better. And an API helps you enormously with that.

In an ideal setup there are three servers:

1. The development server. This is where all the work of the developers ends up, and where marketing and the testers can try out the new features.
2. The test server. The changes are copied here from the development server as soon as enough decision makers have nodded them through.
3. The live server. When no more bugs show up on the test server, the changes reach the live server, which is available to the public.

Point 2 is where the API tests come in: with a few lines of code you can write programs that send a request to the API and expect one exact answer back. Along the lines of:

```
Anfrage: "Erstelle neuen Benutzer 'Uwe'".
Antwort: "Neuer Benutzer 'Uwe' erfolgreich erstellt".
```

There really isn't more to it. These tests can be run on every change or every hour. If the answer is "Benutzer 'Uwe' konnte nicht erstellt werden" (user 'Uwe' could not be created), a warning light has to come on and an email has to go out to all developers, so that the bug can be fixed right away.

Very important in this context: as soon as a new bug turns up, a test has to be written:

```
Anfrage: "Gib mir alle Nachrichten von 'Uwe'"
Antwort: "Benutzer 'Uwe' nicht gefunden"
```
Something is wrong with the messages! Once there is a test that fails, the developers can set about fixing it.

The biggest advantage: you can prove that your API works when a licensee comes along and claims that something doesn't.


## Scaling

With a successful interface your company will grow faster than you can optimise your software. After all, users want new features and not an eternal standstill.

Luckily you have an API that you can put a "load balancer" in front of. That's basically a traffic cop directing the traffic: one to the left, one to the right, one request to server A, one to server B and so on. You can keep improving this cop until he even books new servers all by himself as soon as your commercial has aired right before the evening news. When the rush of visitors dies down, he cancels them again.

Admittedly, I'm skating on thin ice here, and depending on the setup, the development stack you chose and other factors, this can get complicated. But still, with an API it gets a good deal easier.


## Access control

I already touched on this point above. If different users get access to your data, you want to know exactly who reads and writes which data and when. There are different ways to solve this. You could hand out an `App Secret`. That means a request isn't just sent as it is, it always expects a key:

```
Anfrage: "Neuen Benutzer anlegen: 'Uwe'"
Antwort: "Anfrage abgewiesen, nicht autorisiert"
```
Even better, you send an authentication along with it:

```
Anfrage: "Neuen Benutzer anlegen: 'Uwe', Berechtigung: 'oiwef0392u029efj209ef209ejf209ejfofn20f92'"
Antwort: "Erledigt"
```
The authorisation is a unique key that lets you identify the sender, similar to a password.

Alternatively you can ask for login details straight away:

```php
Anfrage: "Ich möchte mich anmelden, Name: 'Paul', Passwort: '1234'"
Antwort: "Hallo Paul"
Anfrage: "Neuen Benutzer anlegen: 'Uwe'"
Antwort: "Benutzer existiert bereits"
```

There are other options besides, but these two are easy to implement and do their job: you know exactly who is communicating with you. And if somebody messes about, their access gets blocked.

Or you can simply keep a counter running and say after a thousand requests: "That's enough, if you want more, you have to pay us".


## Coolness factor

You should really be convinced by now. If, against all expectations, you are not, just think how relaxed you can be when the next client answers the best offer of all time with: "Yes, I want it, but my super developer co-founder has programmed this great accounting system, so we can't use your solution. Sorry."

Then you answer with a winning smile: "No problem, we'll give you access to our API and your developer simply plugs in our tool."

Pool party!


## Web 2.0 and a conclusion

We have long been living in a world where everything already exists. The great innovation of the coming decades will be combining existing services.

Everything is moving to the smartphone, everybody has to have everything available everywhere all the time, so you absolutely have to be part of it.

And for a long time now, the really cool and innovative ideas have been coming from small developers and startups somewhere in the world, who recognise at the right moment what is still missing in the cosmos of unlimited possibilities.

Wouldn't it be nice if they did that based on your business model? And in a way that you profit from it - instead of some small, bright company copying your model. After all, your data can be used and processed further.
