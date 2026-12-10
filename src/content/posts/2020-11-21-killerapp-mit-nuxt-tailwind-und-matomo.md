---
title: "Killer App with Nuxt, Tailwind and Matomo"
abstract: "We always need fast and innovative websites. As a landing page, a campaign page or a business card. Some people choose a ready-made website builder like Wix. The others need more control and build themselves a beautiful static page, as described in this post."
categories: "Killerapp"
background: "beethoven"
---

In this post I want to look at three things that play a central role in every web project: the framework, the styling and the tracking. A successful project also needs content management, deployment and marketing. But let's start at the beginning today.


## The framework: NuxtJS

VueJS, React and Angular are the big three, and you always ask yourself which pile of JavaScript to choose to make your work easier. In general I would always say: choose the one you know best.

But now and then it has to be something new - to keep your mind fit and learn new solutions. What I was missing in VueJS and React so far is the complete picture. Once I've picked a web framework, I want to have all the tools to finish the first version of the application.

That's why I worked with Angular a lot over the last years and only peeked at React and VueJS. That changes now with NuxtJS.

Nuxt turns Vue into a complete web framework. Out of the box it brings even more than Angular, it's super easy to grasp and above all, and for me that's the killer argument, it does exactly what I want! Without a single bit of configuration.

After a successful [installation](https://nuxtjs.org/guide/installation/), you create a new project in your projects folder with the terminal:

```
npx create-nuxt-app killer
```

This command guides you through a configurator that asks for the most important things:

- Choose TailwindCSS as the UI framework
- Rendering Mode: Universal
- Deployment Target: Static

The exciting one for me is the deployment target. The option `static` makes Nuxt generate a set of HTML, JS and CSS files. All you have to do is put them on any web server, and they work right away. Perfect for quickly trying out our killer app!

```
cd killer
nuxt
```

These are the two commands to change into the new directory and start the development server. Let's go!


## The styling: TailwindCSS

Tailwind is to CSS roughly what jQuery is to JavaScript. Without an understanding of CSS it will be very hard to get the most out of Tailwind. But once you have that knowledge, Tailwind becomes a brilliantly powerful tool that lets you style a complete killer app without writing a single line of CSS.

And version 2.0, with the [most bombastic intro video](https://blog.tailwindcss.com/tailwindcss-v2) for a web framework I have ever seen, adds fantastic new features. Let's gently scratch the surface.

The basic idea is "utility classes". Tailwind comes with megabytes of class definitions that you can use in your HTML. But don't worry, Tailwind is already set up so that unused classes don't end up in the production app.

Instead of hacking the good old `<div class="wrap">` into your code (closely followed by `inner-wrap` and `outer-wrap` and at some point `wrap-products` and many, many more) and managing a fast-growing collection of CSS, you are now styling in the HTML again:

```html
<div class="display-flex full-width min-h-full">
```

You have to learn the new names. No question. But Tailwind has great [documentation](https://tailwindcss.com/docs) with an even better search that you open with `CMD + K` (just like Slack, btw) and that lets you look for CSS properties too.

There are [very good extensions for VS Code](https://tailwindcss.com/docs/intellisense) that also give you access to the docs and autocomplete while you type.

The killer argument for Tailwind: your CSS doesn't turn into a messy desert where unexpected side effects keep popping up because your colleague uses the wrapper classes differently than you do. Generic helpers are defined right in the HTML, and you can still manage recurring elements in a central CSS file.

```
.button {
	@apply
		block
		bg-orange
		text-white
		cursor-pointer
	;
}
```

But wait, is that how the inventor meant it? The answer is: no. This `@apply` is a stopgap to make it easier to get into Tailwind for people who absolutely want to write stylesheets.

With [Nuxt Components](https://github.com/nuxt/components) you can define cleanly encapsulated elements that are styled in exactly one place, in the HTML. A simple button lives in the file `components/superButton.vue` and could look like this:

```html
<template>
	<button class="block bg-orange text-white cursor-pointer">
		<slot></slot>
	</button>
</template>
```

That's it! Nuxt detects the new file, reloads the dev server and automatically adds the component to the web app. The Vue component `<slot>` stands for the content you put into the HTML.

```html
<super-button>Klick mich an</super-button>
```

is then rendered in the app as

```html
<button class="block bg-orange text-white cursor-pointer">Klick mich an</button>
```

And because this is a static page that gets built once on our computer and then uploaded as a whole, nobody has to worry about performance. At least not about having defined too many components.

Tailwind also has everything you need to build excellent responsive applications.


## The tracking: Matomo

The cookie consent banners have got out of hand. The expected wave of lawsuits never came, maybe because every single page obediently asks for all sorts of permissions in advance. But more likely because the idea of the regulation was never to break all the small websites.

Fun fact on the side: as a consultant and mentor I have seen quite a few projects that had integrated several tracking tools with an exemplary long consent list, but nobody used the data. "We actually only want to know how many people visit the page, and how many of them download our white paper". And for that you give Google access to our personal data and allow it to track us all over the internet? You can do better!

[Matomo](https://matomo.org/) (formerly Piwik) started many years ago as an open source project to answer this question. Without recording any personal data, if you want.

You add it with [nuxt-matomo](https://github.com/pimlie/nuxt-matomo) and the command

```
npm install --save nuxt-matomo
```

After that, switch off the cookies in the configuration.

```php
modules: [
	['nuxt-matomo', { 
		matomoUrl: '//matomo.example.com/', 
		siteId: 1 
		cookies: false,
		debug: true
	}],
]
```
By default Matomo doesn't track anything while the application is in development mode, which is good, unless you want to test the tracking. So I set `debug: true` here to see something.

The integration automatically provides the `$matomo` object in the Vue components. With that you can use all the API functions. For example when a button was clicked.

```javascript
export default {
	methods: {
		onClick() {
			// do something
			// ...

			// track something
			this.$matomo.trackEvent('Interaction', 'clicked', 'button', 12)
		}
	}
}
```

There is a [list of the API methods](https://github.com/pimlie/nuxt-matomo/blob/c313458a23146bed5670f00ba602abc17787cf0e/lib/api-methods-list.json). Throw one of them into a Google search together with the keyword `matomo` and you quickly find the right explanation.

What took me longer to find is how to handle the event value. In the example above it's the 12. I wanted to track percentages (0 - 1), but apparently Matomo can only process whole numbers.

```javascript
this.$matomo.trackEvent('Interaction', 'clicked', 'button', Math.round(0.12*100))
```

For the sake of completeness: it takes a few more steps to comply with the GDPR, [read about them at Matomo](https://matomo.org/faq/new-to-piwik/how-do-i-use-matomo-analytics-without-consent-or-cookie-banner/). Besides, I'm not a lawyer, and this blog is of course not legally binding advice.

So let's stick to development. If your buttons are neatly encapsulated as described above, you can build the tracking right into this generic component, and every button automatically fires an event into our nice tracking tool when it's clicked.


## And online

All three tools come with extensive documentation that gets you off to a good start. Once you have put your first killer app together, it only needs to go online. Deployment deserves its own post, so here is the simplest version.

```
nuxt generate
```

This command creates a static and well optimised page. Then you only have to put the new directory `dist` on a server. This "only" leaves a lot of room for difficulties, of course. Two of them held me up.


### Nothing shows up online

If your application lives in a subfolder (for example www.lun.io/killerapp), you have to tell the `nuxt.config.js` file:

```
export default {
	router: {
		base: '/killerapp
	}
}
```

But careful! Now the development version is in this folder too (so localhost:800/killerapp).


### It shows up, but the umlauts are broken

I really thought I would never see this problem again. It turns out I have to set the default, which is actually set automatically, once more by hand. Also in the `nuxt.config.js` file.

```css
export default {
	head: {
		htmlAttrs: { 
			lang: 'de' 
		},
		meta: [
			{ charset: 'utf-8' }
		]
	}
}
```

This is also the place for the other important HTML settings.


## Conclusion

Three great tools to build a future-proof MVP in a few hours. How about wrapping it into an iOS and Android app with the brand new [Capacitor](https://capacitorjs.com/) from Ionic? Or into a desktop application with [Electron](https://www.electronjs.org/)?

Nuxt also comes with a number of extensions, for example [Nuxt Content](https://content.nuxtjs.org/) to build a blog like this one. Or take a look at the other [2005 projects](https://github.com/search?q=topic%3Anuxtjs+fork%3Atrue) about nuxtjs on Github.

There is still a lot to do. Send me your question to motivate me to write more posts about this!
