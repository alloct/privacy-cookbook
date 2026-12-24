---
title: "Canada: Police need authorization to get your IP address"
description: In R. v. Bykovets (2024) the Supreme Court of Canada held 5 to 4 that an IP address carries a reasonable expectation of privacy, so police cannot simply ask a company for it.
date: 2024-03-01
kind: ruling
tags:
  - canada
  - ip-addresses
  - warrants
  - charter
status: published
last_reviewed: 2026-12-24
---

::: note Status: final
An older story, written up in December 2026 with what has happened since.

**R. v. Bykovets, 2024 SCC 6**, Supreme Court of Canada, 1 March 2024, decided
5 to 4. It cannot be appealed.

- It builds on *R. v. Spencer* (2014), which protected the name and address
  behind an internet account.
- [Bill C-22](/news/canada-c-22-lawful-access/), passed in December 2026,
  creates new police powers in the same area. OpenMedia, a group that opposed
  the bill, says it will support a court challenge that relies on this ruling.

Checked against the Court's own case summary on 24 December 2026.
:::

## The short version

An IP address is the number that identifies your internet connection to the
sites you use. The Supreme Court of Canada ruled that when police ask a company
for one, that is a search under section 8 of the Charter. They need prior legal
authorization, such as a court order.

The majority saw the IP address as the first step toward learning who someone
is and what they do online.

## What happened

Calgary police were investigating fraudulent online purchases from a liquor
store. They asked Moneris, the store's payment processor, for the IP addresses
used, and Moneris gave them two. Only then did police get a court order, which
made the internet provider name the customers behind those addresses.

The trial judge said no search had taken place when Moneris answered, because
an IP address alone does not identify anyone. The Alberta Court of Appeal
agreed, with one judge dissenting. The Supreme Court overturned the convictions
and ordered a new trial.

Justice Karakatsanis wrote for the majority. Justice Côté, joined by Chief
Justice Wagner and Justices Rowe and O'Bonsawin, dissented. In their view the
addresses revealed only which internet provider to ask, which is not private
information. The majority answered that getting authorization is "not an onerous
investigative step."

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**If you are in Canada**, police need authorization before a company hands
them your IP address. The ruling covers requests by the state. It does not stop
sites from logging your address or sharing it with advertisers.

**If you rely on not being identified online**, the ruling adds a legal step,
not a technical barrier. With a court order, police can still go from an
address to a name.

**If you are outside Canada**, this ruling does not apply to you.

## What to do

- **Assume every site logs your IP address.** Decide per activity whether that
  matters.
- **Use a VPN to hide your address from sites, and know its limit.** The VPN
  provider then sees it instead. See [VPNs](/network/vpns/).
- **Use Tor Browser when being identified would harm you.** Its limits are in
  [Tor](/network/tor/).
- **Follow how C-22 is applied.** It lets police ask a telecom provider,
  without a warrant, whether it serves a particular person or account.

## Sources

- Supreme Court of Canada, [Case in Brief: R. v. Bykovets](https://scc-csc.ca/judgments-jugements/cb/2024/40269/) (1 March 2024)
- Supreme Court of Canada, [R. v. Bykovets, 2024 SCC 6](https://decisions.scc-csc.ca/scc-csc/scc-csc/en/20302/1/document.do), full judgment including the dissent
- OpenMedia, [statement on the passage of Bill C-22](https://openmedia.org/press/item/bill-c-22s-passage-is-a-generational-mistake) (December 2026). An advocacy group that opposed the bill; cited only for its own plans.
