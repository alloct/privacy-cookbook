---
title: "US: Police need a warrant for phone location history"
description: In Carpenter v. United States (2018) the Supreme Court held that a week or more of cell tower records is protected by the Fourth Amendment, even though the phone company holds them.
date: 2018-06-22
kind: ruling
tags:
  - united-states
  - location
  - warrants
  - fourth-amendment
status: published
last_reviewed: 2026-12-24
---

::: note Status: final, and extended in 2026
An older story, written up in December 2026 with what has happened since.

**Carpenter v. United States**, US Supreme Court, decided 5 to 4 on 22 June
2018. It cannot be appealed.

- In June 2026 the Court went further in
  [Chatrie v. United States](/news/chatrie-geofence-2026/), which covers
  shorter periods and data held by a tech company.
- Timothy Carpenter's own conviction stood. In 2019 the appeals court let the
  records in because the FBI had relied in good faith on the law of the time.

Checked against the opinion on 24 December 2026.
:::

## The short version

Your phone company logs which cell tower your phone uses. Before 2018, US
police could get months of those logs with a court order that required much
less evidence than a warrant.

The Supreme Court ruled that this is a search under the Fourth Amendment, so
police generally need a warrant. An older rule said that you give up privacy in
information you hand to a company. The Court declined to extend that rule to
these records.

## What happened

Investigators looking into armed robberies of phone and electronics shops in
Michigan and Ohio obtained records of Timothy
Carpenter's phone under the Stored Communications Act. That law required
"reasonable grounds" to believe the records were relevant to an investigation.
A warrant requires probable cause. They received 12,898 location points
covering 127 days, an average of 101 a day.

Chief Justice Roberts wrote for the majority, joined by Justices Ginsburg,
Breyer, Sotomayor and Kagan. The majority reasoned that carrying a phone is
not a real choice to share your movements, and that a log of them reveals far
more than a bank slip or a list of dialled numbers.

Justices Kennedy, Thomas, Alito and Gorsuch each wrote a dissent. Kennedy
argued that the records belonged to the phone companies, not to Carpenter, and
that the ruling put needed criminal investigations "at serious risk."

**What it left open.** The Court called its decision narrow. It did not decide
on real-time tracking, on "tower dumps" (everyone who connected to one tower),
or on national security collection. Police can still act without a warrant in
an emergency, such as a child abduction.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**If you are in the United States**, police generally need a warrant for your
past cell tower records. The records are still created and kept.

**If you are elsewhere**, the ruling does not apply. In Canada,
[R. v. Bykovets](/news/canada-bykovets-ip-addresses-2024/) takes a similar
approach to IP addresses.

**If your concern is companies rather than police**, nothing changed. The
ruling limits what the government can demand. It does not stop a company
collecting or using your location.

## What to do

- **Remember that the tower log exists.** Turning off GPS does not stop it.
  Only airplane mode, switching the phone off, or leaving it behind does. See
  [I'm Going to a Protest](/paths/going-to-a-protest/).
- **Cut the location copies you control.** Review app permissions on
  [Android](/devices/android/) or
  [iPhone and iPad](/devices/iphone-and-ipad/).
- **Collect less in the first place.** A warrant requirement protects records
  that exist. See [Data Minimization](/data/data-minimization/).

## Sources

- US Supreme Court, [Carpenter v. United States, No. 16-402](https://www.law.cornell.edu/supremecourt/text/16-402) (22 June 2018), majority and dissents
- US Court of Appeals for the Sixth Circuit, [United States v. Carpenter, on remand](https://law.justia.com/cases/federal/appellate-courts/ca6/14-1572/14-1572-2019-06-11.html) (11 June 2019)
