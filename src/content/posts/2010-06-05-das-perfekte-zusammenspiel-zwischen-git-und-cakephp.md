---
title: "The Perfect Interplay Between Git and CakePHP"
abstract: "At [Ape Unit GmbH](http://www.apeunit.com \"Web development and media from Berlin\") we currently develop the big projects in teams of 3 to 5 people. So that we don't make life hard for each other, we use **Git** to manage the code and **CakePHP** for demanding web applications. With a few **tricks** and a handful of knowledge, this interplay becomes a haven of joy! This post describes the **interplay between version control and framework**."
categories: "CakePHP, Git"
redirect_from: "2010/06/05/das-perfekte-zusammenspiel-zwischen-git-und-cakephp/"
---

## The repository
Our development server holds the **central code repository**. It's created there when the project starts, and every developer involved gets access when needed. To start with, only an empty file is versioned. The project lead then sets up all the basics from their own machine.

```bash
# Auf dem Server
$ mkdir PROJEKT.git
$ cd PROJEKT.git
$ touch init.txt
$ git init
$ git add .
$ git commit -m "Init"
```

On your own machine you create a working copy of the project (via VPN if you're at home).

```bash
# Zuhause
$ cd Ordner_fuer_alle_Projekte
$ git clone gitosis@SERVER:git/PROJEKT.git
```

When cloning, git creates a new folder with the name of the project.

## CakePHP
In the first step, all the Cake files are copied into the folder. Then you create the tables you need in the database. After that, the **Cake Console** bakes all the files you need.

```bash
$ cd cake/console/
$ ./cake bake
```

Now comes the trick! To avoid any stress with the database in future, you **bake the database schema right into the Cake application**.

```
$ ./cake schema generate
```

With this command Cake reads the database and saves the structure in the PHP file _/config/schema/schema.php_. If a developer changes a table on their machine, they have to recreate the schema and tell Git about it.

```bash
$ ./cake schema generate
$ cd ../..
$ git add .
$ git commit -m "Einiges ist passiert, inkl. neuer Datenbank"
```

A colleague, or the same developer at home, fetches the latest version from the server and updates their database with Cake magic.

```bash
$ git pull
$ cd cake/console
$ ./cake schema update
```

And the database is done!

## Ignoring files
During the initial setup it makes sense to **hide some files and folders from Git**. They don't need to be versioned, because every developer has their own. To do that, create a file called **.gitignore** in the root directory of the project.
This is where you list the files and folders that should be left out:

```
app/tmp/
config/database.php
```

## Creating cache files
The problem with the **.gitignore** file above is that the **caches are empty and there are no access rights** for them. So when you set up the project, you have to create the necessary folders and set the right permissions.

```php
# cd app/
# mkdir tmp
# mkdir tmp/cache/
# mkdir tmp/cache/models/
# mkdir tmp/cache/persistent/
# sudo chmod -R 777 tmp/
```

Once you've entered the administrator password, a very friendly permission is set (okay for testing, but taboo on the live server!) and Cake can write to the folders. As the folder is excluded from version control, you luckily only have to do this step once.

## The database
A freshly cloned Cake project has no database connection yet, so the first thing to do is create a new database with phpMyAdmin or something similar. Then you switch to the console and **create all the tables you need from the schema**.

```bash
$ cd cake/console
$ ./cake bake
```

As there is no database connection, you're asked for the login details. After that

```
$ ./cake schema create
```

Now just confirm the two questions with **y**, and all the tables are sitting neatly in your brand new database.

## Conclusion
What do you use to transfer demo content? The schema has two callbacks: **before()** and **after()**; I'm afraid they get overwritten when you regenerate it.
Other than that, all that's left is to wish you happy developing. **Happy developing!**
