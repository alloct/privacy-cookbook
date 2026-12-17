---
title: Self-Hosting AI
description: Running open-weight models on your own hardware with Ollama, llama.cpp, or LM Studio. What it protects, what it doesn't, and the settings that quietly send data back to the cloud.
tags:
  - ai
  - self-hosting
  - tools
status: published
last_reviewed: 2026-12-17
---

A model running on your own computer has no provider, so it has no retention
policy, no reviewers, no ads and nobody to serve with a warrant. That
removes everything on the [data use page](/ai/how-your-data-is-used/) except
one thing: your own device now holds the history.

**Who it's for:** anyone whose sensitive questions (health, legal, work,
personal) shouldn't leave their machine, and who can accept smaller, slower
models than the frontier services.

## What you trade

- **Capability.** Models that fit on a laptop are good at summarizing,
  drafting, rewriting and answering everyday questions. They're noticeably
  weaker than the best hosted models at long reasoning, current events and
  tool use.
- **Hardware.** Memory is the limit. As a rule of thumb, a model quantized
  to 4 bits needs a little over half a gigabyte of RAM or VRAM per billion
  parameters, plus room for the conversation. So an 8B model fits
  comfortably in 16 GB, and 30B-class models want 32 GB or more. Apple
  Silicon Macs, whose GPU shares system memory, are unusually good at this.
  *(Rule of thumb, not a measurement; actual needs vary by model and
  context length.)*
- **Maintenance.** You choose, download and update models yourself.

## Tools

**Ollama** is a command-line runner and local API with a desktop app. It
binds to 127.0.0.1 (this machine only) by default. It now also offers
*cloud* models: if you pick one, your prompt leaves your machine. To
guarantee local-only use, set `OLLAMA_NO_CLOUD=1` or add
`"disable_ollama_cloud": true` to `~/.ollama/server.json`, restart, and
check the log for `Ollama cloud disabled: true`.[^ollama-faq] The desktop
apps download updates automatically.[^ollama-faq]

**llama.cpp** is the open-source inference engine many other tools are built
on. It's the most transparent option and the least friendly: you compile or
download it and run it from a terminal or its built-in web server.

**LM Studio** is a polished desktop app for finding and running models. Its
privacy policy says local chats and documents never leave your system and
the app has no telemetry. It does contact LM Studio for update checks (app
version, OS and IP address) and model searches, and its optional paid
cloud features send prompts off-device.[^lmstudio] *(We couldn't confirm the
app's source license; treat it as closed source.)*

## Settings that undo the point

- **Cloud fallbacks and web search.** Ollama and LM Studio both offer cloud
  models or web search. Either sends your prompt out.[^ollama-faq][^lmstudio]
  Disable what you don't use.
- **Listening on the network.** Setting `OLLAMA_HOST=0.0.0.0` or enabling a
  "serve on local network" option exposes your model, and possibly its chat
  history through a web front end, to every device on the network. On
  [public Wi-Fi](/network/public-wifi/) that's everyone in the café. Keep
  the default, or put it behind authentication.
- **Front ends with accounts and plugins.** Web interfaces for local models
  often add their own user database, document storage and optional
  connections to hosted APIs. Check where each feature sends data.

## Protect the history you now own

The data moved from the provider's server to your disk, so
[full-disk encryption](/data/encryption/) matters, and so do your
[backups](/data/backups/): a chat history synced to a cloud backup is back
in someone else's hands. Delete conversations you don't need. The
[evidence page](/ai/ai-chats-as-evidence/) shows that a seized phone or
laptop is the more common route to chat logs than a provider is.

## Where the models come from

Open-weight models are files you download, mostly from Hugging Face or a
tool's own catalog. Prefer the model publisher's official release or a
well-known quantizer, and prefer the `safetensors` and GGUF formats, which
are data formats, over older pickle-based formats that can run code when
loaded.[^pickle] A model
also carries the biases and refusals its maker trained into it. Running it
locally changes who sees your prompts, not what the model believes.

[^ollama-faq]: Ollama, [FAQ](https://docs.ollama.com/faq) and [Cloud documentation](https://docs.ollama.com/cloud).
[^pickle]: Hugging Face, [Pickle Scanning](https://huggingface.co/docs/hub/security-pickle).
[^lmstudio]: LM Studio, [Desktop App Privacy Policy](https://lmstudio.ai/app-privacy) (updated 19 October 2026).
