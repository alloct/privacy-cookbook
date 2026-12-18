# The Privacy Cookbook

A practical field guide to digital privacy and operational security. It
focuses on what other privacy guides leave out: real, sourced OPSEC failures
(the [Darwin Awards](src/darwin-awards/)), what happens to AI chats
([Private AI](src/ai/)), licence plate readers ([Flock Off](src/flock-off/)),
and surveillance legislation ([Bill Watch](src/bills/)). The practical
guides are recipes with a time, a difficulty, a threat, steps, and a
"done when" check, and [Paths](src/paths/) order them by situation.

**Live site:** https://theprivacycookbook.com

Inspired by the approach of [Privacy Guides](https://www.privacyguides.org/),
but independent and unaffiliated. For a full tool catalog, use Privacy
Guides.

## What the site stands for

- **Threat models before tools.** Every guide starts with who the advice
  protects and from whom. Advice without a threat model is superstition.
- **Practice what we preach.** No analytics, no cookies, no ads, no
  affiliate links, no third-party requests of any kind. Two small
  first-party scripts (theme toggle, and search on the search page only);
  everything else works with JavaScript disabled.
- **No absolute claims.** No page on this site says a tool will keep you
  anonymous or secure. Recommendations state their criteria and list
  drawbacks, and
  the [site privacy page](src/about/site-privacy.md) documents what the
  host necessarily processes instead of pretending nothing is.
- **Sourced.** Important claims cite standards, audits, court records, or
  primary documentation. The Darwin Awards section uses the public record
  only.

## Contributing

Corrections, updates, and well-sourced new articles are welcome. Start
with [CONTRIBUTING.md](CONTRIBUTING.md), which explains how the site is
organized and how to add a page, a tool recommendation, or a section.

```sh
npm ci
npm run serve                                   # preview at http://localhost:8080/
npm run new -- browsing/extensions "Extensions"  # scaffold a page and its menu entry
npm test                                        # what CI runs
```

## Security

To report a vulnerability in the site or its pipeline, see
[SECURITY.md](SECURITY.md).

## License

- **Content** (Markdown under `src/`): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- **Code** (templates, styles, scripts, config): [MIT](LICENSE)
