---
title: United States
description: Where to find mapped Flock cameras, how to get the audit logs showing who searched them, and what those records have already revealed about how the system is used.
tags:
  - flock-off
  - united-states
status: published
last_reviewed: 2026-12-17
---

::: note
Read the [responsibility note](/flock-off/) on the section index before using
anything here.
:::

The United States is where Flock Safety actually operates, and it is the only
country with a mature ecosystem of tools for tracking it. Flock said in
2026 that it operates more than 120,000 cameras, used by thousands of law
enforcement agencies and businesses. An inventory taken from Flock's own
servers puts the real figure higher, at more than 170,000 cameras plus
around 130,000 other devices such as gunshot detectors and network
equipment, and volunteer mappers have logged roughly 144,000 plate readers
of all makes nationwide.

::: warning Older search logs go on 1 January 2027
Flock says it will permanently delete its search and video audit logs from
before 2025 on that date. If you want your agency's older logs, see
[what to do about it](#older-logs-are-being-deleted).
:::

## Where the cameras are

[DeFlock](https://deflock.org) is the main crowdsourced mapping project. It
renders plate readers from OpenStreetMap along with device type and the
direction each one faces, and it maintains an identification guide covering the
common makes and models so you can tell a Flock unit from a Motorola or Genetec
one. There is a [companion app](https://deflock.org/app) for contributing
sightings from the street, with offline support and, in some areas, suspected
locations derived from utility permit data.

Because DeFlock stores its data in
[OpenStreetMap](https://www.openstreetmap.org), anything you contribute also
appears in the other maps built on the same dataset, and you can query it
yourself through the Overpass API instead of relying on any one site's
interface.

Flock's own footprint has also been mapped from the inside. In late 2025
security researcher Joshua Michael found that Flock's servers exposed an access
token that let anyone retrieve the company's device inventory, and in September
2026 he published a map of it. The Intercept
[checked a sample of locations](https://theintercept.com/2026/09/24/how-many-flock-devices-in-united-states-300000/)
and found a Flock camera at each one. Flock responded with a trademark complaint
asking for the site to be taken down. Proton hosts a
[searchable copy](https://proton.me/flock-camera-map). Two limits apply: it is a
December 2025 snapshot that will not be updated, so newer installs and removals
are missing, and it covers Flock devices only. Use it to see how large the
network was, and DeFlock to see what is on the street now, including other
vendors.

The [Atlas of Surveillance](https://www.atlasofsurveillance.org/), run by the
Electronic Frontier Foundation with student and volunteer researchers,
approaches it from the other direction. Rather than mapping individual poles it
documents which law enforcement agencies use which surveillance technologies,
plate readers included, with sources attached. It is the fastest way to find out
whether your local department has bought into any of this, and the dataset is
downloadable.

## Who has been searching

[Have I Been Flocked](https://haveibeenflocked.com/) aggregates Flock audit
logs released through public records requests, so you can search for activity
involving a plate or an agency. The dataset is necessarily incomplete, because
it depends on which agencies have released records, and there is often a long
delay between a search happening and the log becoming public. Its
[guide to audit logs](https://haveibeenflocked.com/about/audit-logs) is the
clearest available explanation of the different report types and how to ask for
them.

Audits are now producing results inside police departments too. In December
2026 Atlanta's police chief told the city council that an internal audit,
ordered by the mayor, had reviewed 115,578 Flock searches made between January
and August and flagged about 25 employees. Five were
[fired and ten suspended](https://gizmodo.com/atlanta-police-fires-five-employees-for-misusing-flock-cameras-you-have-to-be-held-to-a-higher-standard-2000852874).
Atlanta is Flock's home city. If your department has run an audit like that,
the report is a record you can request.

For filing your own requests, [MuckRock](https://www.muckrock.com/) handles the
mechanics and publishes the results, and its archive often already contains the
policy or contract you were about to ask for. EFF's
[Street-Level Surveillance](https://www.eff.org/issues/street-level-surveillance)
project explains the technology and the legal landscape and has run large
coordinated records campaigns on plate reader data sharing.

Every state has its own public records statute, and that statute, not federal
FOIA, is what applies to a city police department or county sheriff. Cite it by
name. See the [research methods](/flock-off/methods/) page for how to word a
request so it produces a usable spreadsheet rather than a printout.

## Older logs are being deleted

On 16 December 2026 Flock
[announced](https://www.flocksafety.com/blog/updating-lpr-and-video-audit-log-retention)
that it will keep plate search and video audit logs for two years instead of
indefinitely. On 1 January 2027 it will permanently delete logs dated before
1 January 2025 from its platform, and from then on older logs drop off as they
pass two years.

Flock says it is responding to conflicting state laws: Virginia requires
deletion after two years, with exceptions for ongoing cases, while Utah requires
some search records to be kept for at least five. It says agencies can use its
bulk export tools to keep their own copies. The ACLU
[urged state attorneys general](https://www.spokesman.com/stories/2026/dec/23/flock-plans-to-delete-police-search-logs-will-evid/)
to step in before evidence of misuse is lost.

The deletion covers Flock's copy. Whether the older logs survive in your area
depends on whether your agency exported them, so:

1. **File a records request before 1 January if you can.** Ask for the
   Organization Audit and Network Audit covering everything before 1 January
   2025, as spreadsheets. In some states a pending request legally blocks
   destruction, including
   [Washington](https://app.leg.wa.gov/RCW/default.aspx?cite=42.56.100) and, for
   local government records,
   [Texas](https://texas.public.law/statutes/tex._local_gov't_code_section_202.002).
   Name your state's rule if it has one.
2. **Ask separately for preservation.** Write to the records officer, the chief,
   and the city or county attorney, asking them to export the logs now and to
   tell Flock to hold them. Do not assume your request does this by itself.
   Flock [has not said](https://www.military.com/flock-safety-will-delete-records-of-who-searched-its-cameras-before-2025-including-federal-agencies)
   whether a records request to an agency stops the deletion. It does say
   agencies can ask it to preserve records.
3. **After 1 January, ask anyway.** Request any exported copies, and any emails
   or decisions about whether to export. If nothing was kept, ask which
   retention schedule allowed that. An answer of "we have no records" is worth
   having in writing.
4. **For newer logs, do not wait.** Each month that passes now removes another
   month from the far end.

If you are in a legal dispute where these logs could matter, tell your lawyer
about the date. A formal preservation demand is a different tool from a records
request.

In Monterey Park, California, a residents' group
[asked a court on 14 December](https://www.yahoo.com/news/us/articles/california-city-demanded-flock-erase-183000639.html)
to order the city to preserve its logs. The city says it has asked Flock to hold
them. As of 28 December no ruling had been reported, and Flock had not said
whether it would comply.

## What the records have already shown

This is not a hypothetical concern, and the specifics are useful both as
precedent and as a template for what to look for.

**Federal immigration enforcement without a contract.** In May 2025, 404 Media
[reported](https://www.404media.co/ice-taps-into-nationwide-ai-enabled-camera-network-data-shows/)
that local and state police had been running Flock lookups on behalf
of federal immigration authorities, giving an agency with no Flock contract
side-door access to a nationwide camera network. The evidence was a search log
obtained through a single public records request to one police department in
Danville, Illinois, which contained thousands of nationwide and statewide
lookups with reasons typed in as "immigration," "ICE," and similar. One
request to one small department documented behaviour across the whole network,
which is worth understanding as a research strategy.

**Agencies you would not expect.** 404 Media later
[found](https://www.404media.co/floridas-wildlife-cops-are-searching-thousands-of-flock-cameras-for-ice/)
the Florida Fish and Wildlife Conservation Commission running searches described
as immigration related across thousands of Flock networks, illustrating that access follows
sharing settings rather than any obvious relationship to an agency's mandate.

**Systematic state-level review.** The University of Washington Center for Human
Rights filed requests with 48 Washington agencies known to use Flock and
published an analysis of what came back. It is a good model for doing this
properly at scale, and its
[write-up](https://jsis.washington.edu/humanrights/2025/10/21/leaving-the-door-wide-open/)
explains the audit report types in careful detail.

**Officers using it on people they know.** This is the most consistently
documented abuse. A
[Washington Post investigation](https://www.washingtonpost.com/technology/2026/08/19/we-found-cops-who-misused-flock-their-police-departments-didnt-know/)
published in August 2026 identified dozens of cases of officers using plate
reader systems to track current and former partners, with Flock's system
involved in most of them, and found officers whose own departments had never
checked their logs at all. The
Institute for Justice
[maintains a running tally](https://ij.org/police-have-reportedly-used-license-plate-readers-to-stalk-romantic-interests-at-least-14-times-in-recent-years/)
of such cases. In Texas, a Lufkin officer
[faces 100 counts](https://www.texastribune.org/2026/08/28/texas-greg-abbott-flock-cameras-order-state-money/)
of misusing official information for allegedly using Flock to watch 11 people.
In several cases, including one in Milwaukee, the misuse surfaced only
because the victims looked up their own plates in publicly released audit logs.
That is the single strongest argument for this kind of transparency work: the
oversight mechanism that caught it was members of the public reading records,
not the agency running the system.

**The records are being narrowed.** Flock has reduced the detail in network
audit logs, citing officer safety and the risk of undercover officers being
identified from published data, and agencies have been advised to keep stated
search reasons vague. Request early, request often, and keep what you get,
because the version of a record available today may be better than the version
available next year.

Flock now says it
[flags suspicious searches and locks the user out](https://turnto10.com/i-team/flock-camera-adds-lockouts-to-curb-misuse-as-aclu-criticizes-rhode-island-model-policy-oversight-investigation-license-plate-technology-december-15-2026)
until an administrator reviews them. That is the company's description, and no
one outside it has tested it yet. It also creates a new record worth asking for:
how many lockouts your agency has had, and what the administrator decided each
time.

## In the courts

The legal question is whether a network of plate readers adds up to tracking a
person's movements, which needs a warrant, or only to photographing cars in
public, which does not. Courts are split, and none of the cases below has
settled it.

- **Norfolk, Virginia.** In *Schmidt v. City of Norfolk*, brought by the
  Institute for Justice, the federal district court ruled for the city on
  27 January 2026. The judge held that Norfolk's Flock cameras, with 21 day
  retention and gaps in coverage, did not yet capture "the whole of a person's
  movements," and noted that this could change as the network grows. The appeal
  is pending at the Fourth Circuit as
  [No. 26-1227](https://epic.org/wp-content/uploads/2026/04/EPIC-Amicus-Schmidt-v.-Norfolk.pdf).
- **The Supreme Court on location data.** In *Chatrie v. United States*, decided
  [29 June 2026](https://www.scotusblog.com/2026/06/court-rules-that-law-enforcements-use-of-geofence-warrant-was-a-search/),
  the Court held 6-3 that obtaining a phone's stored location history is a
  Fourth Amendment search, even when police take only a short slice of it. It is
  a phone case, not a camera case, but it undercuts the "small slice" reasoning
  that has protected plate reader networks, and both sides in the Norfolk appeal
  are arguing about it.
- **Oklahoma.** In *United States v. Kyle*, a federal judge in the Northern
  District of Oklahoma held on 1 October 2026 that a deputy's warrantless Flock
  search of a driver's plate, prompted by little more than her out of state
  registration, was unconstitutional, and suppressed the evidence. The judge
  [called it](https://techcrunch.com/2026/10/03/federal-judge-calls-flock-indiscriminate-mass-surveillance/)
  "a type of indiscriminate mass surveillance." It is a single district court
  ruling and binds no one else.
- **Illinois expressways.** In December 2026 the Seventh Circuit
  [upheld the dismissal](https://www.recordinglaw.com/news/seventh-circuit-illinois-alpr-fourth-amendment/)
  of *Scholl v. Illinois State Police*, a challenge to the state police's
  expressway plate readers. It held that photographing plates on public roads is
  not a search, but it expressly did not decide how police may retrieve and use
  the stored location history, or whether a denser network or longer retention
  would change the answer.

For records work, the practical point is that retention periods, camera counts,
and sharing settings are exactly the facts these cases turn on. A request that
pins them down for your area is useful to litigators as well as to your council.

## Law and local pressure points

State law varies and is worth checking before you write anything. California's
S.B. 34 is the most cited example, requiring agencies that operate plate
readers to publish a usage and privacy policy and restricting who they may share
data with. Several states have since gone further:

- **Washington** passed
  [SB 6002](https://washingtonstatestandard.com/2026/03/06/automated-license-plate-reader-regulations-close-to-becoming-wa-law/),
  signed on 30 March 2026. It bars using plate readers for immigration
  enforcement, limits sharing to court proceedings, requires deletion after 21
  days unless the data is evidence, restricts use to listed purposes, and
  requires agencies to keep an access log for two years.
- **Texas.** On 28 August 2026 Governor Abbott
  [ordered state agencies](https://www.texastribune.org/2026/08/28/texas-greg-abbott-flock-cameras-order-state-money/)
  to stop spending state money on Flock cameras. Cities funded through state
  grants, Dallas among them, then switched off cameras that depended on that
  money.
- **Florida.** On 31 August 2026 the state Department of Transportation
  [revoked permits](https://www.wusf.org/transportation/2026-08-31/fdot-revokes-permits-for-flock-cameras-installed-on-state-land-next-to-roads)
  for plate readers in state highway rights of way and gave agencies 30 days to
  remove them. Cameras on private property were not affected.

Your state may impose duties that your local agency is quietly
ignoring, and a documented failure to publish a required policy is a much
easier argument to win than a general objection to surveillance.

Local decisions have moved even faster. The Institute for Justice
[tracks local governments](https://ij.org/article/institute-for-justice-unveils-new-database-tracking-cancelations-of-license-plate-reader-contracts/)
that have cancelled or declined to renew plate reader contracts since the start
of 2025, and counted 320 as of 15 December 2026. Some places, such as Knox
County, Tennessee, have gone past cancelling Flock and banned fixed plate
readers outright. Minutes and staff reports from those votes are public, and
they are a ready made template for the arguments that persuaded a council near
you.

The practical pressure points are almost always local and almost always procedural. Camera
contracts come up for renewal, budgets get approved in public meetings, and
council agendas are published in advance. The questions that tend to land:

- What is the retention period, and why that number?
- Which outside agencies can query our cameras, and who approved that?
- Has anyone reviewed the audit logs, and what did the review find?
- What happens to an officer who runs a search without a valid reason, and has
  that ever happened here?

Ask them in writing, before a renewal vote, with the audit log in your hand.
