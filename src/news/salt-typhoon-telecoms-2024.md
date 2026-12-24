---
title: "Salt Typhoon: Phone networks breached for spying"
description: US agencies said in November 2024 that hackers linked to China had broken into several phone companies, taken call records, and copied data tied to court-ordered police requests.
date: 2024-11-13
kind: breach
tags:
  - breach
  - united-states
  - canada
  - telecoms
  - metadata
  - encryption
status: published
last_reviewed: 2026-12-24
---

::: warning Status: confirmed by governments, full scope unknown
An older story, written up in December 2026 with what has happened since.

- **Confirmed:** the FBI and the US cybersecurity agency (CISA) confirmed the
  breaches on 13 November 2024. AT&T and Verizon are among the companies that
  have acknowledged being targeted.
- **Canada:** the Canadian Centre for Cyber Security said in June 2025 that
  three network devices at a Canadian telecom company had been compromised.
- **Attribution:** the US and Canadian governments blame hackers backed by the
  Chinese state. China has rejected the accusation.
- **Size:** FBI officials have said at least 200 companies were hacked
  worldwide. There is no public list of affected customers.

Checked against the US and Canadian agencies' statements on 24 December 2026.
:::

## The short version

A group known as Salt Typhoon got inside the networks of several US phone
companies. The FBI and CISA said it did three things: stole customer call
records, read the private communications of a small number of people (mostly in
government or politics), and copied information that had been subject to
court-ordered US law enforcement requests.

The third point matters for the encryption debate. Data tied to lawful police
requests ended up, according to the US government, with a foreign one.

## What happened

Press reports about the campaign appeared in October 2024. In December
2024 CISA published advice for "highly targeted" people that told them to use
only end-to-end encrypted communications. It named Signal as an example. The
guidance was updated in November 2025.

In June 2025 the Canadian Centre for Cyber Security said that the attackers
were "almost certainly" Chinese state-sponsored, specifically Salt Typhoon. At
one Canadian telecom company they had taken configuration files from three
devices in February 2025 and changed at least one so that traffic could be
collected. It expects the targeting of Canadian organizations to continue over
the following two years.

AT&T said in December 2024 that it saw no more activity by the hackers, and
Verizon said it had contained the incident. Both said that few customers were
affected. Verizon said a security firm had confirmed this but did not name it.

The Chinese embassy in New Zealand called the accusations unfounded and accused
the US of spying on others.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**For most people**, the likely exposure is call records: who you called or
texted and when. The agencies said that only a limited number of people had
the content of their communications taken.

**If you work in government, politics, journalism, law or defence**, treat
normal calls and SMS as readable by a foreign intelligence service.

**If you follow laws on police access**, critics of those laws cite this case as
evidence that access built for police can be used by others. It comes up over
[Canada's Bill C-22](/news/canada-c-22-lawful-access/) and
[the UK's order to Apple](/news/apple-adp-uk-2025/).

## What to do

- **Use an end-to-end encrypted app for calls and messages.** The phone
  company then carries data it cannot read. See
  [Messengers](/recommendations/messengers/).
- **Stop using SMS for login codes** where you can choose a passkey, security
  key or authenticator app. See
  [Multi-Factor Authentication](/accounts/multi-factor-authentication/).
- **Set a PIN on your mobile account** to make it harder for someone to move
  your number to their SIM card.
- **Keep your phone updated,** and replace it when updates stop.
- **Do not expect a VPN to fix this.** CISA advises its audience against
  personal VPNs because they move the risk from the phone company to the VPN
  company. See [VPNs](/network/vpns/).

## Sources

- FBI and CISA, [Joint Statement on the People's Republic of China Targeting of Commercial Telecommunications Infrastructure](https://www.cisa.gov/news-events/news/joint-statement-fbi-and-cisa-peoples-republic-china-prc-targeting-commercial-telecommunications) (13 November 2024)
- CISA, [Mobile Communications Best Practice Guidance, version 2.0](https://www.govinfo.gov/content/pkg/GOVPUB-HS2-PURL-gpo250552/pdf/GOVPUB-HS2-PURL-gpo250552.pdf) (24 November 2025)
- Canadian Centre for Cyber Security, [bulletin on PRC actors targeting telecommunications companies](https://www.cyber.gc.ca/en/guidance/cyber-threat-bulletin-prc-cyber-actors-target-telecommunications-companies-global-cyberespionage-campaign) (19 June 2025)
- TechCrunch, [list of companies and countries hacked by Salt Typhoon](https://techcrunch.com/2026/03/09/salt-typhoon-china-who-has-been-hacked-global-telecom-giants/) (9 March 2026)
- RNZ, [Chinese embassy rejects US accusations](https://www.rnz.co.nz/news/top/536000/chinese-embassy-rejects-us-accusations-of-salt-typhoon-hacking-operation) (8 December 2024)
- TechCrunch, [Verizon and AT&T statements on their networks](https://techcrunch.com/2024/12/30/verizon-says-it-has-secured-its-network-after-breach-by-china-linked-salt-typhoon-group) (30 December 2024)
