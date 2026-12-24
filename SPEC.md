# Dear Things — MVP spec

Dec 23, 2026 · @Daria

## Goal

Dear Things helps people notice what truly adds to their life, so they buy less on autopilot and enjoy what they own more. The question is not only “was it worth the money?” but “is this adding to my life?”, seen through four lenses: **Mind, Money, People and Planet**. It is a supportive tool for mindful owning, not a treatment.

The MVP has to prove one thing: logging uses in one tap and watching each item’s cost per use drop is easy and satisfying enough that I keep doing it for 3 weeks.

## Key decisions

- **Platform:** installable web app (PWA), mobile-first, built with React + Vite. Works from 360 px wide screens and offline.
- Wide screens: every screen keeps its phone layout in a centered column, 480 px wide at most. Around it sits one shared frame, the same for every screen: page background #EADCE4 in light mode and #2C1F2B in dark mode. From 1100 px wide, the frame also shows “Dear Things”, the tagline and the stitched blobs. There are no separate tablet or desktop layouts in the MVP.
- **Data:** stored on the device only, no account. Export and import a backup file.
- **Languages:** English and French. Euros only.
- **Dates:** day first in both languages, like 23/12/2026.
- **Categories:** Beauty & fragrance, Clothes & accessories, Tech & gadgets, Stationery.
- **Consumables:** tracked like everything else, then marked Finished when empty.
- **Pictures:** an emoji or a color tag per item, no photos.
- **Treasure goal:** suggested by category, shown both as a target cost per use and a target number of uses. Editing one updates the other.
- Long life goal: one goal per category for the Planet lens, shown as a small leaf. It is separate from the treasure goal and earns no points. The goals are our own approximate targets.
- **Logging:** every +1 saves the date of the use. Items used regularly can have a usual rhythm: the app suggests the uses, and one tap adds them. Nothing is counted without that tap.
- **Owned items:** can start with an estimated number of past uses.
- Lenses: Mind, Money, People and Planet. Cost per use is one lens, not the headline.
- Motion: a new screen fades in softly. If the phone is set to reduce motion, it appears at once.
- Tone: celebrate, never scold. No shaming words anywhere in the app.
- Claims: research is described as “linked to”, never “causes”. The app makes no promise of mental-health outcomes.
- Words: no money language in the big moments. The celebration says “Treasured!”; cost per use appears only as one lens among others.

## Item data

Every item holds these fields.

| Field | Type | Rules |
| --- | --- | --- |
| Name | Text | Required, 1 to 60 characters |
| Category | One of the 4 categories | Required |
| Tag | Emoji or color | Optional, default set by category |
| Price | Euros, 2 decimals | Required, above 0, accepts “12,50” and “12.50” |
| Purchase date | Date | Defaults to today, cannot be in the future |
| Starting uses | Whole number | Estimated past uses, default 0 |
| Logged uses | List of dates | One date per use, from a +1 tap or a confirmed rhythm |
| Usual rhythm | Times per day, week or month | Optional, off by default. Whole number from 1 to 99 |
| Feeling | One of 6 feelings | Optional. How I felt when I bought it |
| First seen | One of 5 places | Optional. Where I first saw it |
| Target cost per use | Euros | Suggested by category, editable |
| Target uses | Whole number | Linked to target cost per use |
| Status | Active or Finished | Default Active |
| Finish date | Date | Saved when I mark the item Finished, cleared if I reactivate it |

## Calculation rules

- **Total uses** = starting uses + number of logged uses.
- **Cost per use** = price ÷ total uses, rounded to 2 decimals. With 0 total uses, show “Not used yet”.
- **Target uses** = price ÷ target cost per use, rounded up to a whole number.
- **Editing target uses** recalculates target cost per use as price ÷ target uses.
- **Editing the price** keeps the target cost per use and recalculates target uses.
- **Progress** = total uses ÷ target uses, capped at 100%.
- **Treasured** = total uses ≥ target uses.
- **Points** = 50 for each Treasured item + the finish points of each Finished item. They are worked out from the items each time, so deleting an item removes its points.
- **Finish points**: a limit belongs to the higher step. Exactly 3 months earns 60, and exactly one year counts as “over a year”.
- **Suggested uses** = the usual rhythm × the full days since it was last counted, minus the uses logged by hand in that time, rounded down. Today is not counted yet, a month is 30 days, and what is left over carries on to the next time.
- **Estimated time to Treasured** = target uses ÷ how often I would use it, in whole days. It shows in days under 2 weeks, then to the nearest week under 2 months, the nearest month under 2 years, and the nearest year after that. A month is 30 days.

## Suggested treasure goals

Starting values, to adjust after real use.

| Category | Suggested target cost per use | Example |
| --- | --- | --- |
| Beauty & fragrance | 0.50 € per use | A 35 € lipstick is Treasured after 70 uses |
| Clothes & accessories | 2.00 € per wear | A 120 € coat is Treasured after 60 wears |
| Tech & gadgets | 1.00 € per use | 200 € headphones are Treasured after 200 uses |
| Stationery | 0.50 € per use | A 45 € fountain pen is Treasured after 90 uses |

## User stories

Twenty-two stories, built in this order, except US16, which is built right after US5, and US17 and US18, which are built right after US10. US15 comes before US12, US11 comes after US21, and US22 comes last. Each acceptance criterion becomes one test.

### US1. Add an item

*As a user, I want to add something I own, so that I can start tracking it.*

- Given I fill in name, category and price, when I save, then the item appears at the top of my list.
- Given I pick a category, then the suggested target cost per use and target uses appear, and I can edit either one.
- Given a 120 € item, when I change target uses to 40, then target cost per use shows 3.00 €.
- Given I type “12,50” or “12.50” as the price, then both save as 12.50 €.
- Given the price is empty, 0 or negative, when I save, then I see an error and nothing is saved.
- Given the purchase date is in the future, when I save, then I see an error and nothing is saved.
- Given I enter 40 starting uses, then the item starts with 40 total uses.

### US2. See my items

*As a user, I want to see my active items at a glance, so that I see what I use and love most.*

- Given I have items, then each card shows its tag, name, cost per use and a progress bar toward target uses.
- Given an item has 0 total uses, then its card shows “Not used yet” instead of a cost per use.
- Given I have no items, then I see a friendly empty state with a button to add my first item.
- Given some items are Finished, then they appear in a separate Finished section, not in the main list.

### US3. Log a use and undo it

*As a user, I want to log a use in one tap, so that tracking takes no effort.*

- Given an item cost 60 € and has 2 total uses, when I tap +1, then it shows 3 uses and 20.00 € per use.
- Given any item, then its +1 button is solid berry. Light mode: #8E2C5A with +1 in #FFF5F9. Dark mode: #F29BBF with +1 in #2A1020.
- Given I tap +1, then the button keeps its color, bounces softly, and a halo in the same color spreads and fades. If my phone is set to reduce motion, neither plays.
- Given I tap +1, then today’s date is saved for that use.
- Given I tap +1 twice on the same day, then both uses count.
- Given I just tapped +1, when I tap Undo, then that latest logged use is removed.
- Given an item has only starting uses, then Undo is not available. Undo never removes starting uses.

### US4. Reach the treasure goal

*As a user, I want a small celebration when an item becomes Treasured, so that using what I own feels rewarding.*

- Given an item is 1 use away from its target, when I tap +1, then a celebration appears and the item becomes Treasured. The celebration headline reads “Treasured!”
- Given an item is already Treasured, when I tap +1 again, then no new celebration appears.
- Given I undo the use that reached the target, then the item is no longer Treasured.
- Given I add an item whose starting uses already reach the target, then it is Treasured without a celebration.
- Given I edit the price or the target so the item falls below its target, then it is no longer Treasured.
- Given the celebration appears, then it shows the item through three lenses: cost per use and price (Money), the feeling it was bought with (Mind), and days in use (Planet).
- Given no feeling was noted for the item, then the Mind tile shows a neutral line instead, such as “no feeling noted for this one”.

### US5. See an item’s details

*As a user, I want to see one item’s history, so that I know how I really use it.*

- Given I open an item, then I see all its fields, total uses, cost per use, progress and “Last used X days ago”.
- Given I open an item, then its level, such as “Dear”, is the largest text on the screen, and cost per use is a small line under the progress bar.
- Given an item has logged uses, then I see their dates, newest first.
- Given an item has only starting uses, then I see “No uses logged yet”.

### US6. Edit or delete an item

*As a user, I want to fix or remove an item, so that my list stays accurate.*

- Given I edit any field, when I save, then every number recalculates using the calculation rules.
- Given I tap Delete, then I am asked to confirm.
- Given I confirm the delete, then the item and its uses are removed permanently.
- Given I cancel the delete, then nothing changes.

### US7. Mark an item as finished

*As a user, I want to mark something finished when it is used up or gone, so that my list shows only what I still use.*

- Given an active item, when I mark it Finished, then it moves to the Finished section and keeps its final cost per use.
- Given a Finished item, then +1 is not available.
- Given I marked an item Finished by mistake, when I reactivate it, then it returns to my list with all its uses.
- Given I mark an item Finished, then the reward screen shows Coco hugging it.

### US8. Switch language

*As a user, I want the app in English or French, so that I can use it in my preferred language.*

- Given my phone is set to French, when I open the app for the first time, then it is in French. Otherwise it is in English.
- Given I change the language in settings, then all text switches immediately and my choice is remembered.
- Given the app is in French, then prices show as “12,50 €”. In English they show as “€12.50”.

### US9. Back up my data

*As a user, I want to save a copy of my data, so that I don’t lose weeks of logging if my phone clears it.*

- Given I tap Export, then a backup file with all my items and uses downloads.
- Given I import a valid backup file, when I confirm, then my current data is replaced by the backup.
- Given I import an invalid file, then I see an error and my current data is unchanged.
- Given I export, then I can lock the file with a password, or skip it.
- Given a locked backup file, when I enter the wrong password, then I see an error and my current data is unchanged.

### US10. Earn points

*As a user, I want to earn points when I get real value from my things, so that using what I own feels like a game.*

- Given an item reaches its treasure goal for the first time, then I earn 50 points.
- Given I undo the use that reached the treasure goal, then those 50 points are removed.
- Given I mark an item Finished, then I earn points by how long I owned it, from purchase date to finish date: under 1 month 10, 1 to 3 months 30, 3 to 6 months 60, 6 to 12 months 120, over a year 200.
- Given I reactivate a Finished item, then its finish points are removed.
- Given I finish an item I owned for over a year, then I unlock the “Long haul” badge, once.
- Given I tap +1, then the tap itself earns no points.
- Given I open the app, then my points balance shows at the top of my items list.

### US11. Check in when I add something

*As a user, I want to note how I felt and where I saw an item when I add it, so that I can spot my own buying patterns.*

- Given I add an item, then I can pick one feeling: Calm, Happy, Excited, Stressed, Bored or Low.
- Given I add an item, then I can pick where I first saw it: Friend, Social media, Ad, In a shop, or I was looking for it.
- Given I picked an answer, when I tap it again, then it is removed.
- Given I skip both, then the item still saves. The check-in is optional.
- Given I open an item’s details, then I see the feeling and source I picked, and I can change them with Edit. If I picked neither, no check-in shows.
- Given I picked a feeling, when the item becomes Treasured, then the celebration mentions it, like “bought on a happy day”.
- Given I save a backup, then my answers are in it. Older backups without a check-in still restore.
- Given any answer, then no text in the app judges or scolds it.

### US12. Understand why

*As a user, I want to read why mindful owning matters, so that I understand the app’s purpose beyond money.*

- Given I open “Why Dear Things”, then I see the four lenses, each with research findings and their sources.
- Given Settings, then a link opens “Why Dear Things”, and Back returns to Settings.
- Given I tap a source, then it opens in a new tab.
- Given I read about the long life goals, then the page says they are our own approximate targets, how solid each one is, and links its sources.
- Given I read the page, then it says clearly that the app is a supportive tool, not a treatment, and suggests a doctor or psychologist if shopping feels out of control.

### US13. Log today

*As a user, I want to log everything I use today in one go, so that logging takes seconds instead of many taps.*

- Given I open “Log today”, then I see all my active items as cards I can select.
- Given I tap a card, then it shows as selected. Tapping it again unselects it.
- Given I selected 3 items, then the button reads “Log 3 things”. With nothing selected, it is disabled.
- Given I tap the log button, then each selected item gets one use dated today, and I see a summary with one line per item.
- Given an item gets its first use, a new level, or reaches its treasure goal, then its summary line says so.
- Given an item reached its treasure goal, then a Celebrate button opens the celebration.
- Given I tap Edit on the summary, then I return to my selection, and nothing is logged twice.
- Given an item gets its first use, a new level or reaches its goal, then Coco jumps for joy on the summary.
- Given I logged with “Log today”, when I return to my list, then a message with Undo shows for about 6 seconds.
- Given I tap Undo in that message, then every use from that log is removed, and my levels and points are as before.

### US14. Item levels

*As a user, I want my things to become “dearer” as I use them, so that each use feels like it counts.*

- Given an item’s progress toward its treasure goal, then its level is New (under 10%), Familiar (10 to 49%), Dear (50 to 99%) or Treasured (100% or more).
- Given an item’s level, then its card shows a level chip, and its tag gains a stitched ring from Familiar on, a heart at Dear and a star at Treasured.
- Given an item moves up a level, then a short message tells me.
- Given I undo a use, then the level is recalculated and can go back down.
- Given an item reaches Treasured, then its card shows the Treasured chip, and the 50 points from US10 still apply.

### US15. Welcome

*As a first-time user, I want a short, warm introduction, so that I understand the app and feel safe using it.*

- Given I open the app for the first time, then I see three welcome screens: hello, how it works, and make it yours.
- Given any welcome screen, then I can go back, and from the second screen on I can skip to my list.
- Given the “how it works” screen, then a link opens the “Why Dear Things” research page.
- Given the “make it yours” screen, then I can choose English or Français, and the choice is remembered.
- Given the “make it yours” screen, then it states that my data stays on my phone, that there is no account, and that I can save a backup.
- Given I finish the welcome, then I land on “Add an item”, or on my list if I choose “Maybe later”.
- Given I open the app again later, then the welcome does not show again.
- Given the first welcome screen, then Coco waves hello. If my phone is set to reduce motion, Coco keeps still.
- Given I already have items, then the welcome does not show.

### US16. Meet Coco

*As a user, I want a cozy companion at special moments, so that caring for my things feels warm.*

Coco is the app’s mascot, a white plush cat. The drawings are in `design/mascot/`. Built right after US5.

- Given my list has no active items, then Coco sits above “Your list is ready”.
- Given the “Treasured!” celebration appears, then Coco peeks over the rosette, and the rosette still shows the item’s category icon.
- Given I have no Finished items, then Coco naps above “Nothing finished yet”.
- Given I have items in a list, then Coco does not appear on that screen. Coco never appears in forms or next to +1, except next to the question on the estimate (US19).
- Given light or dark mode, then Coco stands out from the background and never sits on a white card.
- Given Coco’s eyes are open, then they blink every few seconds. If my phone is set to reduce motion, they stay open.
- Given Coco naps, then Coco breathes slowly and gently. If my phone is set to reduce motion, Coco lies still.
- Given I use a screen reader, then it skips Coco, because the drawing is only decoration.
- Given a 360 px wide screen, then Coco does not cover or cut off any text or button.

### US17. Trophy shelf

*As a user, I want to see everything I treasured or finished in one place, so that I can enjoy what I got out of my things.*

Built right after US10.

- Given I tap my points balance on my items list, then the trophy shelf opens.
- Given I have Treasured or Finished items, then each one is a trophy with its category icon, its name and the points it earned, and the points add up to my balance.
- Given I unlocked the “Long haul” badge, then it shows on the shelf.
- Given I have not unlocked the badge yet, then the shelf says kindly how to earn it.
- Given I tap a trophy, then that item’s details open, and Back returns to the shelf.
- Given I have no trophies yet, then a friendly message says how to earn the first one.
- Given I undo, reactivate or delete an item, then the shelf changes with it.

### US18. Usual rhythm

*As a user, I want the app to suggest uses for things I use regularly, so that I keep my counts up to date without tapping +1 every time.*

Built right after US17.

- Given I add or edit an item, then I can set how often I use it, like 3 times per week. It is optional and off by default.
- Given items with a rhythm, when I open the app and uses are due, then a card above my list names each item and its number of uses.
- Given that card, when I tap “Add them”, then all the uses are added at once, with dates spread over the days since the last count.
- Given that card, when I tap “Adjust”, then I can change each number, down to 0, before adding.
- Given I ignore the card, then nothing is counted, and it is still there next time.
- Given I also logged uses with +1, then they count toward the rhythm, so nothing is counted twice.
- Given I just added the suggested uses, when I tap Undo, then all of them are removed and the card comes back.
- Given the added uses bring an item to its treasure goal, then its celebration appears and its points count as usual.
- Given I turn the rhythm off or finish the item, then the app stops suggesting uses for it.
- Given I save a backup, then the rhythms are in it. Older backups without rhythms still restore.

### US19. Estimate before buying

*As a user, I want to see how much I would need to use something before I buy it, so that I can choose with a clearer mind.*

- Given the “Add an item” form, then a link opens the estimate, for something I have not bought yet.
- Given I enter a price and pick a category, then I see how many uses would make it Treasured. It starts from the category’s suggested target cost per use, and I can edit it.
- Given I also enter how often I would use it, then I see about how long that would take. A 120 € coat worn 2 times per week needs 60 wears, about 7 months.
- Given I leave out how often, then I see only the number of uses.
- Given the price is empty, 0 or negative, then no estimate shows, and a message says what is missing.
- Given an estimate, then the app asks “Is this adding to my life?”. It never tells me to buy or not to buy, however long it takes. Coco sits next to the question.
- Given I tap “I bought it”, then the “Add an item” form opens with the price, category, goal and rhythm filled in.
- Given I leave without tapping it, then nothing is saved, and my items and points stay the same.

### US20. Install the app

*As a user, I want Dear Things on my home screen, so that logging a use is one tap away, even without internet.*

- Given I open the link on my phone, when I choose “Add to Home Screen”, then Dear Things appears with its own icon and name.
- Given I open it from its icon, then it fills the screen without the browser’s address bar, and no button is hidden behind the phone’s own bars.
- Given I opened the app once with internet, when I open it again without internet, then it works as usual, with its own fonts, and I can log uses.
- Given a new version is published, when I open the app with internet, then it gets the new version in the background and shows it the next time I open it, and my items stay as they were.
- Given Settings in the browser, then a short text explains how to install the app. It does not show in the installed app.
- Given I already have items in the browser, then that text tells me to save a backup first, because the installed app may start empty.

### US21. Find my things

*As a user, I want to filter and sort my things, so that I quickly find the one I’m looking for.*

- Given I have 5 or more active things, then a category filter and a sort menu show above my list. With fewer, neither shows, and the newest thing comes first.
- Given I pick a category, then I see only those things. “All” shows everything again. Only categories I have are offered.
- Given I pick an order, then my list follows it, and the app remembers it next time.
- Given “Newest first”, then the last thing I added comes first. This is the order until I pick another one.
- Given “Recently used”, then the thing with the latest logged use comes first, and things without a logged use come last.
- Given “Waiting for you”, then the thing I haven’t logged for longest comes first. A thing I never logged counts from its purchase date.
- Given “Closest to Treasured”, then the thing with the most progress comes first, and things already Treasured come last.
- Given two things are equal in an order, then the newest comes first.
- Given I tap +1, then the card stays where it is. The new order shows the next time I open the list.
- Given I open the app again, add a thing or restore a backup, then the filter is back on “All”.

### US22. Grow a long life leaf

*As a user, I want to see how far each thing is on its way to a long life, so that I feel good about keeping and using it.*

| Category | Long life goal | What makes the leaf grow |
| --- | --- | --- |
| Clothes & accessories | 100 wears | Total uses ÷ 100 |
| Tech & gadgets | 5 years kept | Full months since the purchase date ÷ 60 |
| Beauty & fragrance | Use it up | Total uses ÷ 100, up to 90%, then full when Finished |
| Stationery | Use it up, and refill if you can | Total uses ÷ 100, up to 90%, then full when Finished |

- Given I open an item, then I see one small leaf and one line below the item’s facts, apart from the treasure goal.
- Given clothes with 42 total uses, then the line reads “42 of 100 wears towards a long life”.
- Given tech I bought 9 months ago, then the line reads “9 months of 5 years towards a long life”. From one year on, it counts full years, such as “2 of 5 years”.
- Given beauty that is not Finished, then the line reads “Use it up for a long life”. For stationery it reads “Use it up, and refill if you can”.
- Given clothes reach 100 wears or tech reaches 5 years, then the leaf is full and the line reads “A long life: 124 wears” or “A long life: 6 years”, with the item’s own number.
- Given I mark beauty or stationery Finished, then the leaf is full and the line reads “A long life: all used up”.
- Given I mark clothes or tech Finished before their goal, then the leaf keeps its size and the line only says what I gave it, such as “You gave it 40 wears” or “You kept it 2 years”.
- Given any item, then the app never says a long life goal was missed, never says a purchase is “justified”, and shows no CO₂ figures.
- Given the leaf becomes full, then there are no points and no celebration. Those belong to the treasure goal.

## Out of scope

The MVP does not include these. They wait for v2 or later.

- Wishlist, treat menu, cooling-off timer and spending points
- Joy score and badges other than “Long haul”
- Accounts, sign-in and sync between devices
- Real photos
- Notifications and reminders
- Home-screen widget
- Statistics and charts
- Currencies other than the euro
- Sharing items with other people
- Separate tablet or desktop layouts
- Pattern insights from check-ins, such as which feelings lead to things I rarely use
- Home decor, counted by time instead of uses

## Open questions

Decide these before Phase 2 starts, then update the stories above.

- [ ] Are the suggested treasure goals right for each category?
- [x] Which order should the list use? Newest first, and you can pick another one (US21).
- [ ] Gifts and free items: leave them out, or allow a price of 0 with a “Gift” label?
- [ ] Undo: only for a few seconds after a tap, or anytime from the item details?
- [ ] Celebration style: confetti, a message, a sound, or a mix?
- [ ] For old items, is the purchase date required, or can it be “unknown”?
- [ ] The app is called Dear Things: check INPI, EUIPO, the app stores and the domain before sharing it publicly.
