// Reads and writes src/_data/nav.json in its hand-edited layout (one line per
// page), so scripted edits produce small, readable diffs.
import { readFileSync, writeFileSync } from "node:fs";

const NAV = "src/_data/nav.json";

export function readNav() {
  return JSON.parse(readFileSync(NAV, "utf8"));
}

export function formatNav(nav) {
  const sections = nav.map((s) => {
    const items = s.items.map(
      (i) => `      { "title": ${JSON.stringify(i.title)}, "url": ${JSON.stringify(i.url)} }`
    );
    return [
      "  {",
      `    "title": ${JSON.stringify(s.title)},`,
      `    "url": ${JSON.stringify(s.url)},`,
      items.length ? `    "items": [\n${items.join(",\n")}\n    ]` : `    "items": []`,
      "  }",
    ].join("\n");
  });
  return `[\n${sections.join(",\n")}\n]\n`;
}

export function writeNav(nav) {
  writeFileSync(NAV, formatNav(nav));
}
