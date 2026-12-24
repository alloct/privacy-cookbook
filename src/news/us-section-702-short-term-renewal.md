---
title: "US: Congress votes to extend Section 702 to June 2027"
description: Congress passed a six-month renewal of the US warrantless foreign surveillance power, Section 702, without a warrant requirement for searches of Americans' communications.
date: 2026-12-20
kind: law
tags:
  - united-states
  - surveillance
  - section-702
  - metadata
status: published
last_reviewed: 2026-12-24
---

::: warning Status: passed Congress, signature not confirmed
A short-term renewal of Section 702 of the Foreign Intelligence Surveillance
Act (FISA), carried in Senate bill S. 1353, which began as a bill about a war
memorial.

- Passed the House 333 to 88 on 16 December 2026 and the Senate 73 to 25 on
  20 December 2026.
- Extends Section 702 to 17 June 2027, when all collection under it must stop
  unless Congress acts again.
- **Not confirmed as signed.** As of 24 December 2026 we found no report that
  President Trump has signed it. He is expected to.
- **Conditional.** It takes effect only if, within 45 days of enactment, the
  Director of National Intelligence certifies that two things are done: the
  release of a March 2026 surveillance court opinion, and a full accounting to
  Congress of payments from the Treasury's Judgment Fund.
- **The opinion was released on 21 December 2026,** with redactions. We found
  no confirmation that the accounting has been delivered.

Checked against the released court opinions and reporting on 24 December 2026.
We could not open the bill's page on congress.gov.
:::

## The short version

Section 702 lets US intelligence agencies collect the communications of
people outside the United States who are not US citizens or residents, from
US companies such as Google, Microsoft, Apple and Meta, without an
individual warrant. Americans' messages are swept in whenever they talk to
someone who is targeted, and the FBI can search that collection for
Americans by name without a warrant.

Congress has voted to renew the power until 17 June 2027, with no new warrant
requirement. In exchange, the government had to release a secret court opinion
from March 2026. It shows that some FBI search tools ran searches of this data,
including for Americans, without the required safeguards or records. The debate
over reform moves to the first half of 2027.

## What happened

Section 702 was created in 2008 and has been renewed several times. The
statute lapsed in June 2026 after Congress failed to agree on a renewal.
Collection continued anyway, because the program's yearly certifications stay
in force until March 2027 under transition rules.

| Stage | Date |
| --- | --- |
| Surveillance court issues its opinion | 17 March 2026 |
| Section 702 statute lapses | June 2026 |
| Review court partly upholds that opinion | 16 December 2026 |
| House passes short-term renewal, 333 to 88 | 16 December 2026 |
| Senate passes it, 73 to 25 | 20 December 2026 |
| Both court opinions released | 21 December 2026 |
| Renewal expires | 17 June 2027 |

The bill was a compromise. Republican leaders had wanted a three-year
renewal. House Democrats agreed to a short one in return for two disclosure
conditions: release of the March 2026 opinion, and an accounting of payments
from the Judgment Fund, which the government uses to pay settlements.

### What the court opinions say

The Foreign Intelligence Surveillance Court (FISC) looked at tools that let FBI
staff filter results they had already pulled up. It found that some of these
filters were new searches, which should have been logged and justified like any
other. One advanced filter used the accounts of people in a conversation as
search terms. The FBI had switched it off and brought it back with changes in
June 2025, and similar problems then turned up in other tools. The court said
government reporting on this had been "significantly incomplete."

On 16 December 2026 the court that reviews the FISC's decisions agreed that
filtering can count as a search. It disagreed about another category,
administrative searches using terms such as case numbers, which it said the FISC
had been wrong to treat as searches in general. The case goes back to the FISC to
look at revised procedures.

Senators Ron Wyden and Adam Schiff had said that the opinion "details serious
abuses of Americans' rights." The Office of the Director of National
Intelligence says that the higher court narrowed the March ruling, and that
written justifications and audit logs are now required for these searches.

Senator Mike Lee pushed for an amendment requiring a warrant before the FBI
searches 702 data for Americans. The bill passed without it. Lee said he let the vote
go ahead after making "progress" with the Director of National Intelligence
and the FBI Director. The White House says next year's bill will include
reforms to how Americans' communications are accessed after a search. The
House that takes office in January has a Democratic majority and is
expected to push for stricter warrant rules.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/). For most
people, this renewal keeps the status quo rather than changing it.

**If you live outside the United States**, including in Canada, the UK or the
EU, you are who Section 702 is aimed at. Anything you store with or send
through a US company can be collected if you are targeted for foreign
intelligence purposes, which is a broad category and does not require
suspicion of wrongdoing. That was true before this vote and stays true.

**If you are in the United States**, your communications are collected when
you talk to a foreign target, and the FBI can search for them without a
warrant. Journalists, lawyers, activists and anyone with family or business
contacts abroad are most exposed.

**For everyone**, the opinions show that the limits on searching this data
depend on how a "search" is defined. Expect that definition to be part of the
debate before June 2027.

## What to do

These steps hold up whatever Congress decides next.

- **Use end-to-end encryption where you hold the keys.** Section 702 collects
  from providers. If the provider cannot read your messages or files, it
  cannot hand over their content. Use
  [Signal or a similar messenger](/recommendations/messengers/) and
  [encrypt files yourself](/data/encryption/) before storing them in the cloud.
- **Assume metadata is collected.** Encryption hides content but not who you
  talk to and when. See [Communication Metadata](/communications/metadata/)
  for what leaks and which tools reduce it.
- **Think about where your data lives.** If you are outside the US, a provider
  that is not under US jurisdiction removes one route to your data, though
  your own country may have similar powers. See
  [Email](/communications/email/) for how to weigh a provider's jurisdiction.
- **Do not expect a VPN to help.** A VPN hides your traffic from your network,
  not from the service you are using. See [VPNs](/network/vpns/).
- **If you are in the US, tell your representatives what you think** before
  the June 2027 deadline, especially on a warrant requirement for searches of
  Americans' communications.

## Sources

- Foreign Intelligence Surveillance Court of Review, [opinion of 16 December 2026](https://www.intel.gov/assets/documents/702-documents/declassified/2026/20261216_FISC-R_Opinion_Public_Redacted_U.pdf) (redacted)
- Foreign Intelligence Surveillance Court, [opinion of 17 March 2026](https://www.intel.gov/assets/documents/702-documents/declassified/2026/March_17_2026_FISC_Cert_ABCD_Opinion_Redacted_U_compressed_version.pdf) (redacted)
- Government Executive, [FBI failed to track some searches of Americans' data, court says](https://www.govexec.com/technology/2026/12/fbi-failed-track-some-searches-americans-data-under-contentious-surveillance-program-court-says/417981/) (December 2026)
- Roll Call, [Short-term renewal of foreign data collection powers cleared](https://www.rollcall.com/2026/12/20/short-term-renewal-of-foreign-data-collection-powers-cleared) (20 December 2026)
- ZwillGen, [Section 702 Reauthorization Update](https://www.zwillgen.com/law-enforcement/fisa-section-702-reauthorization-extension-through-june-2027/) (21 December 2026), law firm analysis of the conditions
- The Record, [Senate approves FISA renewal, sending it to Trump](https://therecord.media/senate-approves-fisa-renewal-sending-it-to-trump) (20 December 2026)
- Al Jazeera (with AP and Reuters), [Bipartisan compromise clears US spy powers renewal, heads to Trump's desk](https://www.aljazeera.com/news/2026/12/20/bipartisan-compromise-clears-us-spy-powers-renewal-heads-to-trumps-desk) (20 December 2026)
- EPIC, [ODNI Releases FISA Section 702 Opinions and Procedures](https://epic.org/odni-releases-fisa-section-702-opinions-and-procedures-months-after-the-statutory-deadline/) (23 December 2026). EPIC campaigns for reform and is suing over the delay; cited for the release date.
