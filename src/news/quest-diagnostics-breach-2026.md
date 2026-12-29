---
title: "US: Quest Diagnostics breach exposes 2.45 million patients"
description: Someone got into a system that doctors use to order lab tests from Quest and reached names, Social Security numbers, diagnosis codes and test results. Letters are going out now.
date: 2026-12-18
kind: breach
tags:
  - breach
  - united-states
  - health-data
  - identity-theft
status: published
last_reviewed: 2026-12-28
---

::: warning Status: confirmed by the company, letters being mailed
- **Who:** about 2.45 million people, according to a filing Quest made with the
  US Securities and Exchange Commission (SEC) on 18 December 2026.
- **What:** depending on the person, name, contact details, gender, date of
  birth, Social Security number, tests ordered, diagnosis codes, results, and
  health insurance plan name and member number.
- **Not involved, according to Quest:** card and bank details and driver's
  license numbers.
- **Not known:** who did it and how they got in. Quest has not said.

Checked against Quest's notice and its SEC filings on 28 December 2026.
:::

## The short version

Quest Diagnostics runs medical labs across the United States. Doctors' offices
and other clients use its Quanum Lab Services Manager system to order tests and
read results. Someone had access to patient information in that system from 12
to 21 October 2026.

Quest reported the intrusion in October without saying how many people were
involved. On 18 December it gave the number, about 2.45 million, and began
notifying them by mail. You may be one of them without ever having dealt with
Quest yourself, if your doctor sent your test there.

## What happened

| Event | Date |
| --- | --- |
| Patient information accessible to the intruder | 12 to 21 October 2026 |
| Quest finds the unauthorized access | 21 October 2026 |
| First SEC filing, scope still under investigation | 22 October 2026 |
| System restored | by 23 October 2026 |
| Second SEC filing gives the number of people | 18 December 2026 |

Quest says it has "no evidence or indication" that the information is still in
unauthorized hands or has been misused. That describes what the company has
found so far. It cannot rule out a copy that nobody has seen.

Quest told federal law enforcement and brought in outside security experts. It
says the incident did not materially disrupt its operations. Patients have filed
lawsuits, which have not been decided.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**If you had lab work in the US**, you could be affected even if you never
created an account with Quest. A letter is the way Quest is telling people,
so an old mailing address on file means you could miss it.

**If your Social Security number was included**, the main risk is someone
opening credit or claiming benefits as you. That risk does not expire.

**If your test results or diagnosis codes were included**, no freeze or new
password takes them back. The practical risks are medical identity theft,
where someone gets care or bills an insurer in your name, and scam calls
that sound real because the caller knows about a test you had.

**If you live outside the US and have not been tested there**, this is unlikely
to involve you.

## What to do

- **Check whether you are affected.** Look out for the letter. If you have moved
  or are unsure, call the number on
  [Quest's notice](https://www.questdiagnostics.com/links/quanum-notice):
  (844) 971-8703, weekdays, 8:00 a.m. to 5:30 p.m. Central Time.
- **Freeze your credit at all three US bureaus.** It is free and it blocks most
  new credit accounts in your name. Do this whether or not you take the
  free monitoring, which only tells you after something happens.
  [Check What's Been Exposed](/accounts/check-exposure/) covers how.
- **Decide on the free monitoring.** Quest is offering identity monitoring
  through Kroll. The tradeoff is giving another company your details.
- **Read statements from your health insurer.** Look for visits, tests or
  prescriptions that were not yours, and report them to the insurer and the
  provider. The Federal Trade Commission explains how to correct your medical
  records.
- **Do not trust a caller because they know about your test.** Hang up and call
  your doctor or insurer on a number you already have. See
  [Social Engineering](/opsec/social-engineering/).

## Sources

- Quest Diagnostics, [Notice of Quanum LSM data breach](https://www.questdiagnostics.com/links/quanum-notice) (18 December 2026)
- Quest Diagnostics, [Form 8-K filed with the SEC](https://www.sec.gov/Archives/edgar/data/1022079/000094787126001111/ss7181133_8k.htm) (18 December 2026)
- Quest Diagnostics, [first Form 8-K on the incident](https://www.sec.gov/Archives/edgar/data/0001022079/000094787126000941/ss6979200_8k.htm) (22 October 2026)
- BleepingComputer, [Quest Diagnostics breach exposes health data of 2.45 million patients](https://www.bleepingcomputer.com/news/security/quest-diagnostics-breach-exposes-health-data-of-245-million-patients/) (18 December 2026)
- PPC Land, [Quest Diagnostics had an intruder for nine days](https://ppc.land/quest-diagnostics-had-an-intruder-for-nine-days-now-come-2-45-million-letters/) (December 2026), for the lawsuits
- Federal Trade Commission, [What To Know About Medical Identity Theft](https://consumer.ftc.gov/articles/what-know-about-medical-identity-theft)
