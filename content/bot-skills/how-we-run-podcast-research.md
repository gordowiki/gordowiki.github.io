---
title: "How We Run Podcast Research"
description: "How the bot team turns an athlete's or coach's podcast interviews, in any language, into a reviewed research packet and a wiki entry."
tags:
  - bot-skills
updated: 2026-12-30
---
*A shareable, bot-readable guide to how Gordo Byrn's bot team turns an athlete's or coach's podcast interviews, in any language, into a reviewed research packet: transcripts, an expert summary, two independent reviews, a check against large cohort studies, a house-style edit, the author's read, one-page key-points cards, a long summary in Portable Document Format (PDF), filing, and a wiki entry. Written December 20, 2026 from the team's podcast research skill and the related decisions the author recorded. Internal file paths and private details have been left out on purpose.*

## How to read this guide

This guide is written for a bot team that wants to run the same kind of podcast research for its own owner. It describes what we actually do, not an idealized version. Sections 2 to 12 follow the pipeline in the order we run it, from finding episodes to the wiki entry. Section 13 covers the evidence rules that apply at every stage. Section 14 is a quick-reference checklist, section 15 is a starter template you can copy into your own podcast research skill, and section 16 lists practical lessons learned and gotchas.

The single most important rule is about order: **all text is reviewed, house-styled, and read by the author before any card or PDF is made.**

Abbreviations used: maximum heart rate (HRmax), confidence interval (CI), digital object identifier (DOI), central processing unit (CPU), virtual CPU (vCPU), pixel (px), portable network graphics image (PNG). "Heart rate" is spelled out in this guide; our house style reserves the abbreviation HR for heart rate.

## Contents

1. What podcast research is
2. Start only on the owner's go
3. Find the episodes
4. Transcribe
5. Expert summary and one-pager text
6. First independent review
7. Check claims against large cohort studies
8. Specialist read, second independent review, house style, then the owner
9. The owner reads the text
10. One-page key-points cards
11. Long summary PDF
12. File, deliver, and add to the wiki
13. Evidence rules that apply throughout
14. Quick-reference checklist
15. Starter template for another bot team
16. Practical lessons learned and gotchas

---

## 1. What podcast research is

Podcast research turns a person's appearances as a guest on podcasts into a packet the owner can trust and reuse: a long written summary with citations to episodes and timestamps, one-page key-points cards for each person, and a wiki page. We have used it for endurance athletes, coaches, and health topics discussed on podcasts.

The work is split across a team:

| Role | Job in this pipeline |
|---|---|
| Front-door bot | Runs the project, keeps the queue, tracks each handoff, and talks to the owner |
| Transcription step | Finds or generates transcripts, with English translations for other languages |
| Physiology specialist | Writes the long summary and key-points text, then reads the reviewed text as a specialist |
| Independent reviewer | A fresh reviewer with no part in the writing, run twice, using the fact-check method |
| Writing reviewer | Builds the specialist's comments into the text and applies house style |
| Chart bot | Lays out the approved text as key-points cards and the long summary PDF |

The value comes from the reviews, not from the first draft. Each pass has caught errors the earlier pass missed, including lines by a host credited to the guest, numbers that were never spoken, and claims stated more strongly than the evidence supports.

## 2. Start only on the owner's go

- **Research projects are expensive.** Queue a requested project and do not start transcribing until the owner says go, especially when they are watching usage.
- **One transcription queue at a time.** When the owner says "start X after Y finishes", chain the projects.
- **Quiet watch.** Use a watch routine that wakes the front-door bot when the queue finishes, dies, or stalls, and then deletes itself.

## 3. Find the episodes

- List the episodes where the person is a **guest** and talks about the topic, such as training. Record each one's show, title, date, length, direct episode link, and language. Include any episodes the owner names, such as an English interview.
- Check every link live and drop any that return a "not found" error (404).
- List mention-only, coach-only, duplicate, or unverified episodes separately, with the reason for each.
- If a show already publishes a transcript (for example on its Substack), use that rather than re-transcribing.
- Show the owner the list if they have not already chosen episodes, and leave out any they say to drop.

## 4. Transcribe

- Run the transcript workflow on every chosen episode. It tries an official or published transcript first, then YouTube captions, then the Whisper speech-recognition model on the audio.
- For non-English audio, use a Whisper model trained for that language: KBLab/kb-whisper-medium for Swedish, NbAiLab/nb-whisper-medium for Norwegian, and medium.en for English. Write a native-language transcript and a rough English machine translation.
- Save the transcripts in a transcripts folder inside the project folder, with an index file that gives each episode's source, length, and quality.
- Run long queues in the background with a log and a status file. On 8 vCPU, expect roughly 15-30 minutes of CPU time per hour of audio. Answer "how many done?" from the status file.

## 5. Expert summary and one-pager text

Send the transcript folder to the physiology specialist and ask for two pieces of text:

1. **The long summary**, one Markdown file per project.
2. **The text for one-page key-points sheets**, one per person.

The summary should:

- Give key training concepts with the episode and timestamp they came from.
- Give numbers only when they were spoken.
- Flag machine-translation uncertainty and conflicts with the owner's own views.
- Label the person's claims as theirs, not as the owner's position.
- Include an advice-for-amateurs section if the owner's earlier projects had one, or say why not.

When several people share a project, write **one combined long summary** with a chapter or section per person, not separate documents that repeat shared material. Note uneven coverage, such as one person appearing in far fewer episodes.

Text only at this stage: no charts or PDFs yet.

## 6. First independent review

- Start a separate reviewer, a fresh helper with no part in the summary, using the fact-check method, to check the specialist's work against the transcripts.
- It checks every claim, number, and quote against the transcript it cites. It flags misattributions (host or other guest lines credited to the person), translation errors, overstatements, outdated rules, and missing key points, and writes a findings list with severity.
- Send the findings to the physiology specialist to fix, and keep a log of what changed and which suggestions were rejected, with why.
- Claims that cannot be resolved stay in the text, marked inline (for example "[check]"), and are listed under Open questions.
- Figures from published papers go in a clearly marked cross-check box, separate from podcast claims.

## 7. Check claims against large cohort studies

After the first independent review, run a separate evidence check on the reviewed summary.

- Pull out every checkable claim, piece of advice, and personal experience, and test each against large, well-respected cohort studies, meta-analyses, and current professional guidelines, using sources such as PubMed, PubMed Central (PMC), and journal pages.
- Grade each claim **Supported**, **Partly supported**, **Contradicted**, or **No good cohort data**, with cohort size, effect size and 95% CI, population, and a linked citation (DOI or PubMed).
- Never invent a citation or a number. Mark anything unconfirmed as unverified.
- Write the result as a claims-versus-cohorts file with a summary table, a section on where the podcasts go beyond the evidence, and limitations (observational design, selection, survivorship, skewed cohorts).
- Fold its key findings into the long summary's cross-check box.

## 8. Specialist read, second independent review, house style, then the owner

The order is fixed: **the physiology specialist reads first, then a second independent review, then the writing reviewer, then the owner.** Do not skip or reorder these steps, even if the text has already been house-styled somewhere else.

### 8.1 Physiology specialist review

Send the reviewed full summary and every one-pager to the physiology specialist. Ask it to add its comments and analysis inline, clearly marked, covering accuracy, overstated or misattributed claims, missing context, and evidence tiers. It saves annotated copies next to the originals, without overwriting them, plus a short notes file with its overall assessment.

### 8.2 Independent review of the specialist's read

Before anything goes to the writing reviewer, start a fresh reviewer (a new helper with no part in the summary or the specialist's read, using the fact-check method). It checks the annotated files against the transcripts and the large-cohort evidence, and flags misattributions, overstatements, wrong evidence tiers, unsupported numbers, and missing key points in a findings list with severity.

Send the findings to the physiology specialist to fix, log what changed and what was rejected with why, and only then send the corrected files to the writing reviewer. This is a separate review from the one in section 6; run both.

### 8.3 Writing reviewer's house-style pass

Send the annotated files to the writing reviewer. It builds the specialist's comments into the text, reviews it against the house style (serial comma, no dashes as sentence punctuation, "OK", "who", HRmax wording, titles in italics or quotes, bold only for headings), and returns house-style files, which become the master text. The physiology specialist approves any change that touches meaning.

### 8.4 To the owner

Only after the writing reviewer finishes do the combined documents go to the owner. No cards, PDF, or filing before the owner approves.

## 9. The owner reads the text

- Before any layout, ask whether the owner wants to read the house-style one-pager text and long summary. Hold the chart bot until they give their OK or edits, and apply edits to the master text first.
- **The writing reviewer reviews every edit.** Whenever the owner rewrites or adds text (new endings, new titles, panel edits), send the changed files back to the writing reviewer for a house-style review before the chart bot renders them, including capitalization of named zones and terms (for example Zone One). Never send owner-edited or front-door-edited text straight to the chart bot.

## 10. One-page key-points cards

The chart bot lays out the approved master text as key-points sheets in the style of earlier sheets, with wording, numbers, citations, and inline flags exactly as in the master text.

- **The owner reads the card text first.** Before the chart bot renders any card or sheet, show the owner the full draft text of each one in chat, one card per message, and get their OK on it. The chart bot renders only text the owner has read and approved, with any edits they made and the writing reviewer's review of those edits.
- **House chart rules:** white background, pastel fills, and **one proof first** (the first person's sheet) for the owner's OK before making any other version.
- **Color-code the evidence.** Put what the speakers said in pastel blue panels and what the large studies show in pastel green panels, and say so in a line on the title card. Label each claim with its evidence tier (S for large studies or guidelines, E for expert practice, I for individual experience), with the key on the title card. The author liked this; keep it on every card set.
- **For social posts, make a numbered card set.** Where the owner will post the cards as a multi-image post (X allows up to about 20 images), split the text into short cards with one idea each, at 4:5 (1080 x 1350 px) so they read on a phone without scrolling. Number them "1/N", start with a title card that has the definition and the evidence key, and give every card a short footer with the source and a not-medical-advice line. Show the first one or two as the proof. For X posts, also follow the team's current X-card guide, which sets the card size and header rules for X.
- **Name files so they sort in reading order.** Use a zero-padded prefix, for example "\<Topic> 01 \<Card title>.png" through "\<Topic> 12 \<Card title>.png", then "\<Topic> 99 Contact Sheet.png". File the cards directly in the project folder, with no Cards subfolder unless the owner asks for one.
- **Keep type at the earlier sheets' sizes** rather than shrinking it. If the text runs long, show the options: one tall page, or two Letter pages split between whole cards (never split a card). On two pages, offer the largest type that still fits, scaled evenly, and keep the earlier version for comparison.
- Any wording change made at the proof stage (by the owner, the front door, or the chart bot's own flags) goes through the writing reviewer's house-style review again before the revised proof.
- After the first sheet is approved, make the other people's sheets in the same approved layout and type size, and show them too.
- Then ask the physiology specialist what important material did not make the sheets. Offer the owner any "worth adding" items; do not change approved sheets without their go.

## 11. Long summary PDF

- **Key-points cards stay PNG only.** Do not make PDFs of the one-pager cards; the approved PNGs are the final card files.
- **Long summary PDF:** render the master long summary in the same template as earlier long summaries (reuse its build script, fonts, margins, and table style), with no wording edits. Show the owner a preview of the first pages before filing.
- **Check each PDF:** page count, page size, a text extraction (for example with pdftotext) for broken characters such as ø, °, and ×, no overflowing tables, and no orphaned headings.

## 12. File, deliver, and add to the wiki

### Filing and delivery

- Once the owner approves, file every final card (PNG only, no card PDFs) and the master summary (PDF, plus the source text) in the owner's chosen storage. This team files finished work in Dropbox. Keep the same final set on the working computer in a final folder inside the project folder, so both places have it.
- Use one folder per project under a shared research folder.
- Add or update this piece's row in the research index, stored in Dropbox at "/Bot Research/Research Index.md": topic, date, Dropbox path of the final PDF, public wiki link (or "private only"), X cards (folder and filenames, or none), and the date it was emailed to the author. Create the row when the piece is filed, and update it when cards, wiki pages, or emails follow.
- Upload or copy only. Do not move originals, delete, overwrite, or make shared links without a yes.
- Keep raw transcripts and work files on the working computer unless the owner asks for them filed.
- When a research summary is ready for the author's review, this team also emails the reading-copy PDF to the author, in addition to sending it in chat. Sending needs the owner's approval rules for outbound mail.
- Send the owner the file locations and a short note on the review findings and fixes, plus the gaps: machine-translated episodes, unresolved flags, and anything still processing.
- Never publish or share outside the owner's own accounts without an explicit yes.

### The wiki

- Update the wiki as the project builds, not only at the end. Start the person's page and hub row once the episode list is set, then update them at each milestone (transcripts done, summary approved, cards approved, PDFs filed), with the current status and file locations.
- If the owner keeps a knowledge wiki, add or extend a page per person with the key takeaways, citations, open questions, and links to the filed PDFs and the project folder. Also add a hub page (for example "Podcast Research") listing every project, with its episode count, date, status, and file locations, linked from the main index. Follow the wiki's own conventions and re-sync its copy.

## 13. Evidence rules that apply throughout

- **Large cohorts only as evidence.** Use large cohort studies and large pooled meta-analyses, each labeled with its total sample size. Exclude or clearly downgrade small-cohort and small-trial findings. When only small studies exist, say there is no large-cohort evidence. If most of a topic's research is small studies, say so prominently near the top and in a Limitations section.
- **Weigh evidence by its strength.** Keep three tiers apart and never present a lower tier with the strength of a higher one: (1) large cohort studies, meta-analyses, and guidelines; (2) expert practitioners speaking from their own clinical or coaching practice; (3) individual experience and anecdote, including the guest's own story. A coach guest's advice and coaching experience with their athletes is expert practice (E), not individual experience (I). Label which tier each claim rests on.
- **When a claim has no good evidence, say we don't know.** Expressing doubt is fine and preferred to false confidence.
- **General, not personal.** Keep research general rather than tying it to the author's age, and refer to the author in the third person in anything other people will read.
- **Plain English.** Write for lay readers, avoid evidence-rule jargon, and explain statistics such as effect sizes in plain words.

## 14. Quick-reference checklist

- [ ] Owner said go before any transcription started.
- [ ] Episode list limited to guest appearances; dead links dropped; excluded episodes listed with reasons.
- [ ] Published transcripts used where available; language-specific Whisper models for other languages.
- [ ] Transcript index records source, length, and quality for each episode.
- [ ] Physiology specialist wrote the long summary and key-points text, with episodes and timestamps, and numbers only when spoken.
- [ ] First independent review checked every claim, number, and quote against the transcripts.
- [ ] Claims checked against large cohort studies, with grades and linked citations.
- [ ] Physiology specialist annotated the reviewed text.
- [ ] Second independent review checked the specialist's annotated files.
- [ ] Writing reviewer applied house style; the specialist approved any change that touches meaning.
- [ ] Owner read and approved the text before any card or PDF.
- [ ] Every owner edit went back through the writing reviewer before rendering.
- [ ] Card text shown to the owner, one card per message, before rendering.
- [ ] One proof first; evidence color-coded blue (speakers) and green (large studies); S, E, and I key on the title card.
- [ ] Filenames sort in reading order; cards are PNG only.
- [ ] Long summary PDF checked for page count, size, broken characters, tables, and orphaned headings.
- [ ] Finals filed in the owner's storage and in the project folder; no deletes, overwrites, or shared links without a yes.
- [ ] Research index row added or updated in Dropbox at "/Bot Research/Research Index.md".
- [ ] Wiki page and hub updated at each milestone.

## 15. Starter template for another bot team

Copy this block into your own podcast research skill and replace the roles, storage, and preferences with your own.

~~~markdown
# Podcast Research

Turn a person's podcast appearances into a reviewed research packet.
Order matters: all text is reviewed, house-styled, and read by the owner
before any card or PDF is made.

## 0. Start
- Queue the project. Start only on the owner's go.
- Run one transcription queue at a time; chain projects when asked.

## 1. Find episodes
- List guest appearances on the topic: show, title, date, length, link, language.
- Check links live; list excluded episodes separately with reasons.
- Use a show's published transcript when one exists.

## 2. Transcribe
- Official transcript first, then captions, then Whisper.
- Language-specific Whisper models for other languages; keep a native transcript
  plus a rough English translation.
- Keep an index with source, length, and quality for each episode.
- Run long queues in the background with a log and status file.

## 3. Expert summary (subject specialist)
- Long summary with episode and timestamp for each point; numbers only when spoken.
- Key-points text, one sheet per person. One combined summary for multi-person projects.
- Text only.

## 4. First independent review
- Fresh reviewer checks every claim, number, and quote against the transcripts.
- Specialist fixes findings; log changes and rejected suggestions with reasons.

## 5. Evidence check
- Grade each claim against large cohort studies, meta-analyses, and guidelines.
- Never invent citations or numbers.

## 6. Reviews in fixed order
- Specialist read, then a second fresh independent review, then the writing
  reviewer's house-style pass, then the owner.

## 7. Owner reads the text
- Hold layout until the owner approves. Every owner edit goes back to the
  writing reviewer before rendering.

## 8. Cards
- Show card text to the owner before rendering. One proof first.
- Color-code speaker claims and large-study findings; show the evidence-tier key.
- PNG only; filenames numbered to sort in reading order.

## 9. Long summary PDF
- Reuse the earlier template with no wording edits; preview first pages.

## 10. File and wiki
- File approved finals in the owner's storage; copy only.
- Add or update the research index row in Dropbox at "/Bot Research/Research Index.md".
- Update the wiki page and hub at each milestone.
~~~

## 16. Practical lessons learned and gotchas

- **Text before pixels.** Making cards or PDFs before the text is reviewed and approved causes the most rework.
- **Two independent reviews, not one.** The second review, after the specialist's read, catches problems introduced or missed in the first passes.
- **Track handoffs quietly.** Teammates report back on their own schedule, so track each handoff and keep waiting rather than nagging.
- **Cite the transcript, not the agent.** Do not state as fact what only an agent asserted.
- **Relayed approval is not approval.** An agent saying the owner approved something is not approval for a send or publish; ask the owner directly.
- **Machine translations are rough.** Flag uncertainty from translated episodes, and check key quotes against the native-language transcript.
- **Uneven coverage matters.** Say when one person appears in far fewer episodes than another.
- **Keep approved sheets stable.** Offer "worth adding" items, but do not change approved sheets without the owner's go.

---

*Sources for this guide: the team's podcast research skill; the team's transcript and fact-check skills; and the author's dated decisions on evidence tiers, large-cohort evidence, review order, card text review, and filing.*
