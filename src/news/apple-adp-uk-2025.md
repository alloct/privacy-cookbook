---
title: "UK: Apple withdraws Advanced Data Protection"
description: Apple stopped offering its strongest iCloud encryption in the UK in February 2025, after a secret government order. A tribunal confirmed in November 2026 that the order can be acknowledged. The case continues.
date: 2025-02-21
kind: policy
tags:
  - united-kingdom
  - apple
  - icloud
  - encryption
  - lawful-access
status: published
last_reviewed: 2026-12-24
---

::: warning Status: still unavailable to new UK users, court case pending
An older story, written up in December 2026 with what has happened since.

- **21 February 2025:** Apple stopped offering Advanced Data Protection (ADP)
  to new users in the UK.
- **19 August 2025:** the US Director of National Intelligence said the UK had
  agreed to drop its demand.
- **1 October 2025:** the *Financial Times* reported that a new order had been
  issued in September.
- **19 November 2026:** the Investigatory Powers Tribunal ruled that the
  government cannot keep refusing to confirm that Apple received an order. It
  did not rule on whether the order is lawful.
- **Next:** a full hearing is expected in the first half of 2027.

Checked against the Tribunal's judgment and Apple's support page on
24 December 2026.
:::

## The short version

ADP is an optional iCloud setting that encrypts backups, photos, notes and
files so that Apple cannot read them. The UK government used a power in the
Investigatory Powers Act 2016, called a technical capability notice. Such a
notice can require a company to remove encryption that it applied itself.

Apple withdrew ADP from the UK instead of changing how it works. As a result, UK
users who do not already have it on are left with standard iCloud protection,
where Apple holds the keys and can hand over data when legally required.

## What happened

Such notices are secret. A company that receives one may not say so without
the government's permission. The order became known through press reports in
early 2025, and Apple challenged it at the Tribunal, which hears complaints
about surveillance powers. *Computer Weekly* reports that the first order covered
users worldwide and that the second is limited to users in the UK.

Apple's first claim was dismissed after what the Tribunal called a change of
circumstances. It brought a second claim in July 2026. The campaign groups
Privacy International and Liberty have a related case.

The Home Office argued that even confirming the notice would damage national
security. The Tribunal rejected that. It found that the government had already
departed from its own secrecy, by authorizing briefings to journalists and
allowing Apple to brief US officials. The details of the order remain secret, so
what it demands is known only from press reports and general statements.

After the ruling, a Home Office spokesperson said the notice "simply requires"
Apple to keep the ability to help police and intelligence agencies, and that such
decisions belong to elected governments and independent judges, not technology
companies. Apple says it has never built a back door and never will.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**If you use iCloud in the UK**, these are not end-to-end encrypted unless you
already had ADP on: iCloud Backup, iCloud Drive, Photos, Notes, Reminders,
Safari bookmarks, Siri Shortcuts, Voice Memos, Wallet passes and Freeform.

**What stays protected:** iMessage, FaceTime, iCloud Keychain and Health data
are still end-to-end encrypted in the UK. A standard iCloud backup can weaken
that for messages, as [iPhone and iPad](/devices/iphone-and-ipad/) explains.

**If you already had ADP on in the UK**, Apple says you will have to turn it
off yourself to keep using iCloud, and that it will give you time. We found no
published deadline.

**If you are outside the UK**, ADP is still available.

## What to do

- **Outside the UK, turn ADP on** if you can look after a recovery key. See
  [iPhone and iPad](/devices/iphone-and-ipad/).
- **In the UK, back up to your own computer** with an encrypted local backup,
  and turn iCloud Backup off. See [Backups](/data/backups/).
- **Encrypt sensitive files before they reach any cloud.** See
  [Encryption](/data/encryption/).
- **Turn off iCloud for the categories you care about** if you do not need them
  to sync.

## Sources

- Investigatory Powers Tribunal, [open judgment in Apple Inc. and Privacy International and others, [2026] UKIPTrib 9](https://www.judiciary.uk/wp-content/uploads/2026/11/OPEN-Judgment-Apple-Inc.-and-Privacy-Int.-Ors.pdf) (19 November 2026)
- Computer Weekly, [UK court confirms existence of government surveillance order against Apple](https://www.computerweekly.com/news/366654729/UK-court-confirms-existence-of-government-surveillance-order-against-Apple) (19 November 2026), including the Home Office response
- Apple, [Apple can no longer offer Advanced Data Protection in the United Kingdom to new users](https://support.apple.com/122234)
- TechCrunch, [Apple pulls iCloud end-to-end encryption feature for UK users](https://techcrunch.com/2025/02/21/apple-pulls-icloud-end-to-end-encryption-feature-for-uk-users-after-government-demanded-backdoor) (21 February 2025)
- UK legislation, [Investigatory Powers Act 2016, section 253](https://www.legislation.gov.uk/ukpga/2016/25/section/253) and [section 255](https://www.legislation.gov.uk/ukpga/2016/25/section/255)
