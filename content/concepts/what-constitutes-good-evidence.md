---
title: "What Constitutes Good Evidence"
description: "Plain-English guide to our evidence rule, built by Gordo with the bot team: how big a study needs to be, why the range of likely results matters more than headcount, how studies that only show a link are labeled, and the S, E, and I tags."
tags:
  - concept
updated: 2026-12-21
---
Every research summary in this wiki grades its claims with **our evidence rule**, built by Gordo with the bot team in December 2026 ([[src-evidence-rule]]). This page explains it in plain English. The short version: we trust a result when enough people (or enough events) were studied to pin the answer down, when the range of likely results points clearly one way, and when the design can actually show cause and effect. When the evidence isn't there, we say "we don't know."

## Why study size matters: power

A study's **power** is its chance of catching a real effect if one exists. Most studies aim for 80%: if the effect is real, they would find it 8 times out of 10. Power goes up with a bigger true effect, more people (or more events, for yes/no outcomes such as injury or death), and less noisy measurements ([[src-evidence-rule]]).

Small studies cause two problems:
- **They miss real effects.** A small study that finds "no effect" hasn't shown that nothing happens; it just couldn't see it.
- **They exaggerate the effects they do find.** Only the lucky big results reach statistical significance, so small studies that report a benefit tend to overstate it. Across 93 pooled analyses, trials with fewer than 50 patients showed effects 48% larger than trials with 1,000 or more (Dechartres 2013, cited in [[src-evidence-rule]]).

That is why small studies get low weight either way.

## How many people is enough?

The rule sets a minimum size, which depends on what the study measures ([[src-evidence-rule]]):

| What is measured | About how many we need | What to count |
|---|---|---|
| A number on a scale (maximal oxygen uptake, or VO2max, power, strength, lean mass) | About 800 people to reliably catch a small effect; about 400 for a moderate one | People |
| The same people measured twice, such as before and after, or each person trying both options | About half of that (about 400 or 200) | People |
| A yes/no outcome (injury, illness, heart rhythm problem, death) | 300 or more events | Events, not people |

For yes/no outcomes the events are what count. A study of 50,000 people with only 80 heart rhythm cases tells us less than a study of 3,000 people with 400 cases.

Below these sizes a result is labeled **"small; low weight."** If a paper doesn't say how many people it studied, it is **"N not stated; low weight"** (N is the number of people); if it gives no event count, it is **"events not stated; low weight."**

These numbers replaced an older, simpler cutoff of 1,000 people, which ignored what was being measured and how big an effect mattered ([[src-evidence-rule]]).

## The range matters more than the headcount

Every result comes with a **confidence interval (CI)**: the range of effects the data still allow. Size is a quick screen; the CI is the real test.
- If the whole range sits on one side of the line that matters, we know the answer.
- If the range covers both "does nothing" and "helps a lot," the study hasn't told us much yet, however many people were in it.
- A narrow range sitting around zero is useful: it is a precise "no important effect," not a failed study.

The line that matters is the smallest change worth caring about; in sport that is the smallest worthwhile change in performance. An example with made-up numbers, where a 1% power gain is the smallest change worth caring about: +2% (range 1.5% to 2.5%) is a clear yes; +2% (range -0.5% to 4.5%) is unclear, because it fits both no effect and a big effect; +0.1% (range -0.3% to 0.5%) is a clear "no important effect" ([[src-evidence-rule]]).

For very rare events in huge groups, we look at the range of the **absolute** risk (how many people out of 1,000 are affected), not just the relative risk, because a big percentage change in a tiny risk can still be a tiny number of people.

## A link is not proof: observational studies

An observational study watches what people already do and what happens to them; it does not assign anyone to a treatment. These studies can only show a link, so we label them **"association only,"** whatever their size. Size settles how precise a result is, not whether it is biased.

Example: the large Finnish sauna study (about 2,300 men followed for about 20 years) is well run, and its main result meets the size and range tests. It still shows a link, not cause and effect. Men who were already ill may have used the sauna less, and healthier men may simply sauna more ([[src-heat-sauna-review]]).

## Pooled analyses of many small trials

A meta-analysis pools many studies into one result. Pooling can reach the size we need, but it does not remove the flaws of the trials inside it. So for every pooled result we:
- name the largest single trial, and flag it when one trial carries most of the weight;
- label a pool that reaches the size only by combining small trials as an **"adequately sized pool of small trials (largest N X)"**, where X is the size of its largest trial;
- give it **low weight** when there are signs that small studies with big effects are overrepresented (for example the effect shrinks in larger trials), or when the results vary a lot from study to study.

Example: the heat-acclimation pools in the heat and sauna review combine about 100 small studies each; the heart rate and core temperature pools also carry low weight because most of the papers had no comparison group ([[src-heat-sauna-review]]).

## S, E, and I: three kinds of evidence

Every claim in our research summaries carries a tag ([[src-evidence-rule]]; [[src-lorang-summary]]):
- **S (study):** a large study that meets the rule above, or a consensus guideline from a professional body.
- **E (expert practice):** advice from experienced coaches and clinicians, including a coach's experience with their own athletes. Valuable, but not a measured result.
- **I (individual experience):** a person's own story, including Gordo's own training and an athlete's account of their own body.

We never present I with the strength of E, or E with the strength of S. When sources disagree, large studies outrank expert practice, and expert practice outranks individual experience.

## Why small studies get low weight (from the bot team's small-study explainer)

Before the current rule, the bot team wrote a short explainer on why our research does not lean on small studies (December 12, 2026). Its main points still hold:
- Small studies have low power, so they miss real effects, and the ones that do find an effect tend to overstate it (sometimes called the winner's curse; Ioannidis 2005 and 2008; Button 2013).
- Publication bias makes this worse: small studies with exciting results get published, and small null studies often don't (Dwan 2013). So do flexible choices about which outcomes to report (Simmons 2011).
- Count the people behind the specific result, not the paper's headline total. A paper can report thousands of people while the result you care about rests on a few hundred.
- Large does not mean flawless. A big observational study can still be biased, which is why it is labeled "association only."
- "We don't know" is a legitimate answer.

The explainer used a cutoff of about 1,000 people; the current rule above replaced it on December 14, 2026 with floors that depend on the outcome and a test of the range of likely results.

## Checking stories against large studies

Podcasts and articles are full of personal experience and coaching rules of thumb. The bot team checks each checkable claim against large, well-respected studies, pooled analyses, and guidelines, and grades it as supported, partly supported, contradicted, or no good data ([[src-lorang-claims-vs-cohorts]]). For example, the check of Dan Lorang's coaching advice found no large-study evidence for his phase order or load cycles, but one large running study partly supports his warning about big jumps in load ([[src-lorang-claims-vs-cohorts]]).

## Saying "we don't know"

Much of endurance training is studied only in small groups, often of young men. When no large study exists we say "no large-cohort evidence" or "we don't know," and we say when most of a topic's research is small studies. Expressing doubt is better than false confidence.

Related: [[src-heat-sauna-review]], [[dan-lorang]], [[podcast-summaries|podcast summaries]], [[contradictions-and-gaps]].

## Companion guide: judging statistical power (Dec 2026)
- For a step-by-step guide to checking whether a study was big enough for its target effect size (minimum detectable effect, Type I and Type II error, Type M winner's curse, and Type S sign error), see [[src-statistical-power-guide]].
