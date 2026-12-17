---
title: How AI Services Use Your Data
description: Training, human review, retention, legal holds, advertising, and public share links. Where your prompts go after you press enter.
tags:
  - ai
  - retention
status: published
last_reviewed: 2026-12-17
---

Most people ask whether their chats are used for training. Training is only
one of at least six things that can happen to a conversation, and it's the
only one most settings control.

## 1. Training

Consumer AI services train on your conversations by default unless you opt
out. Since October 2025 that includes Anthropic, which moved Claude Free, Pro
and Max to an opt-out model and extended retention for people who leave
training on to five years.[^anthropic-terms] Google's Gemini made the same
split in November 2026: a new "Chat content including text & attachments"
training toggle is on by default, separate from your chat history.[^gemini-split]

Two details the training toggle doesn't cover:

- **Feedback and flags override your opt-out.** On ChatGPT, if you give
  feedback after opting out, "the entire conversation associated with that
  feedback may be used to train our models."[^oai-improve] Anthropic keeps
  feedback for five years and may store the whole conversation with
  it.[^claude-retention][^anthropic-privacy] Gemini doesn't train on chats
  with history off unless you submit feedback.[^gemini-hub] Grok's FAQ says
  voluntarily submitted feedback may still be used.[^xai-faq] Anthropic's
  privacy policy (in force from 10 December 2026) also says that even if you
  opt out, conversations flagged for safety review are used for model
  improvement.[^anthropic-privacy] Don't rate responses in conversations you
  care about.
- **Opting out isn't retroactive.** Anthropic states that data already in
  training runs or trained models stays there when you turn training
  off.[^claude-retention] The same logic applies everywhere: a model can't
  unlearn on request.

## 2. Human review

Safety systems flag conversations, and people read flagged ones. Google says
chats reviewed by humans are kept for up to three years, even if you delete
them, disconnected from your account.[^gemini-hub] OpenAI routes users
"planning to harm others" to a review team that can ban accounts and, for an
imminent threat of serious physical harm to others, refer the case to law
enforcement; it says it does not refer self-harm cases.[^oai-safety]
Anthropic keeps inputs and outputs flagged by its safety classifiers for up
to two years, and the classification scores for up to seven.[^claude-retention]
Its December 2026 privacy policy adds that it "may use automated systems,
including AI models, to review activity across your conversations."[^anthropic-privacy]

## 3. Retention after you "turn it off" or delete

Turning off history or using a temporary chat shortens retention, it
doesn't eliminate it:

| Service | Temporary / history-off chats kept | Deleted chats removed |
|---|---|---|
| ChatGPT | deleted within 30 days (Temporary Chat)[^oai-controls] | within 30 days[^oai-nyt] |
| Claude | 30 days by default (incognito)[^tc-gemini] | within 30 days[^claude-retention] |
| Gemini | about two months, up from 72 hours (Nov 2026)[^gemini-hub] | per auto-delete; reviewed chats up to 3 years[^gemini-hub] |
| Grok | Private Chat deleted within 30 days[^xai-faq] | within 30 days[^xai-faq] |

Every one of these carries exceptions for legal obligations and safety, and
that exception is where the next item lives.

## 4. Legal holds

A court can order a provider to stop deleting. In 2025, in the New York
Times' copyright suit against OpenAI, OpenAI was ordered to preserve consumer
ChatGPT and API data indefinitely, deleted chats and Temporary Chats
included. The obligation ended on 26 September 2025, but OpenAI still holds
"limited historical April–September 2025 user data" under legal
hold.[^oai-nyt] In January 2026, Judge Sidney Stein upheld an order requiring
OpenAI to hand the plaintiffs 20 million de-identified ChatGPT logs, finding
that the magistrate had "adequately balanced ChatGPT users' privacy interests
against the relevance of the documents."[^aba-20m]

This isn't specific to OpenAI. A provider's published retention period
describes its normal practice, and a lawsuit you're not a party to can
suspend it.

## 5. Advertising

Meta began using conversations with Meta AI to
personalize ads and content across its apps from 16 December 2025, with no
opt-out, except in the EU, UK and South Korea; Meta says chats about health,
religion, politics, sexual orientation and similar topics are
excluded.[^meta-ads] OpenAI began testing ads in ChatGPT's Free and Go tiers
in February 2026 and has since launched them in more countries. It says
advertisers don't get your chats, but ad selection uses the current
conversation's topic, past chats and memory, controllable under "Ads
controls." Ads aren't shown near health, mental health or political topics,
or to accounts it believes are under 18.[^oai-ads]

## 6. Share links

A "share" button creates a public URL. In mid-2025 roughly 4,500 ChatGPT
shared conversations (from an opt-in "make discoverable" feature OpenAI then
removed) and more than 370,000 Grok conversations (with no such warning)
turned up in search engines.[^grok-index] Anyone with a share link can read
it. Grok lets you revoke yours at grok.com/share-links;[^xai-faq] other
services have equivalent pages under their settings.

## Summary

Assume that a hosted AI conversation is a document stored by a company for
at least 30 days, possibly years, readable by its staff when flagged,
producible in court, and potentially feeding the ads you see. The
[settings page](/ai/data-settings/) narrows that. The
[private options](/ai/private-options/) and
[self-hosting](/ai/self-hosting/) pages change it structurally.

[^anthropic-terms]: Anthropic, [announcement of updated consumer terms](https://www.anthropic.com/news/updates-to-our-consumer-terms) (28 August 2025). Covers Free, Pro and Max including Claude Code; excludes Team, Enterprise, Education, Government and API use.
[^gemini-split]: 9to5Google, [New Gemini setting lets you keep chat history, but turn off AI training](https://9to5google.com/2026/11/24/gemini-history-ai-training/) (24 November 2026).
[^oai-controls]: OpenAI Help Center, [Data controls FAQ](https://help.openai.com/en/articles/7730893-data-controls-faq).
[^oai-improve]: OpenAI Help Center, [How your data is used to improve model performance](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance).
[^anthropic-privacy]: Anthropic, [Privacy Policy](https://www.anthropic.com/legal/privacy) (effective 10 December 2026).
[^claude-retention]: Anthropic Privacy Center, [How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)
[^xai-faq]: xAI, [Consumer FAQs](https://x.ai/legal/faq).
[^gemini-hub]: Google, [Gemini Apps Privacy Hub](https://support.google.com/gemini/answer/13594961?hl=en) (updated 14 December 2026).
[^oai-safety]: OpenAI, [Helping people when they need it most](https://openai.com/index/helping-people-when-they-need-it-most/) (26 August 2025).
[^oai-nyt]: OpenAI, [response to the New York Times' data demands](https://openai.com/index/response-to-nyt-data-demands/) (updated 22 October 2025).
[^tc-gemini]: TechCrunch, [report on Gemini's longer retention for history-off chats](https://techcrunch.com/2026/11/17/google-to-keep-gemini-chats-for-two-months-up-from-72-hours-even-with-history-off) (17 November 2026), citing Anthropic's incognito default.
[^aba-20m]: ABA Journal, [ChatGPT creator must turn over 20M chat logs in copyright litigation, federal judge says](https://www.abajournal.com/news/article/chatgpt-creator-must-turn-over-20m-chat-logs-in-copyright-litigation-federal-judge-says) (8 January 2026).
[^meta-ads]: TechCrunch, [report on Meta AI chats and ad targeting](https://techcrunch.com/2025/10/01/meta-plans-to-sell-targeted-ads-based-on-data-in-your-ai-chats/) (1 October 2025).
[^oai-ads]: OpenAI, [Testing ads in ChatGPT](https://openai.com/index/testing-ads-in-chatgpt/) (9 February 2026, updated 11 August 2026).
[^grok-index]: Fortune, [report on Grok chats indexed by search engines](https://fortune.com/2025/08/22/xai-grok-chats-public-on-google-search-elon-musk/) (22 August 2025), following Forbes' report of 20 August 2025.
