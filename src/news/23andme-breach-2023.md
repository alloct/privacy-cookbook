---
title: "23andMe breach exposes almost 7 million profiles"
description: Reused passwords opened about 18,000 accounts at a DNA testing company, and a sharing feature turned that into almost 7 million profiles. The company later went bankrupt and its database was sold.
date: 2023-10-06
kind: breach
tags:
  - breach
  - genetic-data
  - passwords
  - canada
  - united-kingdom
  - united-states
status: published
last_reviewed: 2026-12-24
---

::: warning Status: breach confirmed, company sold, one settlement pending
An older story, written up in December 2026 with what has happened since.

- **Scope:** almost 7 million customers, including almost 320,000 people in
  Canada and 155,592 in the UK.
- **Penalty:** the UK fined 23andMe £2.31 million in June 2025, after a joint
  investigation with Canada.
- **Ownership:** 23andMe filed for bankruptcy in March 2025. Its assets,
  including customers' genetic data, went to the TTAM Research Institute in
  July 2025.
- **Pending:** a $6 million settlement with California, announced in October
  2026, needed a bankruptcy judge's approval. We could not confirm whether it
  has been approved.

Checked against the Canadian, UK and Californian regulators on 24 December
2026.
:::

## The short version

The attacker did not break into 23andMe's servers. They tried passwords leaked
from other sites, and more than 18,000 accounts opened.

An optional feature called DNA Relatives showed each account the profiles of
people who shared some of their DNA. Through those 18,000 accounts the attacker
could read details about almost 7 million people, most of whom had done nothing
wrong with their own passwords.

## What happened

| Event | Date |
| --- | --- |
| Password guessing begins | 29 April 2023 |
| 23andMe dismisses a claim of a large data theft as a hoax | August 2023 |
| Stolen data is offered for sale; 23andMe confirms the breach publicly | 1 to 6 October 2023 |
| Bankruptcy filing | 23 March 2025 |
| UK fine and joint Canadian and UK findings | 17 June 2025 |
| Sale to TTAM Research Institute closes | 14 July 2025 |

The Canadian and UK regulators found that 23andMe did not require
[multi-factor authentication](/accounts/multi-factor-authentication/), did not
check well enough for passwords already leaked elsewhere, and missed several
warning signs. Fewer than 22 percent of customers had turned on a second factor
or used single sign-on.

What was exposed varied by person. It could include name, birth year, city,
ethnic origin and family connections, and for some accounts health information
or raw DNA data.

23andMe told the regulators that a risk of harm was "highly improbable." They
disagreed. They also accepted that by the end of 2024 it had fixed the security
problems they identified, including by making a second factor mandatory.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**If you ever used 23andMe**, your data now belongs to a different
organization than the one you gave it to. You can still ask for it to be
deleted.

**If a relative used it**, some information about you can be inferred from
theirs. You cannot delete that, and they may not have thought of it as yours.

**If you belong to a group that is targeted for its ethnicity**, this breach
matters more. The stolen data included ethnic origin.

## What to do

- **Delete your data if you no longer need the service.** Log in, open
  Settings, then 23andMe Data, then Permanently Delete Data, and confirm by
  email. Download a copy first if you want one.
- **Ask for your saliva sample to be destroyed** and withdraw research
  consent. California's Attorney General lists these as separate settings, under
  Preferences and under Research and Product Consents.
- **Use a different password for every site.** It would have kept your account
  out of the first 18,000. See [Passwords](/accounts/passwords/).
- **Turn off features that show you to strangers,** such as relative matching,
  on any DNA service you keep.
- **Think before you test.** A DNA result cannot be changed after a leak, and
  it describes your family as well as you.

## Sources

- Office of the Privacy Commissioner of Canada, [Backgrounder on the joint investigation into 23andMe](https://priv.gc.ca/en/opc-news/news-and-announcements/2025/bg_23andme_250617/) (17 June 2025) and [full findings, PIPEDA #2025-001](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2025/pipeda-2025-001/)
- UK Information Commissioner's Office, [23andMe fined for failing to protect UK users' genetic data](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/06/23andme-fined-for-failing-to-protect-uk-users-genetic-data) (17 June 2025)
- California Attorney General, [Attorney General Bonta Secures $6 Million Settlement in 23andMe Litigation](https://oag.ca.gov/news/press-releases/attorney-general-bonta-secures-6-million-settlement-23andme-litigation) (19 October 2026), including deletion steps
