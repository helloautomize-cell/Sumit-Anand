import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "@/components/LegalPage";
import { legalBySlug, legalPages } from "@/lib/legal";
import { socialMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return legalPages.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = legalBySlug((await params).slug);
  if (!d) return {};
  return {
    title: d.metaTitle,
    description: d.metaDesc,
    alternates: { canonical: `https://${site.domain}/${d.slug}/` },
    ...socialMeta(d.metaTitle, d.metaDesc, `/${d.slug}/`),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const d = legalBySlug((await params).slug);
  if (!d) notFound();
  return <LegalPage d={d} />;
}
