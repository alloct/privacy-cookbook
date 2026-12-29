---
title: "US: Roblox sued by the FTC, settles with Texas"
description: The FTC says Roblox collected children's data without parents' consent and misled families about safety. A separate Texas deal would make face or ID checks a binding condition of using chat.
date: 2026-12-22
kind: enforcement
tags:
  - united-states
  - children
  - ftc
  - age-verification
  - biometrics
status: published
last_reviewed: 2026-12-28
---

::: warning Status: one case pending, one settlement awaiting a judge
- **Federal case, pending.** The US Federal Trade Commission (FTC),
  Pennsylvania and Utah announced a lawsuit against **Roblox Corporation** and
  its chief executive, David Baszucki, on 22 December 2026 (District of Utah, No.
  2:26-cv-01275). These are allegations. No court has ruled on them.
- **Texas settlement, not yet in force.** Announced on 23 December 2026. Roblox
  would pay $75 million and follow safety rules for five years from the day a
  judge signs. The copy that Texas posted has no judge's signature.
- **Roblox denies both.** It calls the FTC's claims "flawed," and the Texas
  document says that it denies breaking any law.

Checked against the FTC's complaint and the Texas document on 28 December 2026.
Parts of the complaint are blacked out.
:::

## The short version

Roblox is an online platform where people, many of them children, play and build
games and talk to each other. Two government actions in one week affect the
privacy of people who use it.

The FTC says Roblox collected and exposed personal information from children
under 13 without telling parents properly or getting their consent.

The Texas settlement would write into a court order that **every user, of any
age, must pass an age check to use chat**, and that a typed-in birthday is not
enough. Roblox has required this worldwide since January 2026. The order would add
limits on what can be done with the face images and ID it collects.

## What the FTC alleges

The Children's Online Privacy Protection Act (COPPA) requires services aimed at
children under 13 to notify parents and get verifiable consent before
collecting a child's personal information. According to the complaint:

- Signing up took a birth date, a username and a password. Roblox relied on
  users ticking a box to say that a parent had agreed.
- Children could post details such as a home address or phone number in chat,
  including chat that was not filtered.
- Until November 2024, users of any age could chat with any other user by
  default, adults included.
- As late as mid-2026, some games still let people chat without an age check.

The case also accuses Roblox of misleading parents about its safety tools. The
FTC voted 2 to 0 to bring it.

Roblox says that it has been certified for years by a children's privacy program
approved by the FTC, and that it was among the first companies in its industry to
require an age check before chat. Baszucki said the complaint singles out one
platform, and that "restricting one platform doesn't make kids safer" because
children will move to services with fewer protections. The FTC argues that the
certification does not protect Roblox, because it did not follow the program's
rules.

## What the Texas order would require

- **Age checks for chat.** The document names two examples: a facial age
  estimate, and a government ID matched to a live selfie. Age signals from
  Apple's and Google's app stores may also be used. People who have not been
  checked get no chat and more limited content.
- **Limits on adults and children talking.** Adults could not chat with users
  under 16 unless they are "Trusted Friends."
- **Limits on the age data.** Roblox and its contractors could use it only to
  determine age, prevent fraud and support safety. Images and video taken for the
  check must be deleted once that is done. Reports to police and to the US
  child protection clearinghouse are exempt from the sharing limits.
- **More parental controls,** phased in through 2028.

The document sets no fixed number of days for deletion, and it gives users no
way to contest a wrong age estimate, though Roblox has its own process. It does not
clearly say whether the safety rules apply only to users in Texas. The money
goes to the state. Families receive nothing directly.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**If your child uses Roblox**, chat already depends on a face or ID check. You are
weighing two risks: strangers contacting your child, which the checks are meant to
reduce, and a company handling an image of your child's face. Roblox works
without chat, so you can decline the check and still let your child play.

**If you are an adult who plays**, the same check applies to you.

**If you do not use Roblox**, nothing changes directly. Age checks by face or ID
are becoming a normal request, so the questions below are useful elsewhere.

**What the checks do not settle.** Roblox says that its contractor, Persona,
deletes images and video after processing. Persona's own policy says face scan
data is destroyed when the check is complete or within 30 days of your last
interaction with it, unless the law requires longer. You cannot verify either
from the outside.

## What to do

- **Decide whether chat is worth the check.** If it is not, leave the check undone.
  Do not take the check on your child's behalf, because that gives the account an
  adult's age and removes protections.
- **Link a parent account.** Parental controls let you manage chat, friends and
  spending. If a check wrongly puts your child under 13, a linked parent can
  correct the birthday, once.
- **Prefer the option that reveals less.** A face estimate does not hand over a
  name or document number. An ID does. Roblox accepts ID only from users aged 13
  or older, so for younger children the choice is a face check or no chat.
- **Go over what not to post.** Full name, school, address, phone number and
  accounts on other apps should stay out of any game chat. Filters miss things.
  Moving to another app is a common request from people with bad intentions. See
  [Social Engineering](/opsec/social-engineering/).
- **Before any age check, ask three things:** who receives the image, when it is
  deleted, and what you lose if you refuse. See
  [Data Minimization](/data/data-minimization/).

## Sources

- Federal Trade Commission, [press release on the Roblox lawsuit](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-states-sue-roblox-putting-children-risk-online-sexual-predation-deceiving-users-about-safety) (22 December 2026)
- Federal Trade Commission, [complaint against Roblox](https://www.ftc.gov/system/files/ftc_gov/pdf/2523015robloxcomplaint.pdf) (redacted) and [case page](https://www.ftc.gov/legal-library/browse/cases-proceedings/2523015-roblox-corporation)
- Texas Attorney General, [press release](https://www.texasattorneygeneral.gov/news/releases/attorney-general-paxton-secures-75-million-settlement-roblox-protect-children-online-exploitation) (23 December 2026) and [agreed final judgment](https://www.texasattorneygeneral.gov/sites/default/files/images/press/Roblox%20Settlement.pdf)
- Roblox, [age checks required to chat](https://about.roblox.com/newsroom/2026/01/roblox-age-checks-required-to-chat) (January 2026) and [About Facial Age Estimation](https://about.roblox.com/age-estimation)
- Persona, [privacy policy for Roblox checks](https://withpersona.com/legal/privacy-policy-roblox)
- TechCrunch, [FTC sues Roblox for allegedly deceiving parents about child safety](https://techcrunch.com/2026/12/22/ftc-sues-roblox-for-allegedly-deceiving-parents-about-child-safety/) (22 December 2026), including Roblox's response
- GamesBeat, [Roblox CEO's reply to the FTC lawsuit](https://gamesbeat.com/roblox-ceos-reply-to-ftc-child-safety-lawsuit-dont-push-kids-off-the-safest-platforms/) (December 2026)
