---
title: "The Best Editor of All Time: Sublime Text 2"
abstract: "As a developer you're often and happily on the lookout for programs that make your life easier. At the centre of it all is the editor, where you hack code into the machine for hours and hours every day. After Eclipse, Coda, Smultron and Aptana I have finally found the editor that makes my life as easy as I want it to be: Sublime Text 2. It's fast, beautiful, simple, elegant and can be extended in a terrific way.\nAnd although it's not an open source project and costs a proud 60 dollars, I paid up with a smile after using it for a few weeks. This post is about why, and about the great things this extremely simple interface has to offer.\nSublime runs on Mac, Windows and Linux. So there's no reason to stop reading."
categories: "Sublime"
redirect_from: "2012/12/11/der-beste-editor-aller-zeiten-sublime-text-2/"
---

## Introduction

Sublime Text 2 impresses me again and again with its elegance, its speed, its well-thought-out features and the fact that you can easily operate the entire editor with the keyboard.

That last point is the one I want to focus on here. All keyboard shortcuts below are marked with `[cmd]` for Mac users. Windows and Linux users have to press `[ctrl]` instead.


## Not open source

I was very happy to hand over the 60 dollars for the editor. There are several reasons:

* You can use the trial version for as long as you like and with all features. The only restriction is a message that pops up every now and then when you save, saying you could buy the program if you've been using it for so long. He's got a point!
* The licence allows you to install it on every computer you work on. So the Mac Mini at home, the iMac at work and the laptop for on the go are all covered.
* Up to version 2 the editor was developed very intensively and there were new features almost daily. That has slowed down a bit, but good work should be rewarded.

So it's well worth considering whether to invest those few dollars. After all, you work with it every day.


## Getting started

The interface is wonderfully simple and yet hides so many features. Your first job is to install the [Package Manager](http://wbond.net/sublime_packages/package_control). Thanks to the built-in console that's nothing more than copying a line and restarting Sublime.

The Package Manager gives you easy access to magnificent extensions, but more on that later.

First, the most important shortcut: `[cmd] + [shift] + [p]` opens a dialog where you can select every item from the menu. Whenever Sublime Text 2 lets you search a list of strings, it uses the "fuzzy search". That means you don't have to type every character of the string you're looking for.

To set the syntax highlighting of the current file to HTML, for example, typing `syhtm` is enough. It immediately suggests the menu item `Set Syntax: HTML`. Very pleasant.


## Settings

Sublime Text 2 does without confusing dialogs for its many settings. It uses JSON files instead. Under the menu item `Sublime Text 2 > Preferences` there are always two files: `Default Settings` and `User Settings`. You open the first one to see which settings exist. Once you've found some you'd like to change, you open the `User Settings` and enter them there. That way they won't be overwritten by the next update.

It also makes it very easy to take your personal settings from one computer to the next!

Under `Key Bindings` you find all keyboard commands and the functions they're linked to. A great reference, directly available as a JSON file. I've made a few adjustments:

```json
[
	{ "keys": ["ctrl+#"], "command": "show_panel", "args": {"panel": "console", "toggle": true} },
	{ "keys": ["ctrl+shift+c"], "command": "shell_prompt" },
	{ "keys": ["super+shift+c"], "command": "color_pick" },
	{ "keys": ["super+l"], "command": "show_overlay", "args": {"overlay": "goto", "text": ":"} },
	{ "keys": ["super+shift+w"], "command": "close_other_tabs" },
	{ "keys": ["super+alt+s"], "command": "side_bar_move" }
]
```

This way you can build all possible and impossible keyboard shortcuts and turn the editor into a really useful tool. Besides studying the `Key Bindings - Default`, I warmly recommend putting a sticky note with two or three shortcuts on your monitor every week. Once you've got a note in your head, it goes and a new one takes its place.

It's worth it! Not only are bosses and colleagues impressed when you change the layout and push files back and forth at lightning speed with the keyboard. Your wrist will also be grateful that it doesn't have to keep switching to the mouse.


## Multiple selections

Sublime itself advertises this feature on its website, so I won't talk about it much and just give a few examples. Let's say we have a list of important keywords on the website:

```css
<ul>
	<li>Sonne</li>
	<li>Urlaub</li>
	<li>Spaß</li>
	<li>junge Menschen</li>
	<li>Freizeit</li>
</ul>
```
Every list element should get the class `great`. You could write it into the first list element, select it, copy it and paste it into all the others. But why? We're working with the most magnificent editor of all time. So here's what we do:
	
1. Select the first `<li>`
2. Press `[cmd] + [d]` four times - all the other `<li>`s get selected
3. Press the right arrow once - the selection disappears and we have four cursors at our disposal
4. Left arrow once - we're inside the li tag
5. Type: ` class="great"` - as if by magic, the class appears in every line

Isn't that magnificent? Next task: every second line should get the class `odd`.

```html
<ul>
	<li class="great">Sonne</li>
	<li class="great">Urlaub</li>
	<li class="great">Spaß</li>
	<li class="great">junge Menschen</li>
	<li class="great">Freizeit</li>
</ul>
```
Sublime, full throttle!

1. Select the second `great`.
2. Press `[cmd] + [d]` - the next occurrence of `great` gets selected
3. Press `[cmd] + [k]` - the element selected last is **skipped**
4. Press `[cmd] + [d]` - the next occurrence is selected
5. Right arrow, space and type `odd`.

Done! The important thing is to force yourself to use this brilliant feature every single time. After a few days you can't work without it any more. And the graphic designer will be amazed and say: "Writing in several places at once is seriously cool!"

You can also multiply your cursor by clicking into the text while holding down `[cmd]`. But I'd recommend letting the mouse be a mouse and doing it elegantly with the keyboard.


## Working with files ##

Sublime lets you open folders. Their contents are then shown in a sidebar. You can also save projects - but I think that explains itself, just try it.

Here's a lovely shortcut: `[cmd] + [p]` opens a command line that lists all files of the project or folder, and again you pick one with the "fuzzy search".

So typing `awesome` can find and open the file `a_very_weak_filename_somewhere.php` without any trouble.


### Jump to a line ###

But `[cmd] + [p]` can do even more! Type a colon `:` and you tempt Sublime into jumping to the given line.


### Jump to a node ###

Type the `@` character to jump to a node. In a JavaScript or PHP file that's a function, in CSS a selector and in HTML a tag. Just try it, it makes you really fast.


### All together ###

The heading says it all. Thanks to the web inspector we already know that the CSS class we want to change is in line 2142 of the file `layout.css`. And since that file exists in the open folder or project, we're there in no time:

1. `[cmd] + [p]` to open the command window
2. Thanks to "fuzzy search", type parts of the file name: `ayuss`
3. Then type the colon `:` and jump to the line: `ayuss:2142`
4. Enter!

The same works with the `@` character and a node in the document.

And when you try it, you notice that Sublime already shows the file while you're still typing. A great program!


## Editor layouts ##

You often work on a bigger screen. Sublime splits the input area vertically into two halves of the same size when you press `[cmd] + [alt] + [2]`. Into three halves with `[3]` at the end, and so on. You get back to the original view with `[cmd] + [alt] + [1]`.

That's good. What's even better is that `[ctrl] + [1]` (or [2], [3]) puts the focus into that half of the editor. So splitting the screen and loading another file into the second half takes a few seconds and not a single mouse click:

1. `[ctrl] + [alt] + [2]` splits the screen
2. `[ctrl] + [2]` puts the focus into the second part
3. `[cmd] + [p]` opens the file selection in the second part

That's it! Pick a file and you're done.

Add `[shift]` to the shortcut and the input area is split horizontally instead of vertically.



## Great packages: Fetch ##

Since we already installed the Package Manager in the first step, adding more packages is child's play. Call up the command line with `[cmd] + [shift] + [p]` and type something like `pctrlin` to get to the command `Package Control: Install Package`.

After you hit `[Enter]`, Sublime downloads a list of all available packages and shows it. Here I want to present the terrific package **Fetch**. (Type it and press Enter to install.)

How often do you need the latest jQuery version? Or want to start with an empty Bootstrap? This is exactly the problem **Fetch** takes off your hands. After installing it, you can enter paths in the settings to individual files or zip archives that you use a lot.

Call up the commands (for the last time: `[cmd] + [shift] + [p]` - remember it from now on!), type `fetch` and you can choose between Manage (set up packages and files), File (load individual files) and Package (load a zip archive).

Once you've entered a few things, you install Bootstrap and the latest jQuery version in less than 15 seconds.


## Great packages: AdvancedNewFile ##

So you've loaded the latest jQuery version in 5 seconds, and now the question is where to save it. This is where this package comes in. It adds a shortcut, `[cmd] + [alt] + [n]`, that shows an input line at the bottom of the window.

Here you can type not just the file name but also a path to the file. So for the example above, something like `js/lib/jquery.min.js` - the plugin then checks automatically whether the folders already exist, creates them if necessary and creates the file.

That may only save you 30 seconds, but you don't have to switch programs, and over a year it adds up to quite a bit. Apart from that, it's simply incredibly elegant.


## Conclusion

I hope this little insight has revealed a few great features and made you curious. It's clear that the editor can also do pretty much everything else you can imagine. And whatever it can't do yet is easy to add. Especially if you know `Python`, because that's what Sublime was developed in.

Every day you can discover something new here and make your work even more effective and pleasant. With Sublime Text 2 I feel I've finally arrived at an editor that is so easy and simple, and still so powerful and effective, that I can stay happy with it for a long time.

And should that happiness ever be clouded, I'll brush up my Python skills and get rid of the cause. That should be worth the 60 dollar licence fee to anyone. Because I haven't found anything comparable so far.

Happy discovering!
