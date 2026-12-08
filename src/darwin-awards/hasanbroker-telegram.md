---
title: "HasanBroker: One Handle for Crime and Commerce"
description: A forum operator reportedly ran his admin work and a side trade in social media usernames through the same public Telegram handle, which researchers say led to a personal Instagram account and from there to everything else.
tags:
  - darwin-awards
  - identity-reuse
  - correlation
  - compartmentalization
status: draft
last_reviewed: 2026-12-08
---

::: warning Vendor research, not a court record
Like the [Pryx](/darwin-awards/pryx-side-project/) entry, this one does not
rest on charges, filings, or admissions. Nobody has been publicly charged as
"HasanBroker," and we found no report of any law enforcement action. The
identification was published in December 2026 by DeXpose, a threat
intelligence vendor, and we could not find a second source that independently
confirms it. The published report also contradicts itself in places: its
headline credits "a single deleted message," but the body never describes one,
and it gives two different gaps between the creation times of two email
accounts. Some links in its chain are hedged ("most likely") and its facial
match is described as definitive without any stated method. We include the
case because the method is instructive. We do not repeat the name, location,
or any other personal detail that was published, and we would not do so even
if the attribution later proves correct, because the report suggests the
subject may be very young.
:::

## Incident

"HasanBroker" was the original owner and public face of one of the forums that
competed to replace BreachForums after its repeated seizures. According to
KELA's tracking of the period, he launched the forum on a clearnet domain in
January 2026; by March it was operating at breached[.]st (KELA's own account
is inconsistent about when that domain came into use), and it claimed to have
imported over 300,000 users. KELA records him
announcing attacks on rival forums, including a claimed takedown in February
and a campaign with a group using the LAPSUS$ name in March, while the forum
itself hosted advertisements for stolen source code and ransomware affiliate
programmes. In May 2026 his co-owner, "diencracked," announced that HasanBroker
had been removed from administration, and he moved his activity to Telegram.

## What happened

DeXpose's report starts from a public Telegram handle. The same handle that
appeared in connection with running the forum was also, according to the
report, used to buy and sell TikTok usernames, a small side trade that
involves posting publicly and talking to strangers.

From there the report describes a chain in which each step is mundane. The
handle led to an Instagram account. The Instagram account's display name, read
as a transliteration, suggested a real name. Photos and videos posted there
were matched against each other and geolocated, including a remark about a
villa on one day that matched a photo posted the next, and later driving
footage. A post connected to a school narrowed the location further. The
researchers then guessed the format of a privacy-focused email address,
matched it against a record in a public data breach, and recovered a phone
number. The report says two encrypted email accounts were created minutes
apart in November 2024, the same month as the Instagram account, which it
treats as evidence that the identities were set up together.

## The OPSEC mistake

One handle doing two jobs. A forum administrator's contact details are, by
design, widely published: members, rivals, and researchers all need to reach
him. Using that same handle for a small personal business meant that anyone
investigating the forum inherited a path into a second, far less guarded life,
where the posting habits were those of an ordinary social media user.

Everything downstream was ordinary oversharing. Photos with recognisable
surroundings, casual remarks that pinned a date and place, a post tied to a
school, and an email address in a predictable format that had already turned
up in a breach. None of it needed an intercept or a warrant.

## Why it mattered

Attribution rarely needs a single decisive leak. Investigators chain together
weak links, each of which is deniable alone. The weakest link in any chain is
the one where the person was not thinking of themselves as being "on duty,"
and side projects, hobbies, and small trades are exactly where that happens.

The forum wars made it worse. HasanBroker was in open conflict with rival
operators, some of whom were publishing their own dossiers on one another.
Public feuds give motivated, skilled people a reason to dig, and they will dig
in exactly the places an operator has stopped watching.

## How it could have been avoided

A persona that has to be public should have contact handles that exist for
nothing else. Personal trades, personal social media, and personal email
should share no usernames, no contact accounts, and no setup timing with it.
And the personal side needs its own hygiene: posts without identifiable
surroundings, delayed rather than live, and email addresses that do not follow
a guessable pattern.

## Defensive lesson

Most people are not running a forum, but almost everyone has a "public" handle
and a "personal" one, and the link between them is usually a single shared
contact method. If a username, phone number, or messaging account is attached
to something you would rather keep separate, it is the bridge. This is the
core problem [Identity Compartmentalization](/opsec/compartmentalization/)
addresses.

Location leaks are cumulative. No single photo gives away a home, but a view
from a window, a comment about where you are, a regular route, and a school
logo together are a map. The same principle applies to the metadata covered in
[File Metadata](/data/file-metadata/) and the patterns in
[Communication Metadata](/communications/metadata/): it is the combination
that identifies, not any one item.

Old breaches are permanent. An email address that appeared in a breach years
ago can still confirm a guess today, which is one reason to use unique
addresses or aliases per service, as [Email](/communications/email/) describes,
and to share less with services in the first place, as
[Data Minimization](/data/data-minimization/) argues.

And, as with the Pryx entry, a lesson for readers: deanonymisation research
published by a company with something to sell, about an uncharged and possibly
underage person, is a claim and not a verdict. Learn the method; withhold
judgement on the conclusion.

## Sources

- [Unmasking HasanBroker: How a Single Deleted Message Exposed the Founder of a Cybercriminal Forum](https://www.dexpose.io/unmasking-hasanbroker-how-a-single-deleted-message-exposed-the-founder-of-a-cybercriminal-forum/), DeXpose (2026), the vendor research that made the identification. It is the only source for the attribution chain, it contains internal inconsistencies, and we have not verified it.
- [BreachForums Successors in 2026: PWN vs Breached](https://www.kelacyber.com/blog/breachforums-succession-wars-2026/), KELA (2026), background on the forum, its timeline, and HasanBroker's removal as an administrator. It does not identify him.
