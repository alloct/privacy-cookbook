---
title: File Metadata
description: Photos carry GPS coordinates, documents carry author names and edit histories. What's inside common files and how to strip it.
tags:
  - metadata
  - files
status: published
type: recipe
time: 30 minutes to set up a tool, then a minute per file
difficulty: easy
threat: Photos and documents you share revealing where you were, who wrote them, or what you deleted.
last_reviewed: 2026-08-24
---

Files carry hidden data. A photo can include the exact GPS coordinates
where it was taken; a Word document can include the author's name, employer,
and tracked deletions; a PDF can name the machine that produced it. People
who would never post their address have posted it inside a JPEG.

This happens. John McAfee's location in Guatemala was exposed in
2012 by GPS coordinates in a photo published by journalists traveling with
him, and an Anonymous-affiliated hacker was identified after posting a photo
whose EXIF data pointed to his girlfriend's house. That case has its own
[Darwin Award entry](/darwin-awards/w0rmer-exif/).

## Steps

1. **Decide which files need it.** Anything going to an audience you don't
   fully trust (see [When it matters](#when-it-matters)).
2. **On your phone, turn off location in the share sheet** before sending a
   photo, and don't send photos "as a file" to people who shouldn't learn
   where they were taken.
3. **On a computer, install a stripping tool:** [ExifTool](https://exiftool.org/)
   or mat2, or use Windows' "Remove Properties and Personal Information."
4. **Strip a copy, not the original,** before it leaves your machine.
5. **For documents, remove comments and tracked changes** with the
   application's inspector, and redact with a tool that deletes text
   instead of covering it.
6. **Check the copy** you are about to share (the checks are below).
7. **Build it into any recurring workflow,** such as posting listings or
   publishing documents, so it doesn't depend on memory.

## Done when

- `exiftool` on the copy shows no GPS fields, no author or owner name, and
  no camera serial number.
- A redacted PDF gives you nothing when you select and copy the blacked-out
  area.
- A screenshot you are about to post shows no usernames, tab titles,
  notification previews or Wi-Fi names that you didn't mean to share.

## What lives in common formats

- **Photos (JPEG/HEIC):** EXIF data. GPS coordinates, timestamp, camera or
  phone model, serial numbers on some cameras, and editing-software traces.
- **Office documents (DOCX, ODT, XLSX):** author and organization names,
  total editing time, revision history, comments, and sometimes tracked
  changes you thought were resolved.
- **PDFs:** producer application, author fields, creation timestamps;
  "redactions" drawn as black rectangles over selectable text can still
  be copied and pasted, a mistake that shows up in court filings every
  year.
- **Video and audio:** device identifiers, timestamps, location on some
  devices.
- **Screenshots:** cleaner than photos (no GPS EXIF), but check *visible*
  metadata (usernames, tabs, notification previews, Wi-Fi names) which is
  leaked more often than the invisible kind.

Beyond per-file fields, the content itself fingerprints: printer tracking
dots have identified the source of leaked documents, and stylometry (writing
style analysis) links texts across identities. Those are worth knowing about
even though tooling can't scrub them.

## When it matters

Match the effort to the [threat model](/start-here/threat-modeling/). For
everyday photo sharing, the major social platforms already strip EXIF on
upload (after reading it themselves). Messaging apps vary: sending a photo
"as a file" typically preserves everything. For anything
where the audience shouldn't learn where you live or who wrote a document (listings, forums, leaks, activism, anything
posted pseudonymously), stripping metadata is mandatory, and it must happen **before** the file
leaves your machine.

## How to strip it

- **Phones:** iOS shares photos with location removable at the share sheet
  (tap Options > Location off); Android's default Photos app can remove
  location on share. Third-party apps vary, so check rather than
  assume.
- **Windows:** file Properties > Details > "Remove Properties and Personal
  Information" covers the basics.
- **Cross-platform, thorough:** [ExifTool](https://exiftool.org/) is the
  reference tool. `exiftool -all= file.jpg` removes everything it can. [mat2](https://0xacab.org/jvoisin/mat2) handles many formats
  and is packaged in most Linux distributions.
- **Documents:** use the application's own inspector (Word's "Inspect
  Document," LibreOffice's redaction tools), or export to PDF and strip the
  PDF, after redacting *content* with a tool that deletes text rather than
  covering it.
- **The quick option:** a screenshot of the sensitive thing, cropped, is
  often the fastest reliable strip for images, at some quality cost.

## Make it a habit

The workable practice is one habit: **before any file leaves your custody
for an audience you don't fully trust, ask what's riding inside it.** For
recurring workflows (posting listings, publishing documents), make stripping
part of the process so it doesn't depend on remembering. People in cases
like these usually remembered hundreds of times; it is the one time they
didn't that exposed them.
