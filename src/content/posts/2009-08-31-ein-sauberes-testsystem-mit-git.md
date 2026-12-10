---
title: "A Clean Test System with Git"
abstract: "**Version control** is on everybody's lips. And **Git** tastes best. I've already said a few words about getting started [here on the blog](http://www.interaktionsdesigner.de/2009/05/25/mein-git-tutorial/ \"Paul's Git tutorial\"), but version control is hard to fit into your working day if nobody forces you to. Of course it stays super important even if you don't use it, so here is an idea for how to **force yourself** to work with it and even get something out of it! It's about an empty project (HTML, CSS, JavaScript) where you can test new things quickly and locally. Until now I simply had an _index.html_ that I deleted and rewrote every few weeks. **Uncool**! There's a much **better**, **more comfortable** and **more future-proof** way with the help of **Git**! And this post shows one."
categories: "Git"
redirect_from: "2009/08/31/ein-sauberes-testsystem-mit-git/"
---

## An empty project
Every web developer probably has their own idea of an empty project. Mine consists of an _index.html_, a folder for _JavaScript_ and one for _CSS_. A simple _style.css_ is included and makes the whole thing look nice. Then there are a few _lists_ and _div containers_, and of course a current _jQuery version_.
Test it, it works, put it in a folder you can reach (e.g. http://localhost/test/) and off you go.

## Initialising a Git project
I've already described how to [install Git on OSX](http://www.interaktionsdesigner.de/2009/05/25/mein-git-tutorial/ "Installing Git on OSX"). For Windows there's surely a good guide or two on the [net](http://www.google.de "Git on the net"). Hang in there! Once it's installed, Git is child's play.
And you use it in the **terminal**. With the command _cd_ you change into the folder that contains the test project:

```
cd Projekte/test/
```

Then you create an **empty repository** in the folder you're in:

```
git init
```

When the project is empty and looks good, you write it to the repository as the **first version**. One line is enough:

```
git commit -a -m "Das leere Testprojekt"
```

The command _commit_ is called with two parameters: _-a_ says that all files and folders should go into the repository. The alternative would be to select everything with _git add ._ or to use single file names instead of the dot.
The _-m_ and the _"message"_ after it are saved with the commit, which is very handy.
Looking at what's stored in the repository is easy too:

```
git log
```

## Test things!
That's it for now. A good moment to start your feed reader, look through your Twitter stream and discover an interesting technique you'd like to try. The great [new modules of the new jQuery UI version 1.8](http://blog.jqueryui.com/2009/08/jquery-ui-18a1/ "jQuery UI 1.8"), for example.
In the test project you can now delete, add and change any file you like. **Your place to go wild!**

## Saving the test results
And now it gets fun! Let's say you're in the middle of testing the new plugins when a new Twitter message arrives and promises an even greater technique that we absolutely **have to** try as well.
So we create a new **branch** in Git that holds the UI tests:

```
git branch "jQueryUI"
```

If you leave out the name (_git branch_), Git lists all branches. The branch with the little star is the one we're currently in. That should be the new one.
Then we write the current state to the repository:

```
git commit -a -m "jQuery UI 1.8 zickt noch ein bisschen rum"
```

Saved!

## Back to the empty test project
Now this is where it gets exciting!

```
git checkout master
```

With this simple command we have our **empty test project back**! It overwrites all data in that directory. If you want to keep your results, save them in a branch, so that the master branch always contains the empty test project.

## Developing it further
The nice thing is that the master can keep evolving. So if jQuery UI should always be there (the stable version then, please), you only have to add it to the test project and tell Git about it (as long as we're in the master branch):

```
git commit -a -m "Leeres Projekt mit jQuery UI"
```

You don't lose the old state of the test project! If you need the old version again, you get it back from the repository with the help of the little hat **^**:

```
git checkout master^
```

The version before that is _master^^_ and so on.

## Conclusion
Version control is a great thing. Getting into it not only makes the lonely work on your own computer easier, it's what makes **effective teamwork** possible in the first place.
So I can only warmly recommend that you start with small, local projects and **stick with it**. Hopefully the next guides will follow soon. There's enough to write about.
Until then, _happy versioning_!
