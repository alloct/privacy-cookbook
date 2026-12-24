---
title: "US: Leaked order reveals bulk collection of phone records"
description: In June 2013 a leaked court order showed the US government was collecting the call records of millions of people who were suspected of nothing. The program ended in 2015.
date: 2013-06-05
kind: report
tags:
  - united-states
  - surveillance
  - metadata
  - snowden
status: published
last_reviewed: 2026-12-24
---

::: note Status: the program has ended
An older story, written up in December 2026 with what has happened since.

- **5 June 2013:** The Guardian published the first article based on documents
  from Edward Snowden, a secret court order to Verizon.
- **29 November 2015:** Bulk collection of US phone records under Section 215
  of the Patriot Act stopped, as the USA FREEDOM Act required.
- **15 March 2020:** Section 215 itself expired. It still applies to
  investigations that began before that date.
- **2 September 2020:** A federal appeals court held that the program had
  broken the law.

Section 702, a separate power also exposed in 2013,
[is still in use](/news/us-section-702-short-term-renewal/). Checked against
the oversight board's report and the Congressional Research Service on
24 December 2026.
:::

## The short version

A secret court order, renewed again and again since 2006, required phone
companies to give the National Security Agency (NSA) records of their
customers' calls every day: which number called which, when, and for how long.
It covered everyone, not people under suspicion. It did not include what was
said.

A majority of the government's own privacy oversight board later found that the
program had no adequate legal basis and had shown "minimal value" against
terrorism. The White House disagreed about the law.

## What happened

The Foreign Intelligence Surveillance Court first approved the program in May
2006, under a law that let the government obtain business records "relevant"
to a terrorism investigation. Judges of that court renewed the orders about
every 90 days. From late 2001 until 2006, a version had run on presidential
authority without court approval.

The records were kept for five years. Analysts could start from one number
they had reason to suspect and look at contacts up to three steps away, which
can take in a very large number of people.

In January 2014 the Privacy and Civil Liberties Oversight Board, an independent
federal agency, said by 3 votes to 2 that the program was not lawful and
recommended ending it. It found no case in which the program had made a concrete
difference to a counterterrorism investigation. It also said that collecting
every record could not be called "relevant" without changing the meaning of the
word.

Others disagreed. Board member Rachel Brand said the government's reading of the
law was reasonable, and Elisebeth Collins Cook said the program helped "connect
the dots." The White House rejected the board's legal conclusion, noting that 15
judges of the surveillance court and two district court judges had found the
program legal. It agreed that the program should change.

Congress passed the USA FREEDOM Act in June 2015. It ended bulk collection and
required requests to be tied to a specific search term. In *United States v.
Moalin* (2020) the Ninth Circuit Court of Appeals held that the bulk program
had violated the Foreign Intelligence Surveillance Act and may have violated the
Constitution. It upheld the convictions in that case, because the program had
not affected the evidence used at trial.

## What this changes for you

Start from your [threat model](/start-here/threat-modeling/).

**For most people**, the lasting lesson is about metadata. This program did not
collect what was said on calls. A record of who you call and when can still show
your doctor, your lawyer, your faith and your relationships.

**If you are a journalist, lawyer or activist**, contact records are the risk,
because they can identify a source or client without any content.

**If you live in Canada**, the question is current again.
[Bill C-22](/news/canada-c-22-lawful-access/) allows regulations that would
make providers keep metadata on every user for up to six months. The records
would stay with the provider and need legal process to obtain, which differs
from the US program, but they would exist for everyone.

## What to do

- **Treat ordinary calls and texts as recorded events.** The phone company
  has a record of them whatever the law says about who may ask for it. See
  [Communication Metadata](/communications/metadata/).
- **Move sensitive conversations to a messenger that keeps little.** Compare
  what each one stores in [Messaging](/communications/messaging/).
- **Read denials for what they leave out.** "We do not collect content" says
  nothing about metadata.

## Sources

- Privacy and Civil Liberties Oversight Board, [Report on the Telephone Records Program Conducted under Section 215](https://www.judiciary.senate.gov/download/privacy-and-civil-liberties-oversight-board-report?download=1) (23 January 2014)
- Congressional Research Service, [Origins and Impact of the FISA Provisions That Expired on March 15, 2020](https://www.everycrsreport.com/reports/R40138.html)
- US Court of Appeals for the Ninth Circuit, [United States v. Moalin](https://law.justia.com/cases/federal/appellate-courts/ca9/13-50572/13-50572-2020-09-02.html) (2 September 2020)
- Computerworld, [US privacy watchdog: NSA phone records program is illegal](https://www.computerworld.com/article/1382969/us-privacy-watchdog-nsa-phone-records-program-is-illegal.html) (January 2014), including the dissents and the White House response
- The Pulitzer Prizes, [The Guardian US, 2014 Public Service winner](https://www.pulitzer.org/winners/guardian-us) (list of the original articles and their dates)
- The Intercept, [NSA authority to collect bulk phone metadata expires](https://theintercept.com/2015/11/28/snowden-effect-in-action-nsa-authority-to-collect-bulk-phone-metadata-expires/) (28 November 2015). The Intercept was co-founded by journalists who received the Snowden documents.
