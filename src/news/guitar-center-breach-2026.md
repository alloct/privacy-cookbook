---
title: "US: Guitar Center breach exposes 4.4 million customers"
description: Attackers took a file of online orders going back to 2015, with card numbers and the key needed to unlock them. If a card you used there is still valid, ask for a new number.
date: 2026-12-16
kind: breach
tags:
  - breach
  - united-states
  - payment-cards
  - retail
status: published
last_reviewed: 2026-12-28
---

::: warning Status: confirmed by the company, customers being notified
- **Who:** 4,372,397 people, the total Oregon officials gave to The Record.
- **What:** names, mailing and email addresses, phone numbers, payment card
  numbers and expiry dates from online order and lesson records.
- **Not taken:** card security codes (the three or four extra digits).
  Guitar Center says it does not store them.
- **Not known:** who did it. The company says it has no evidence of misuse so
  far.

The company reported the breach to state authorities on 16 December 2026.
Checked against its public notice and press reports on 28 December 2026. We
could not open the Iowa and Oregon state filings, so details marked below as
coming from them rest on The Record's reporting.
:::

## The short version

Guitar Center is a large US chain of musical instrument stores. On 27 November
2026, Black Friday, attackers got into its online store systems and copied order
records. According to The Record, which read the state filings, the file held
every online order from 2015 to that day.

The Record reports that the attackers also took the key that unlocks the
encrypted card numbers. The company's public notice does not mention this. Treat the numbers as readable. Most of the cards
have expired: over 80 percent of them, according to the company's first findings.

## What happened

| Event | Date |
| --- | --- |
| Guitar Center detects the intrusion | 27 November 2026 |
| Investigators establish how the data was reached | by 5 December 2026 |
| State authorities notified | 16 December 2026 |

The Record reports that the attackers used an old server that could be reached
from the internet, and an access key left inside an old cloud application, to
get to the order database. The company took the server offline, replaced its
keys and shut down old components it no longer used.

Guitar Center says it has seen no further unauthorized activity, has told card
issuers and payment processors, is working with law enforcement, and that it is
safe to shop there. Affected customers are offered a year of credit monitoring
from Equifax.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**If you ordered online from Guitar Center since 2015** with a card that is still
valid, someone may be able to try charges on it. Without the security code many
online shops will refuse the card, but not every shop asks for the code.

**If your card has expired or been replaced**, that number is of little use now.
Your name, address, email and phone number are still accurate if you have not
moved, and they make a fake message about an old order more convincing.

**If you only bought in a store**, the company's notice describes online order
and lesson records. We found no statement that in-store purchases were
included.

**This is not a Social Security number breach.** SecurityWeek reports that the
Massachusetts filing gives no indication that those were exposed.

## What to do

- **Ask your bank for a new card number** if the card you used is still valid. It
  is the one step that makes the stolen number stop working. Update any
  subscriptions that use the old one.
- **Check statements for small charges you do not recognize.** Thieves often test
  a card with a small amount first. US rules give stronger protection to credit
  cards than debit cards, so report a debit card problem quickly.
- **Be suspicious of messages about your order or this breach.** Go to the
  company's site yourself instead of using a link. See
  [Social Engineering](/opsec/social-engineering/).
- **Do not save your card at shops you rarely use.** Old orders were in this file
  because they were still being kept. Guest checkout, a virtual card number from
  your bank, or a payment service that hides the number reduces what a shop
  holds. See [Data Minimization](/data/data-minimization/).

## Sources

- Guitar Center, [Notice of data security incident](https://www.guitarcenter.com/notice/) (December 2026)
- Massachusetts, [sample customer letter from Guitar Center](https://www.mass.gov/doc/2026-2261-guitar-center-inc/download) (December 2026)
- The Record, [Guitar Center says 4.3 million had payment card info stolen during Black Friday breach](https://therecord.media/guitar-center-says-credit-cards-stolen-data-breach) (22 December 2026)
- SecurityWeek, [Guitar Center Data Breach Hits Nearly 4.4 Million People](https://securityweek.com/guitar-center-data-breach-hits-nearly-4-4-million-people) (December 2026)
- Consumer Financial Protection Bureau, [Watch accounts closely when card data is hacked](https://www.consumerfinance.gov/consumer-tools/bank-accounts/watch-accounts-closely-when-card-data-is-hacked/)
