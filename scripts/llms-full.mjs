// Writes out/llms-full.txt after the build: the main pages as plain text, headings kept, menus and buttons left out.
import { readFileSync, writeFileSync } from "node:fs";

const HOST = "https://www.drsumitanandortho.com";
const PAGES = [
  "/", "/about/",
  "/treatments/total-knee-replacement/", "/treatments/partial-knee-replacement/", "/treatments/navigation-knee-replacement/",
  "/treatments/revision-knee-replacement/", "/treatments/total-hip-replacement/", "/treatments/partial-hip-replacement/",
  "/treatments/revision-hip-replacement/", "/treatments/acl-reconstruction/", "/treatments/meniscus-repair/",
  "/treatments/arthroscopy/", "/treatments/sports-medicine/",
  "/contact/", "/plan-your-visit/", "/international-patients/",
];
const VOID = new Set(["img", "br", "hr", "input", "source", "wbr", "link", "meta", "track", "col"]);
const SKIP = new Set(["script", "style", "svg", "nav", "button", "form", "iframe", "noscript", "picture", "select", "fieldset"]);
const BLOCK = new Set(["p", "div", "section", "article", "ul", "ol", "li", "dl", "dt", "dd", "figure", "figcaption", "table", "tr", "details", "summary", "blockquote", "address", "header", "footer", "br", "cite", "b", "small", "time"]);
const entity = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", "#x27": "'", "#39": "'", nbsp: " " };

export function toText(html) {
  const start = html.indexOf("<main");
  const end = html.lastIndexOf("</main>");
  const parts = html.slice(start, end).match(/<!--[\s\S]*?-->|<[^>]+>|[^<]+/g) ?? [];
  const out = [];
  const stack = [];
  let skip = 0;
  for (const part of parts) {
    if (part.startsWith("<!--")) continue;
    if (!part.startsWith("<")) {
      if (!skip) out.push(part.replace(/\s+/g, " "));
      continue;
    }
    const m = part.match(/^<(\/?)([a-z0-9]+)/i);
    if (!m) continue;
    const tag = m[2].toLowerCase();
    if (tag === "wbr") continue;
    const h = /^h[1-4]$/.test(tag);
    if (m[1]) {
      const top = stack.pop();
      if (top?.skip) skip -= 1;
      if (!skip && (h || BLOCK.has(tag))) out.push("\n");
      else if (!skip && (tag === "span" || tag === "a")) out.push(" ");
      continue;
    }
    if (VOID.has(tag) || part.endsWith("/>")) {
      if (!skip && tag === "br") out.push("\n");
      continue;
    }
    const hidden = SKIP.has(tag) || /aria-hidden="true"|class="sr"|href="(https:\/\/wa\.me|tel:)/.test(part);
    stack.push({ tag, skip: hidden });
    if (hidden) skip += 1;
    if (skip) continue;
    if (h) out.push(`\n\n${"#".repeat(Number(tag[1]) + 1)} `);
    else if (tag === "li") out.push("\n- ");
    else if (BLOCK.has(tag)) out.push("\n");
    else if (tag === "th" || tag === "td") out.push(" | ");
  }
  return out.join("")
    .replace(/&(#x27|#39|amp|lt|gt|quot|apos|nbsp);/g, (_, e) => entity[e])
    .replace(/[ \t]+/g, " ")
    .replace(/- *\n+ */g, "- ")
    .replace(/(?:- ){2,}/g, "- ")
    .replace(/ +([.,:;?!])/g, "$1")
    .split("\n").map((l) => l.trim())
    .filter((l, i, a) => l && l !== "-" && l !== a[i - 1])
    .join("\n")
    .replace(/\n(#+ )/g, "\n\n$1");
}

const title = (html) => html.match(/<title>([^<]*)/)?.[1].replace(/&amp;/g, "&") ?? "";
const pages = PAGES.map((p) => {
  const html = readFileSync(`out${p}index.html`, "utf8");
  return `${"=".repeat(60)}\n# ${title(html)}\n${HOST}${p}\n${"=".repeat(60)}\n\n${toText(html)}`;
});
writeFileSync("out/llms-full.txt", `${readFileSync("out/llms.txt", "utf8").split("\n## Doctor")[0].trim()}\n\nThe main pages of ${HOST}/ as plain text. Short guide: ${HOST}/llms.txt\n\n${pages.join("\n\n")}\n`);
console.log(`llms-full.txt: ${PAGES.length} pages`);
