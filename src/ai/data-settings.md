---
title: AI Privacy Settings
description: The training, history, memory, and ad settings in ChatGPT, Claude, Gemini, Copilot, Grok, and Meta AI, where to find them, and what they don't cover.
tags:
  - ai
  - settings
  - hardening
status: published
type: recipe
time: 15 minutes per service
difficulty: easy
threat: AI providers training on, reviewing, or keeping your conversations longer than you need them to.
last_reviewed: 2026-12-17
---

Settings reduce what a provider does with your conversations. They don't
change what it *can* do: every service below still stores what you type,
for at least 30 days, and can be compelled to produce it (see
[How AI Services Use Your Data](/ai/how-your-data-is-used/)). Treat this
page as damage limitation, and the [private options](/ai/private-options/)
as the fix.

::: warning Checked 17 December 2026
Menu names move with every app redesign. Each path below is quoted from the
provider's own help page, linked. Where the provider's page was out of date
or we couldn't confirm the current path, the entry says so.
:::

## Steps

Whatever service you use, do these. The sections after the checks give the
menu paths for each provider.

1. **Turn off training.** Every major consumer service has a toggle, and on
   most it's on by default.
2. **Don't rate responses** in conversations that matter. Feedback can pull
   a conversation back into training after you opt out.
3. **Use the temporary or incognito mode** for one-off sensitive questions.
   It shortens retention; it doesn't make the chat private from the
   provider.
4. **Review memory.** Assistants that "remember" you build a profile from
   your chats and carry details between conversations. Read it, prune it, or
   turn it off.
5. **Audit share links** and delete the ones you no longer need.
6. **Set history auto-delete** to the shortest period you can live with, and
   delete old conversations you no longer need. Deleted chats leave backend
   storage in roughly 30 days on most services; never-deleted chats stay
   until you act.
7. **Use a work account under a work contract for work data.** Business and
   enterprise plans (ChatGPT Business/Enterprise, Claude Team/Enterprise,
   Gemini in Workspace) are generally excluded from training by contract,
   and ChatGPT Enterprise was excluded from the 2025 preservation
   order.[^oai-nyt] Check your organization's agreement, not the marketing.

## Done when

- The training setting shows off on every AI service you use, on each
  account you use it with.
- You have read the assistant's saved memory and removed what you don't
  want kept, or memory shows off.
- The list of shared links holds only links you still need.
- History is set to auto-delete, or you have deleted the old chats you
  don't need.
- Work questions go through a work account, or not at all.

## ChatGPT (OpenAI)

- **Training:** profile icon (bottom left) → Settings → Data Controls →
  "Improve the model for everyone" → off. On iOS: ⋯ (top right) → Settings →
  Data Controls. On Android: ☰ (top left) → Settings → Data
  Controls.[^oai-controls]
- **Temporary Chat:** not saved to history, not used for training, deleted
  within 30 days, and read only when needed to monitor for
  abuse.[^oai-controls]
- **Memory:** Settings → Personalization → Memory. Review and delete saved
  memories there, and turn off "Reference chat history" if you don't want
  past chats used. Turning that off schedules the remembered information for
  deletion within 30 days.[^oai-memory]
- **Ads (Free and Go tiers):** "Ads controls" has separate toggles for ad
  personalization and for using past chats and memory to choose ads. Turn
  both off.[^oai-ads]
- **Health:** ChatGPT Health keeps connected medical records and health chats
  in a separate space that OpenAI says isn't used to train foundation
  models. It is not covered by HIPAA; see
  [Sensitive Data](/ai/sensitive-data/).

## Claude (Anthropic)

- **Training:** Settings → Privacy (claude.ai/settings/data-privacy-controls),
  the model training setting.[^anthropic-terms] With it on, new chats may be
  kept for up to five years; with it off, deleted chats leave the backend
  within 30 days.[^claude-retention]
- **Incognito chats:** not used for training even if the setting is
  on.[^claude-retention]
- **Exceptions:** chats flagged by safety classifiers are kept up to two
  years regardless of your setting.[^claude-retention] Since 10 December
  2026 the privacy policy says flagged chats are used for model improvement
  even if you've opted out, and that giving feedback may store the whole
  conversation.[^anthropic-privacy]
- **Voice dictation:** audio is deleted after it's transcribed, unless you
  turn on sharing it to improve models.[^anthropic-privacy]

## Gemini (Google)

As of late November 2026 the old single "Keep Activity" switch is two
settings:[^gemini-split]

- **History:** gemini.google.com → settings gear → "Gemini History" at the
  bottom, which opens myactivity.google.com/product/gemini. Turn it off, or
  set auto-delete to 3 months (the shortest option; the default is 18
  months).[^gemini-hub]
- **Training:** "Help train generative AI models with" → "Chat content
  including text & attachments" → off. It's on by default. Audio and Gemini
  Live training is a separate, opt-in setting.[^gemini-split]
- **What off still means:** with history off, chats are kept for about two
  months (up from 72 hours before November 2026). Chats a human reviewer has
  seen are kept up to three years. Submitting feedback can put a history-off
  chat into training.[^gemini-hub] If you'd turned Keep
  Activity off before the change, both new settings start off.[^gemini-split]

## Microsoft Copilot (consumer)

- **Training:** turn off "Training on conversation activity" and "Training
  on voice conversations." On copilot.com: profile icon → your name →
  Privacy. In the Windows and macOS apps: profile icon → Settings → Privacy.
  On mobile: menu → profile icon → Account → Privacy.[^copilot]
- **Memory:** profile icon → your name → Memory → "Personalization and
  memory."[^copilot]
- **Retention:** conversation history is kept for 18 months unless you
  delete it.[^copilot]

*Not confirmed for the new app:* Microsoft's help page says these paths are
for the older Copilot app, and an updated app shipped on 18 August 2026. We
couldn't find a Microsoft page with the new app's paths. The setting names
are probably the same.

## Grok (xAI)

- **Training:** grok.com → Settings → Data → "Improve the Model" → off. In
  the app: Settings → Data Controls.[^xai-faq]
- **Private Chat:** the ghost icon, top right. Not in history, not used for
  training, deleted within 30 days.[^xai-faq]
- **Share links:** review and remove them at grok.com/share-links. This was
  the feature behind 370,000 indexed conversations in 2025.[^xai-faq]

## Meta AI

There is no setting that stops Meta using your Meta AI chats to personalize
ads and content outside the EU, UK and South Korea.[^meta-ads] The only
control is not to use it for anything you wouldn't post. Meta AI is built
into WhatsApp, Instagram, Messenger and Facebook. Mentioning @Meta AI in a
WhatsApp group lets Meta AI read that message (not the rest of the group),
and Meta receives your prompts, its replies and any feedback. Your ordinary
WhatsApp messages stay end-to-end encrypted.[^wa-meta-ai]

WhatsApp announced "Incognito Chat with Meta AI" in May 2026, rolling out
over the following months. Meta says it runs on its Private Processing
system, that "even Meta cannot access" the conversation, and that chats
aren't saved.[^wa-incognito] We haven't seen an independent review of it.
Treat it as a stronger option than normal Meta AI chats, not as
confirmed.

[^oai-controls]: OpenAI Help Center, [Data controls FAQ](https://help.openai.com/en/articles/7730893-data-controls-faq).
[^oai-memory]: OpenAI Help Center, [Memory FAQ](https://help.openai.com/en/articles/8590148).
[^oai-ads]: OpenAI, [Testing ads in ChatGPT](https://openai.com/index/testing-ads-in-chatgpt/) (updated 11 August 2026).
[^oai-nyt]: OpenAI, [response to the New York Times' data demands](https://openai.com/index/response-to-nyt-data-demands/).
[^anthropic-terms]: Anthropic, [announcement of updated consumer terms](https://www.anthropic.com/news/updates-to-our-consumer-terms) (28 August 2025).
[^claude-retention]: Anthropic Privacy Center, [How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)
[^anthropic-privacy]: Anthropic, [Privacy Policy](https://www.anthropic.com/legal/privacy) (effective 10 December 2026).
[^gemini-split]: 9to5Google, [New Gemini setting lets you keep chat history, but turn off AI training](https://9to5google.com/2026/11/24/gemini-history-ai-training/) (24 November 2026).
[^gemini-hub]: Google, [Gemini Apps Privacy Hub](https://support.google.com/gemini/answer/13594961?hl=en) (updated 14 December 2026).
[^copilot]: Microsoft Support, [Microsoft Copilot privacy controls](https://support.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-privacy-controls).
[^xai-faq]: xAI, [Consumer FAQs](https://x.ai/legal/faq).
[^meta-ads]: TechCrunch, [report on Meta AI chats and ad targeting](https://techcrunch.com/2025/10/01/meta-plans-to-sell-targeted-ads-based-on-data-in-your-ai-chats/) (1 October 2025).
[^wa-meta-ai]: WhatsApp Help Center, [About Meta AI](https://faq.whatsapp.com/2257017191175152/).
[^wa-incognito]: WhatsApp, [Introducing Incognito Chat with Meta AI](https://blog.whatsapp.com/introducing-incognito-chat-with-meta-ai-a-completely-private-way-to-chat-with-ai) (13 May 2026).
