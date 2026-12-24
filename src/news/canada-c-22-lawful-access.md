---
title: "Canada: Bill C-22, the Lawful Access Act"
description: Canada's lawful access law passed in December 2026. It lets police confirm which services you use without a warrant, allows metadata retention on everyone for up to six months, and lets the government order providers in secret to build surveillance capabilities.
date: 2026-12-16
kind: law
tags:
  - canada
  - lawful-access
  - metadata
  - encryption
status: published
last_reviewed: 2026-12-24
---

::: warning Status: law, not yet in force
**Bill C-22, An Act respecting lawful access** (Lawful Access Act, 2026).
45th Parliament, 1st session. Received royal assent on 16 December 2026 as
Statutes of Canada 2026, chapter 34.

- **Part 1** (new police and CSIS powers) comes into force 180 days after royal
  assent, which puts it around mid-June 2027.
- **Part 2** (provider obligations and metadata retention) comes into force on
  a date set by cabinet. Nothing happens under it until regulations name which
  providers it covers, and none have been named yet.

Checked against LEGISinfo and the Library of Parliament legislative summary on
24 December 2026.
:::

## The short version

C-22 does three things that matter for ordinary people in Canada.

1. **Police can ask a telecom provider whether you are its customer, without a
   warrant.** That answer is a lead: it tells investigators which company to
   get a production order against next.
2. **The government can require designated providers to keep metadata on
   every user for up to six months.** That is records of communications, not
   their content, kept whether or not anyone is suspected of anything.
3. **The Minister of Public Safety can order a specific provider to build or
   maintain surveillance capabilities, and the provider may not tell you.**
   The order has to be approved by the Intelligence Commissioner, but there is
   no public register of orders.

It does not let police read your messages without a warrant, and it says
outright that a provider cannot be forced to break encryption that it does not
control. Whether it can be used to make providers weaken encryption that they
do control is the most disputed question about the law, and the Senate voted
down an amendment that would have settled it.

## Where it came from

Canada has been trying to pass "lawful access" legislation for twenty years.
Bills in 2005, 2009, 2010 and 2012 died or were withdrawn, the 2012 one
(Bill C-30) after a public backlash over warrantless access to subscriber
information. A narrower bill, C-13, passed in 2014 without the warrantless
access and without obligations on providers to build interception capability.

The current version started as Parts 14 and 15 of Bill C-2, the Strong Borders
Act, tabled in June 2025. After strong opposition the government split the
border measures off into a separate bill and reworked the lawful access parts.
The result, C-22, was tabled on 12 March 2026 by Public Safety Minister Gary
Anandasangaree. Compared with C-2 it narrowed the warrantless demand, added
Intelligence Commissioner approval for ministerial orders, and added a
parliamentary review after three years. It also added the metadata retention
power, which C-2 did not have.

| Stage | Date |
| --- | --- |
| Tabled in the House of Commons | 12 March 2026 |
| Passed the House, with 29 committee amendments | 18 June 2026 |
| Passed the Senate with amendments, 58 to 6 | 3 December 2026 |
| House accepted some Senate amendments, rejected others | 9 December 2026 |
| Senate did not insist on its amendments | 14 December 2026 |
| Royal assent | 16 December 2026 |
| Part 1 in force | 180 days after royal assent |
| Part 2 in force | when cabinet decides, then regulations |

## What Part 1 allows

Part 1 amends the Criminal Code and the CSIS Act. The key thresholds are
"reasonable grounds to suspect," the lowest standard in Canadian criminal
procedure, rather than "reasonable grounds to believe."

**Confirmation of service demands.** Police, and CSIS through a parallel
power, can demand that a telecommunications provider confirm whether it
provides or has provided service to a specified person, account, or
identifier. No judge is involved. The provider gets at least 24 hours to
answer and can be ordered not to tell you about the demand for up to a year.
Providers may also answer voluntarily.

**Subscriber information production orders.** With a judge's order, police can
make any person who "provides services to the public" hand over subscriber
information. That is broader than telecom companies, and the bill's
definition of subscriber information is broader than the one the Supreme Court
of Canada used in *R v Spencer*: name, address, phone number, email,
pseudonyms, account identifiers, and information about the service and the
devices used with it.

**Warrantless access in emergencies.** The exigent circumstances power is
expanded so that police can seize subscriber information, transmission data,
and tracking data without a court order when the situation is urgent.

**Foreign requests.** Canadian police can ask foreign providers directly for
transmission data and subscriber information, and Canadian courts can enforce
foreign production orders against providers here. This is groundwork for
Canada's participation in the Budapest Convention's Second Additional Protocol
and a possible data access agreement with the United States.

**Public and volunteered information.** The bill states for greater certainty
that police need no order to obtain information that is already public.

## What Part 2 requires

Part 2 creates a new statute, the *Supporting Authorized Access to Information
Act*. It applies to "electronic service providers," which covers anyone
providing electronic services to people in Canada. That plausibly includes
messaging apps, email providers, cloud storage, VPNs, and social networks, not
only phone and internet companies.

**Core providers and technical capabilities.** Cabinet can designate classes
of providers as "core providers" and make regulations requiring them to build
and maintain the technical capability to hand over information when
authorised. No classes have been designated yet. Until they are, nobody has
these obligations.

**Metadata retention.** Regulations can require core providers to retain
categories of metadata for up to six months. The bill as tabled said one year;
the House committee cut it to six months. Regulations cannot require retention
of communication content, web browsing history, or social media activity, and
the categories must be essential for investigations or intelligence. Retained
data is accessed through the usual warrants and orders, but it exists for
everyone, suspected or not. The bill does not define "metadata" in a way that
settles exactly what this covers.

**Secret ministerial orders.** The Minister can order a specific provider to
do things that go beyond the regulations. Each order needs Intelligence
Commissioner approval, must weigh privacy and cybersecurity impacts, and lasts
at most two years. The House committee removed a way to extend orders without
going back to the Intelligence Commissioner. The provider may not disclose
information about the order unless the Minister authorises it. You will not
know if your provider has received one.

**Encryption.** Nothing in Part 2 requires a provider to decrypt information,
or to guarantee it can, unless the provider supplied the encryption and has the
means to decrypt it. This is the clause that matters most for choosing
services, and it cuts both ways: it protects end-to-end encrypted services
where only the users hold keys, and it offers no protection where the provider
holds them.

**Systemic vulnerabilities.** A provider is not required to comply with an
obligation that would create a systemic vulnerability or prevent one from being
fixed. The bill defines this as a vulnerability creating a "credible risk" of
unauthorised access, measured against recognised international standards. A
provider that disagrees with an order challenges it in the Federal Court, which
has exclusive jurisdiction, while the order itself stays confidential.

**Penalties.** Administrative penalties reach $250,000 per day for a company,
and criminal fines reach $500,000 on summary conviction. Each day an offence
continues counts as a separate one.

## The encryption fight

On the last day of Senate debate, Senator Yuen Pau Woo moved an amendment to
bar the government from compelling providers to decrypt information or to
"circumvent or weaken" any electronic protection, including end-to-end
encryption. It was defeated 49 to 13. Senators opposing it argued both that it
would undermine the framework and that it was unnecessary because the bill
does not touch end-to-end encryption. Asked how it could be both, Senator Tony
Dean answered, "I obviously believe it can." Public Safety Canada's position is
that the Act already protects end-to-end encrypted communications.

The House also rejected a Senate amendment requiring that every obligation
imposed by regulation or order be necessary and proportionate. The minister, Gary
Anandasangaree, says the law strikes "the appropriate balance" between privacy
and police powers. The House accepted one
amendment that makes it easier for a provider to refuse an order on security
grounds, which OpenMedia described as an improvement that is "not airtight."

Signal has said that it would leave Canada rather than compromise its service. Whether that becomes necessary depends on
regulations and orders that have not been written yet.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/). C-22 changes
different things for different people.

**If you are an ordinary user**, the main change is the baseline. Once Part 2
regulations are in place, records of who you contacted, when, and from where
may be kept for six months by default, by providers that previously deleted
them sooner. Retained data is a target for breaches and for any future law
that lowers the bar to access it. Your message content is not covered.

**If you might become the subject of an investigation**, including as a
journalist, activist, lawyer, or source, the warrantless confirmation of
service demand matters most. It makes it cheap to map which services you use,
on suspicion rather than belief, and you will not be told. Pseudonymous
accounts are explicitly part of "subscriber information," so a pseudonym tied
to a payment card or phone number is only as private as the provider's
records.

**If you run a service for people in Canada**, you may be designated a core
provider or served a ministerial order, and you could be barred from saying
so. Plan now for what you would retain and what you could hand over.

## What to do

These steps make sense regardless of how the regulations turn out.

- **Use end-to-end encryption where you hold the keys.** The decryption
  exemption only protects you when the provider cannot decrypt. That means
  [Signal or similar messengers](/recommendations/messengers/), and for cloud
  storage, either end-to-end encrypted options (such as Apple's Advanced Data
  Protection) or [encrypting files yourself](/data/encryption/) before upload.
- **Assume metadata is kept, and reduce what exists.** Content protection does
  nothing for metadata. See [Communication Metadata](/communications/metadata/)
  for what leaks and which tools reduce it.
- **Separate identities that need separating.** A confirmation of service
  demand only works if there is a link between you and the account. Keep
  sensitive accounts off your main phone number, email, and payment methods.
  See [Identity Compartmentalization](/opsec/compartmentalization/).
- **Prefer providers that collect little in the first place.** A provider that
  never records an IP address or a contact list has nothing to retain. Check a
  service's documented data collection, not its marketing.
- **Do not assume a VPN takes you out of scope.** A VPN service offered to
  people in Canada is plausibly an electronic service provider under Part 2.
  See [VPNs](/network/vpns/) for what a VPN does and does not protect.

## Where public input still counts

The law is passed, but most of what it will actually do is still undecided.

- **Regulations.** Public Safety Canada says it will consult industry, police,
  and privacy advocates on the regulations that designate core providers and
  set retention categories. Draft regulations are published in the *Canada
  Gazette, Part I* for public comment before they are final. That is the next
  real decision point.
- **The courts.** OpenMedia has said it will support a Charter challenge,
  citing *R v Spencer* (2014) and *R v Bykovets* (2024), in which
  the Supreme Court held that subscriber information and IP addresses carry a
  reasonable expectation of privacy.
- **Parliamentary review.** The Act must be reviewed by Parliament three years
  after it comes into force.
- **Your MP.** Members of Parliament can be asked to press for the rejected
  amendments, explicit encryption protection and a necessity and
  proportionality test, in future legislation.

## Sources

- [LEGISinfo: C-22, 45th Parliament, 1st session](https://www.parl.ca/LegisInfo/en/bill/45-1/C-22) (official status and stages)
- [Library of Parliament legislative summary of Bill C-22](https://lop.parl.ca/sites/default/files/researchpublications/legislativesummaries/pdf/45-1/pv_45-1-c22-e.pdf)
- [Public Safety Canada: "Lawful access legislation to keep Canadians safe receives Royal Assent"](https://www.canada.ca/en/public-safety-canada/news/2026/12/lawful-access-legislation-to-keep-canadians-safe-receives-royal-assent.html) (16 December 2026)
- [Public Safety Canada: Backgrounder on the Supporting Authorized Access to Information Act](https://www.canada.ca/en/public-safety-canada/news/2026/03/backgrounder--securing-access-to-information-in-bill-c-22.html) (March 2026)
- [Fasken: "The Government of Canada introduces Bill C-22"](https://www.fasken.com/en/knowledge/2026/03/the-government-of-canada-introduces-bill-c22) (comparison with Bill C-2, March 2026)
- [Citizen Lab: "(Un)forced Errors", analysis of Bill C-22](https://citizenlab.ca/research/analysis-of-proposed-surveillance-law-expansion-under-bill-c-22/) (June 2026)
- [Michael Geist: Senate passes Bill C-22 after rejecting an encryption safeguard](https://www.michaelgeist.ca/2026/12/i-obviously-believe-it-can-senate-passes-bill-c-22-after-rejecting-an-encryption-safeguard-as-both-unnecessary-and-harmful-to-lawful-access/) (December 2026)
- [OpenMedia: "Bill C-22's passage is a generational mistake"](https://openmedia.org/press/item/bill-c-22s-passage-is-a-generational-mistake) (December 2026)
- [Citizen Lab: Signal warns it would pull out of Canada](https://citizenlab.ca/signal-warns-it-would-pull-out-of-canada-if-made-to-comply-with-lawful-access-bill/) (2026)
- [CP24 / Canadian Press: lawful access bill clears final legislative hurdle](https://www.cp24.com/news/canada/2026/12/16/federal-lawful-access-bill-clears-final-legislative-hurdle-awaits-royal-assent/) (December 2026)
- Background on earlier attempts: [Protecting Canadians from Online Crime Act (Bill C-13, 2014)](https://en.wikipedia.org/wiki/Protecting_Canadians_from_Online_Crime_Act)
