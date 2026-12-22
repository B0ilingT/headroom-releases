# Logging payments automatically

iOS doesn't let apps read your bank's notifications or your Wallet balances. Headroom uses three things iOS does allow:

| How | Catches | Setup |
|---|---|---|
| **Apple Pay automation** | Taps with a Wallet card in shops (and some apps) | Shortcuts → Automation → Transaction |
| **Wallet notifications** | Every payment on any card in Apple Wallet (Amex sends all its purchases there, including online) | Shortcuts → Automation → Notification → Wallet |
| **Bank app notifications** | Every card payment your bank's app tells you about (NatWest, Amex and others), including the physical card and online | Shortcuts → Automation → Notification (one per bank app) |
| **Share sheet** | Receipts, order pages, statement CSVs | Built in; nothing to set up |

Anything these miss gets picked up when you [import a statement](STATEMENTS.md), which also corrects amounts.

Captured payments are logged **silently** (a notification confirms them). They're added to an inbox file and merged the next time you open the app, where they move the right account's balance.

**Which account a payment goes to:**
1. If you've moved a payment from that card before, the app remembers where it goes.
2. Otherwise it uses the **Card name in Wallet** or **Card ends in** you gave an account (Accounts → tap a current account or credit card).
3. Otherwise it picks the best name match among your current accounts and credit cards. For example, "NatWest Debit" goes to "NatWest Current" and "American Express" goes to "Amex". It never picks a savings account unless the card's name says savings.
4. Anything else goes to your everyday spending account.

If one lands in the wrong place, open it and change the account. The app moves the other payments from that card too, and new ones go to the right place. To see or change every card's account later, go to **Tools → Payments and categories → Payment cards**.

---

## 1. Apple Pay (Wallet) automation

> The **Transaction** trigger is in the **Automation** tab. The "Open card / Request payment / Send payment" items you see when adding *actions* are something else.

1. Open **Shortcuts** → the **Automation** tab at the bottom → **+** (top right) → **New Automation**.
2. Scroll to **Transaction** and tap it.
   - **Cards:** select the Wallet cards to track (e.g. Amex, NatWest).
   - **Categories / Merchants:** leave as **Any**.
   - Choose **Run Immediately** and turn **Notify When Run** off.
   - Tap **Next** → **New Blank Automation**.
3. **Add Action** → search **Dictionary** → add it. Add three text items:

   | Key | Value (tap the value → **Select Variable** → **Shortcut Input**, then tap it to choose the property) |
   |---|---|
   | `amount` | Shortcut Input → **Amount** |
   | `merchant` | Shortcut Input → **Merchant** |
   | `card` | Shortcut Input → **Card or Pass** (the property may be called **Name** on some iOS versions) |

4. Add the action **Scriptable → Run Script** below the Dictionary.
   - **Script:** Headroom
   - **Parameter:** the **Dictionary** variable from step 3
   - Tap the arrow to expand it and turn **Run In App off** and **Show When Run off**.
5. Tap **Done**.

**Test it:** pay for something small with Apple Pay. A "Logged £X at … · £Y left this week" notification should appear, and the payment shows up next time you open Headroom.

**Limits:** it only fires for Apple Pay. Physical card taps, chip and PIN, and online card-number payments don't trigger it; use bank and Wallet notifications or statements for those. If iOS sends no amount, nothing is logged.

---

## 2. Wallet notifications (any card in Apple Wallet)

Wallet shows a notification for payments on the cards in it, like **"American Express · Amazon · £39.95"**. Amex sends Wallet every purchase, including online ones and the physical card, so this alone covers your Amex.

1. Open **Shortcuts → Automation → + → New Automation → Notification**.
   - **App:** Wallet
   - **Run Immediately**, Notify When Run off → **Next** → **New Blank Automation**.
2. Add **Dictionary** with:

   | Key | Value |
   |---|---|
   | `title` | Shortcut Input → **Title** |
   | `subtitle` | Shortcut Input → **Subtitle** |
   | `body` | Shortcut Input → **Body** |
   | `app` | Shortcut Input → **App** |

3. Add **Scriptable → Run saved script**: **headroom** (or whatever you called it), Input Type **Dictionary or List (JSON)**, the Dictionary as input, and **Allow Long Running, Show When Run and Open When Run all off**.

The title is the card ("American Express", "NatWest"), so the payment goes to that card's account. If it ever picks the wrong one, change it once in **Tools → Payments and categories → Payment cards** and it sticks. "Order placed" notifications have no amount and are ignored.

---

## 3. Bank app notifications (NatWest, Amex)

The best way to catch everything: your bank's app tells you about each card payment within seconds, and Shortcuts can read that notification. That covers card-in-hand, online and Apple Pay.

1. In the **NatWest** app, make sure spending notifications are on. In the **Amex** app, turn on **purchase alerts**.
2. Open **Shortcuts → Automation → + → New Automation → Notification**.
   - **App:** NatWest
   - **Run Immediately**, Notify When Run off → **Next** → **New Blank Automation**.
3. Add **Dictionary** with:

   | Key | Value |
   |---|---|
   | `title` | Shortcut Input → **Title** |
   | `subtitle` | Shortcut Input → **Subtitle** |
   | `body` | Shortcut Input → **Body** |
   | `app` | Shortcut Input → **App** |

4. Add **Scriptable → Run saved script** as in section 2 (JSON input, all three options off).
5. Do the same again with **App: American Express** (and any other bank apps you use).

**What it understands:**

| Notification | What happens |
|---|---|
| £31.95 at MOBILE NEWT on your card ending 0865 | A payment at Newt, on the account whose **Card ends in** is 0865 |
| £47.81 sent to Alex Morgan and has left your account ending 1234 | A payment to Alex Morgan from the account ending 1234 (your payee rules apply) |
| £821.09 sent to AMERICAN EXP 1005 and has left your account ending 1234 | **Paying off your Amex**: a card payment, not spending. Your Amex balance goes down and your current account goes down. |
| Your current balance is £1,234.56 (e.g. Amex's weekly balance) | Sets that account's balance. Alerts about going below or over an amount, and statement balances, are ignored. |
| £50.00 received from J SMITH & CO into account ending 1234 | Money in to that account. If someone owes you money and this is from them, it pays off what they owe, and anything over is money in. Your pay on payday is recorded as your pay. Other wordings work too: *You've been paid £50 by…*, *J SMITH sent you £50*, *Payment of £50 from…*, *£50 paid to your account*. |

On each current and savings account, set **Account number ends in** (the last 3 or 4 digits of the account number, e.g. 1234). On each card, set **Card ends in**. Accounts → tap the account.

**Your pay** needs nothing set up. Money in within 3 days of payday counts as your pay if it's between 60% and 160% of your expected take-home.

"Someone paying you back" needs their name or a bank name they've used before, not just a matching amount. The first time a parent pays as "J SMITH & CO", link it in Money owed to you, and it's recognised from then on.

**What it ignores:** refunds, declined payments, balance updates, one-time codes, security messages, and direct debit and standing order reminders (your bills already cover those).

**Statement imports don't double anything:** payments, card payoffs and transfers caught by notifications are matched to the statement's lines. Money in that was already handled isn't offered again as someone paying you back.

**One purchase, logged once:** if Apple Pay, the Wallet notification and the bank's notification all catch the same purchase, it's logged once. They're matched within 3 hours. Two coffees at the same price are still both logged. Headroom doesn't send its own notification for these, since your bank just did.

---

## 4. Share sheet

The script has Share sheet inputs turned on (text, URLs, files).

- **A receipt or order email, or an order page:** Share → **Scriptable** → **headroom**. The app opens with the amount and shop filled in for you to check.
- **A statement CSV** from Files or your bank's website: Share → Scriptable → Headroom. It goes straight to the import review.

If Scriptable isn't in the share sheet, scroll to the end of the app row → **More** → turn on Scriptable.

---

## Quick manual logging from Shortcuts

Any shortcut can log a payment silently by running **Run Script** (Run In App off) with a Dictionary containing `amount` and optionally `merchant` (or `note`), `cat` (`food`, `eat`, `games`, `online`, `fuel`, `out`, `other`, `bills`) and `card`.

Or open a URL such as `scriptable:///run/headroom?amount=3.50&note=Coffee&cat=eat`, which logs the payment and opens the app.

## When the phone is locked

All of these run in the background, so they work with the phone locked: the Apple Pay automation, Wallet notifications and bank notifications. "Run Immediately" has to be on, and Scriptable's **Open When Run** has to be off. They need the phone to have been unlocked once since it was last switched on, because iOS keeps app files locked until then. If you get a "notification" automation run notice, turn **Notify When Run** off in the automation.

## Troubleshooting

- **Nothing logged, no notification:** check **Run In App** is off, and that the Parameter is the Dictionary, not Shortcut Input.
- **"No amount found, nothing logged":** the input had no amount in it. Check the Dictionary keys are lower case: `amount`, `merchant`, `card`, `subject`, `text`, `from`.
- **Logged to the wrong account:** open the payment and change the account; the app learns it for that card. Or set **Card name in Wallet** on the account, for example "NatWest Debit" (it's the name under the card in the Wallet app).
- **A notification was logged twice or not at all:** check the shortcut's output in the Shortcuts app's automation history. It says "Already logged …" or "Not a card payment …" when it deliberately skips one.
- **Asked to confirm each time:** edit the automation and pick **Run Immediately**.

## Log by voice (Siri)

Make a shortcut called **Log spending** with two actions:
1. **Dictate Text** (or **Ask for Input** → Text, to type instead).
2. **Run Script** (Scriptable) → **headroom**, with **Dictated Text** as the parameter. Turn **Run In App** off.

Then say *"Hey Siri, log spending"* and something like "£4.50 coffee", "12 pounds lunch at Pret" or "spent 3.20 on the bus". Headroom works out the amount, the shop or item and the category, logs it, and Siri reads back what you've got left. Words like "spent", "on", "at" and "pounds" are ignored; anything it can't place goes under Other for you to tidy later.
