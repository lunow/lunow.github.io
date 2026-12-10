---
title: "Setting Up a Raspberry Pi Without Monitor, Keyboard and Mouse"
abstract: "The great mini computer has finally arrived in my study too. But between the iMac and the MacBookPro, a question soon came up: how do I install this thing without an HDMI monitor or a USB keyboard? Luckily the solution is free and really simple!"
categories: "RaspberryPi"
background: "feuer"
redirect_from: "2014/01/20/raspberry-pi-ohne-monitor-tastatur-und-maus-in-betrieb-nehmen/"
---

## Preface

Let me say first that this little computer really is a great way into the wonderful world of mini computers with their endless possibilities. Even if you are used to graphical user interfaces, you'll quickly figure out the mechanics and tricks of the console. But to get there in the first place, an operating system has to be put on an SD card and installed.


## Equipment

To get started you need a Raspberry Pi and an SD card with at least 4GB. A mini USB cable for power and a network cable are surely lying around in your cable box. Download the latest version of the **NOOBS** operating system from the [official Raspberry Pi website](http://www.raspberrypi.org/downloads).


## Preparation

Format the SD card as a FAT32 partition. Disk Utility does an excellent job here. Once the card is empty, copy the contents of the Noobs archive onto it. It comes with a whole range of different Linux distributions. When you start the Pi, you can choose one. Rather difficult without a screen, keyboard and mouse, though.


## Doing it

That's why Noobs should install the right system **automatically** and **headless**! You have to prepare the following on the SD card:

1. The directory `os/` contains all the available distributions. Delete all of them except the one you want to use. If you have no idea, it's best to keep **Raspbian**.
2. Now go into the remaining directory (e.g. `os/Raspbian`) and open the file `flavours.json`. Again, only one entry may be left.
3. In the root directory of the SD card there is a file called `recovery.cmdline` - it contains one line. Add the word `silentinstall` to the end of it, separated by a space.

Done!


## Result

Put the prepared SD card into the Pi, plug in the power and wait. The installation takes 30 to 40 minutes.

Now only the IP address is missing. The easiest way is to log in to your own router and look for a **DHCP table**. If everything worked, you'll find an entry with the IP address, followed by the name of the new computer: `raspberrypi`.

Once you have the IP address, open a terminal and enter the command `ssh pi@IP_ADRESSE` (with your IP address, of course). Confirm the warning that follows by typing `yes`. The password is `raspberry`.

Done! Other tutorials will take it from here.
