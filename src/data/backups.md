---
title: Backups
description: Backups are a security control. The 3-2-1 rule, ransomware-resistant design, and encrypting the copies as well as the originals.
tags:
  - backups
  - encryption
status: published
type: recipe
time: 2 hours to set up, then 15 minutes twice a year
difficulty: medium
threat: Losing your files to ransomware, theft, seizure, or a dead drive.
needs: An external drive, plus an encrypted cloud backup service or a second drive kept somewhere else.
last_reviewed: 2026-08-24
---

Backups are usually filed under "IT chores," but they are one of the most important
security controls: they turn ransomware, theft, seizure, and hardware
death from catastrophes into inconveniences. An attacker who can destroy or
withhold your only copy of something has power over you. An attacker who
can't, doesn't.

## Steps

1. **Decide what to back up.** Documents and photos, plus the recovery
   material listed in [What to include](#what-to-include).
2. **Set up an automatic local backup with version history:** Time Machine
   on macOS, File History on Windows, `restic` or `borg` on Linux, to an
   external drive or a NAS.
3. **Encrypt the local backup drive** (encrypted APFS, BitLocker, LUKS).
4. **Set up an automatic off-site backup** that encrypts on your device
   before upload, or rotate a second encrypted drive to another building.
5. **Make one copy that ransomware can't reach:** a drive you disconnect
   between backups, or a target that accepts new snapshots but refuses
   deletes (see [Ransomware changes the design](#ransomware-changes-the-design)).
6. **Write the backup passphrases on paper** and store them with your
   important documents, and also save them in your password manager.
7. **Decide on phone backups on purpose** (see [Phones](#phones)).
8. **Test a restore** from each tier on a different machine.

## Done when

- You have three copies of what matters, on two kinds of storage, with one
  copy in another building or with an encrypted cloud service.
- Both backups ran in the last week without you starting them.
- Every backup is encrypted, and the passphrase is on paper away from the
  computer.
- At least one copy can't be deleted from your logged-in computer.
- You restored three files, including one older version, without using the
  original machine.

## The 3-2-1 baseline

Keep **3** copies of anything that matters, on **2** different kinds of
storage, with **1** copy off-site. A practical home version:

1. The live data on your computer or phone.
2. An automatic local backup: an external drive (macOS Time Machine,
   Windows File History, `restic`/`borg` on Linux) or a NAS.
3. An automatic off-site backup: an encrypted cloud backup service or a
   drive that physically lives somewhere else.

"Automatic" is the important word. A backup routine that depends on
remembering will eventually miss the month that mattered.

## Ransomware changes the design

Ransomware operators delete or encrypt every backup they can reach: mapped
drives, synced folders, connected cloud accounts. Two properties defend
against this:

- **Versioning:** the backup keeps historical snapshots, so an encrypted or
  corrupted file today doesn't overwrite last week's good copy. File sync
  (Dropbox, Drive) with limited version history is not a backup against an
  adversary who can purge versions from your logged-in account.
- **Offline or append-only copies:** a drive that is disconnected except
  during backups, or a backup target whose credentials permit writing new
  snapshots but not deleting old ones (offered by `restic`-compatible
  storage and the better backup services).

## Encrypt the backups

A backup is a complete copy of your data, so it deserves the same protection
as the original. An unencrypted external drive in a desk drawer
bypasses the [disk encryption](/data/encryption/) on your laptop. Use
client-side encryption for cloud backups (the provider holds ciphertext),
and encrypt local backup drives (BitLocker, encrypted APFS, LUKS).

That creates the recovery-key problem: an encrypted backup whose key exists
only on the machine that just died cannot be opened by anyone,
including you. Store backup
passphrases and recovery keys on paper with your important documents, and in
your password manager, noting that the manager's own recovery kit must
live on paper for the same circular reason.

## Phones

Phone backups are opt-in decisions about custody. iCloud Backup without
Advanced Data Protection leaves Apple holding recovery keys (including, in
practice, your message history; see
[Messaging](/communications/messaging/)); enabling ADP moves custody to you
along with the responsibility for the recovery code. Android's Google One
backups are encrypted with your screen-lock secret. Either way, know which
of your "encrypted" data has keys held by a provider, and decide on purpose.

## Test restores

An untested backup is a hope, not a plan. Twice a year: pull three files out
of each backup tier, including one old version, and confirm you can decrypt
without touching the original machine. Testing a restore is also how you find
out that your off-site copy stopped running in March.

## What to include

Beyond documents and photos: your password manager's export or recovery kit,
MFA backup codes, encryption recovery keys, and the configuration that would
take days to recreate. Then prune. Backups are also a liability,
and data you no longer keep is data no backup can leak
([Data Minimization](/data/data-minimization/)).
