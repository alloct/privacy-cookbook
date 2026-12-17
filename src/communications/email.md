---
title: Email
description: Email cannot be made private end-to-end in practice. What encrypted providers actually protect, and how aliasing limits the damage.
tags:
  - email
  - encryption
status: published
last_reviewed: 2026-08-24
---

**Email cannot be made fully private.** The protocol
predates modern cryptography, every message transits in a format servers can
read, and even a perfectly encrypted mailbox exchanges plaintext with every
correspondent on Gmail or a corporate server. Treat email as a
semi-public postcard system that your whole digital identity happens to
depend on, and decide from there.

## What "encrypted email" providers offer

Proton Mail and Tuta encrypt your **mailbox at rest** so the provider can't
read stored mail, and encrypt **provider-internal** messages end-to-end. Mail
to and from the rest of the world arrives and leaves as plaintext the
provider necessarily processes, even if it encrypts it immediately after.

That is still a meaningful upgrade over Gmail, whose business model wraps
your correspondence into an advertising identity. It is not
[Signal](/communications/messaging/)-grade confidentiality, and the
reputable providers say so themselves. PGP can add true end-to-end encryption between
two committed people, but it leaves subject lines and metadata exposed and is
easy to get wrong. For sensitive conversations, moving to an E2EE
messenger works better than retrofitting email.

## Your email address is a universal identifier

Your email address is the join key of the data economy. It links your
accounts across services, survives password changes, appears in every breach
dump, and feeds "hashed email" ad matching. This is where you can make
the most difference:

**Aliasing.** Services like SimpleLogin (Proton) and addy.io, or a
catch-all address on your own domain, give every service its own address
that forwards to your real inbox. Results: a breach at one service exposes an
address used nowhere else; cross-service identity matching by email fails;
and when an address leaks or attracts spam you disable it. That stops the spam
*and* shows you exactly who sold or lost your data. Aliases also compound
with [compartmentalization](/opsec/compartmentalization/). Identities that
never share an address are much harder to link.

The tradeoff: the aliasing provider sees your mail flow, and a custom
domain makes every alias on it easy to link to you. Aliasing works against
advertisers but not against a motivated investigator.

**Tracker stripping.** Marketing mail embeds tracking pixels that report when
and where you opened it. Set your client to block remote images by default;
Proton and Tuta do this out of the box.

## Choosing a provider

Criteria that matter: mailbox-at-rest encryption, a jurisdiction and business
model you've considered (you are the customer, not the product; expect to
pay), open-source clients, standard export (IMAP or equivalent) so leaving is
possible, and native alias support. Proton Mail and Tuta are the established
options. A paid mailbox on a reputable standard-IMAP host plus aggressive
aliasing is a defensible alternative if E2EE-at-rest matters less to you than
client flexibility.

## Practical priorities

1. Your email account is the master key to everything (password resets), so
   secure it first: unique passphrase,
   [strong MFA](/accounts/multi-factor-authentication/), no SMS recovery.
2. Adopt aliasing for all *new* signups today; migrate old accounts
   opportunistically as you touch them.
3. Move the conversations that actually need confidentiality off email
   entirely.
4. Delete old mail you have no reason to keep. Twenty years of archived
   correspondence is a subpoena-able, breach-able biography. See
   [Data Minimization](/data/data-minimization/).
