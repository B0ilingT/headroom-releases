# Installing Headroom on your iPhone

Takes about 5 minutes. You need an iPhone on iOS 17 or later. The notification automations (Wallet and bank apps) need a recent iOS with the Notification trigger in Shortcuts.

## 1. Install Scriptable

1. Open the App Store and search for **Scriptable** (by Simon B. Støvring). It's free.
2. Open it once so it creates its folders.
3. Recommended: in Scriptable, tap the gear icon and make sure **iCloud** is on. Your scripts then appear in Files → iCloud Drive → Scriptable, which makes updating easy.

## 2. Add the script

**Easiest: the installer.** Open **`Install Headroom.scriptable`** (sent in Messages, AirDrop or email, or from the release page) and choose **Scriptable**: it adds a script called **Install Headroom**. Run it: it downloads the app as **headroom**, next to itself, and offers to open it. You can delete the installer afterwards.

Or add the app file yourself. The file to use is **`Headroom.js`** at the top of the repo.

**Option A: copy and paste (quickest)**
1. Open `Headroom.js` on GitHub (in Safari or the GitHub app) → **Raw** (or "View raw"). If Claude sent it to you in a chat, open the file there instead.
2. Select all and copy.
3. In Scriptable, tap **+**, paste, then tap the title at the top and rename it to **headroom** (lowercase, the name the Home Screen shortcut opens).

**Option B: through Files**
1. Get `Headroom.js` onto your phone, e.g. from this repo in Safari (open the file, then "Raw", then share and "Save to Files"), or by AirDrop or email to yourself.
2. In the Files app, move it into **iCloud Drive → Scriptable**.
3. Open Scriptable. **headroom** appears in the list (lowercase: that's the name the Home Screen shortcut opens).

> Keep the name exactly **Headroom**. The Home Screen shortcut and the automations below run it by name.

## 3. First run

Tap **headroom** in Scriptable. A setup guide asks for your pay, payday, bills and accounts. It's saved after each step and only shown once. Everything can be changed later in the app.

If the screen ever stays black, an alert appears with **Open anyway** and **Export my data**, so your data is always reachable.

### Updating to a new version

**Automatically:** when a new version is published, Home shows **Update available**. Tap **See what's new** → **Update now**. Headroom downloads the new version and restarts in it by itself, and says **Updated to Headroom …** at the bottom. (Updating *to* 3.11.0 is the last time you need to close and reopen it yourself, because the version doing the update has to know how to restart.) You can also check any time in **Tools → Check for updates**. The version you had is kept in the "Headroom backups" folder in Scriptable, and your data isn't touched.

**By hand:** open **headroom** in Scriptable, select all, and paste the new `Headroom.js` over it. Or overwrite the file in iCloud Drive → Scriptable. Your data is separate (it's in Scriptable's local storage), so it stays as it is. The app backs it up each time it opens, and Tools → Export everything saves a copy at any time. Tools also shows which version you're running.

## 4. Home Screen icon

The app icon is in the repo as **`assets/icon-180.png`** (and `icon-1024.png`). Save it to Photos and choose it in step 3 below for a proper icon.

Scriptable's own "Add to Home Screen" opens a Safari page that fails with *"Not allowed to use restricted network port"*. Use Shortcuts instead:

1. Open **Shortcuts** → **+** (new shortcut).
2. Add the action **Open URLs** and set the URL to:
   `scriptable:///run/headroom`
3. Tap the shortcut's name at the top → **Add to Home Screen**. Pick an icon and name, e.g. "Money".

Other useful URLs you can put in shortcuts:

| URL | Does |
|---|---|
| `scriptable:///run/headroom?add=1` | Opens with the amount box ready |
| `scriptable:///run/headroom?check=1` | Opens "Can I buy it?" |
| `scriptable:///run/headroom?amount=3.50&note=Coffee&cat=eat` | Logs it, then opens |

Categories for `cat`: `food`, `eat`, `games`, `online`, `fuel`, `out`, `other`, `bills`.

## 5. Widgets

**Home Screen**
1. Long-press the Home Screen → **Edit** → **Add Widget** → **Scriptable**. Choose small, medium or large.
2. Long-press the new widget → **Edit Widget**:
   - **Script:** Headroom
   - **When Interacting:** Run Script
   - **Parameter:** leave empty, or type `check` to make it open "Can I buy it?"

**Lock Screen: what's left to spend today**
1. Long-press the Lock Screen → **Customise** → **Lock Screen** → tap the box of widgets under the clock (or the line above it) → scroll to **Scriptable**.
2. Pick the **rectangle** (best for this), the **circle**, or the **line above the clock**.
3. Tap the widget you just added → **Script:** Headroom → **When Interacting:** Run Script → **Parameter:** leave empty.
4. Tap **Done**. It shows what's left to spend today straight away.

Parameters: leave empty for **today**, type `week` to show the week instead, or `check` to make a tap open "Can I buy it?".

| Widget | Shows |
|---|---|
| Small | Left this week, a daily figure, payday |
| Medium | Left this week, a spending bar, the week's days, + Add |
| Large | All of that plus coming bills, net worth and your share price, with "Can I buy it?" |
| Lock Screen rectangle | **Left to spend today**, what you've spent of today's share, and what's left for the week |
| Lock Screen circle | Left today, with a ring that empties as you spend |
| Lock Screen line | "£X left today" |
| Any Lock Screen widget with `week` | The week's figure instead |

Widgets refresh roughly every 30 minutes; iOS decides exactly when.

## 6. Optional extras

- **Automatic capture:** see [CAPTURE.md](CAPTURE.md).
- **Statements:** see [STATEMENTS.md](STATEMENTS.md).
- **Calendar:** Tools → Preferences → Read my calendar. iOS asks for permission once.
- **AI second opinion:** Tools → Preferences → paste an Anthropic API key (`sk-ant-…`). It's stored in the iOS Keychain. You don't need a key for "Ask any AI", which only copies a prompt.
- **Backups:** Tools → Backup and data → Export everything. Save it to iCloud Drive now and then; Home reminds you if it's been 30 days.

## Automatic capture (Apple Pay and bank notifications)

**Tools → Set up automatic capture** walks through it with your script's real name filled in, and shows whether each automation is working (it says **Working** with the time of the last payment it saw). In short:

- **Apple Pay:** Shortcuts → Automation → **+** → **Wallet** → Any card → Run Immediately. Actions: **Dictionary** (`amount` = Amount, `merchant` = Merchant, `card` = Card or Pass), then Scriptable's **Run Script** with the Dictionary.
- **Bank notifications:** Shortcuts → Automation → **+** → **Notification** → pick your bank apps (and Wallet) → Run Immediately. Actions: **Dictionary** (`title` = Title, `body` = Body, `app` = App), then **Run Script** with the Dictionary.

Apple doesn't let apps create automations, so each person sets these two up once. If you put iCloud links to ready-made shortcuts in `package.json` → `"shortcuts": {"app": "…", "applePay": "…", "bank": "…"}`, the set-up screen offers **Add the ready-made shortcut** buttons and the automation becomes a single **Run Shortcut** step.

Payments are logged quietly. To get a notification each time, turn on **Tools → Preferences → Confirm with a notification**.

## Sharing with friends (installs and updates)

Your code repo stays private. Installs and updates come from a separate **public release folder** that only ever holds the built app, never your data.

Set it up once:
1. On GitHub, create a **public** repo called **headroom-releases** (any name works; if you pick another, change `"releases"` in `package.json` and add a repo variable `RELEASE_REPO`).
2. Create a fine-grained personal access token with **Contents: Read and write** on that repo only.
3. In the private code repo (**headroom**): **Settings → Secrets and variables → Actions → New repository secret**, name **`RELEASE_TOKEN`**, paste the token.

From then on, every time the version in `package.json` changes on `main`, the **Publish release** action builds the app and copies `Headroom.js`, `Install Headroom.js`, `latest.json` (version and what's new) and the icons to the release repo. Everyone's app sees the update within 12 hours, or straight away from Tools → Check for updates.

To give a friend the app, send them **`Install Headroom.scriptable`** (they tap it, Scriptable adds it, they run it) or the plain **`Install Headroom.js`** (from the release repo, or `dist/` after `node build.js`) and the link to this guide.


## Ready-made shortcuts

Shortcuts can be shared as iCloud links, so each friend can add them with one tap from **Tools → Preferences → Home Screen** (the app shortcut) and **Tools → Automatic capture** (the two capture shortcuts):

| Key in `package.json` → `"shortcuts"` | Shortcut | What it does |
| --- | --- | --- |
| `app` | **Headroom** | One action: *Open URL* `scriptable:///run/headroom`. Already included: `assets/shortcuts/headroom.shortcut`, published to the release folder, so you don't need a link for this one. Added to the Home Screen with the Headroom icon it opens the app like any other |
| `applePay` | **Headroom · Apple Pay** | Receives the Wallet transaction and runs Headroom with it |
| `bank` | **Headroom · Notification** | Receives a bank notification and runs Headroom with it |

To make a link: build the shortcut in the Shortcuts app → touch and hold it → **Share** → **Copy iCloud Link**, and paste it into `package.json`. Links are baked into the app at build time, so they reach friends with the next update.

What can't be shared: **automations** (the Wallet and Notification triggers) are personal to each phone, so each person still adds those two, pointing them at the shared shortcuts; the set-up screen walks them through it. A shared shortcut also can't carry a Home Screen picture, so the same screen has **Save the icon to Photos**, which saves the Headroom icon for them to pick when they tap **Add to Home Screen**.
