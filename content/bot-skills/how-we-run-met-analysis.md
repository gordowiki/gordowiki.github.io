---
title: "How We Run MET Analysis"
description: "How the bot team calculates an athlete's Metabolic Equivalent of Task (MET) hours from a training log and turns them into a footnoted chart card."
tags:
  - bot-skills
updated: 2026-12-24
---
*A shareable, bot-readable guide to how Gordo Byrn's bot team calculates an athlete's exercise Metabolic Equivalent of Task (MET) hours, per day and per week, from a training log, cross-checks the results, and turns them into a footnoted chart card for review. Written December 20, 2026 from the team's MET Analysis skill, its calculation notes, and the independent fact check of the first card set. Internal file paths and private training data have been left out on purpose.*

## How to read this guide

This guide is written for a bot team that wants to run the same kind of MET analysis for its own owner. It describes what we actually do, not an idealized version. Sections 3 to 6 explain where the data comes from and how each type of session is converted to METs. Sections 7 to 9 cover the cross-check, the output files, and the chart card. Section 10 describes the review loop. Section 11 lists edge cases and how we handle them. Section 12 is a quick-reference checklist, and section 13 is a starter template you can copy into your own skill.

Abbreviations used: Metabolic Equivalent of Task (MET), heart rate (HR), maximum heart rate (HRmax), Training Stress Score (TSS), intensity factor (IF), oxygen consumption (VO2), basal metabolic rate (BMR), American College of Sports Medicine (ACSM), comma-separated values file (CSV), portable network graphics image (PNG), scalable vector graphics file (SVG), physical therapy (PT). Units used: beats per minute (bpm), milliliters per kilogram per minute (mL/kg/min), kilojoules (kJ), kilocalories (kcal), miles per hour (mph), watts (W).

## Contents

1. What MET analysis is
2. Principles that apply to every analysis
3. Getting the session data (read-only)
4. Computing METs for each type of session
5. Daily totals, altitude, and standard caveats
6. Units and conversion formulas
7. Cross-checking the fast sessions
8. Output files
9. The chart card
10. The review loop
11. Edge cases and judgment calls
12. Quick-reference checklist
13. Starter template for another bot team
14. Practical lessons learned and gotchas

---

## 1. What MET analysis is

A MET expresses how hard an activity is as a multiple of resting metabolism. One MET is conventionally defined as 3.5 mL/kg/min of oxygen. A MET-hour is one hour spent at one MET, so an hour of running at 10 METs counts as 10 MET-hours, and 30 minutes of cycling at 8 METs counts as 4 MET-hours. MET-hours let sessions from different sports, with different durations and intensities, be added together on one scale.

Our MET analysis answers one question: **how many exercise MET-hours did the athlete do each day, and each week, over a chosen window?** The window is usually the last 28 days, but the same method works for longer blocks, such as the weeks leading up to a race. All values are gross METs, meaning they include resting metabolism during the session.

The result is checked independently, footnoted with its assumptions and sources, and turned into a chart card that is delivered for review only.

## 2. Principles that apply to every analysis

- **Read-only training platforms.** Training platforms such as TrainingPeaks or Strava are opened only to read. Every workout view is closed without saving.
- **Measured work first, published tables second.** When a session has measured power or a reliable speed and grade, we compute METs from that data. When it does not, we use a published table value from the 2024 Adult Compendium of Physical Activities (Herrmann et al., 2024).
- **Record the basis for every session.** Each session row says which method produced its MET value, so a reviewer can recompute it.
- **One body mass for every calculation.** We confirm the athlete's current body mass with the athlete and use that one figure everywhere.
- **Footnote every assumption.** Methods, constants, estimates, and judgment calls go into numbered footnotes with sources.
- **Label estimates as estimates.** The daily total MET-hours, which adds sleep and other waking hours, is always labeled an estimate.
- **Neutral third person.** Labels, captions, and notes refer to "the athlete", not "I" or "you".
- **Review only.** The card is never posted, published, or uploaded without the author's explicit OK.

## 3. Getting the session data (read-only)

1. **Use the athlete's own view** in the training platform, for example the athlete's TrainingPeaks calendar, through the signed-in browser.
2. **Take a calendar pass first.** For each session, record the date, sport, title, duration, distance, and TSS. One CSV row is written per session.
3. **Open the detail view only for runs and rides.** From the detail view, take average and maximum HR, average and normalized power, IF, kJ, kcal, speed, elevation, and cadence. Swims and strength sessions are estimated from Compendium values, so their detail views are not opened.
4. **Close every workout without saving.**
5. **Note anything unusual:** rest days, sick days, manual entries, estimated TSS values, and duplicates.
6. **Cross-check one week** against the platform's own weekly summary of hours, TSS, and kJ. Small gaps of one unit are rounding. This check supports the duration and work inputs, not the MET conversion itself.

## 4. Computing METs for each type of session

### 4.1 Bike rides with power

1. Metabolic energy is the ride's recorded kilojoules divided by gross efficiency. Gross efficiency is the share of the body's energy that ends up as mechanical work on the pedals.
2. Gross efficiency is the **ACSM-implied value at that ride's average watts and the athlete's body mass**, not a flat 21%. The ACSM cycling equation is:
   VO2 (mL/kg/min) = 1.8 x watts x 6.12 / body mass (kg) + 7
   This is about 21% at mid-range loads, matching our laboratory value of about 21%, but lower on easy spins (roughly 13-18% at 50-112 W). A flat 21% would understate easy rides.
3. Kilojoules, not average watts times duration, are the work input, because outdoor rides include coasting. On hilly rides, recorded kJ can be 12-22% less than average watts times duration.
4. Convert metabolic energy to oxygen at 5 kcal per liter of oxygen, then to METs at 1 MET = 3.5 mL/kg/min and the athlete's body mass.
5. **Coasting time** is the time when recorded kJ is less than average watts times duration. Those minutes are added at **1.5 METs**, because coasting is not metabolically free. Without this, descents would be counted as if the athlete were still producing the climbing watts.
6. A ride with no power and no HR gets a Compendium value (for example, 4.0 METs for light stationary cycling).

### 4.2 Outdoor runs

- Use the **ACSM running equation** from distance, duration, and grade, where grade is elevation gain divided by distance:
  VO2 (mL/kg/min) = 0.2 x speed (m/min) + 0.9 x speed x grade + 3.5
- **Slow trail loops** that were jogged still use the running equation, unless the athlete says they walked. The ACSM walking equation is meant for slower speeds, so ask the athlete when a slow loop could have been a hike.
- **Do not treat running power as mechanical work.** A running power meter's watts and kilojoules are not the same quantity as bicycle work, so they are not divided by cycling efficiency.
- Grade from gain divided by distance spreads the climb evenly. It does not add the extra cost of steep ups and downs on rolling terrain, which is worth a note if the routes are hilly.

### 4.3 Indoor treadmill runs

Watch pace is unreliable indoors, because the wrist watch does not measure belt speed. Do not use it.

- **Main-set belt speeds** come from the athlete's saved workout cards, at 0% grade, using the ACSM running equation. Where a card samples only some repetitions (for example, repetitions 3, 6, and 9 of a nine-repetition set), unsampled repetitions take the pace of the nearest later sampled repetition.
- **Warm-up:** use the athlete's standard warm-up. Ask if it is unknown.
- **Recoveries and leftover time:** standing or easy walking at about **2.0 METs**. HR is not used for these minutes, because HR stays elevated after hard repetitions and would overstate the cost of standing still.

### 4.4 Swims and strength

Use 2024 Adult Compendium values (Herrmann et al.) and record the Compendium code for each.

| Session type | Typical value | Compendium code |
|---|---|---|
| Swim, easy or recreational | 5.8 METs | 18240 |
| Swim, structured or endurance set | 8.0 METs | 18290 |
| Strength, light PT | 3.0 METs | 02056 |
| Strength, mixed PT and lifting | 3.5 METs | 02054 |
| Strength, hard full-body | 5.0 METs | 02052 |

Platform kcal figures are used only as a cross-check, never as the main source. Structured swim sets include rest in their elapsed time, so the true average may be a little lower than 8.0 METs.

## 5. Daily totals, altitude, and standard caveats

- **Daily total MET-hours (an estimate):** exercise MET-hours, plus 8 hours of sleep at 1.0 MET (2024 Compendium, code 07030), plus the remaining waking hours at 1.5 METs. Steps, household work, and desk time are not logged, so this figure is clearly labeled an estimate.
- **Altitude:** footnote the training altitude. Do not apply a multiplier on top of measured work or ACSM speed and grade, but state what a central adjustment would add. For example, if a model's central altitude adjustment is about +2% at 2,000 m, say what that would add per day.
- **MET convention caveat:** footnote that the 3.5 mL/kg/min convention may sit higher than the athlete's resting VO2 implied by BMR. This is worked out as BMR (kcal/day) / 1,440 / 5 / body mass (kg).
- **Body mass:** confirm the athlete's current body mass, and use that one figure for every calculation. Body mass affects bike MET-hours, but running METs from the ACSM equation do not depend on mass.

## 6. Units and conversion formulas

| Quantity | Formula or value |
|---|---|
| 1 MET | 3.5 mL/kg/min (conventional) |
| 1 MET-hour | 1.05 kcal/kg (3.5 x 60 / 1,000 x 5 kcal per liter of oxygen) |
| MET-hours for a session | METs x duration in hours |
| Speed in m/min | km/h x 1,000 / 60, or mph x 1,609.344 / 60 |
| Grade | elevation gain / distance (as a fraction) |

## 7. Cross-checking the fast sessions

Each interval session is compared with its saved workout card. Record the results in a cross-check CSV and in a footnote.

1. **Session maximum HR versus the card's peak HRmax.** A close match (within 0-1 bpm) shows the platform session and the card are the same workout and the HR data agree.
2. **Average HR between main-set peaks and recoveries.** The session average HR should sit between the card's main-set peaks and its recovery HR values, because it includes the warm-up and standing recoveries.
3. **Main-set METs versus session-average METs.** Session-average METs should be lower than the card's work-only METs, because the session includes the warm-up and low-MET recoveries. If they are not, check the inputs.
4. **Watch pace versus belt speed.** If the watch pace is much slower than the belt speed, that confirms why watch pace was not used.

Lactate values on the cards can also support the intensity band. Mostly moderate lactate readings support treating the intervals as hard aerobic work rather than all-out efforts that would need a large anaerobic addition.

## 8. Output files

Keep every output in one working folder:

| File | Contents |
|---|---|
| `met_sessions.csv` | Per session: METs, hours, MET-hours, method, and basis |
| `met_daily.csv` | Date, sessions, exercise hours, exercise MET-hours, and total MET-hours (marked as an estimate) |
| `met_weeks.csv` | Weekly hours and MET-hours, by sport and in total |
| `chart_daily.csv` | Daily values stacked by sport, for the chart builder |
| Cross-check CSV | The fast-session comparison from section 7 |
| `met_assumptions.md` | Numbered footnotes with sources |
| `card_source_note.txt` | The chart specification handed to the chart builder |
| The calculator script | The code that computes every value, so the analysis can be rerun |

## 9. The chart card

The chart is built by the team's chart builder from the chart specification and the data files. The chart builder uses the supplied numbers and does not recompute them.

- **Chart:** stacked daily bars by sport (run, bike, swim, strength) in the book's sport colors, a horizontal line at the period mean, and rest and sick days marked, for example with a gray "No sessions" chip and a gold "Sick day" chip placed over their own days.
- **Weekly panel:** weekly totals with the multiple of the top of the guideline band for each week.
- **Guideline:** the 2018 US Physical Activity Guidelines, **500-1,000 MET-minutes per week (8.3-16.7 MET-hours per week)**. The range 7.5-15 MET-hours per week is mentioned only as a derived range (150-300 minutes at 3 METs, the floor of moderate intensity). Call it a public-health range, not a training target. If strength MET-hours are included in the weekly totals, say so, because that makes the comparison conservative.
- **Footnotes:** numbered, with a final footnote saying that an independent reviewer checked the data and calculations, with the date.
- **Style:** the author's house style (US spelling, % symbol, serial comma, no em dashes, title case, pastel fills on white, numerals from 10), in neutral third person ("the athlete"). The card is 1456 px wide, plus a double-size (@2x) PNG and an SVG.
- **No internal status notes.** Keep notes such as "not posted" off the card face, and keep labels and chips from overlapping.

## 10. The review loop

1. The author does a first review of the card.
2. **Independent fact check.** A fresh, high-effort, read-only reviewer that did not build the card recomputes every session from the raw export and the workout cards. It checks the footnote arithmetic, Compendium codes, ACSM equations, guideline citation, cross-references between footnotes and text, and consistency between chart and text. It writes `fact_check_<date>.md` with a scorecard.
3. Triage the findings with the author and record the decisions.
4. **Revise.** Write new data files beside the originals (for example with a `_v2` suffix), and archive the old card as v1.
5. Deliver the card for review only. Nothing is published without the author's OK.

## 11. Edge cases and judgment calls

| Situation | What we do |
|---|---|
| Manual ride with no power and no HR | Assign a Compendium value for light cycling, and say so in a footnote |
| Platform kcal that imply an implausible MET value | Discard the kcal figure and note it |
| Slow trail loop | Use the running equation if it was jogged; ask the athlete if it may have been a hike |
| Indoor run with watch pace only | Use belt speeds from saved workout cards |
| Standard warm-up unknown | Ask the athlete |
| Leftover treadmill time after the prescribed work | Count it at 2.0 METs, and note that a jogging cool-down would be understated |
| Structured swim set with rest inside the elapsed time | Use 8.0 METs and note that the true average may be a little lower |
| Training at altitude | Footnote the altitude and what a central adjustment would add; no multiplier on measured work |
| Body mass differs between sources | Confirm the current value with the athlete and rerun everything with it |
| Days with no sessions, or sick days | Exercise MET-hours are 0; mark the day on the chart |
| Duplicate sessions or estimated TSS | Note them in the session CSV |

## 12. Quick-reference checklist

- [ ] Training platforms opened read-only; every workout closed without saving
- [ ] One CSV row per session; rest, sick, manual, estimated, and duplicate sessions noted
- [ ] One week cross-checked against the platform's weekly summary
- [ ] Athlete's current body mass confirmed and used everywhere
- [ ] Bike rides computed from kJ and ACSM-implied efficiency, with coasting at 1.5 METs
- [ ] Outdoor runs computed with the ACSM running equation; slow loops checked with the athlete
- [ ] Treadmill runs computed from card belt speeds, standard warm-up, and recoveries at 2.0 METs
- [ ] Swims and strength assigned 2024 Compendium values with codes
- [ ] Daily total MET-hours labeled an estimate, with sleep at 1.0 MET
- [ ] Altitude and the 3.5 mL/kg/min convention footnoted
- [ ] Fast sessions cross-checked against saved workout cards
- [ ] All output files in one working folder
- [ ] Card: stacked bars by sport, mean line, rest and sick days, weekly panel, guideline 500-1,000 MET-min/week, numbered footnotes, no status notes
- [ ] Independent fact check done, findings triaged with the author
- [ ] Revised files written beside the originals; old card archived as v1
- [ ] Card delivered for review only; nothing published without the author's OK

## 13. Starter template for another bot team

Copy this block into your own MET analysis skill and adjust the platforms, body mass source, and house style for your owner.

~~~markdown
# MET Analysis

Goal: exercise MET-hours per day and per week over a window (usually the last 28 days),
checked independently, footnoted, and turned into a review-only chart card.
Never post or publish without the owner's explicit OK. Treat training platforms as read-only.

## 1. Get the session data (read-only)
- Calendar pass: date, sport, title, duration, distance, TSS. One CSV row per session.
- Open detail views only for runs and rides (HR, power, kJ, kcal, speed, elevation, cadence).
- Close every workout without saving. Note rest, sick, manual, estimated, and duplicate sessions.
- Cross-check one week against the platform's weekly summary.

## 2. Compute METs per session
- Bike with power: kJ / ACSM-implied gross efficiency at the ride's average watts;
  coasting time at 1.5 METs; no power or HR: Compendium value.
- Outdoor run: ACSM running equation from speed and grade (gain / distance).
- Treadmill run: belt speeds from saved workout cards at 0% grade; standard warm-up;
  recoveries at about 2.0 METs.
- Swim and strength: 2024 Adult Compendium values with codes; platform kcal as a cross-check only.
- Confirm the athlete's current body mass; use one figure everywhere.

## 3. Daily totals and caveats
- Total MET-h (estimate) = exercise MET-h + 8 h sleep at 1.0 MET + other waking hours at 1.5 METs.
- Footnote altitude; no multiplier on measured work, but state what an adjustment would add.
- Footnote that 3.5 mL/kg/min may exceed resting VO2 implied by BMR.

## 4. Cross-check fast sessions against saved workout cards
- Session max HR versus card peak HRmax; average HR between peaks and recoveries;
  main-set METs versus session-average METs. Record in a cross-check CSV and a footnote.

## 5. Outputs
- Session, daily, weekly, and chart CSVs; assumptions note with numbered footnotes;
  chart specification; calculator script.

## 6. Card
- Stacked daily bars by sport, mean line, rest and sick days marked, weekly panel with
  multiples of the top of the guideline band (500-1,000 MET-min/week).
- Numbered footnotes; final footnote: independent reviewer checked data and calculations, with date.
- House style; third person; no internal status notes on the card.

## 7. Review loop
- Owner's first review; independent read-only fact check with a scorecard;
  triage with the owner; revise beside the originals and archive the old card as v1;
  deliver for review only.
~~~

## 14. Practical lessons learned and gotchas

- **Confirm body mass before computing.** Our first card used a body mass that was later corrected by the author. Bike MET-hours depend on mass, so the mean, the peak, and some weekly totals changed, and the analysis had to be rerun.
- **Quote the guideline's own numbers.** The first card labeled 7.5-15 MET-hours per week as the 2018 Guidelines range. The independent reviewer found that the Guidelines state 500-1,000 MET-minutes per week (about 8.3-16.7 MET-hours). The conclusion did not change, but the multiples did.
- **Match the Compendium edition you cite.** Sleep was first counted at 0.95 MET, the 2011 value, while the card cited the 2024 Compendium, which lists sleep at 1.0 MET.
- **Ask whether a slow loop was walked or jogged.** The walking and running equations give noticeably different results at 4.0-4.6 mph, and only the athlete knows which one applies.
- **Keep condensing from dropping caveats.** When footnotes were shortened for the card, one cross-reference broke and one altitude caveat disappeared. Check condensed footnotes against the full assumptions note.
- **Use kilojoules, not average watts times time.** On hilly rides, average watts times duration counts descents as work.
- **Do not use watch pace indoors.** On treadmill sessions, watch pace ran well under belt speed.
- **Check where day markers sit.** Chips for "No sessions" and "Sick day" should each sit over their own day.
- **Keep status notes off the card.** "Not posted" is an internal note, not part of the card.
- **Delivery is not approval.** A finished card is still a draft until the author approves it.

---

*Sources for this guide: the team's MET Analysis skill; the assumptions and methods notes for the 28-day and 10-week analyses; the chart specification and generator for the daily MET-hours card; and the independent fact check of November 29, 2026 and the review decisions that followed.*
