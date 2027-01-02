import { abs, IS_INDEXABLE } from "@/lib/seo";

export const dynamic = "force-static";

// Search and answer engines that are named so their access is clear. A named group replaces "*",
// so it carries the same rules.
const BOTS = [
  "Googlebot", "Google-Extended", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "ClaudeBot",
  "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot", "Applebot-Extended",
  "DuckAssistBot", "Meta-ExternalAgent", "Amazonbot", "MistralAI-User", "CCBot",
];
const RULES = ["Allow: /", "Disallow: /api/"];

export function GET() {
  const lines = [
    ...(IS_INDEXABLE
      ? ["User-agent: *", ...RULES, "", ...BOTS.map((b) => `User-agent: ${b}`), ...RULES, ""]
      : ["User-agent: *", "Disallow: /", ""]),
    `Sitemap: ${abs("/sitemap.xml")}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
