---
title: "Writing TypoScript with Coda!"
abstract: "The best editor for the Mac, [Panic's Coda](http://www.panic.com/coda/), now supports syntax highlighting for TypoScript, thanks to the agency [Graustich](http://graustich.com/)! Not only can you use all the lovely features of Coda, you can even jump to the individual nodes via the symbols."
categories: "TYPO3"
redirect_from: "2008/04/11/typoscript-mit-coda-schreiben/"
---

Here's what you have to do to enjoy it:

1. Get the Coda plugin from [t3dev.graustich.com](http://t3dev.graustich.com/) and install it. It's a perfectly normal Mac installer.
2. Move your TypoScript into an external file. To do that, put the following line into the template field:

    <INCLUDE_TYPOSCRIPT: source="FILE: fileadmin/template/typoscript/root.ts">

3. Open it with Coda, and there's your comfortable editing.
For my taste the colours aren't quite perfect yet - but you can change those. What bothers me more is the colouring after the **=**, because those aren't keywords but simply HTML code (or whatever else).
To protect the template from nosy requests, I blocked access to the \*.ts files via .htaccess. It's very easy:

    RewriteEngine On
    RewriteRule .(ts)$ - [F]

Happy comfortable editing!
