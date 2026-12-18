---
title: I Want to Go a Bit Further
description: You have the basics covered and want stronger protection without changing how you live. The realistic next steps, and where to stop.
tags:
  - paths
status: published
general: true
last_reviewed: 2026-12-18
---

You use a password manager, two-step login and sensible phone settings.
You want to go further, but you still want a normal phone, normal apps and
a normal life.

## Who this is for

People who have finished [I'm Starting From Zero](/paths/starting-from-zero/)
or [I Want to Be a More Private Person](/paths/more-private/) and want to
close the next set of gaps: provider access to your data, account recovery
weaknesses, and tracking that follows you between contexts. If a specific
person or agency may be targeting you, read
[Threat Modeling](/start-here/threat-modeling/) and pick a situation path
instead. This one stays general.

## The path

1. **[Threat Modeling](/start-here/threat-modeling/).** Write down your
   answers. Going further only helps if it is aimed at something.
2. **[Account Recovery](/accounts/account-recovery/)** (recipe). The next
   weakest point after passwords. Remove your phone number as a recovery
   method and build a recovery kit.
3. **[Passkeys](/accounts/passkeys/)** and hardware keys, starting with
   your email and password manager. These stop phishing pages, which
   authenticator codes don't.
4. **[iCloud](/devices/iphone-and-ipad/#icloud-is-the-main-decision)
   or your Android backups.** Decide what you let a provider hold keys to.
   On iPhone, Advanced Data Protection is the largest single improvement.
5. **[Encryption](/data/encryption/)** and **[Backups](/data/backups/)**
   (recipe). Full-disk encryption on every laptop, and encrypted backups
   that ransomware can't delete.
6. **[DNS](/network/dns/).** Encrypted DNS on your phone takes a minute and
   covers every app.
7. **[Identity Compartmentalization](/opsec/compartmentalization/).** Start
   at the first level: a separate browser or profile for shopping and
   social media, and email aliases for each.
8. **[Communication Metadata](/communications/metadata/).** What
   encryption can't hide, and the habits that reduce it.

## Skip for now

- **GrapheneOS, Qubes and other operating system changes.** They are
  strong options for targeted people, and they cost app compatibility and
  time. The [Android](/devices/android/#the-ceiling-and-grapheneos) page
  explains when they are worth it.
- **Tor for everyday browsing.** It is slower, many sites block it, and
  logging in to your normal accounts over Tor removes most of the benefit.
- **Running your own email server.** Delivery problems and maintenance
  take more time than the privacy gain is worth for most people.
- **Anti-fingerprinting extensions.** They usually make your browser
  stand out more. See [Fingerprinting](/browsing/fingerprinting/).
