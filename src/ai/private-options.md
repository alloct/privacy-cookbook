---
title: Private AI Services
description: Hosted AI assistants built not to keep or read your conversations. What "private" can mean, how to check it, and the honest drawbacks of Duck.ai, Lumo, Confer, and Apple's Private Cloud Compute.
tags:
  - ai
  - tools
  - recommendations
status: published
last_reviewed: 2026-12-17
---

Background: [How AI Services Use Your Data](/ai/how-your-data-is-used/)
explains what a normal provider keeps. A private service should keep less,
be unable to read more, and tell you how to check.

## What "private" can mean

Claims fall into three tiers, from weakest to strongest:

1. **Policy.** "We don't log or train on your chats." You're trusting the
   company's word and its future legal obligations. A court order can change
   that, as OpenAI's 2025 preservation order showed.
2. **Separation.** A middleman strips your identity before forwarding the
   prompt to a model provider under a zero-retention contract. The model
   provider sees the content but not who sent it. The middleman sees who
   sent it but promises not to keep it.
3. **Confidential computing.** The model runs inside a hardware trusted
   execution environment (TEE), and your device checks a cryptographic
   attestation of the code before sending anything. The operator is designed
   to be unable to read prompts. This is the strongest tier available for
   hosted AI. It depends on the hardware vendors' security and on someone
   actually auditing the attested code.

**Criteria we use:** the tier of the claim, whether the client and server
code is published, whether the service needs an identifying account, what
happens to stored history, and which company's jurisdiction applies.

## Duck.ai: easy anonymity for occasional questions

**What it is:** DuckDuckGo's chat front end to several models, free without
an account.

**Why:** Tier 2. DuckDuckGo removes your IP address and other metadata, so
requests reach model providers as coming from DuckDuckGo. Providers agree to
zero data retention, and neither they nor DuckDuckGo train on your chats.
Some models are served by Tinfoil, which runs them in TEEs (tier 3 for those
models). Chats aren't stored by default; if you enable sync, they're stored
end-to-end encrypted.[^duck]

**Drawbacks:** the content of your prompt still reaches the model provider.
DuckDuckGo lists exceptions: OpenAI and Anthropic may hold chats in memory
for up to an hour for caching, Anthropic may retain chats where the law
requires or to combat misuse, and uploaded files are scanned for
CSAM.[^duck] Anything identifying you *in* the prompt identifies you.

## Proton Lumo: no-logs assistant from a privacy company

**What it is:** Proton's AI assistant, run on Proton's European
infrastructure.

**Why:** Proton says Lumo keeps no logs, doesn't train on your chats
(except anonymized feedback you choose to give), and stores history with
zero-access encryption. Prompts are encrypted so that only Lumo's GPU
servers can decrypt them, and the models (open-weight ones such as GLM 5.3
and Apertus 1.5) run only on servers Proton controls.[^lumo][^lumo-privacy]

**Drawbacks:** tier 1. The GPU servers decrypt your prompt to process it,
so the protection while the model runs is Proton's no-logs policy, not
hardware attestation. Proton says Lumo's code is open source, but its
privacy page doesn't link a repository.[^lumo-privacy] Saved history needs
a Proton account.

## Confer: confidential computing from Signal's founder

**What it is:** an AI assistant launched in January 2026 by Moxie
Marlinspike, Signal's founder.

**Why:** tier 3. Messages are encrypted using passkeys, and inference runs
on open-weight models inside a TEE with remote attestation. The design aims
for the operator never having access to conversations.[^confer]

**Drawbacks:** young service with a small track record. Free tier limited to
20 messages a day and five active chats; unlimited use costs $35 a
month.[^confer] Passkey support is smoothest on phones and recent Macs.
Confer says it publishes its full software stack and signs every release,
so the attested code can be checked,[^confer-tr] but we found no
independent audit.

## Apple Intelligence and Private Cloud Compute

**What it is:** Apple's AI features run on-device where possible, and
otherwise on Private Cloud Compute (PCC) servers.

**Why:** tier 3 by design. Apple promises stateless processing, no
privileged access for its staff, and verifiable transparency: researchers
can inspect the server software images.[^pcc]

**Drawbacks:** only for Apple's own features on Apple devices. In June 2026
Apple began running some PCC processing on Google Cloud hardware with NVIDIA
GPUs. It says the guarantees are the same, but that this implementation "is
not fully implemented" and protections will be added during
testing.[^pcc-google] Requests that Apple hands to third-party assistants
leave PCC and fall under that provider's policy. *(Unverified for current
releases; check the prompt your device shows.)*

## Not on this list

Mainstream assistants' "temporary" or "incognito" modes are retention
settings, not private services. See [AI Privacy Settings](/ai/data-settings/).
If no service's trust model is enough for you, the remaining option is the
one with no operator at all: [self-hosting](/ai/self-hosting/).

[^duck]: DuckDuckGo Help, [Duck.ai privacy](https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy).
[^lumo]: Proton, [Lumo 2 announcement](https://proton.me/blog/lumo-2) (30 June 2026).
[^lumo-privacy]: Proton Support, [Lumo privacy](https://proton.me/support/lumo-privacy).
[^confer]: TechCrunch, [report on Confer's launch](https://techcrunch.com/2026/01/18/moxie-marlinspike-has-a-privacy-conscious-alternative-to-chatgpt) (18 January 2026).
[^confer-tr]: TechRadar, [Signal's founder is taking on ChatGPT](https://www.techradar.com/ai-platforms-assistants/signals-founder-is-taking-on-chatgpt-heres-why-the-truly-private-ai-cant-leak-your-chats).
[^pcc]: Apple Security Research, [Private Cloud Compute: A new frontier for AI privacy in the cloud](https://security.apple.com/blog/private-cloud-compute/).
[^pcc-google]: MacRumors, [Apple's Private AI Will Run on Google's Servers](https://macrumors.com/2026/06/08/apple-private-cloud-compute-google) (8 June 2026).
