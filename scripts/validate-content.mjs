// Validates every Markdown page under src/:
//   - frontmatter (title, description, status, last_reviewed, tags)
//   - structure for its page type (scripts/content-types.mjs)
//   - house style (scripts/style-rules.mjs)
//   - a passing second review for published news (reviews/README.md)
//   - that src/_data/nav.json and the files on disk agree
//   - that each section directory has a data file matching nav.json
// Run directly (`npm run validate`) or with --stale to list pages whose
// last_reviewed date is older than the review window.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { load as parseYaml } from "js-yaml";
import { CONTENT_TYPES, typeOf } from "./content-types.mjs";
import { STYLE_RULES, ENFORCE_STYLE } from "./style-rules.mjs";

const CONTENT_ROOT = "src";
const VALID_STATUSES = [
  "draft",
  "review",
  "published",
  "needs-review",
  "deprecated",
  "archived",
];
const STALE_AFTER_DAYS = 365;
// Sections that exist on disk but are linked from the sidebar footer rather
// than listed in nav.json.
const UNLISTED_SECTIONS = ["about"];
const staleMode = process.argv.includes("--stale");

function walk(dir, files = [], ext = ".md") {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "_data" || entry === "assets") continue;
      if (entry === "_includes" && ext === ".md") continue;
      walk(full, files, ext);
    } else if (entry.endsWith(ext)) {
      files.push(full);
    }
  }
  return files;
}

function parseFrontmatter(raw, file) {
  if (!raw.startsWith("---")) {
    return { error: "missing frontmatter block" };
  }
  const end = raw.indexOf("\n---", 3);
  if (end === -1) {
    return { error: "unterminated frontmatter block" };
  }
  try {
    const bodyStart = raw.indexOf("\n", end + 1) + 1;
    return {
      data: parseYaml(raw.slice(3, end)) || {},
      body: raw.slice(bodyStart),
      bodyStartLine: raw.slice(0, bodyStart).split("\n").length,
    };
  } catch (e) {
    return { error: `invalid YAML: ${e.message.split("\n")[0]}` };
  }
}

// Blank out text that style rules should not see, keeping line numbers.
function proseOnly(text) {
  return text
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/`[^`\n]*`/g, (m) => " ".repeat(m.length))
    .replace(/\]\([^)\s]*\)/g, (m) => " ".repeat(m.length))
    .replace(/\b(href|src)="[^"]*"/g, (m) => " ".repeat(m.length));
}

function checkStyle(rel, text, firstLine = 1, where = null) {
  const original = text.split("\n");
  proseOnly(text)
    .split("\n")
    .forEach((line, i) => {
      if (original[i].includes("<!-- style-ok -->")) return;
      for (const rule of STYLE_RULES) {
        const m = line.match(rule.pattern);
        if (m) (ENFORCE_STYLE ? errors : warnings).push(`${rel}${where ?? `:${firstLine + i}`}: "${m[0]}": ${rule.message}`);
      }
    });
}

function h2s(body) {
  return [...proseOnly(body).matchAll(/^## +(.+?)\s*$/gm)].map((m) => ({
    title: m[1],
    index: m.index,
  }));
}

function checkStructure(rel, type, body, data = {}) {
  const def = CONTENT_TYPES[type];
  if (!def) {
    errors.push(`${rel}: unknown type "${type}" (expected one of: ${Object.keys(CONTENT_TYPES).join(", ")})`);
    return;
  }
  for (const [field, spec] of Object.entries(def.fields || {})) {
    const value = data[field];
    if (value === undefined || value === null || String(value).trim() === "") {
      errors.push(`${rel}: ${type} pages need "${field}" in the frontmatter (${spec.description}); see ${def.template}`);
    } else if (spec.values && !spec.values.includes(String(value))) {
      errors.push(`${rel}: "${field}" is "${value}" (expected one of: ${spec.values.join(", ")})`);
    }
  }
  const headings = h2s(body);
  for (const want of def.lists || []) {
    const at = headings.findIndex((h) => h.title.toLowerCase() === want.toLowerCase());
    if (at === -1) continue; // reported below as a missing heading
    const section = proseOnly(body).slice(headings[at].index, headings[at + 1]?.index ?? body.length);
    if (!/^\s*([-*+]|\d+\.) +\S/m.test(section)) {
      errors.push(`${rel}: the "## ${headings[at].title}" section needs a list; see ${def.template}`);
    }
  }
  let from = 0;
  for (const want of def.requiredHeadings || []) {
    const at = headings.findIndex((h, i) => i >= from && h.title.toLowerCase() === want.toLowerCase());
    if (at === -1) {
      errors.push(`${rel}: ${type} pages need a "## ${want}" section${from ? " (after the ones before it in the template)" : ""}; see ${def.template}`);
      return;
    }
    from = at + 1;
  }
  if (def.entries) {
    const { afterHeading, endAt, requiredLabels } = def.entries;
    const start = headings.findIndex((h) => h.title.toLowerCase() === afterHeading.toLowerCase());
    for (let i = start + 1; i < headings.length; i++) {
      const h = headings[i];
      if (endAt.test(h.title)) break;
      const section = body.slice(h.index, headings[i + 1]?.index ?? body.length);
      const missing = requiredLabels.filter((l) => !section.includes(`**${l}:**`));
      if (missing.length) {
        errors.push(`${rel}: entry "${h.title}" is missing ${missing.map((l) => `**${l}:**`).join(", ")}; see ${def.template}`);
      }
    }
  }
}

// A published page whose type has a `review` rule needs a record showing that
// its current version passed the second review.
function checkReview(rel, type, data) {
  const rule = CONTENT_TYPES[type]?.review;
  if (!rule || data.status !== "published") return;
  const record = `${rule.directory}/${rel.split("/").pop()}`;
  if (!existsSync(record)) {
    errors.push(`${rel}: published without a second review; add ${record} (see reviews/README.md)`);
    return;
  }
  const raw = readFileSync(record, "utf8");
  const { data: review, error, body, bodyStartLine } = parseFrontmatter(raw, record);
  if (error) {
    errors.push(`${record}: ${error}`);
    return;
  }
  for (const check of rule.checks) {
    if (review[check] !== "pass") {
      errors.push(`${record}: "${check}" is "${review[check] ?? "missing"}"; the entry stays a draft until it is "pass"`);
    }
  }
  if (typeof review.independent !== "boolean") {
    errors.push(`${record}: "independent" must be true or false (was the reviewer someone other than the writer?)`);
  }
  const reviewed = new Date(review.reviewed).getTime();
  if (Number.isNaN(reviewed)) {
    errors.push(`${record}: "reviewed" is not a valid date`);
  } else if (reviewed < new Date(data.last_reviewed).getTime()) {
    errors.push(`${record}: the entry changed after its second review; check the changes and update "reviewed"`);
  }
  const titles = h2s(body).map((h) => h.title);
  for (const want of rule.requiredHeadings) {
    if (!titles.includes(want)) errors.push(`${record}: missing the "## ${want}" section; see ${rule.template}`);
  }
  checkStyle(record, body, bodyStartLine);
}

const errors = [];
const warnings = [];
const stale = [];
const now = Date.now();
const pageUrls = new Set();

for (const file of walk(CONTENT_ROOT)) {
  const rel = relative(".", file).replaceAll("\\", "/");
  const raw = readFileSync(file, "utf8");
  const { data, error, body, bodyStartLine } = parseFrontmatter(raw, file);

  if (error) {
    errors.push(`${rel}: ${error}`);
    continue;
  }

  const url = "/" + rel.replace(/^src\//, "").replace(/(index)?\.md$/, "").replace(/([^/])$/, "$1/");
  pageUrls.add(data.permalink || url);

  checkStructure(rel, typeOf(rel, data), body, data);
  checkReview(rel, typeOf(rel, data), data);
  checkStyle(rel, body, bodyStartLine);
  checkStyle(rel, `${data.title ?? ""} ${data.description ?? ""} ${data.threat ?? ""}`, 1, " (frontmatter text)");

  if (!data.title) errors.push(`${rel}: missing "title"`);
  if (!data.description) {
    errors.push(`${rel}: missing "description"`);
  } else if (data.description.length > 300) {
    warnings.push(`${rel}: description longer than 300 characters`);
  }

  if (!data.status) {
    errors.push(`${rel}: missing "status"`);
  } else if (!VALID_STATUSES.includes(data.status)) {
    errors.push(
      `${rel}: invalid status "${data.status}" (expected one of: ${VALID_STATUSES.join(", ")})`
    );
  }

  if (data.tags && !Array.isArray(data.tags)) {
    errors.push(`${rel}: "tags" must be a list`);
  }

  if (data.status === "published" || data.status === "needs-review") {
    if (!data.last_reviewed) {
      errors.push(`${rel}: published pages require "last_reviewed" (YYYY-MM-DD)`);
    } else {
      const d = new Date(data.last_reviewed);
      if (Number.isNaN(d.getTime())) {
        errors.push(`${rel}: "last_reviewed" is not a valid date`);
      } else {
        const ageDays = Math.floor((now - d.getTime()) / 86400000);
        if (ageDays > STALE_AFTER_DAYS) {
          stale.push(`${rel}: last reviewed ${ageDays} days ago (${data.last_reviewed instanceof Date ? data.last_reviewed.toISOString().slice(0, 10) : data.last_reviewed})`);
        }
        if (d.getTime() > now + 86400000) {
          errors.push(`${rel}: "last_reviewed" is in the future`);
        }
      }
    }
  }
}

// Repository docs and templates follow the same style.
for (const doc of ["README.md", "CONTRIBUTING.md", "SECURITY.md", ...readdirSync("templates").map((f) => `templates/${f}`)]) {
  if (existsSync(doc)) checkStyle(doc, readFileSync(doc, "utf8"));
}

// Templates and layouts carry visible copy too.
for (const file of walk(CONTENT_ROOT, [], ".njk")) {
  checkStyle(relative(".", file).replaceAll("\\", "/"), readFileSync(file, "utf8"));
}

// nav.json and the files on disk must agree, so a page is never orphaned
// and a menu entry never 404s.
const nav = JSON.parse(readFileSync(join(CONTENT_ROOT, "_data", "nav.json"), "utf8"));
const navUrls = new Set();
for (const section of nav) {
  for (const key of ["title", "url"]) {
    if (!section[key]) errors.push(`src/_data/nav.json: a section is missing "${key}"`);
  }
  if (!Array.isArray(section.items)) {
    errors.push(`src/_data/nav.json: section "${section.title}" needs an "items" list`);
    continue;
  }
  const dir = section.url.replace(/^\/|\/$/g, "");
  const dataFile = join(CONTENT_ROOT, dir, `${dir}.11tydata.json`);
  if (!existsSync(dataFile)) {
    errors.push(`src/${dir}/: missing ${dir}.11tydata.json (run "npm run new -- section ${dir}" to scaffold a section)`);
  } else {
    const d = JSON.parse(readFileSync(dataFile, "utf8"));
    if (d.section !== section.title) {
      errors.push(`${dataFile}: "section" is "${d.section}" but nav.json calls it "${section.title}"`);
    }
    if (d.sectionUrl !== section.url) {
      errors.push(`${dataFile}: "sectionUrl" is "${d.sectionUrl}" but nav.json uses "${section.url}"`);
    }
  }
  for (const item of [section, ...section.items]) {
    if (navUrls.has(item.url)) errors.push(`src/_data/nav.json: "${item.url}" is listed twice`);
    navUrls.add(item.url);
    if (!pageUrls.has(item.url)) {
      errors.push(`src/_data/nav.json: "${item.title}" points to ${item.url}, but no page exists there`);
    }
    if (item !== section && !item.url.startsWith(section.url)) {
      errors.push(`src/_data/nav.json: "${item.title}" (${item.url}) is listed under "${section.title}" but lives outside ${section.url}`);
    }
  }
}
for (const url of pageUrls) {
  const top = url.split("/")[1];
  if (!url.endsWith("/") || UNLISTED_SECTIONS.includes(top)) continue;
  if (!navUrls.has(url)) {
    errors.push(`src${url}: page is not in src/_data/nav.json, so readers cannot reach it from the menu`);
  }
}

if (staleMode) {
  if (stale.length === 0) {
    console.log(`No pages older than ${STALE_AFTER_DAYS} days. Nothing is stale.`);
  } else {
    console.log(`Pages due for review (older than ${STALE_AFTER_DAYS} days):\n`);
    for (const s of stale) console.log(`  ${s}`);
    console.log(`\n${stale.length} page(s). Update content, then update last_reviewed.`);
  }
  process.exit(0);
}

for (const w of warnings) console.warn(`warning: ${w}`);

if (errors.length > 0) {
  console.error(`\nContent validation failed with ${errors.length} error(s):\n`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}

console.log(
  `Content validation passed (${walk(CONTENT_ROOT).length} pages checked, ${warnings.length} warning(s), ${stale.length} stale).`
);
if (stale.length > 0) {
  console.log(`Note: ${stale.length} page(s) are due for review. Run "npm run find-stale".`);
}
