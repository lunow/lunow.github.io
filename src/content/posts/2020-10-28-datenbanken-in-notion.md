---
title: "Databases in Notion"
abstract: "Notion is my discovery of the last year! We started using it as a company wiki to structure our knowledge better, but every day it takes over more tasks. Notion is a tool you can build practically anything with. For example a page to share ideas with each other."
categories: "Notion"
background: "notion-office-1"
---

One of the reasons why I now use [Notion](https://www.notion.so) for all my private notes too is the focus mode. Create a new page, start typing, and all the controls disappear. All your concentration goes into writing.

![Notion screenshot: focus mode](../../assets/img/notion/fokus.png)

But with a few clicks you can build complex data structures! For example to collect ideas, vote on them and discuss them in the team.


## Databases

There are two ways to create a database in [Notion](https://www.notion.so): a table as its own page ("Full page") or a table as an "Inline table". By now I always choose the second, because you can place more information around the table: an introduction, videos, images and so on.

So if you start with an empty page and type a `/`, a menu opens where you can choose from the different content elements. A click on "Table - inline" adds a table. I call it "Ideen" (ideas).

![Notion screenshot: adding content](../../assets/img/notion/add_content.png)

Maybe some of you remember [database normalisation](https://de.wikipedia.org/wiki/Normalisierung_(Datenbank)) from school or university. If not, here is a rule of thumb: if you find yourself creating the same fields and copying formulas over and over in several tables, you made a mistake. In Notion, as in programming, follow the rule: don't repeat yourself.

With filters, sorting and "Linked Databases", Notion lets you create different views of your data. More about that later.


## A list of ideas

It starts simple. The list of ideas has the columns "Name", "Tags" and "USP", and you can fill it right away. Either click into the table and choose "+ New" at the bottom left, or use the "New" button at the top right of the table. This one also hides the templates, another very powerful feature.

At the top right of the page, behind the link "Share", you can share the page with people who have good ideas too.


## Ratings

Now the list of ideas is growing and we want to add a rating. This is where the fun and the power of Notion begin. One way would be to add the ratings as properties of the ideas, so a field "Markus_Wertung", "Pauls_Wertung", "Claras_Wertung" and so on. But that gets messy, and it's hard to have a discussion that way.

Instead I create another table, "Bewertungen" (ratings). Again as an "Inline table", right below the ideas. Every row in Notion always needs a name field. That name is then shown in the relations.

Every rating belongs to an idea, of course. So create the property "Idee" of type "Relation". An overlay opens where you choose the database you want to link. In this example it's "Ideen".

We also want to see who made the rating. Notion knows that anyway and can simply show it. Create another property with the name "Autor" and the type "Created by".

And finally the rating itself. You can make this as complex as you like. To keep it simple, I only create one field called "Bewertung" of type "Select". There are three options to choose from: 1, 2 and 3.

I enter all the options once, so the next people can simply pick from the list. If you open the list of options and move your mouse over one of them, three dots appear on the right. There you can change the name and the colour. So choose three nice colours: green, yellow and orange.


### Calculating the rating

A select field is easier for people to use, but you can't calculate with the value. So we have to turn the selection into a number. Create another property "rating" of type "Formula". Nothing happens until you click the light grey "Empty" and define a formula.

This opens up a whole fantastic universe of possibilities. But let's start simple and turn the value into a number.

```
toNumber(prop("Bewertung"))
```

Notion turns the content of the field "Bewertung" into a number. Of course you could also use names as ratings in the select field ("Very good", "Good", "Average") and turn them into numbers with a few `if` statements.


## Database lock

Now it can happen that one guest or another clicks around wildly and extends your nice structure. We can't have that, of course. So I want to protect the properties we just created. Inside the table, to the left of the "New" button, click the three dots and choose "Open as page".

![Notion screenshot: database lock](../../assets/img/notion/database_lock.png)

The page that opens contains nothing but the table. At the top right of the page(!), next to the "Share" link, there are three dots again. The first option in the menu is "Database lock", and that's exactly what we need. People can still add content, but nobody can change the structure. Turn it on!

A little hint on the side: you can add this page to your favourites (top right). So if you are always working in a table that sits far down on a page, this puts it within quick reach.


## Showing the ratings

Now it gets fun! We want to show the ratings in the list of ideas. Notion has already added a new property by itself, "Related to Bewertungen". Thanks to this relation we can show all kinds of information from the ratings table. For example the average rating.


### Who has already rated?

Nothing easier than that! Create a new property with the name "Bewertet von" (rated by) and the type "Rollup". A rollup takes data from a linked database and shows it. After you select it, nothing happens at first, because the rollup needs to be configured. Click the light grey "Empty" next to the property you just created.

"Select an existing relation..." - so far there is only one, the ratings. Choose the field "Autor" as the property. "Calculate" is automatically set to "Show original". Done!

![Notion screenshot: rollup](../../assets/img/notion/rollup.png)


### Average rating

Showing the ratings works the same way. Again, create a "Rollup" field with the name "Durchschnittliche Bewertung" (average rating) and choose the linked database. This time pick the number field "rating", and "Average" as the "Calculate" option.


### Keeping it tidy

That was easy! But the table "Ideen" has become a bit cluttered. To the left of the "New" button, behind the three dots, hides the menu item "Properties". It controls which columns are shown. I switch off everything except "Name", "Tags" and "Durchschnittliche Bewertung". You can change the order of the columns by drag and drop, and the column width too.

![Notion screenshot: properties](../../assets/img/notion/properties.png)

Also behind the three dots, at the very bottom of the menu, is the option "Wrap cells". It controls whether the content of a cell is cut off or shown. In case there is ever more than one word in a cell.


## Views and filters

I want to show you one more very powerful concept. Notion lets you look at your data in different ways. You can show every table as a board, gallery, list and even as a calendar. And you can sort and filter each of these views differently.

Because in a long list of ideas, I might not know which ones I haven't rated yet. Move your mouse over the title of the table and the link "+ Add a view" appears next to it. Give it the name "Noch nicht bewertete Ideen" (ideas not rated yet) and keep the type "Table".

![Notion screenshot: adding a view](../../assets/img/notion/add_a_view.png)

Click the three dots at the top right and choose the menu item "Filter". At the bottom of the filter menu is the link "+ Add a filter". Add a single filter. Not a group.

Here you can click together an almost human query: Where "Bewertet von", "None", "Contains" and then the magic option "Me". This "Me" is replaced by whoever is logged in. So from now on, the table always shows individual results!


## Conclusion

Every single idea and every rating is now its own Notion page that you can fill with content and discuss.

Notion is such a great and versatile tool that I now use it for almost everything. From writing to planning, as a CRM, task manager and Zettelkasten.

![Notion screenshot: collection of ideas](../../assets/img/notion/ideen_sammlung.png)

The team behind it is great, the support is super fast (there is a very inconspicuous question mark at the bottom right) and they keep improving it.

Notion lets you publish single pages on the internet, and others can copy them into their own Notion as a template! Here is the page described above: [Collecting ideas together](https://www.notion.so/Notion-Datenbanken-dd256bb0fdd74c57b079ad864fe6d4b5).

Notion is developing at a furious pace, and now and then something described in a tutorial doesn't work. In that case it helps to [reset Notion](https://www.notion.so/Reset-Notion-1b70196f1f6145d7a8695afc425d8699). That's what the support usually suggests, too.

I'd like to write more about [Notion](https://www.notion.so). So [send me](https://www.paul-lunow.de) your questions!
