![Headroom](banner.png)

# Headroom

A private budgeting app for iPhone that runs inside [Scriptable](https://scriptable.app). It shows what's left to spend this week, helps you set a weekly allowance that fits your pay and bills, and keeps you to it. No account, no server and no bank login: everything stays on your phone.

**Version 3.23.0**

## Your data stays on your iPhone

Headroom has no account, no server and no cloud storage. Everything you enter is saved only on your iPhone, inside Scriptable, and the developer can't see it. (It is included in your iPhone's own backup if you use one, like any app. You can also turn on weekly backups to your own iCloud Drive; that's off unless you choose it.)

It goes online only to fetch share prices, UK inflation figures, bank and shop logos, and app updates. It sends your details somewhere else only if you choose to: Trading 212 (if you add your read-only key) or an AI service (if you add a key and ask for a second opinion). The code is public here so anyone can check.

## Install

1. Install **Scriptable** from the App Store (free).
2. Open **[Install Headroom.scriptable](Install%20Headroom.scriptable)** on your iPhone (or the file a friend sent you) and choose **Scriptable**. It adds a script called **Install Headroom**.
3. Run **Install Headroom**. It downloads the app as **headroom** next to itself and offers to open it. You can delete the installer afterwards.
4. Follow the set-up. To put it on your Home Screen with its icon, follow the **Home Screen** step at the end of set-up (or **Tools → Settings → Preferences → Home Screen** any time): it adds the ready-made [Headroom shortcut](shortcuts/headroom.shortcut) and saves the icon to Photos for you. Keep the script's name as **headroom**; that's what the shortcut opens.

## Updates

Headroom checks this page about twice a day. When there's a new version it shows a card on Home with what's new; one tap installs it, and the version you had is kept in *Headroom backups* in Scriptable's folder. Your data is stored separately and is never touched by an update.

## Guides

- [Using Headroom](docs/GUIDE.md)
- [Logging Apple Pay and bank payments automatically](docs/CAPTURE.md)
- [Installing, widgets and shortcuts](docs/INSTALL.md)

This folder only ever holds the built app. It never contains anyone's data.
