// The page types this site uses, in one place. Both the validator
// (scripts/validate-content.mjs) and the page generator (scripts/new-page.mjs)
// read this file, so a structural rule changes here and nowhere else.
//
// A page's type comes from its `type:` frontmatter if set, otherwise from
// its location: a section's index.md is a "section", pages in a directory
// listed under `directories` get that type, and everything else is an
// "article".
//
// requiredHeadings: level-2 headings that must appear, in this order.
// Other headings may appear between them.
//
// fields: frontmatter keys the type needs. A field with a list of `values`
// must be one of them.
//
// review: published pages of this type need a second-review record (see
// reviews/README.md) with every check in `checks` set to "pass".
//
// lists: level-2 sections that must contain a list (numbered or bulleted).
//
// entries: for types made of repeated blocks (one per tool), every level-2
// heading after `afterHeading` and before any heading matching `endAt` is an
// entry and must contain each of the bold labels listed in `requiredLabels`.

export const CONTENT_TYPES = {
  article: {
    template: "templates/article.md",
    description: "A guide or explainer. Free structure.",
  },
  section: {
    template: "templates/section-index.md",
    description: "A section's landing page. Lists its pages automatically from nav.json.",
  },
  recommendation: {
    template: "templates/recommendation.md",
    description: "A page that names specific tools, judged against stated criteria.",
    directories: ["recommendations"],
    requiredHeadings: ["Criteria"],
    entries: {
      afterHeading: "Criteria",
      endAt: /^(not recommended|notable non-recommendations|the ones people already use|also considered)/i,
      requiredLabels: ["Who it's for", "Why", "Drawbacks", "Licensing"],
    },
  },
  recipe: {
    template: "templates/recipe.md",
    description: "A task with a finish line: time, difficulty, threat, steps, and a \"done when\" check.",
    fields: {
      time: { description: "how long it takes, e.g. \"30 minutes\"" },
      difficulty: { description: "how hard it is", values: ["easy", "medium", "hard"] },
      threat: { description: "what it protects against, in one sentence" },
    },
    requiredHeadings: ["Steps", "Done when"],
    lists: ["Steps", "Done when"],
  },
  path: {
    template: "templates/path.md",
    description: "A starting path: an ordered reading list for one situation.",
    directories: ["paths"],
    requiredHeadings: ["Who this is for", "The path", "Skip for now"],
    lists: ["The path"],
  },
  news: {
    template: "templates/news.md",
    description: "A Privacy News entry: a law, ruling, breach or policy change, and what to do about it.",
    directories: ["news"],
    // Published entries need a passing record in this directory, named after
    // the entry. The process is in reviews/README.md.
    review: {
      directory: "reviews/news",
      template: "templates/news-review.md",
      checks: ["sources", "accuracy", "balance"],
      requiredHeadings: ["Claims checked", "Balance", "Changed in review", "Not confirmed"],
    },
    newestFirst: true,
    fields: {
      date: { description: "the date of the event itself, e.g. royal assent or a ruling, as YYYY-MM-DD" },
      kind: {
        description: "what sort of news it is",
        values: ["law", "ruling", "enforcement", "breach", "policy", "report"],
      },
    },
    requiredHeadings: ["The short version", "What this changes for you", "What to do", "Sources"],
    lists: ["What to do", "Sources"],
  },
  "case-study": {
    template: "templates/case-study.md",
    description: "A Darwin Awards entry: one sourced OPSEC failure.",
    directories: ["darwin-awards"],
    requiredHeadings: [
      "Incident",
      "What happened",
      "The OPSEC mistake",
      "Why it mattered",
      "How it could have been avoided",
      "Defensive lesson",
      "Sources",
    ],
  },
};

export function typeOf(relPath, frontmatter) {
  if (frontmatter.type) return frontmatter.type;
  const parts = relPath.replace(/^src\//, "").split("/");
  if (parts.length === 2 && parts[1] === "index.md") return "section";
  for (const [name, def] of Object.entries(CONTENT_TYPES)) {
    if (def.directories?.includes(parts[0])) return name;
  }
  return "article";
}
