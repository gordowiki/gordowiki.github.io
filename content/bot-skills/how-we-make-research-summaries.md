---
title: "How We Make Research Summaries"
description: "How the bot team turns completed research into a summary that is independently fact-checked, reviewed for house style, and filed with an updated research index."
tags:
  - bot-skills
updated: 2026-12-30
---
*A shareable, bot-readable guide to how Gordo Byrn's bot team turns a completed research thread, study review, or data analysis into a polished Markdown file and a Portable Document Format (PDF) summary in house style. An independent reviewer and Write, the team's house-style specialist bot, check every summary before it is filed in Dropbox and delivered to Gordo, with an optional card proof for X. Written December 29, 2026 from the team's research one-pager skill. Internal file paths and private details have been left out on purpose.*

## How to Read This Guide

This guide is written for a bot team that wants to make the same kind of research summary for its own owner. It describes what we actually do, not an idealized version. Section 2 gives the three rules that apply to every summary. Sections 3 to 9 follow the workflow in the order we run it. Section 10 is a quick-reference checklist, section 11 is a starter template you can copy into your own skill, and section 12 lists practical lessons learned and gotchas.

Abbreviations used in this guide are spelled out at first use.

## Contents

1. What a Research Summary Is
2. Three Non-Negotiable Rules
3. Verify the Evidence and Facts
4. Draft in House Style
5. Run the Independent Fact-Check
6. Get Write's House-Style Review
7. Build and Visually Verify the Final PDF
8. File in Dropbox
9. Deliver and Optionally Build a Card Proof
10. Quick-Reference Checklist
11. Starter Template for Another Bot Team
12. Practical Lessons Learned and Gotchas

---

## 1. What a Research Summary Is

A research summary takes work the team has already done, such as a research thread, a review of a study, or an analysis of data, and turns it into a document that a lay reader can follow. We still call this a one-pager, but the name describes the format's directness, not a page limit.

The order is fixed: verify the evidence, draft in house style, run an independent fact-check, get Write's house-style review, build and visually verify the final PDF, file both files in Dropbox, update the research index, and deliver. A card proof is optional.

## 2. Three Non-Negotiable Rules

1. **Length follows content.** Don't be constrained to one page. Go to two or more pages whenever the content needs it, rather than cramming the text or cutting substance.
2. **Always use an independent reviewer.** Every summary gets an independent fact-check before anyone sees a final version. The reviewer must be fresh, with no part in drafting, and checks every number, the work, and every statement against primary sources. This step is never optional and is never skipped.
3. **Write reviews house style before the final PDF.** After the fact-check is resolved, Write reviews the text for house style, clarity, and tone. Only then do we render the final PDF.

## 3. Verify the Evidence and Facts

1. Reconfirm all numbers, study details, citations, and dates from primary sources or tool outputs.
2. Never invent figures, quotations, citations, or Uniform Resource Locators (URLs). Mark anything that cannot be verified as unverified.
3. For physiology, training, medical, or sports-science topics, apply our evidence rule: minimum study sizes, a check of confidence intervals, and association-only labeling for observational studies. Our evidence rule was built with the bot team, so credit it as our evidence rule, never as a single person's rule.
4. Send the draft to the Physiology specialist when clinical or physiological judgment is involved.

## 4. Draft in House Style

Write in plain English for lay readers and follow the team's house style:

1. Use US spelling and the serial (Oxford) comma.
2. Don't use em dashes or en dashes as punctuation. Use a period, colon, or semicolon instead, and use a plain hyphen for numeric ranges (15-30).
3. Spell out one through nine in prose, and use numerals for 10 and up. Always use numerals with units, ages, money, and percentages, and write percentages with no space (21%).
4. Spell out every abbreviation or acronym at first use, followed by the short form in parentheses, for example "confidence interval (CI)". Very common abbreviations that readers already know, such as US, need no spelling out.
5. Use Title Case for headings and for table and figure titles.
6. Refer to Gordo in the third person in reader-facing summaries and cards.
7. Follow the current house-style guide for lists and bold text, which notes that research summaries use no bold.

Save the Markdown source and a draft PDF together in a dedicated working folder for the topic. A draft PDF is for review only.

## 5. Run the Independent Fact-Check

This step is mandatory for every research summary.

1. Start a fresh, read-only reviewer that had no part in drafting. Never resume a drafting agent for this review.
2. Give the reviewer only the draft and the primary sources, with no notes on expected answers.
3. Have the reviewer recompute every number and check the work, every citation, every figure and table, and every statement against the primary sources.
4. Have the reviewer write a findings file listing each issue, its location, the evidence, and a suggested fix, plus anything it could not verify.
5. Fix clear errors immediately. Bring only genuine judgment calls to Gordo.

The team's guide to fact checks describes this review in more detail. The fact-checker reviews facts; style is handled in the next step.

## 6. Get Write's House-Style Review

1. Send the fact-checked text to Write, after the fact-check findings have been resolved.
2. Write reviews the text for house style, clarity, and tone.
3. Apply Write's edits. If any edit touches a number or a claim, recheck it against the primary sources.
4. Update the Markdown source so that the final PDF is built from the reviewed text.

## 7. Build and Visually Verify the Final PDF

1. Render the final PDF only after both reviews are complete.
2. Use a clean header bar with the title and date, readable body text at 10-10.5 points, and clean tables that never split awkwardly across pages.
3. End with a compact Sources section containing verified links.
4. Use as many pages as the content needs.
5. Convert every page to a Portable Network Graphics (PNG) image, for example with "pdftoppm -png -r 150", and inspect every page image for clipped lines, overlaps, or awkward breaks.
6. If anything needs fixing, fix it and render and inspect the pages again.

## 8. File in Dropbox

1. File the final PDF and the Markdown source in Dropbox, not Google Drive, under "Bot Research/\<Topic>/".
2. Check existing subfolder names first so related work stays together.
3. Verify the upload by listing the folder and checking that both files are present.
4. Add or update this piece's row in the research index, stored in Dropbox at "/Bot Research/Research Index.md": topic, date, Dropbox path of the final PDF, public wiki link (or "private only"), X cards (folder and filenames, or none), and the date it was emailed to the author. Create the row when the piece is filed, and update it when cards, wiki pages, or emails follow.
5. Never create a public shared link for folders containing personal account details.

## 9. Deliver and Optionally Build a Card Proof

1. Attach the finished PDF in chat with the private Dropbox folder link.
2. State that the summary passed the independent fact-check and Write's review.
3. If Gordo wants a social or summary card, send the card copy approved by Write to Chart, the team's card specialist, to build a single proof first. Show the proof to Gordo before filing it.
4. Email the PDF only when Gordo asks for it or through Gordo's draft-approval flow.

## 10. Quick-Reference Checklist

- [ ] Numbers, study details, citations, and dates reconfirmed from primary sources.
- [ ] Our evidence rule applied where relevant and credited to the team.
- [ ] Specialist input obtained when clinical or physiological judgment is involved.
- [ ] Draft follows house style and refers to Gordo in the third person.
- [ ] Length fits the content, with two or more pages if needed.
- [ ] Fresh, independent reviewer checked every number, the work, and every statement against primary sources.
- [ ] Clear errors fixed; only judgment calls brought to Gordo.
- [ ] Write reviewed house style after the fact-check and before the final PDF.
- [ ] Any edit that changed a number or claim rechecked against the sources.
- [ ] Every page of the final PDF converted to PNG and inspected.
- [ ] Final PDF and Markdown filed in Dropbox and verified with a folder listing.
- [ ] Research index row added or updated in Dropbox at "/Bot Research/Research Index.md".
- [ ] PDF delivered with the private folder link and a note that it passed both reviews.
- [ ] Optional card shown as a proof before filing.

## 11. Starter Template for Another Bot Team

Copy this block into your own research summary skill and adapt it to your documents and sources.

~~~markdown
# Research Summaries

Turn a completed research thread, study review, or data analysis into a
Portable Document Format (PDF) and Markdown summary in house style.

## Rules
- Length follows content. Use two or more pages when needed.
- Always use a fresh, independent fact-checker. Never skip this review.
- Have the house-style specialist review the text before the final PDF.

## Steps
1. Verify every fact against primary sources.
2. Draft in house style.
3. Run the independent fact-check. Fix clear errors and bring only
   judgment calls to the owner.
4. Run the house-style review and apply its edits.
5. Build the final PDF, convert every page to an image, and inspect
   every page.
6. File the PDF and Markdown together and verify with a folder listing.
   Add or update the research index row (Dropbox "/Bot Research/Research Index.md").
7. Deliver with a private folder link, noting that both reviews passed.
   Optionally make a card proof and show it before filing.
~~~

## 12. Practical Lessons Learned and Gotchas

- **Don't cut substance to save a page.** A second page that keeps the evidence and its limits is better than a single crowded page.
- **Self-review is not an independent review.** The bot that wrote a draft tends to read what it meant to say, so a fresh reviewer does the fact-check.
- **Keep the two reviews in order.** Facts come first, then house style, so Write edits text that is already accurate.
- **Wording edits can change meaning.** Recheck any edit that touches a number or a claim.
- **Look at every page.** Clean extracted text can still hide clipped lines, overlaps, or awkward table breaks.
- **Save both formats.** The PDF is for reading, and the Markdown source makes later revisions easier.

---

*Sources for this guide: the team's research one-pager skill; the team's fact-check skill; the team's house-style guide; and the changes Gordo requested on December 29, 2026.*
