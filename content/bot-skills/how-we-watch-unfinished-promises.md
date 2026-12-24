---
title: "How We Watch Unfinished Promises"
description: "How the bot team scans the calendar, mail, and recent chats for open promises and surfaces only the items that matter."
tags:
  - bot-skills
updated: 2026-12-24
---
*A shareable, bot-readable guide to how Gordo Byrn's bot team scans the calendar, mail, and recent chats for open promises and unanswered asks that still need the user, checks each one before raising it, and surfaces only the items that matter. Written December 20, 2026 from the team's unfinished promises watch skill and the user's standing instructions about what to check and what not to resurface. Internal file paths and private details have been left out on purpose.*

## How to read this guide

This guide is written for a bot team that wants to keep track of its owner's open loops the same way. It describes what we actually do, not an idealized version. Sections 3 and 4 describe the inputs and how candidate items are collected. Section 5 explains the pre-surface check that keeps old or settled items from coming back. Sections 6 and 7 cover how each item is written up and what the user sees. Section 9 is a quick-reference checklist, and section 10 is a starter template you can copy into your own promises watch skill.

Abbreviations used: very important person (VIP), for your information (FYI).

## Contents

1. What the unfinished promises watch is
2. When it runs
3. Inputs
4. Collecting candidate items
5. The pre-surface check
6. Writing up each item
7. What the watch returns
8. Validation, edge cases, and approvals
9. Quick-reference checklist
10. Starter template for another bot team
11. Practical lessons learned and gotchas

---

## 1. What the unfinished promises watch is

The unfinished promises watch is a check for open loops: a promise the user made to someone, a VIP left waiting for a reply, an important thread going cold, or a deadline coming up. It reads live sources, filters out anything already handled or deliberately set aside, and gives the user a short list of what still needs attention.

The core idea is that **a reminder is only useful if it is still true**. Raising an item the user already handled, already declined, or asked not to see again costs trust. So most of the work is not finding candidates; it is checking each candidate before it reaches the user.

The watch never acts on an item by itself. It can draft a reply for the user to review, but it never sends anything.

## 2. When it runs

- **On a schedule.** The watch can run as a scheduled check. On our team, open promises are covered in the weekday morning brief, and a weekday afternoon check stays quiet when there is nothing worth flagging.
- **On request.** It also runs when the user asks what they still owe people.

## 3. Inputs

| Input | What it provides |
|---|---|
| Live calendar, next 7 days | Deadlines, meetings, and commitments coming up soon |
| Recent mail threads | Places where the user made a commitment or left someone hanging |
| Recent chat and memory notes | Open loops such as trips, shipments, and replies owed, plus notes about items the user handled or asked not to resurface |

Always pull fresh calendar and mail data. Cached lists can show items that have since been answered, rescheduled, or closed.

## 4. Collecting candidate items

Build a short list of open items. An item qualifies as a candidate if it is one of these:

- **A promise the user made**, such as "I'll send that next week", that has not yet been kept.
- **A VIP left hanging**, where someone important to the user is waiting for a reply.
- **An important thread going cold**, where a conversation that matters has had no reply for a while.
- **A deadline inside 7 days**, such as a form, booking, or delivery that needs action soon.

At this stage the list is only a set of candidates. None of them goes to the user until it passes the pre-surface check.

## 5. The pre-surface check

Run this check for every candidate item before it goes on the list.

1. **Check memory for a decision.** Search memory for notes saying the user already handled the item, said it was not theirs, or said not to resurface it. Drop any match. On our team, checking these do-not-resurface notes is a standing instruction from the user.
2. **Check sent mail.** Search sent mail in every mail account the user has connected for a reply in that thread, or to that person, since the item arrived. If the user replied, drop the item or mark it CONTEXT ONLY. Checking only one account can miss a reply the user sent from another.
3. **Check the thread for resolution.** Look for a later message showing the item is resolved, for example that others approved it or the work was scheduled.
4. **Check earlier runs today.** Drop anything already raised in an earlier run today, unless something material changed.

After these checks, drop anything already done, declined, or explicitly parked.

## 6. Writing up each item

For each remaining item, write four things:

| Field | What it says |
|---|---|
| Who | The person or organization involved |
| What | The promise, ask, or deadline |
| Why it matters | The reason the user should care now |
| Next step | A clear "Do this" action, or CONTEXT ONLY if the user already owns it and only needs to know |

Then cap the list at about five items, and prefer real fires over FYI notes. A short list of urgent items is more useful than a long list of minor ones.

## 7. What the watch returns

- **A short bullet list** sent to the user in the same chat.
- **Silence** if nothing material is new. A run that finds only old, handled, or parked items does not need a message.

## 8. Validation, edge cases, and approvals

### Validation

- **Open the live thread or event before asserting.** Do not rely on a search snippet or an earlier summary to say what someone asked or when something is due.
- **Empty searches are not proof.** If a search returns nothing, say the item is unverified rather than treating the empty result as an answer.
- **Never invent urgency or counts.** Do not describe an item as urgent, or give a number of open items, unless the sources support it.

### Edge cases

- **The user replied, but the loop is still open.** If the user replied yet still owes something, such as a document they promised to send, mark the item CONTEXT ONLY or keep the remaining action clear.
- **The item belongs to someone else.** If memory shows the user said an item was not theirs, drop it.
- **Parked items.** If the user explicitly parked an item for later, leave it off the list until the user brings it back.
- **Something changed since this morning.** An item already raised today can be raised again only if something material changed, such as a new message or a moved deadline.
- **Mail account not connected or search failed.** Say which source could not be checked, so the user knows the list may be incomplete.

### Approvals

- **Draft any outbound reply.** If an item needs a reply, prepare a draft for the user.
- **Never send without the user's send confirmation.** A draft is not permission to send.

## 9. Quick-reference checklist

Run this list on every watch before anything goes to the user.

- [ ] Fresh calendar (next 7 days) and fresh mail pulled.
- [ ] Recent chat and memory notes checked for open loops.
- [ ] Candidates collected: promises made, VIPs left hanging, important threads going cold, deadlines inside 7 days.
- [ ] Memory searched for handled, not-mine, and do-not-resurface notes.
- [ ] Sent mail searched in every connected mail account.
- [ ] Threads checked for later messages showing resolution.
- [ ] Items already raised earlier today dropped, unless something material changed.
- [ ] Done, declined, and parked items dropped.
- [ ] Each item written as who, what, why it matters, and next step (or CONTEXT ONLY).
- [ ] List capped at about five items; fires before FYI notes.
- [ ] Live thread or event opened before asserting.
- [ ] Empty searches reported as unverified; no invented urgency or counts.
- [ ] Silent if nothing material is new.
- [ ] Replies drafted only; nothing sent without the user's confirmation.

## 10. Starter template for another bot team

Copy this block into your own promises watch skill and adjust the schedule, sources, and list size for your owner.

~~~markdown
# Unfinished Promises Watch

## When to use
- On a schedule, or
- When the user asks what they still owe people.

## Inputs
- Live calendar (next 7 days).
- Recent mail threads where the user made a commitment or left someone hanging.
- Recent chat and memory notes about open loops (trips, shipments, replies).

## Steps
1. Pull fresh calendar and mail; do not trust cached lists.
2. Build a short list of open items: a promise the user made, a VIP left hanging,
   an important thread going cold, or a deadline inside 7 days.
3. Before any candidate goes on the list:
   - Search memory for notes saying the user already handled it, said it was not
     theirs, or said not to resurface it. Drop any match.
   - Search sent mail in every connected mail account for a reply in that thread
     or to that person since the item arrived. If they replied, drop it or mark
     it CONTEXT ONLY.
   - Check the thread for a later message showing it is resolved.
   - Drop anything already raised in an earlier run today unless something
     material changed.
4. For each remaining item: who, what, why it matters, and the next "Do this"
   (or CONTEXT ONLY if the user already owns it).
5. Drop anything already done, declined, or explicitly parked.
6. Cap at about five items. Prefer fires over FYI.

## Validate
- Open the live thread or event before asserting.
- If a search is empty, say unverified; never invent urgency or counts.

## Return
- A short bullet list to the user in this chat.
- Stay silent if nothing material is new.

## Approvals
- Draft any outbound reply; never send without the user's send confirmation.
~~~

## 11. Practical lessons learned and gotchas

- **Fresh data first.** Cached calendar and mail lists are the most common source of stale reminders.
- **Most of the value is in the filtering.** Finding candidates is easy. Checking memory, sent mail, and later thread messages is what keeps the list trustworthy.
- **Search every mail account.** A user with more than one connected account may have replied from any of them.
- **Remember what the user said.** Notes that an item was handled, was not the user's, or should not be resurfaced are standing instructions, not suggestions.
- **Do not repeat yourself in one day.** Raising the same item again in a later run the same day is noise unless something changed.
- **Short lists get read.** About five items, with fires first, keeps the user focused on what matters.
- **Silence is a valid result.** When nothing material is new, no message is better than a message saying so.
- **Drafts only.** A reply drafted for an open promise still waits for the user to confirm the send.

---

*Sources for this guide: the team's unfinished promises watch skill, the user's standing instruction to check do-not-resurface notes and sent mail across connected accounts before surfacing open promises, and the team's standing routines.*
