# Contributing to The Privacy Cookbook

Thanks for helping. Corrections, updates, and well-sourced new articles are
all welcome. A project like this stays trustworthy through review and
revision.

## The short path

1. Fork and clone the repository.
2. `npm ci` (you need Node.js 20 or newer, nothing else).
3. Preview locally: `npm run serve`, then open http://localhost:8080/
   in your browser. On Windows you can also double-click `preview.cmd`,
   which starts the server and opens the browser for you.
4. Write or edit Markdown under `src/`. For a new page, run
   `npm run new` (see [Adding a page](#adding-a-page)).
5. `npm test` runs exactly what CI runs, so if it passes locally your
   pull request will be green.
6. Commit and open a pull request.

Search does not work on the live-reload server. To try search, run
`npm run build` and serve the `_site/` folder instead.

## What to work on

- **Corrections.** Factual errors, dead links, outdated tool information.
  The most valuable contribution type; open a PR directly, or an issue if
  you can't fix it yourself.
- **Reviews of stale pages.** `npm run find-stale` lists pages due for
  re-verification.
- **New articles.** Open an issue first for anything substantial so we can
  agree on scope before you write. The sections nobody else covers (Darwin
  Awards, Private AI, Flock Off, Privacy News) are where new work helps most.
- **Recipes.** Converting a how-to article into a recipe, or writing a new
  one. See [Adding a recipe](#adding-a-recipe).
- **Darwin Awards.** New entries need public sources: court records,
  official releases, established reporting. See
  [Adding a Darwin Awards entry](#adding-a-darwin-awards-entry).

## How the site is put together

| What | Where |
|---|---|
| Pages | Markdown in `src/<section>/` |
| The menu (sections and page order) | `src/_data/nav.json` |
| A section's name and layout | `src/<section>/<section>.11tydata.json` |
| Page types and their required structure | `scripts/content-types.mjs` |
| Second-review process and records for news | `reviews/` |
| Starting text for each page type | `templates/` |
| House style rules | `scripts/style-rules.mjs` |
| Layouts and styles | `src/_includes/`, `src/assets/` |

`npm run validate` (part of `npm test`, and of CI) checks all of it: every
page has the right frontmatter and structure for its type, every page is in
the menu and every menu entry has a page, each section's data file matches
the menu, and the copy follows the house style. Error messages name the
file, the line, and the template to compare against.

## Adding a page

Use the generator. It copies the right template, fills in the date, and adds
the page to the menu:

```sh
npm run new -- browsing/extensions "Browser Extensions"
```

Then write the page, preview it with `npm run serve`, and run `npm test`.
New pages start as `status: draft`, which builds and shows a "draft" badge.
Set `status: published` when the page is ready. To move a page in the menu,
move its line in `src/_data/nav.json`.

Every page needs this frontmatter (the generator writes it for you):

```yaml
---
title: Your Page Title
description: One sentence shown in search results and section indexes.
tags:
  - example
status: draft          # draft, review, published, needs-review, deprecated, archived
last_reviewed: 2026-12-17
---
```

## Adding a recipe

A recipe is a guide with a finish line. Use it for any page where the
reader does something and should know when they have finished: a settings
pass, a migration, a setup. Explainers stay articles.

```sh
npm run new -- devices/smart-tv "Smart TV Settings" --type recipe
```

Recipes follow `templates/recipe.md`. The validator checks:

1. The frontmatter has `type: recipe` (the generator adds it), `time`
   ("30 minutes"), `difficulty` (`easy`, `medium` or `hard`), and `threat`
   (one sentence on what it protects against). An optional `needs` lists
   what the reader should have on hand. These show in a box at the top of
   the page and on the section page.
2. A `## Steps` section with a numbered list. One action per step, with the
   explanation after the action.
3. A `## Done when` section after the steps, with a list of checks the
   reader can see for themselves ("the setting shows Off", "the restore
   worked on another machine").

Background, tradeoffs and alternatives go in other sections, before the
steps or after the checks.

Give the time and difficulty a first-timer will see. If a step needs a
purchase or another person, say so in `needs`.

## Adding a path

Paths live in `src/paths/` and follow `templates/path.md`: who the path is
for, an ordered list of existing pages under `## The path`, and a
`## Skip for now` list of advice that does not help in that situation.
Link to recipes where one exists. Add `general: true` to the frontmatter
of a path that suits most readers rather than one situation; the home page
shows those as cards and lists the rest below them. A path should not hold advice of its
own that belongs on a topic page; add it to the topic page and link it.

```sh
npm run new -- paths/new-job "I'm Starting a New Job"
```

## Adding a tool recommendation

This section stays small on purpose. It covers the categories the recipes
depend on. Open an issue before proposing a new category.


Recommendation pages live in `src/recommendations/` and follow
`templates/recommendation.md`. The validator enforces the format:

1. A `## Criteria` section comes first. It says what any tool must have to
   be listed, so readers can test tools we have not reviewed.
2. Each recommended tool gets its own `## Tool: role` section with
   **Who it's for:**, **Why:**, **Drawbacks:** and **Licensing:**
   (optionally **What it is:** and **Setup that matters:**).
3. Tools we do not recommend go at the end under `## Not recommended`,
   with the criterion each one fails.

To add a tool to an existing page, copy one of its tool sections and fill
it in. To start a new category:

```sh
npm run new -- recommendations/vpns "VPNs"
```

## Adding a Darwin Awards entry

```sh
npm run new -- darwin-awards/handle-mistake "Handle: The Mistake in a Few Words"
```

Entries use the seven sections in `templates/case-study.md`, and the
validator checks they are all present and in order. Sources must be public:
court records, official releases, established reporting. When an
attribution comes only from a security vendor and nobody has been charged,
add a warning callout saying it is vendor research, not a court record,
and do not repeat the person's published real name or personal details.

## Adding a Privacy News entry

```sh
npm run new -- news/canada-c-22-lawful-access "Canada: Bill C-22, the Lawful Access Act"
```

Entries cover laws, court rulings, enforcement actions, breaches, policy
changes and research reports. Set `kind` to one of `law`, `ruling`,
`enforcement`, `breach`, `policy` or `report`, and `date` to the date of
the event itself (royal assent, the judgment, the disclosure), not the
date you wrote the entry. The generator puts new entries at the top of the
menu, and once published the entry appears in the Atom feed at
`/news/feed.xml` automatically.

News entries marked `status: draft` are left out of the built site, the
menu and the feed. They still show on the preview server (`npm run serve`)
so you can review them.

**Every entry needs a second review before it is published.** The generator
creates a review record in `reviews/news/` next to the entry. Reopen each
source, check the entry against it, and fill in the record as described in
[reviews/README.md](reviews/README.md). When all three checks (sources,
accuracy, balance) pass, change the entry's `status` to `published`. The
validator refuses a published entry without a passing record, or one that
changed after its review.

Follow `templates/news.md`: a status box, then "The short version", "What
this changes for you", "What to do" and "Sources", which the validator
checks. Cite the primary source (the bill text, the judgment, the
regulator's decision, the company's own notice) wherever one exists. When
a story moves, update the status box and `last_reviewed` rather than
writing a second entry, and review the change.

Older events are welcome when they still affect what a reader should do. Use
the date of the event, say in the status box when the entry was written, and
list what has happened since.

## Adding a section

```sh
npm run new -- section laws "Privacy Laws"
```

This creates `src/laws/` with its data file and index page and adds the
section to the end of the menu. Move it in `nav.json` if it belongs
elsewhere. The section page lists its pages automatically.

## Moving or renaming a page

Add the old and new URLs to `src/_data/redirects.json` so existing links
keep working. The build writes a small redirect page at each old URL.

## Adding a page type

Add an entry to `scripts/content-types.mjs` (template path, required
headings, any repeated entry format) and a template in `templates/`. The
validator and the generator both pick it up from there.

## House style

Plain, specific, and short. The style check in `scripts/style-rules.mjs`
flags the most common problems; the rest is judgment.

- Write full sentences. Use a full stop, colon, or parentheses instead of a
  dash.
- Cut filler and stock phrases (`genuinely`, `honestly`,
  `it's worth noting`, `leverage`, `not just X`). If a sentence still says something
  without the word, drop the word.
- Name the property, not the marketing: "end-to-end encrypted with the
  Signal protocol", not `military-grade`.
- One idea per paragraph; short paragraphs.
- If a flagged word is correct in one specific place (a quotation, a
  product name), end that line with `<!-- style-ok -->`.

## Editorial ground rules

1. **State the threat model.** Who does this advice protect, from whom?
2. **No absolute claims.** No page says a tool will keep you anonymous or
   secure. The style check enforces this.
3. **Source important claims.** Standards, audits, court records, primary
   documentation. Never fabricate a source or statistic.
4. **State the tradeoffs.** Every recommendation lists drawbacks.
5. **No affiliate links, ever.** No tracking parameters in URLs.
6. **Don't pad.** Short and useful beats long and vague.

## What we'll ask about in review

Raw HTML in Markdown, new external domains, edits to config/workflows in a
content PR, and vendor-affiliated recommendations. Disclose your
affiliations: disclosed involvement is fine, hidden involvement isn't.

## Licensing

By contributing you agree your contributions are licensed under the
project's licenses: content under CC BY-SA 4.0, code under MIT.
