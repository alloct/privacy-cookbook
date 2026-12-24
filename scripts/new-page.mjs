// Scaffolds a new page or section from templates/ and registers it in
// src/_data/nav.json, so the menu and the files never drift apart.
//
//   npm run new -- <section>/<slug> "Page title"            an article
//   npm run new -- <section>/<slug> "Title" --type recommendation
//   npm run new -- section <slug> "Section title"           a new section
//
// Types are defined in scripts/content-types.mjs. Run `npm run new` with no
// arguments to list them. New pages start as `status: draft`.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { CONTENT_TYPES, typeOf } from "./content-types.mjs";
import { readNav, writeNav } from "./nav-file.mjs";

const args = process.argv.slice(2);
const typeFlag = args.indexOf("--type");
const explicitType = typeFlag === -1 ? null : args.splice(typeFlag, 2)[1];
const today = new Date().toISOString().slice(0, 10);
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function usage(message) {
  if (message) console.error(`error: ${message}\n`);
  console.error(`Usage:
  npm run new -- <section>/<slug> "Page title" [--type <type>]
  npm run new -- section <slug> "Section title"

Types:`);
  for (const [name, def] of Object.entries(CONTENT_TYPES)) {
    const where = def.directories ? ` (default in ${def.directories.join(", ")}/)` : "";
    console.error(`  ${name.padEnd(15)} ${def.description}${where}`);
  }
  process.exit(1);
}

function fill(templatePath, vars) {
  let text = readFileSync(templatePath, "utf8");
  for (const [k, v] of Object.entries(vars)) text = text.replaceAll(`{{${k}}}`, v);
  return text;
}

function create(path, text) {
  if (existsSync(path)) usage(`${path} already exists`);
  writeFileSync(path, text);
  console.log(`created ${path}`);
}

if (args.length < 2) usage();

const nav = readNav();

if (args[0] === "section") {
  const [, slug, title] = args;
  if (!slug || !SLUG.test(slug)) usage("section slug must be lowercase words joined by hyphens");
  if (!title) usage("give the section a title");
  const dir = join("src", slug);
  const url = `/${slug}/`;
  if (nav.some((s) => s.url === url)) usage(`nav.json already has a section at ${url}`);
  mkdirSync(dir, { recursive: true });
  create(
    join(dir, `${slug}.11tydata.json`),
    JSON.stringify({ section: title, layout: "layouts/article.njk", sectionUrl: url }, null, 2) + "\n"
  );
  create(join(dir, "index.md"), fill(CONTENT_TYPES.section.template, { title, today, section: slug }));
  nav.push({ title, url, items: [] });
  writeNav(nav);
  console.log(`added "${title}" to src/_data/nav.json (move it if it belongs elsewhere in the menu)`);
  process.exit(0);
}

const [path, title] = args;
const match = /^([a-z0-9-]+)\/([a-z0-9-]+)$/.exec(path || "");
if (!match || !SLUG.test(match[2])) usage("page path must look like <section>/<slug>, lowercase with hyphens");
if (!title) usage("give the page a title");
const [, section, slug] = match;
const navSection = nav.find((s) => s.url === `/${section}/`);
if (!navSection) usage(`no section "${section}" in nav.json. Create it first: npm run new -- section ${section} "Title"`);

const file = join("src", section, `${slug}.md`);
const type = explicitType || typeOf(`src/${section}/${slug}.md`, {});
const def = CONTENT_TYPES[type];
if (!def) usage(`unknown type "${type}"`);

let text = fill(def.template, { title, today, section });
if (explicitType && explicitType !== typeOf(file.replaceAll("\\", "/"), {})) {
  text = text.replace(/^---\n/, `---\ntype: ${explicitType}\n`);
}
create(file, text);
if (def.review) {
  mkdirSync(def.review.directory, { recursive: true });
  create(join(def.review.directory, `${slug}.md`), fill(def.review.template, { title, today, section, slug }));
}

const navTitle = type === "recommendation" ? title.replace(/^Recommendations:\s*/, "") : title;
const entry = { title: navTitle, url: `/${section}/${slug}/` };
if (def.newestFirst) navSection.items.unshift(entry);
else navSection.items.push(entry);
writeNav(nav);
console.log(`added "${navTitle}" to the ${navSection.title} menu in src/_data/nav.json`);
console.log(`\nNext: write the page, run "npm run serve" to preview, then "npm test".`);
