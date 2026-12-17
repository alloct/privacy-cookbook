---
title: AI Chats as Evidence
description: Real cases where prompts and AI conversations reached investigators and courts, how they got there, and what the law currently requires.
tags:
  - ai
  - legal-process
  - case-studies
status: published
last_reviewed: 2026-12-17
---

::: note Allegations and outcomes
Some cases below are still at the charging stage. Where that's true, the
entry says so, and the defendant is presumed innocent. The point of these
cases is the route the AI data took to investigators, not the crimes.
:::

Since 2025, AI conversations have appeared in criminal complaints, search
warrants, privilege rulings and trial evidence. Two routes recur: **the
device** (investigators read the chat app on a seized or surrendered phone)
and **the provider** (legal process served on OpenAI, xAI and others). Most
privacy advice addresses only the second.

## Cases

### The Palisades Fire (2025–2026)

In October 2025 federal prosecutors charged Jonathan Rinderknecht with
starting the fire that became the Palisades Fire, which killed 12 people in
Los Angeles. The complaint cited ChatGPT activity: an image he generated in
July 2024 of a burning forest with people fleeing, and a question he allegedly
asked ChatGPT during his 911 calls, whether someone is at fault if a fire is
started by their cigarettes.[^axios] Prosecutors presented the ChatGPT
material at trial alongside phone location data, video and witness
testimony. The first trial ended in a mistrial on 26 June 2026, with jurors
deadlocked 10–2 for acquittal.[^mistrial] At a retrial he was convicted on 20
November 2026 of two federal arson counts; sentencing is set for 17 March
2027.[^verdict][^doj-case]

*Not established in the sources we checked:* whether the ChatGPT records
came from OpenAI or from his phone, and how much weight they carried at the
retrial.

### The Missouri State vandalism (2025)

In August 2025, 17 cars were damaged in a Missouri State University parking
lot. Police found a ChatGPT conversation on the suspect's phone in which he
allegedly described the damage and asked whether he would go to jail. It
went into the probable-cause statement alongside surveillance footage,
witnesses and phone location data.[^reg] He pleaded guilty in
2026.[^plea] The chat came from **his own phone**, not from OpenAI.

### The Las Vegas Cybertruck explosion (2025)

Las Vegas police said the man who detonated a Cybertruck outside a hotel on
1 January 2025 had used ChatGPT to research explosives, ammunition and
fireworks laws, and the sheriff called it a "game-changer." The attacker <!-- style-ok -->
died in the explosion; there was no prosecution.[^npr]

### The first known federal warrant to OpenAI (2025)

In October 2025 Forbes reported what it called the first known federal
search warrant for OpenAI user data. Homeland Security Investigations was
pursuing the alleged administrator of a child-abuse site, who had mentioned
two prompts to an undercover agent. Neither prompt related to the crime.
Investigators had already identified him through details he'd revealed in
conversation. The warrant sought his ChatGPT records anyway.[^gizmodo]

### Grok prompts in a harassment case (2026)

In January 2026 the FBI obtained, by search warrant, Grok prompts allegedly
used to generate about 200 pornographic videos of a woman resembling the
wife of a man the suspect was accused of harassing and swatting.[^404]

### Privilege lost: *United States v. Heppner* (2026)

The FBI seized a defendant's Claude conversations about his own case. In
February 2026 the court held they were not privileged. See
[Sensitive Data](/ai/sensitive-data/#there-is-no-privilege).[^heppner]

## How providers respond

OpenAI's law-enforcement policy requires a subpoena, court order or warrant
for account information, and a warrant (or equivalent) for the content of
conversations. It may disclose without process in an emergency involving
danger of death or serious injury, and it generally notifies users unless
legally barred.[^oai-policy] Its transparency report for July to December
2025 lists 75 content requests (62 with data disclosed, covering 84
accounts) and 224 non-content requests (146 with data disclosed, 307
accounts), plus 10 emergency requests.[^oai-report]

Stanford's Riana Pfefferkorn argues that prompts and responses count as
"contents of electronic communications" under the US Stored Communications
Act, so content generally needs a warrant. The government's applications in
the OpenAI and xAI cases cited the Act's warrant provisions.[^stanford] In
June 2026 the Supreme Court held in *Chatrie v. United States* that location
history held by a tech company is still protected by the Fourth
Amendment.[^chatrie] Whether that reasoning extends to AI conversations
hasn't been tested.

Outside legal process, providers also look on their own initiative: OpenAI
says it may refer conversations showing an imminent threat to others to law
enforcement.[^oai-safety]

## The defensive lesson

- **The phone is the easier route.** A chat history on an unlocked or seized
  device needs no request to the provider. History settings, auto-delete and
  [device encryption](/data/encryption/) matter as much as the provider's
  policy.
- **Data that doesn't exist can't be produced.** Training opt-outs don't
  shorten retention. Deleting chats, using temporary modes, or using
  [services that don't keep logs](/ai/private-options/) or
  [local models](/ai/self-hosting/) does.
- **Your account ties the chat to you.** Every warrant above targeted an
  account. The provider knows the email, payment method and IP address
  behind it.
- **People treat AI like a diary.** In most of these cases the chats
  weren't plans. They were people thinking out loud, and that habit is
  worth watching in yourself.

[^axios]: Axios, [report on the ChatGPT material in the Palisades Fire complaint](https://www.axios.com/2025/10/08/jonathan-rinderknecht-palisades-fire-chatgpt) (8 October 2025). See also US Attorney's Office, C.D. Cal., [press release on the arrest](https://www.justice.gov/usao-cdca/pr/florida-man-arrested-federal-criminal-complaint-alleging-he-maliciously-started-what) (8 October 2025).
[^mistrial]: TechDogs, [report on the ChatGPT logs and the mistrial](https://www.techdogs.com/tech-news/td-newsdesk/prosecutors-used-chatgpt-logs-as-evidence-in-palisades-fire-trial-but-jury-wasnt-convinced) (29 June 2026), citing The Verge and Reuters. *We could not reach a primary source for the 10–2 split.*
[^verdict]: ABC News, [report on the retrial verdict](https://abcnews.com/US/man-accused-starting-blaze-palisades-fire-found-guilty/story?id=138333631) (20 November 2026).
[^doj-case]: US Attorney's Office, C.D. Cal., [United States v. Jonathan Rinderknecht](https://www.justice.gov/usao-cdca/united-states-v-jonathan-rinderknecht) (case page, updated 25 November 2026).
[^reg]: The Register, [report on the ChatGPT conversation in the vandalism case](https://www.theregister.com/2025/10/02/chatgpt_vandalism_spree/) (2 October 2025).
[^plea]: Dexerto, [report on the guilty plea](https://www.dexerto.com/entertainment/student-pleads-guilty-to-smashing-up-cars-after-he-admitted-it-all-to-chatgpt-3365258/) (15 May 2026). *Secondary source; we couldn't find court records online.*
[^npr]: NPR, [report on the Cybertruck investigation](https://npr.org/2025/01/07/nx-s1-5251611/cybertruck-explosion-las-vegas-chatgpt-ai) (7 January 2025).
[^gizmodo]: Gizmodo, [report on the DHS warrant to OpenAI](https://gizmodo.com/dhs-asks-openai-to-unmask-user-behind-chatgpt-prompts-possibly-the-first-such-case-2000674472) (20 October 2025), summarizing Forbes.
[^404]: 404 Media, [report on the FBI warrant for Grok prompts](https://404media.co/fbi-subpoenaed-x-to-get-grok-prompts-used-to-create-nonconsensual-porn) (25 February 2026).
[^heppner]: Orrick, [analysis of United States v. Heppner](https://orrick.com/en/Insights/2026/03/Court-Rules-AI-Conversations-Are-Not-Privileged-What-United-States-v-Heppner-Means-for-You) (March 2026).
[^oai-policy]: OpenAI, [Law Enforcement Policy](https://cdn.openai.com/pdf/openai-law-enforcement-policy-v.2025-12.pdf) (v. December 2025).
[^oai-report]: OpenAI, [Government Requests for User Data, H2 2025](https://cdn.openai.com/trust-and-transparency/report-2025h2-government-requests-for-user-data.pdf).
[^stanford]: Riana Pfefferkorn, Stanford CIS, [Applying federal digital communications privacy law to hosted AI models](https://cyberlaw.stanford.edu/blog/2026/03/applying-federal-digital-communications-privacy-law-to-hosted-ai-models/) (31 March 2026).
[^chatrie]: EFF, [analysis of the Chatrie ruling](https://www.eff.org/deeplinks/2026/06/victory-supreme-court-says-constitution-protects-peoples-location-data) (29 June 2026).
[^oai-safety]: OpenAI, [Helping people when they need it most](https://openai.com/index/helping-people-when-they-need-it-most/) (26 August 2025).
