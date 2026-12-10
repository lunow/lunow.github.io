---
title: "Linking Notion Databases"
abstract: "Notion is a knowledge base, unique in how much it can do while staying so simple. It quickly became one of the most important tools of my daily work, because I keep all the information about all my projects in it. However individual a project is, you can compose an individual structure for it in Notion."
categories: "Notion"
background: "notion-office-2"
---

Notion starts with an empty page, a minimalist interface for writing without distractions. I described one way to use it in my post [Databases in Notion](https://www.interaktionsdesigner.de/2020/datenbanken-in-notion).

But the Notion team keeps growing and (finally, again) puts out one update after the other. Each one makes it easier to use, especially for beginners. Notion also has excellent customer support, and I just got to know its secret feature: months ago I asked for something and got the usual answer, "It's on our roadmap". Now they released it, and I received a personal mail about the launch. If you ask me, that's how customer support has to work. I hope the team can keep up this quality as Notion gets more popular.


# Storing statistics in Notion

Many projects have databases with lots of entries on specific topics. In one of mine, these topics get enriched with statistics. The obvious idea would be to add a long list of properties to the database to store the values. In no time that would turn into a mess.

![Notion screenshot: databases](../../assets/img/notion/datenbanken.png)

To keep things clear I create a second inline database for this example. In the real world, this would be a good case for a database as its own page.

My statistics have the obligatory name field. Every database needs one, but you don't have to fill it in. Then the date, an actual and a target value. And the relation to the list of topics.

![Notion screenshot: statistics](../../assets/img/notion/statistiken.png)

You can add as many statistics entries to each topic as you like. They could contain information about progress, decisions or open tasks.

This is where recursive structures show their strength: every single entry can be its own Notion page with all the tools. And with great power comes responsibility. Somebody has to come up with a concept for how to store the data so that it stays clear.



## Calculating and rounding percentages

To keep working with them easily, the two absolute values should become a relative one, so we can compare. That's simple and done with a new property of type `Formula`.

```
prop("Ist-Wert") / prop("Soll-Wert")
```

Move your mouse over the new value and a button "123" appears on the left of the cell. It lets you set the format.

![Notion screenshot: number format](../../assets/img/notion/format.png)

Now there is a percent sign at the end, but still 20 decimal places. Strangely, you can't give Notion's round formula a number of decimal places, so we need a trick. The trick of multiplying and dividing.

```
round(prop("Ist-Wert") / prop("Soll-Wert")*100)/100
```

For one decimal place you divide and multiply by 1000, and so on.



# Visibility of properties

With the latest update you can control more precisely when a property (or column) of a database is shown. After you add the relation, a new field "Related to Statistiken" appears in the list of topics. It's ugly and adds nothing. Click the cell header, then "Hide", and it's gone.

What's new is that you can now also control how a single entry is shown. Open a row, click the three dots at the top right and choose "Customize Page".

![Notion screenshot: customise page](../../assets/img/notion/customize-page.png)

Here you can hide properties like `Tags` and `Related to Statistiken`, or only show them if they contain values. Get rid of both, we want to get at the values of the statistics!


## Showing data from other tables with a rollup

Create a new field of type `Rollup` with the name "Value". A click on the word "Empty" to the right of the label opens the configuration.

![Notion screenshot: rollup configuration](../../assets/img/notion/rollup2.png)

Notion offers a number of calculations for different cases. Once you have the rollup value, you can hide it in more complex scenarios and use it in a formula.



# Checkboxes

In this project it's crucial whether a topic already has statistics or not. Visualising that is super easy! As I said, you can use the value of a rollup in a formula. And Notion has very smart defaults.

![Notion screenshot: checkbox](../../assets/img/notion/checkbox.png)

Enter the query

```
prop("Value") > 0
```

into the field "Done" of type `Formula`. Notion recognises the logical condition and automatically shows a checkbox! You can now place it wherever you like in the overview.


# Different views of the same data

The next idea is to only show topics that don't have statistics yet. Or the other way round, depending on what you need. Both take just a few clicks in Notion.

Click "Add a view" at the top left of the table. In this view you can filter and sort the data any way you need.



# Conclusion

You can see all of this online, in my personal Notion: [Linking Notion databases](https://www.notion.so/3b4c580df8cb46ceaab0ded70b201f5a?v=374576642421482e9bfd7fcc5857cd2d). It takes one click to publish a Notion page on the web!

If you read my previous post [Databases in Notion](https://www.interaktionsdesigner.de/2020/datenbanken-in-notion) carefully, you can use that knowledge to build a personalised list of topics and statistics for your team.

I chose an abstract example on purpose, hoping it makes it easier to think of your own use case while reading. Feel free to write me if that worked, or if a concrete example would be easier to understand.

I'm sorry if this post reads like a Notion ad. It isn't. I'm just a big fan. By the way, the header image is a photo of the Notion office. You can download it from the [Media Kit](https://www.notion.so/Media-Kit-205535b1d9c4440497a3d7a2ac096286).
