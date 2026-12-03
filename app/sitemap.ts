import type { MetadataRoute } from "next";
import { cxPages } from "@/lib/cx";
import { hubs } from "@/lib/hubs";
import { legalPages } from "@/lib/legal";
import { abs } from "@/lib/seo";
import { txPages } from "@/lib/tx";

export const dynamic = "force-static";

function entry(
  path: string,
  lastModified: string,
  priority: number,
  changeFrequency: "monthly" | "yearly" = "monthly",
): MetadataRoute.Sitemap[number] {
  return { url: abs(path), lastModified, changeFrequency, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", "2026-12-02", 1),
    entry("/about/", "2026-12-02", 0.8, "yearly"),
    entry("/contact/", "2026-12-03", 0.8, "yearly"),
    entry("/plan-your-visit/", "2026-12-03", 0.8, "yearly"),
    ...Object.values(hubs).map((h) => entry(h.path, "2026-12-03", h.id === "all" ? 0.9 : 0.85)),
    entry("/treatments/total-knee-replacement/", "2026-12-02", 0.9, "yearly"),
    ...txPages.map((t) => entry(`/treatments/${t.slug}/`, t.reviewed, 0.9, "yearly")),
    ...cxPages.map((c) => entry(`/conditions/${c.slug}/`, c.reviewed, 0.85, "yearly")),
    ...legalPages.map((p) => entry(`/${p.slug}/`, p.lastUpdated, 0.3, "yearly")),
  ];
}
