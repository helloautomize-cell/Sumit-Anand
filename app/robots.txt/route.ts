import { abs, IS_INDEXABLE, SITE_URL } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const BOTS = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "DuckAssistBot",
  "YandexBot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Amazonbot",
  "CCBot",
  "cohere-ai",
  "MistralAI-User",
  "YouBot",
  "DiffBot",
  "Bytespider",
  "Twitterbot",
  "LinkedInBot",
  "WhatsApp",
  "facebookexternalhit",
];

export function GET() {
  const lines: string[] = [
    `# Website powered by ${site.credit.label} - ${site.credit.href}`,
    ...(IS_INDEXABLE
      ? [
          "User-agent: *",
          "Allow: /",
          "Disallow: /api/",
          "",
          ...BOTS.flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
        ]
      : ["User-agent: *", "Disallow: /", ""]),
    `Sitemap: ${abs("/sitemap.xml")}`,
    `# LLM guide: ${SITE_URL}/llms.txt`,
    `# Full content: ${SITE_URL}/llms-full.txt`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
