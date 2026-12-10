---
title: "Shoving Huge Databases Around"
categories: "MySQL"
redirect_from: "2008/04/10/riesige-datenbanken-rumschieben/"
---

My server admin keeps going on at me about SSH, the command line and that kind of stuff, but who wants to deal with that when there's another way?  
So today I rediscovered the nice MySQLDumper. It splits up its queries, which gets it around any server timeout, and it reliably creates dumps of your data. Like this:

1. [Download it](http://www.mysqldumper.de/), unpack it and upload it to the server.
2. Open it and you're greeted by a quick installer, which also points out missing access rights. **Then set up password protection for the directory!**
3. On the left, below the main menu, you can select the right database and then get to it via the "Backup" menu item. It shows you next to nothing while it works, but you'll manage.
4. Upload it again on the target server and copy the dump from before into the folder _/work/backup/_.
5. Via the menu item "Wiederherstellen" (restore) you can select and load the file. This also works if the target database is still empty.
Done! It works reliably and, once you've set up the cron script with a daily backup, gives you a good feeling.
