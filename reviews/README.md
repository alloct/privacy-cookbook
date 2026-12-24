# Second review for Privacy News

Every news entry is reviewed a second time before it is published. The review
is a separate pass from the writing. Its job is to find what is wrong, so it
starts from the sources and not from the draft.

Records live in `reviews/news/`, one per entry, with the same file name.
`npm run validate` (and CI) refuses a published entry whose record is missing,
has a check that is not `pass`, or is older than the entry's `last_reviewed`.

## Who reviews

Someone other than the writer, when there is someone. Set `independent: true`
in that case. If the writer does the second pass, set `independent: false`. The
steps are the same, and the record should not suggest that another person
checked it.

## Steps

1. **List the claims.** Go through the entry and pull out each number, date,
   quote, legal effect, and statement about what a person or company did.
2. **Reopen every source.** Do not work from notes or memory. If a source
   cannot be opened, say so in the record and do not rely on it alone.
3. **Compare** each claim with its source and give it a result: supported,
   corrected, or removed.
4. **Look for what is missing.** Search for later events: appeals, reversals,
   signatures, corrections, new totals.
5. **Read it as the other side would.** See the balance check below.
6. **Fill in the record,** fix the entry, and set each check.

## The three checks

**Sources**

- The main facts rest on a primary source: the law, the judgment, the
  regulator's decision, the company's own notice.
- Where only reporting is available, at least two outlets that did their own
  reporting agree, and the status box says that no primary source was opened.
- Every link opens the page it claims to, with no tracking parameters.

**Accuracy**

- Numbers, dates, names and quotes match the source exactly.
- Allegations, settlements and findings are not mixed up. "The regulator said"
  is different from "the court found."
- The entry says what a ruling or law does not do, and what is undecided.
- The advice follows from the facts and does not promise more than it can
  deliver.

**Balance**

- The position of the party being criticized is stated in terms it would
  recognize, or the entry says that it did not respond.
- Dissents and opposing votes are reported where they exist.
- Advocacy groups, law firms, vendors and government agencies are identified as
  what they are.
- Loaded words are removed unless they are inside a quotation.
- The entry would read the same way if the parties were swapped.

## Outcomes

- **All three pass:** set the entry to `status: published`.
- **Any check fails and can be fixed:** fix it, then check that part again.
- **It cannot be fixed from the sources available:** set the check to `fail`,
  explain why under "Not confirmed," and leave the entry as a draft.

When a published entry is updated, review the changed parts and update
`reviewed`. If a reader reports a mistake, correct the entry and note it under
"Changed in review."
