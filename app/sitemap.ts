import type { MetadataRoute } from "next";
import { answers } from "@/lib/answers";
import { posts } from "@/lib/blog";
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
  images: string[] = [],
): MetadataRoute.Sitemap[number] {
  return { url: abs(path), lastModified, changeFrequency, priority, images: images.map(abs) };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", "2026-12-02", 1, "monthly", ["/images/dr-sumit-anand.webp", "/images/miracles-apollo-spectra-exterior-day.webp"]),
    entry("/about/", "2026-12-02", 0.8, "yearly", ["/images/dr-sumit-anand-white-coat.webp", "/images/knee-replacement-lecture.webp"]),
    entry("/contact/", "2026-12-03", 0.8, "yearly", ["/images/miracles-apollo-spectra-exterior-day.webp", "/images/hospital-reception-lounge.webp"]),
    entry("/plan-your-visit/", "2026-12-03", 0.8, "yearly"),
    entry("/international-patients/", "2026-12-17", 0.85, "monthly", ["/images/tashkent-opd-xray-consultation.webp"]),
    entry("/athletes/", "2026-12-17", 0.85, "monthly", ["/images/knee-arthroscopy-acl-surgery.webp"]),
    entry("/answers/", answers.map((a) => a.date).sort().at(-1) ?? "2026-12-04", 0.85),
    entry("/blog/", posts.map((p) => p.updated ?? p.date).sort().at(-1) ?? "2026-12-04", 0.8),
    ...Object.values(hubs).map((h) => entry(h.path, "2026-12-03", h.id === "all" ? 0.9 : 0.85)),
    entry("/treatments/total-knee-replacement/", "2026-12-02", 0.9, "yearly"),
    ...txPages.map((t) => entry(`/treatments/${t.slug}/`, t.reviewed, 0.9, "yearly")),
    ...cxPages.map((c) => entry(`/conditions/${c.slug}/`, c.reviewed, 0.85, "yearly")),
    ...answers.map((a) => entry(`/answers/${a.slug}/`, a.date, a.level === "L2" ? 0.8 : 0.75, "yearly")),
    ...posts.filter((p) => p.reviewed).map((p) => entry(`/blog/${p.slug}/`, p.updated ?? p.reviewed ?? p.date, 0.8)),
    ...legalPages.map((p) => entry(`/${p.slug}/`, p.lastUpdated, 0.3, "yearly")),
  ];
}
