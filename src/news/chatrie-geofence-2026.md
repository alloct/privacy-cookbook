---
title: "US: Geofence requests to Google are searches"
description: In Chatrie v. United States (2026) the Supreme Court held that getting phone location data from Google is a Fourth Amendment search, even for two hours. It did not say when such a warrant is valid.
date: 2026-06-29
kind: ruling
tags:
  - united-states
  - location
  - google
  - warrants
  - fourth-amendment
status: published
last_reviewed: 2026-12-24
---

::: warning Status: decided, with key questions sent back
**Chatrie v. United States, No. 25-112**, US Supreme Court, decided 6 to 3 on
29 June 2026.

- **Settled:** obtaining someone's phone location history from a company is a
  search.
- **Not settled:** whether the warrant in this case was valid, and how narrow a
  geofence warrant has to be. The Fourth Circuit Court of Appeals has to decide
  that first.

Checked against the opinion on 24 December 2026.
:::

## The short version

A geofence warrant works backwards. Police draw a circle on a map, pick a time,
and ask a company for every phone that was there. Everyone nearby is included.

The Supreme Court ruled that this is a search under the Fourth Amendment, so
the Constitution's limits apply. It extends the 2018
[Carpenter](/news/carpenter-cell-location-2018/) decision from phone companies
to tech companies, and from months of data to as little as two hours. The Court
did not ban geofence warrants.

## What happened

In May 2019 a man robbed a credit union in Midlothian, Virginia, and left with
$195,000. Police got a warrant that made Google search its Location History
data for phones within 150 meters.

Google first returned data on 19 devices, without names. Police narrowed that
to nine, received more location data on them, and then to three, whose owners
Google named. One was Okello Chatrie.

The government argued that two hours of data is too little to count as a search
and that people choose to turn Location History on. Justice Kagan's majority
opinion rejected both points. Justice Gorsuch agreed with the result but would
have based it on property rights. Justice Jackson, joined by Justice Sotomayor,
would have gone further and ruled this search unreasonable.

Justices Alito, Thomas and Barrett dissented. Alito argued that the Court
should not have decided the question, and warned that the rule has no clear
stopping point. Barrett said people have no reasonable expectation of privacy
in movements in public that they chose to share with a company.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**If you are in the United States**, police need to meet the Fourth Amendment's
requirements to get your location history from a company. In an ordinary
investigation that means a warrant.

**If you go to protests, clinics or places of worship**, being near an event
could still put you in a warrant's results. The ruling leaves open how many
bystanders a warrant may cover.

**If you use Google Maps Timeline**, Google announced in December 2023 that it
would move this history from its servers onto your phone. The dissent notes that
this change rules out future use of the exact procedure in this case. Other
companies may still hold location data on their servers.

**For other cloud data**, such as search history or AI chats, the ruling does
not give an answer.

## What to do

- **Check your Google Timeline setting.** Turn it off, or set the shortest
  auto-delete period. The steps are in [Android](/devices/android/).
- **Limit which apps get location,** on
  [Android](/devices/android/) and
  [iPhone and iPad](/devices/iphone-and-ipad/).
- **Leave the phone at home or switch it off** when being placed somewhere
  would harm you. See [I'm Going to a Protest](/paths/going-to-a-protest/).

## Sources

- US Supreme Court, [Chatrie v. United States, No. 25-112](https://caselaw.findlaw.com/court/spr-crt-us/174400.html) (29 June 2026), full text of the opinions
- WilmerHale, [The Fourth Amendment Moves to the Cloud](https://www.wilmerhale.com/en/insights/client-alerts/20260702-the-fourth-amendment-moves-to-the-cloud) (2 July 2026), law firm analysis of the votes and open questions
- 9to5Google, [Google moving Location History to on-device storage](https://9to5google.com/2023/12/12/google-location-history-timeline-device/) (12 December 2023)
