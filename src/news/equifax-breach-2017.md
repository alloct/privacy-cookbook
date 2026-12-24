---
title: "Equifax breach exposes 147 million people"
description: In 2017 attackers took names, birth dates and Social Security numbers from a credit bureau most victims never chose to deal with. Those details do not expire, so the fix is still worth doing.
date: 2017-09-07
kind: breach
tags:
  - breach
  - united-states
  - canada
  - identity-theft
status: published
last_reviewed: 2026-12-24
---

::: note Status: confirmed, settled, and still relevant
An older story, written up in December 2026 with what has happened since.

- **What was taken:** names and dates of birth of at least 147 million people,
  145.5 million Social Security numbers, and 209,000 payment card numbers with
  expiry dates. About 19,000 Canadians were also affected.
- **Settlement:** in July 2019 Equifax agreed to pay at least $575 million,
  and up to $700 million, to US federal and state authorities and consumers.
- **Attribution:** in February 2020 the US charged four members of China's
  military. These are allegations. We found no record of a trial.

Checked against the US Federal Trade Commission and the Office of the Privacy
Commissioner of Canada on 24 December 2026.
:::

## The short version

Equifax is a credit bureau. It collects financial histories from lenders, so
most of the people in its files never signed up with it and could not leave.

In 2017 it failed to install a security update it had been warned about.
Attackers got in and stayed for about 77 days. The stolen details, such as
birth dates and Social Security numbers, are ones you cannot change the way
you change a password.

## What happened

| Event | Date |
| --- | --- |
| Equifax is told of a critical software flaw and orders a fix within 48 hours | March 2017 |
| Attackers get in through a system that was never fixed | 13 May 2017 |
| Equifax detects them, after renewing an expired certificate | 29 July 2017 |
| Public announcement | 7 September 2017 |
| Canada's Privacy Commissioner reports its findings | 9 April 2019 |
| US settlement announced | 22 July 2019 |

The Federal Trade Commission (FTC) said nobody checked that the update had
been installed. Once inside, the attackers found administrator passwords stored
in plain text in an unsecured file.

Canada's Privacy Commissioner found that Equifax had weak safeguards, had kept
Canadians' data longer than its own policy allowed, and had not offered
Canadian victims a credit freeze. Equifax Canada signed an agreement to fix most
of the problems and extended free credit monitoring to at least four years. It
argued that Canadian law on freezes was not yet in force.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**If you had a US credit file in 2017**, assume your name, birth date and
Social Security number are known to someone else. That makes it easier to open
credit in your name, and it makes any "security question" based on those
details worthless.

**If you are in Canada**, far fewer people were affected, but most of them had
their social insurance number exposed.

**If your concern is a government rather than a thief**, note that the US
blames a foreign military. The FBI's account of the charges does not say that the
data has been used for fraud.

## What to do

- **Freeze your credit if your country offers it.** In the US it is free at
  Equifax, Experian and TransUnion, does not affect your score, and stops new
  credit accounts being opened until you lift it. You have to ask each bureau
  separately. [Check What's Been Exposed](/accounts/check-exposure/) covers
  this and the options in Canada and the UK.
- **Freeze your children's credit too.** In the US a parent can do this free
  for a child under 16.
- **Stop using facts about yourself as security answers.** Use random answers
  saved in a [password manager](/accounts/password-managers/).
- **Do not trust a caller because they know your details.** See
  [Social Engineering](/opsec/social-engineering/).

## Sources

- Federal Trade Commission, [Equifax to Pay $575 Million as Part of Settlement with FTC, CFPB, and States Related to 2017 Data Breach](https://www.ftc.gov/news-events/news/press-releases/2019/07/equifax-pay-575-million-part-settlement-ftc-cfpb-states-related-2017-data-breach) (22 July 2019)
- Office of the Privacy Commissioner of Canada, [PIPEDA Findings #2019-001: Investigation into Equifax Inc. and Equifax Canada Co.](https://priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2019/pipeda-2019-001) (9 April 2019)
- FBI, [Chinese Military Hackers Charged in Equifax Breach](https://www.fbi.gov/news/stories/chinese-hackers-charged-in-equifax-breach-021020) (10 February 2020)
- Federal Trade Commission, [Credit Freezes and Fraud Alerts](https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts)
