// Stops the build when a release would hide the site from search engines or ship broken pages.
import { existsSync, readFileSync, readdirSync } from "node:fs";

const HOST = "https://www.drsumitanandortho.com";
const live = process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
const errors = [];

const robots = readFileSync("out/robots.txt", "utf8");
if (live) {
  if (/^Disallow:\s*\/\s*$/m.test(robots)) errors.push("robots.txt blocks the whole site");
  if (/^Disallow:.*(_next|\.css|\.js|images|fonts)/m.test(robots)) errors.push("robots.txt blocks page assets");
  if (!robots.includes(`Sitemap: ${HOST}/sitemap.xml`)) errors.push("robots.txt has no sitemap line");
}

const files = readdirSync("out", { recursive: true }).map((f) => `/${f}`.replaceAll("\\", "/")).filter((f) => f.endsWith("/index.html") && !/\/(404|_not-found)\//.test(f));
const sitemap = readFileSync("out/sitemap.xml", "utf8");
for (const f of files) {
  const path = f.replace(/index\.html$/, "");
  const html = readFileSync(`out${f}`, "utf8");
  if (live && /<meta name="robots" content="[^"]*noindex/.test(html) && sitemap.includes(`<loc>${HOST}${path}</loc>`)) errors.push(`${path} is noindex but is in the sitemap`);
  if (!html.includes(`<link rel="canonical" href="${HOST}${path}"`)) errors.push(`${path} has a wrong canonical`);
  if ((html.match(/<h1[ >]/g) ?? []).length !== 1) errors.push(`${path} does not have exactly one H1`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { errors.push(`${path} has schema that does not parse`); }
  }
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
    if (!existsSync(`out${href}${href.endsWith("/") ? "index.html" : ""}`) || (!href.endsWith("/") && !/\.\w+$/.test(href))) errors.push(`${path} links to ${href}`);
  }
}
if (!files.length) errors.push("no pages were built");

if (errors.length) {
  console.error(`Build check failed:\n- ${[...new Set(errors)].slice(0, 40).join("\n- ")}`);
  process.exit(1);
}
console.log(`Build check passed: ${files.length} pages${live ? "" : " (not a production build)"}`);
