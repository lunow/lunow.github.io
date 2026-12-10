---
title: "Time Tracking with Notion"
abstract: "More and more companies proudly show me how they use Notion, and many of their people are so excited about it that they organise their private life with it too. So do I. Important checkpoints of the kids, my social network, bookmarks, recipes, ideas for the next startup - everything is in Notion. And by now my time tracking, too. I want a rough overview of the time I invest, and our favourite no-code platform is perfect for that."
categories: "Notion"
background: "trioson"
---

# Time tracking in Notion

I have a bunch of apps on my computer and my phone that I once used to track my working hours. Countless spreadsheets, notes and documents, and a whole stack of half-filled notebooks.
Nothing stuck! At the end of the day I want to write down how much time I spent on what. And a few thoughts on what happened that day and what should get better.

Enter: Notion.

My screenshots and formulas use German names for the properties. I added the English meaning where you need it.


## A calendar page

Every database in Notion can be shown as a calendar. To get one, create a new page, type `/tabi` into the content area - short for: Table inline - and hit Enter.

Next to the heading "Untitled" hides a link called "+ Add a view". Enter a title in the menu behind it, for example "Tage" (days), and choose the view "Calendar".

![Notion screenshot: calendar database](../../assets/img/notion/calendar-database.png)

In this view, every day gets an entry that holds hours and notes. Move your mouse over the tile of a day and a little plus sign appears in the top left corner. Create a new property there with the name "Stunden" (hours) and the type "Number".

![Notion screenshot: number property](../../assets/img/notion/property-number.png)


## A monthly overview

Below the calendar, also in the content area, use `/tabi` to create a new table with the title "Monate" (months). This will be the overview of the months, with some statistics.

Every database entry needs a name. I use `2021-08 August`, because then sorting by name gives me the chronological order.

Now for some cool things that improve the overview.


### First and last day of the month

When does the month start and end? Unless you want to use the API to automate this step too, you need two properties.

"Start" -> Type: Date. Pick the 1st of August 2021 here.

"End" -> Type: Formula. Now it gets exciting. With a formula, Notion calculates the last day of the month.

```sql
dateSubtract(dateAdd(dateSubtract(prop("Start"), date(prop("Start")) - 1, "days"), 1, "months"), 1, "days")
```

Red Gregory came up with the formula and published it in a list of [30 Date Formulas in Notion](https://www.redgregory.com/notion/30-date-formulas-in-notion-to-help-your-next-build).


### Number of working days in the month

Now that we know when the month starts and ends, let's calculate how many working days there are in between.

"Business days" -> Type: Formula.

```css
dateBetween(prop("End"), empty(prop("Start")) ? dateSubtract(now(), 1, "days") : prop("Start"), "days") - dateBetween(prop("End"), empty(prop("Start")) ? dateSubtract(now(), 1, "days") : prop("Start"), "weeks") * 2 + ((dateBetween(prop("End"), empty(prop("Start")) ? dateSubtract(now(), 1, "days") : prop("Start"), "days") >= 0) ? 1 : (empty(prop("Start")) ? (-3) : (-1)))
```

Who comes up with something like this? It's from the internet (Reddit) and is collected on [a Notion page](https://www.notion.so/Business-Days-51646eb4858d417d8ad66d53c34ea850).


### Are we in the current month?

Over time, a number of months will pile up in the table, and I want to know if the one I opened is already over.

"isActiveMonth" -> Type: Formula.

```sql
month(now()) == month(prop("Start"))
```

I came up with this one myself! Notion understands that the result can only be true or false and automatically shows a checkbox. Very nice. We can use this in the other formulas.


### How much time has passed?

I'd like to see how much of the month has passed, in percent. For that I first need the number of days in the month.

"number of days" -> Type: Formula.

```php
dateBetween(prop("End"), prop("Start"), "days")
```

Now we have everything we need to calculate a percentage, as long as the month is still active.

```bash
prop("isActiveMonth") ? date(now()) / prop("number of day") : 1
```

Move the mouse over the result and a button `123` appears on the far right, where you can choose the number format. Pick % here. That works, but it can end up showing 0.345234234234%.


### Rounding numbers in Notion

Unfortunately there is only a formula for rounding to whole numbers, which for a percentage would always give you 0 or 1. So you have to multiply the result by 100 and divide it again afterwards.

```bash
prop("isActiveMonth") ? (round(date(now()) / prop("number of day") * 100) / 100) : 1
```

The number of zeros is the number of decimal places.


## So how much did I work this month?

Now let's connect the two databases. First, go back to the days and create a new property:

"Monat" (month) -> Type: Relation.

Choose the database "Monate" in the popup. You can now pick August by hand, but you will forget that all too often.

![Notion screenshot: relation to months](../../assets/img/notion/relation-months.png)

So click the three dots in the top right corner of the calendar and choose "Filter". Pick the property "Monate", then "Contains" and then the entry "2021-08 August" you just created.

![Notion screenshot: filter by month](../../assets/img/notion/filter-months.png)

If you now add a new entry to a day with the plus sign, it automatically has the relation to the right month. I create a new "View" every month that filters by the current month.


### Number of hours per month

Who feels like a super hacker already? I do, a little. And now it gets even crazier. Back in the entry of the month, create a new property:

"total hours done" -> Type: Rollup.

![Notion screenshot: rollup of months](../../assets/img/notion/rollup-months.png)

Then click "empty" to the right of the property and choose the existing relation "Related to Tage (Monat)".
Then Property "# Stunden".
And for Calculate: Sum.

Done! Notion now takes all entries from the table "Tage" that are linked to the month by the relation, and adds up all the hours!


### How much work is done?

Just like the question of how much of the month has passed, it's now easy to calculate how many hours are already done.

Add a property for the target value:

"hours planned" -> Type: Number

And then a second formula:

"Fortschritt Arbeit" (work progress) -> Type: Formula

```
round(prop("total hours done") / prop("hours planned") * 100) / 100
```


### Status

We all love emojis because our brains like to spot patterns. So let's feed yours.

"Status" -> Type: Formula

```php
(prop("isActiveMonth") == false) ? "✅" : ((prop("Fortschritt Monat") - prop("Fortschritt Arbeit") > 0.2) ? "🖐🏼" : "🆗")
```

If the month is over, it shows a green check mark. If the gap between work and month is bigger than 20%, we get a warning hand, otherwise the OK sign. Isn't that sweet?


## Tidying up

We are almost at the end of the first iteration. But we don't want to leave a mess behind. So for all properties of the type "Formula", you may set the visibility to "Always hide". Move the mouse over the name of the property, click the six dots on the left and then choose "Hide property" -> "Always hide".

![Notion screenshot: hide properties](../../assets/img/notion/hide-properties.png)

In the table "Monate", use the three dots and "Properties" to choose which properties are shown, and in which order.

![Notion screenshot: show properties](../../assets/img/notion/show-properties.png)


### Combining columns

Sometimes single columns take up a lot of space. Again, a new property helps. For example for the overview of hours:

"Stunden" -> Type: Formula.

```php
concat(format(prop("total hours done")), "/", format(prop("hours planned")))
```

Notion joins strings with `concat`. But numbers are not strings, so you turn them into strings with `format` first. The result is something like `3/10`.

It's a good idea to do calculations in their own properties and use another property to display them. We always want nice, short formulas that do exactly one thing. That keeps it clear and makes it easier to find errors.


## Sorting

Last but not least, sort the table "Monate" by name in ascending order.


# Conclusion

That was quite a bit of work for a simple overview. And it was only the beginning! You could add categories, connect the hours with work packages and so on.

Notion is a great, powerful tool, and you shouldn't be afraid of using formulas for simple tasks. The Notion page from the screenshots is here: [Time tracking in Notion](https://rainy-capri-926.notion.site/Zeiterfassung-in-Notion-dbf85e6a8fba41a48c92a9f6b61f33e2).

Ask me your questions on [Twitter](https://twitter.com/paul_lunow).
