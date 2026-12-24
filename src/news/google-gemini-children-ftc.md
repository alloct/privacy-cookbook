---
title: "US: Google settles over Gemini for children"
description: Google agreed to a record $1 billion penalty after the FTC charged that it switched on Gemini and AI search for children under 13 without proper notice to parents or their consent.
date: 2026-12-16
kind: enforcement
tags:
  - united-states
  - children
  - ai
  - ftc
status: published
last_reviewed: 2026-12-24
---

::: warning Status: proposed settlement, awaiting court approval
The FTC's case against **Google LLC** over Gemini, No. 5:26-cv-16100, filed in
the US District Court for the Northern District of California on 16 December
2026, together with a stipulated order that Google agreed to.

- The order takes effect only once a judge approves and signs it.
- The charges are the FTC's allegations. Under the order Google neither admits
  nor denies them.
- Most controls are due 120 days after the judge signs, or up to 150 if Google
  gets an extension. For family accounts, the AI-free search option is due 90
  days after that.

Checked against the FTC's press release and the proposed order on 24 December
2026. We found no report that a judge has signed it.
:::

## The short version

The US Federal Trade Commission says Google turned on its Gemini chatbot, and
the Gemini-powered AI mode in Google Search, by default for children under 13
in 2025, without telling parents clearly or getting their consent. Children's
accounts collected personal information through Gemini as a result.

To settle, Google agreed to pay $1 billion, the largest penalty ever under
the Children's Online Privacy Protection Act (COPPA). Once a court approves
the order, Google must give parents and schools a way to switch Gemini off,
offer children a version of Search with no AI chatbot modes, and delete what
Gemini collected from children unless a parent or school chose to keep it.

## What happened

COPPA requires services aimed at children under 13, or that know they are
dealing with one, to give parents notice and get their verifiable consent
before collecting the child's personal information. A material change in how
that information is collected needs fresh notice and consent.

According to the FTC's complaint:

- **April 2025.** Google changed the COPPA notice shown to parents when they
  set up a child's account. It did not clearly say that Gemini would be on by
  default. Mentions of Gemini and "generative AI" sat behind "show more"
  buttons. Parents with existing child accounts got an email that did not say
  outright that the service would be on.
- **May 2025.** Google gave children under 13 the same version of Gemini it
  offered teenagers, without extra safeguards. The FTC says this reversed an
  earlier plan to wait for a version built for younger children, and went
  ahead despite warnings from Google's own staff. According to the complaint,
  internal testing got brand recommendations for a "vape starter kit," and the
  advocacy group Common Sense Media got a cheerful answer about a first sexual
  experience.
- **AI search.** Google also built Gemini into Search through AI mode.
  Unlike the Gemini chatbot, parents and schools had no way to turn this off.

The FTC voted 2 to 0 to file the complaint and the proposed order.

Google said in a blog post that schools and families "want more control over AI
products for students," and that school administrators, and parents through
Family Link, will be able to choose a version of Search without AI Overviews, AI
Mode or Lens.

## What the order requires

If the court approves it, Google must:

- pay a $1 billion civil penalty;
- offer children under 13 a version of Search with no AI chatbot modes, which
  the order calls "Search Web mode," and let parents and schools choose it
  without being charged more or treated worse for doing so;
- give parents a control to turn Gemini on and off for their child;
- delete personal information Gemini collected from children, unless a
  parent agreed to keep it or a school manages its deletion;
- stop misrepresenting how far its conversational AI is designed for
  children and what its parental controls and privacy settings do;
- run a program to keep its conversational AI services in line with COPPA.

The order bars Google from using a child's data without a parent's consent. We
found no separate rule in it about training AI models on children's
conversations.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**If you manage a Google account for a child under 13**, through Family Link
or a school, Gemini may have been switched on for that child since 2025
without you choosing it. What the child typed into it was collected. The
order will eventually give you a clear switch and a deletion right, but until
the court signs it and Google ships the controls, nothing changes
automatically.

**If you run a school's Google Workspace**, Google says administrators will be
able to pick a Search version without AI Overviews, AI Mode or Lens. That is
not available yet.

**If you are an adult Gemini user**, this case does not change your settings.
It is a reminder that AI features often arrive switched on, with the notice
buried behind a "show more" link.

## What to do

- **Check your child's account now.** In Family Link, look through the
  child's Google account settings for Gemini and activity controls, and turn
  off what you did not choose where a control exists. The FTC says AI mode in
  Search had no off switch, so for now the only control there is which
  search tool the child uses. Ask the school how it has configured Gemini and
  AI search for students.
- **Review and delete Gemini history.** The settings are the same ones adults
  use. See [AI Privacy Settings](/ai/data-settings/) for where Gemini keeps
  activity and how to turn it off.
- **Talk to your child about what they type into chatbots.** Treat a
  chatbot conversation as something a company stores. See
  [How AI Services Use Your Data](/ai/how-your-data-is-used/) and
  [I Tell AI Chatbots Personal Things](/paths/ai-chatbots/).
- **Watch for the new controls.** When Google ships the AI-free Search option
  and the Gemini switch for parents, turn them on if they suit your family.
  If you help relatives set up devices, see
  [I'm Helping Someone Less Technical](/paths/helping-family/).

## Sources

- Federal Trade Commission, [FTC Will Require Google to Pay Record $1 Billion to Settle Charges it Violated Children's Privacy Law by Turning its Gemini Service on by Default for Children](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law) (16 December 2026)
- Federal Trade Commission, [Complaint against Alphabet Inc.](https://www.ftc.gov/system/files/ftc_gov/pdf/2423011-AlphabetInc-Complaint.pdf) and [proposed stipulated order](https://www.ftc.gov/system/files/ftc_gov/pdf/2423011-Alphabet-StipulatedOrder.pdf) (December 2026)
- Federal Trade Commission, [Children's Online Privacy Protection Rule (COPPA)](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa)
- The Record, [Google agrees to $1 billion fine for requiring AI search for children](https://therecord.media/google-ai-overview-ftc) (17 December 2026), including Google's response
