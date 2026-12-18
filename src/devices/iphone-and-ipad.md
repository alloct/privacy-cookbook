---
title: iPhone and iPad
description: iOS privacy settings that matter, iCloud custody decisions, and Advanced Data Protection and Lockdown Mode explained.
tags:
  - ios
  - mobile
  - devices
status: published
type: recipe
time: 20 minutes
difficulty: easy
threat: Apps, advertisers and anyone who picks up your phone learning more than they need to.
last_reviewed: 2026-08-24
---

Apple's business model doesn't depend on advertising against your data,
which shows in stronger defaults than stock Android: App Tracking
Transparency, on-device processing, and per-app privacy labels. That is a
head start, not a finish line: iCloud custody, Apple's own data collection,
and lock-screen leaks all remain your decisions to make.

## Steps

1. **Settings > Privacy & Security > Tracking:** "Allow Apps to Request to
   Track" off. Apps stop asking; the cross-app advertising identifier stays
   unavailable.
2. **Privacy & Security > Location Services:** audit the list. "While
   Using," or "Never," and turn off *Precise Location* for anything that
   only needs a city, like weather. Scroll to System Services at the bottom
   and review. "Significant Locations" keeps an on-device history you may
   prefer not to exist.
3. **Privacy & Security > Analytics & Improvements:** sharing off.
   **Apple Advertising** > Personalized Ads off (Apple runs its own ad
   business in News and the App Store).
4. **Face ID/Touch ID + a 6-digit or alphanumeric passcode.** The passcode
   still gates everything ([Encryption](/data/encryption/)); 4 digits is a
   formality against extraction tooling.
5. **Lock screen:** Settings > Notifications > Show Previews > When
   Unlocked. Also review what's reachable from the locked phone (Control
   Center, Wallet, Reply). Each one is something a person who picks up your
   phone can use.
6. **Safari:** or install a [browser you chose](/browsing/browsers/); either
   way set a non-profiling [search engine](/browsing/search-engines/) and
   confirm "Prevent Cross-Site Tracking" is on.
7. **Mail > Privacy Protection on.** Blocks read-receipt tracking pixels.

## Done when

- Settings > Privacy & Security > Tracking shows "Allow Apps to Request to
  Track" off.
- Every app under Location Services shows "Never," "Ask Next Time" or
  "While Using," and the ones that only need a city have Precise Location
  off.
- Analytics sharing and Personalized Ads both show off.
- Changing the passcode would ask for more than four digits.
- A message notification on the locked phone shows the app name and no
  text.
- Mail > Privacy Protection shows Protect Mail Activity on.

## iCloud is the main decision

The phone encrypts everything locally by default; the question is what
leaves it. Each iCloud category (Photos, Drive, Messages, Backup) moves data
into Apple custody, where standard protection means Apple holds decryption
keys and can produce content under legal process. This is what undermines
Messages' end-to-end encryption for most users: backed-up conversations
are only as private as the backup
([Messaging](/communications/messaging/)).

**Advanced Data Protection (ADP)** converts iCloud Backup, Photos, Drive,
and most other categories to end-to-end encryption: Apple can no longer
recover the data, and neither can it recover *you*. Enabling ADP means
owning your recovery key or designating a recovery contact, permanently.
For anyone comfortable with the responsibility, it's the single largest
custody improvement available on the platform. Mail, contacts, and calendars
remain outside E2EE for protocol-compatibility reasons; know that boundary.

## Apps still collect

Apple's rules constrain *cross-app tracking*, not what an app observes about
you inside itself. A social or shopping app with your account, contacts
upload, and in-app activity builds the same profile it builds anywhere.
App Tracking Transparency is not a reason to install things freely. The
[fewer-apps principle](/devices/android/) applies here too, and privacy
"nutrition labels" on the App Store are self-reported.

## Lockdown Mode

For people who may be individually targeted with commercial spyware
(journalists, activists, dissidents, executives), **Lockdown Mode** trades
functionality (message attachments, complex web tech, unknown FaceTime
calls) for a drastically reduced attack surface against exploit chains of
the Pegasus class. It is deliberately heavy-handed and most people don't
need it; if your [threat model](/start-here/threat-modeling/) includes
state-level attention, it is one switch and worth the inconvenience.

As with Android, the cellular layer is out of the OS's hands: carrier
records, tower locations, and SIM identifiers accumulate regardless of
settings. Beyond that point, see
[network privacy](/network/) and [metadata](/communications/metadata/).
