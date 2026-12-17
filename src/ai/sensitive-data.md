---
title: Sensitive Data and AI
description: Why AI chats have no legal privilege, what that means for health, legal, financial, and work information, and a short list of things not to type into a hosted assistant.
tags:
  - ai
  - minimization
status: published
last_reviewed: 2026-12-17
---

The way people use AI assistants (as a therapist, a lawyer, a doctor, a
confidant) is the way they used to talk to professionals with a legal duty
of confidentiality. The assistant has no such duty, and the law hasn't
created one.

## There is no privilege

In July 2025 OpenAI's CEO Sam Altman said that if you talk to ChatGPT about
your most sensitive problems and there's a lawsuit, "we could be required to
produce that," because the legal confidentiality that covers a doctor,
lawyer or therapist doesn't exist for AI conversations.[^altman]

In February 2026 a federal court made that concrete. In *United States v.
Heppner* (S.D.N.Y.), Judge Jed Rakoff held that a securities-fraud
defendant's conversations with Claude, in which he analyzed his own legal
situation before sharing the results with his lawyers, were protected by
neither attorney-client privilege nor the work-product doctrine. The FBI had
seized about 31 such documents. Part of the reasoning: Anthropic's consumer
privacy policy told him inputs could be used for training and disclosed to
third parties, including government authorities, so there was no reasonable
expectation of confidentiality.[^heppner]

In practice that means:

- **Talking to an AI about your legal problem can create evidence against
  you** that wouldn't exist if you'd only spoken to your lawyer. If you're in
  or near litigation or an investigation, ask your lawyer before using any
  AI tool on it.
- **The provider's privacy policy is part of the legal analysis.** Enterprise
  tools with negotiated confidentiality terms may be treated differently;
  as of this review no court has tested that.[^heppner]

## Health data

US health privacy law (HIPAA) binds healthcare providers, insurers and their
contractors. It doesn't bind a chatbot you chose to talk to. When OpenAI
launched ChatGPT Health in January 2026, letting users connect medical
records and apps such as Apple Health, privacy advocates pointed out that
records moved there leave HIPAA's protection. OpenAI's commitments (separate
encryption and isolation, no foundation-model training on that data) are
company promises it could change.[^health] The Center for Democracy and
Technology noted that OpenAI hadn't said how it would handle law-enforcement
requests for health data, a particular concern for reproductive
health.[^health]

The same applies to mental health. The conversations people are most likely
to have with an AI at 2 a.m. are the ones a [threat model](/start-here/threat-modeling/)
should treat most carefully.

## Work and other people's data

Pasting a client contract, a colleague's performance review, source code or
a customer list into a consumer AI account moves that data out of your
organization's control and onto the provider's retention schedule. It may
breach a confidentiality agreement or data protection law regardless of the
provider's settings. Use the tools your employer has contracted for, under
the terms it negotiated, or don't use AI for that task.

The same instinct applies to friends and family: their messages, photos and
medical details are theirs. Summarizing a group chat with a cloud AI shares
everyone's words, not just yours.

## What not to type into a hosted assistant

A short list, in the spirit of [data minimization](/data/data-minimization/):

- **Credentials and secrets.** Passwords, recovery codes, API keys, private
  keys, seed phrases. There's no reason an assistant needs them.
- **Government ID numbers and financial account numbers.** Redact them
  before pasting documents.
- **Anything about a legal matter you're involved in**, unless your lawyer
  has approved the tool.
- **Health details tied to your identity** that you wouldn't want an
  insurer, employer or court to read.
- **Other people's private information.**
- **Admissions.** If you wouldn't write it in an email to a stranger,
  don't write it to an assistant. See
  [AI Chats as Evidence](/ai/ai-chats-as-evidence/) for how often this has
  mattered.

When you need help with something sensitive, the options in order of
strength are: [run a model locally](/ai/self-hosting/), use a
[service designed not to keep your data](/ai/private-options/), or strip
the identifying details before you ask. "My friend has symptom X" is not
anonymization when your account has your name on it.

[^altman]: TechCrunch, [report on Sam Altman's remarks about legal confidentiality and ChatGPT](https://techcrunch.com/2025/07/25/sam-altman-warns-theres-no-legal-confidentiality-when-using-chatgpt-as-a-therapist) (25 July 2025), from his appearance on Theo Von's podcast.
[^heppner]: Orrick, [Court Rules AI Conversations Are Not Privileged: What United States v. Heppner Means for You](https://orrick.com/en/Insights/2026/03/Court-Rules-AI-Conversations-Are-Not-Privileged-What-United-States-v-Heppner-Means-for-You) (March 2026). Ruling dated 13 February 2026.
[^health]: The Record, [report on privacy concerns about ChatGPT Health](https://therecord.media/chatgpt-health-draws-concern-privacy-critics) (8 January 2026).
