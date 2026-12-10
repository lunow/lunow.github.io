---
title: "Creating PDFs with TYPO3"
abstract: "For some reason so many clients want to offer **PDFs for download** on their websites. Presumably they don't have a Mac. As a [full-service agency](http://www.kiwi-service.de \"Cool agency from Berlin\") you of course don't shy away from the work, you throw yourself into it with joy. With the extension [pdf\\_generator2](http://typo3.org/extensions/repository/view/pdf_generator2/current/ \"pdf_generator2 download\") it's **child's play**! And with **CSS support**, including background images! This post shows you how."
categories: "TYPO3"
redirect_from: "2009/06/04/pdfs-erstellen-mit-typo3/"
---

## Installation
Assuming there's an up-to-date version of **TYPO3** and **PHP** on the server, all you need is the extension **pdf\_generator2**. During installation you enter a **page type** (the default is 123), which you should remember.
**Done!** On any page of the project you can now append "_type=123_" to the URL, and you're offered a plain PDF for download.
**Without RealUrl** index.php?id=12&type=123
**With RealUrl** meine/klasse/struktur/seite-zwei.html?type=123 (or with further changes to the RealUrl configuration)

## Customising
The PDF doesn't look that nice yet. So the page object has to be extended. To do that, first create an **HTML template** and a new **CSS file**. I suggest the folder _fileadmin/template/pdf/_.
Of course you have to put something in both files. Let's assume that the markers \#\#\#BREADCRUMB\#\#\#, \#\#\#CONTENT\#\#\# and \#\#\#FOOTER\#\#\# should appear in the PDF.
So off to **TypoScript**. Ideally at root level, so that the settings apply to the whole project. But if you have a section where the PDF should look different, you can of course nest this any way you like.
The pdf\_generator2 has **automatically** created a new page object named **pdf\_generator**. We extend it:

```bash
pdf_generator {
    # passende CSS Dateien laden
    includeCSS {
        file1 = fileadmin/template/pdf/style.css
        file1.media = screen
    }
    
    # eigenes Template erstellen zur optimierten Ausgabe
    10 = TEMPLATE
    10 {
        template = FILE
        template.file = fileadmin/template/pdf/template.html
        
        # benötigte Marker kopieren
        marks {
            BREADCRUMB < page.10.marks.BREADCRUMB
            CONTENT < page.10.marks.CONTENT
            FOOTER < page.10.marks.FOOTER
        }
    }
    
    # Standard PDF Generatorkram entfernen
    50 >
}
```

CSS and template should be clear. It gets interesting with the **marks**. All markers are copied from the **standard object page**, so that they are available in the PDF template.
At the end, **50 \>** deletes the extension's default TypoScript. There was a database query in there which simply read out the contents of the page. If you forget this line, you get your **content twice in the PDF**.

## PDF download link
The [docs of the extension](http://typo3.org/documentation/document-library/extension-manuals/pdf_generator2/0.5.1/view/1/3/#id3921246 "Adding links for PDF generation") show various ways to add a download link for the PDF of the current page. For example with a **user function** that calls a PHP script from TypoScript.
Since most tutorials already make the **CONTENT object** an element of **type COA**, I simply add a new level:

```
CONTENT = COA
CONTENT {
    20 = CONTENT
    # ... usw usf ....

    50 = TEXT
    50 {
        value = Download als PDF
        postUserFunc = tx_pdfgenerator2->makePdfLink
        postUserFunc.target = _blank
    }
}
```

And just like that, there's a download link on every page. If you do it this way, though, you should remove the level again when generating the PDF, e.g. like this:

```
pdf_generator.10.marks.CONTENT.50 >
```

## Testing the PDF view
Of course it's extremely impractical to generate a PDF after every change, download it, look at it, only to start all over again. That's why I recommend **temporarily creating another page type** with the same properties, which doesn't generate a PDF but simply shows the template.
First, the new page type **pdf\_generator\_preview** gets all the properties of **pdf\_generator**. The property **config** has to be removed so that no PDF is generated.

```
pdf_generator_preview < pdf_generator
pdf_generator {
    config >
    typeNum = 272
}
```

To make the page accessible, we set a new type number. With 272 you call it via
index.php?id=12&type=272
On this page you can experiment in peace. It's also a good idea to make sure that the page [validates](http://validator.w3.org/ "Always validate nicely!") and contains neither HTML nor CSS errors, then the **PDF creation** will work out too.

## Changing the download name
The nastiest problem was the **name in the download dialog**. The browser always suggested "_index.php_", which could cause slight difficulties for inexperienced users.
Unfortunately, in combination with **RealURL**, I only found a hard way to change the name. And it goes straight into the extension, in **typo3conf/ext/pdf\_generator2/class.tx\_pdfgenerator2.php** from line **83**:
Here the variable **$filename** is filled with a Get/Post variable. Please don't ask me where that one comes from, just replace the definition of the variable with the title of the current page:

```php
$filename = '; filename = "'.t3lib_div::convUmlauts($GLOBALS['TSFE']->page['title']).'.pdf"';
```

The actual name is wrapped so that it can be passed to the browser in a header. The name is in **$GLOBALS\['TSFE'\]-\>page\['title'\]**. And the function **t3lib\_div::convUmlauts($string)** turns umlauts into normal letters, so ä becomes ae and so on. That already saves a bit of trouble.
**Attention**: It's not clever to change extensions this way, because the changes get lost with the next update. And since you will probably have _forgotten_ the change by the time the next project starts, you should leave yourself a reminder, in the file **ext\_emconf.php**. What you save there is displayed in the **TYPO3 backend**.

## Using your own fonts
Now it gets really exciting. The client would like to see **his corporate font in the PDFs**, and in his experience that should be very easy to do (_grrrrr..._).
**Well then, let's go!**
We have [PDFlib](http://www.pdflib.com/de/ "PDFlib for generating PDFs") installed on the server. It worked with that, and that's what these instructions are for. But I suspect the way is similar for fpdf. _And here's how:_
**1\. Tell pdf\_generator2 to use PDFlib.**
You do that in the _Constant Editor_, in the category _PDF\_GENERATOR2_ under _Others_, with the entry _Use pdflib_.
**2\. Install the extension pdf\_generator2\_fonts.**
[Download the file](http://typo3.org/extensions/repository/view/pdf_generator2_fonts/current/ "Fonts for PDF_Generator2"), install the extension, done. No big deal.
**3\. Upload your own font.**
Once _pdf\_generator2\_fonts_ is installed, the _pdf\_generator2_ extension automatically gets that it should look for fonts in the new folder. You need a **\*.ttf file** of the font you want. It goes into the folder **typo3conf/ext/pdf\_generator2\_fonts/fonts/**.
**4\. Make the new font known.** (this is the most annoying step, hang in there!)
Back to the generator: the file **typo3conf/ext/pdf\_generator2/html2ps/html2ps.config** contains an **XML structure** that stores the available fonts. Here you have to find the node **<fonts-pdf\>** and create a new child element called **<family\>**. It's best to copy an existing entry.
The attribute **name** holds the name of the font family. A font family consists of different styles, e.g. _normal_ and _bold_. Each of these styles gets another child element.

```html
<family name="compatil">
    <normal normal="Compatil" italic="Compatil-Italic" oblique="Compatil-Oblique" />
    <bold normal="Compatil-Bold" italic="Compatil-BoldOblique" oblique="Compatil-BoldOblique"/>
</family>
```

The name given in the attribute **normal** is important. Remember the spelling and scroll further down.
In the **<ttf\>** elements, the name you just defined is assigned to a **TTF file**. So if you need the styles _normal_ and _bold_, you add two entries here:

```html
<ttf typeface="Compatil" embed="0" file="COMMECFR.TTF"/>
<ttf typeface="Compatil-Bold" embed="0" file="COMMECFB.TTF"/>
```

Upper and lower case matter here! So does the spelling of the file extension.
**5\. Assign the font.**
That's nice and relaxed in the CSS file, as usual:

```css
body {
    font-family: "Compatil";
}
```

**Done!** I'm keeping my fingers crossed that it works just as well for you, and that your visitors can soon download thousands of interesting PDF files.

## Extension
David Will has developed a solution for the case where several different PDFs have to be generated from one page. [Several PDFs with pdfgenerator2](http://blog.paul-lunow.de/wp-content/uploads/2009/06/Mehrere-PDFs-mit-pdfgenerator2.pdf "Generate several PDFs with pdf_generator2"). Thank you very much!
