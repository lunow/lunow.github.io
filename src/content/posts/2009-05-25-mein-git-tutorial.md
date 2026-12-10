---
title: "My Git Tutorial"
abstract: "The latest craze in version control is **Git**. Developed by Linus Torvalds, the inventor of Linux, it lets you work in a much more flexible way than SVN. The points that convinced me are:\n* it has to be **very fast** to cope with the huge mass of code * not everyone may integrate patches, they have to be **checked by a maintainer** first * the system has to work **decentrally**, on the one hand to save bandwidth and performance, and on the other so that one outage doesn't bring the whole development to a halt (Source: [Online-Tutorials.de](http://www.online-tutorials.net/programmierung/git/tutorials-t-3-263.html \"Git at Online Tutorial\")) Now the question is of course how **Git** works together with **Mac OS X**, how you install it and how you get your projects into a repository. This post wants to explain that clearly and briefly. _Last checked: **08 / 2011**_"
categories: "Git"
redirect_from: "2009/05/25/mein-git-tutorial/"
---

## My requirements
I have a huge pile of projects in a huge pile of folders. In a project folder there's the correspondence, the data and information I was sent, and a folder with all the FTP files, which I edit, look at on the local server and, when needed, upload completely.
Now I want a **Git repository** on my computer, so that I can trace changes, back up the data and restore old versions in an emergency.

## Installing Git on Mac OS X Leopard
To be honest, I'm no friend of the terminal. It's fun once you know how, but until then it's hard work. I'm also not very keen on installing _XCode_ so that I can use _MacPorts_ so that I can install everything. So I'm very glad I found an **automatic installer** for OS X 10.5. Here you go: [install Git like any normal program](http://code.google.com/p/git-osx-installer/ "Install Git without the terminal")!
Works wonderfully. To test it, you do have to switch to the terminal after all and enter the command "**git**". You then get a list of the most important commands:

```sql
The most commonly used git commands are:
add        Add file contents to the index
bisect     Find by binary search the change that introduced a bug
branch     List, create, or delete branches
checkout   Checkout a branch or paths to the working tree
clone      Clone a repository into a new directory
commit     Record changes to the repository
diff       Show changes between commits, commit and working tree, etc
fetch      Download objects and refs from another repository
grep       Print lines matching a pattern
init       Create an empty git repository or reinitialize an existing one
log        Show commit logs
merge      Join two or more development histories together
mv         Move or rename a file, a directory, or a symlink
pull       Fetch from and merge with another repository or a local branch
push       Update remote refs along with associated objects
rebase     Forward-port local commits to the updated upstream head
reset      Reset current HEAD to the specified state
rm         Remove files from the working tree and from the index
show       Show various types of objects
status     Show the working tree status
tag        Create, list, delete or verify a tag object signed with GPG

See 'git help COMMAND' for more information on a specific command.
```

The command **git help COMMAND** is quite handy. You navigate with the arrow keys and get back to the prompt with \[q\].

## My first Git repository
Git needs a name and a user, so it makes sense to introduce yourself to the system. You do that in the terminal with

```php
git config --global user.name "Mein Name"
git config --global user.email email@adresse.hier
```

Now you create a repository for a project. To avoid breaking anything, start with a test project. Mine is in _/Projekte/Server/Git_. Change to this folder in the terminal with the command **cd**:

```
cd /Projekte/Server/Git
```

If that worked (check with the command **ls** - it shows all the files in the folder), the big moment has come: Git gets initialised!

```
git init
```

As you can see, you can't see anything. But looks are deceiving! A hidden folder has been created. To look at its contents, switch back to the Finder, select the (empty) folder in question and press \[cmd\] + \[shift\] + \[g\] to open the "go to folder" dialog. Type in "**.git**", confirm with \[enter\], and there are the hidden contents.

## Adding files
If you want Git to manage files, you first have to make them known to Git. That's the so-called "index". You add files to this index with the command **git add .** The dot means that all files in the folder should be added.
So you're in the terminal, still in the project folder, and add all the files to the index:

```
git add .
```

Next, the index is loaded into the repository. The command for that is **commit**.

```
git commit
```

This command opens a text editor, where you should briefly describe your commit (what happened, what was changed, etc.). The text editor is Vi. That takes "a bit" of getting used to if you're new to it, but here's how it works:

1. Press the key \[i\] to start **"Insert" mode** and type your message.
2. Leave the mode again with \[esc\].
3. Start **command mode** with \[:\] (colon), type \[wq\] and confirm with \[enter\] - that writes the file and quits the editor (w = write, q = quit).
That was a little exhausting, but you get used to it. Git should now show a message saying that everything worked, how many files were added and so on.

## Adding more files
So the repository now holds a copy of the entire project. Now your working day begins and you do great things. When you feel like saving the current state, you switch back to the terminal, into the right folder, and "commit" the changes you made.

```
git commit -a
```

The **-a** at the end automatically adds all files to the index and publishes the changes.
It's even faster with the combination of **-a** and **-m**. The parameter -m is followed by a message for the commit in quotation marks.

```
git commit -a -m "Nachricht über die Änderungen"
```

**But watch out**: this command only adds the changes, not newly created files!

## Viewing and restoring changes
At any time you can look at the status of the repository with **git log**. It lists all the commits. To see exactly what has changed, add the parameter **-p** to the command:

```
git log -p
```

The plus and minus signs now tell you which lines were changed and which were added. You leave the source view with \[q\].
And now it gets really exciting. If a change didn't work out and you want the last version back, you do that with **checkout**.

```
git checkout master^
```

**master** is the so-called "branch" to export from; "master" is the default branch that gets created automatically. The caret **^** means that the last version is restored. Two carets (^^) then point to the one before that, and so on.
When you run this command, all files in the folder are replaced by those from the repository. To get the latest version back, run the same command, just without the caret.

## Conclusion and outlook
To some of you this may not sound all that revolutionary, and rather impractical with the terminal and everything, but I **strongly** recommend getting to grips with it!
The basics shown here are just the **tip of the iceberg**. Git offers an incredible number of possibilities, especially when you work with other programmers. You can define different versions and branches, and it gets really powerful when you run your own repository on the server, as a backup and for publishing directly.
You can also build in various hooks, small scripts that, for example, insert a copyright into the file or check conditions, on check-in and check-out and much more.

## Tools
GitHub has published a great program for managing the repositories on your own computer and those on GitHub: [GitHub for Mac](http://mac.github.com/ "GitHub for Mac"). Definitely worth a look.

## Further reading

* A good introduction in German at [Online-Tutorials](http://www.online-tutorials.net/programmierung/git/tutorials-t-3-263.html "Online Tutorial Git").
* The "official" [Getting Started Tutorial](http://www.kernel.org/pub/software/scm/git/docs/gittutorial.html "Getting Started with Git") from the makers (en).
* "[A web-focused Git Workflow](http://joemaller.com/2008/11/25/a-web-focused-git-workflow/ "A web-focused Git Workflow")" by Joe Maller (en).
* Very [detailed guide](http://www-cs-students.stanford.edu/~blynn/gitmagic/index.html "Everything about Git") incl. tips and tricks (en and [de](http://www-cs-students.stanford.edu/~blynn/gitmagic/intl/de/ "Git tips and tricks")).
* [Every Day Git](http://www.kernel.org/pub/software/scm/git/docs/everyday.html "Every Day Git") describes important workflows (en).
* And of course the [official Git homepage](http://git-scm.com/ "Official Git homepage") (en).
* Second post about Git in Paul's blog: [A clean test project with Git](http://www.interaktionsdesigner.de/2009/08/31/ein-sauberes-testsystem-mit-git/ "Paul's blog likes Git").
Of course I'm very happy about **hints** and **corrections**, this was my first time with **Git**. But I think we'll have a great time together and some day be more than friends!
