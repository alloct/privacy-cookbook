import { readFileSync, readdirSync } from "node:fs";
import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownItAnchor from "markdown-it-anchor";
import markdownItContainer from "markdown-it-container";
import markdownItFootnote from "markdown-it-footnote";

const CALLOUTS = [
  { name: "note", label: "Note" },
  { name: "tip", label: "Tip" },
  { name: "warning", label: "Warning" },
  { name: "danger", label: "Caution" },
];

function slugify(s) {
  return String(s)
    .trim()
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Privacy News drafts stay off the live site and out of the feed until
// they are published. They still render on the local preview server
// (`npm run serve`) so they can be reviewed. Other sections keep the
// older behaviour: drafts build and show a "draft" badge.
const HIDE_NEWS_DRAFTS = process.env.ELEVENTY_RUN_MODE === "build";
const NEWS_DIR = "src/news";

function draftNewsUrls() {
  const urls = new Set();
  for (const file of readdirSync(NEWS_DIR)) {
    if (!file.endsWith(".md") || file === "index.md") continue;
    const raw = readFileSync(`${NEWS_DIR}/${file}`, "utf8");
    const front = raw.startsWith("---") ? raw.slice(3, raw.indexOf("\n---", 3)) : "";
    if (/^status:\s*["']?draft["']?\s*$/m.test(front)) {
      urls.add(`/news/${file.replace(/\.md$/, "")}/`);
    }
  }
  return urls;
}

export default function (eleventyConfig) {
  const hiddenUrls = HIDE_NEWS_DRAFTS ? draftNewsUrls() : new Set();

  // Skip the file entirely, so it has no output page and no feed entry.
  eleventyConfig.addPreprocessor("news-drafts", "md", (data) => {
    if (HIDE_NEWS_DRAFTS && data.page.inputPath.includes("/news/") && data.status === "draft") {
      return false;
    }
  });

  // Menu items whose page is not being built (news drafts in a production
  // build) are left out of the sidebar and section lists.
  eleventyConfig.addFilter("visibleItems", (items) =>
    (items || []).filter((i) => !hiddenUrls.has(i.url))
  );

  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Keeps the custom domain working even if the Pages setting is reset.
  eleventyConfig.addPassthroughCopy({ CNAME: "CNAME" });

  eleventyConfig.amendLibrary("md", (md) => {
    md.set({ typographer: false });

    md.use(markdownItAnchor, {
      level: [2, 3, 4],
      slugify,
      permalink: markdownItAnchor.permalink.headerLink({
        safariReaderFix: true,
      }),
    });

    md.use(markdownItFootnote);

    for (const { name, label } of CALLOUTS) {
      md.use(markdownItContainer, name, {
        render(tokens, idx) {
          if (tokens[idx].nesting === 1) {
            const info = tokens[idx].info.trim().slice(name.length).trim();
            const title = md.utils.escapeHtml(info || label);
            return `<div class="callout callout--${name}" role="note"><p class="callout__label">${title}</p>\n`;
          }
          return "</div>\n";
        },
      });
    }
  });

  // Extract h2 headings from rendered HTML for the "On this page" list.
  eleventyConfig.addFilter("toc", (content) => {
    if (!content) return [];
    const headings = [];
    const re = /<h2[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g;
    let match;
    while ((match = re.exec(content))) {
      headings.push({
        id: match[1],
        text: match[2].replace(/<[^>]+>/g, "").trim(),
      });
    }
    return headings;
  });

  // Privacy News entries, newest first, for the section page and the feed.
  eleventyConfig.addCollection("news", (api) =>
    api
      .getFilteredByGlob("src/news/*.md")
      .filter((p) => !p.inputPath.endsWith("/index.md"))
      .sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addFilter("pageByUrl", (all, url) =>
    all.find((p) => p.url === url)
  );

  eleventyConfig.addFilter("isoDate", (value) => {
    if (!value) return "";
    const d = value instanceof Date ? value : new Date(value);
    return d.toISOString().slice(0, 10);
  });

  eleventyConfig.addFilter("humanDate", (value) => {
    if (!value) return "";
    const d = value instanceof Date ? value : new Date(value);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
