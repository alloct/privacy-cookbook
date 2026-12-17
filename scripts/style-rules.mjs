// House style, checked on every page by `npm run validate`.
// When ENFORCE_STYLE is true a match is an error, so CI fails until the
// sentence is rewritten; when false, matches are printed as warnings.
// Each rule: a pattern, a message, and the reason. Matches inside code spans,
// code blocks, link URLs and frontmatter are ignored.
//
// To allow a word in one specific place (a quotation, a product name), put
// `<!-- style-ok -->` at the end of that line.

export const ENFORCE_STYLE = false;

export const STYLE_RULES = [
  // Claims the site never makes (see CONTRIBUTING, editorial rule 2).
  // Negations ("does not make you anonymous") are fine.
  { pattern: /(?<!(n't|not|never|cannot|can't) )\bmakes? you (anonymous|secure|untraceable|safe)\b/i, message: "absolute claim; say what it protects against instead" },
  { pattern: /\b(military|bank)[- ]grade\b/i, message: "marketing phrase; name the actual property" },
  { pattern: /\b(100%|completely|totally) (secure|private|anonymous)\b/i, message: "absolute claim" },

  // Links (editorial rule 5).
  { pattern: /[?&](utm_[a-z]+|ref|aff|affiliate|fbclid|gclid)=/i, message: "tracking or affiliate parameter in a URL" },

  // Formatting.
  { pattern: /—/, message: "em dash; use a full stop, comma, colon or parentheses" },
  { pattern: /\s–\s/, message: "spaced en dash used as a dash; rewrite the sentence" },

  // Filler and stock phrasing. These read as padding, so the sentence is
  // usually better without them.
  { pattern: /\bgenuine(ly)?\b/i, message: "filler word" },
  { pattern: /\bhonest(ly)?\b/i, message: "filler word; if a claim is true, state it" },
  { pattern: /\b(delve|delves|delving)\b/i, message: "stock phrasing" },
  { pattern: /\b(seamless(ly)?|leverag(e|es|ed|ing)|robust|tapestry|realm)\b/i, message: "stock phrasing; use a plain word" },
  { pattern: /\b(navigat(e|es|ing)) the\b/i, message: "stock phrasing" },
  { pattern: /\bin today'?s\b/i, message: "stock phrasing" },
  { pattern: /\bit'?s worth noting\b/i, message: "filler; state the point" },
  { pattern: /\b(furthermore|moreover)\b/i, message: "stiff connective" },
  { pattern: /\bnot just\b/i, message: "stock contrast; say what it is" },
  { pattern: /\bhere'?s the (thing|catch|kicker)\b/i, message: "stock phrasing" },
  { pattern: /\b(the )?(bottom line|key takeaway|in a nutshell)\b/i, message: "stock phrasing" },
  { pattern: /\b(game[- ]changer|ever[- ]evolving|cutting[- ]edge)\b/i, message: "marketing phrase" },
];
