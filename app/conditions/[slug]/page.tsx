import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ConditionPage from "@/components/ConditionPage";
import { cxBySlug, cxPages } from "@/lib/cx";
import { socialMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return cxPages.map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = cxBySlug((await params).slug);
  if (!d) return {};
  return {
    title: d.metaTitle,
    description: d.metaDesc,
    alternates: { canonical: `https://${site.domain}/conditions/${d.slug}/` },
    ...socialMeta(d.metaTitle, d.metaDesc, `/conditions/${d.slug}/`),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const d = cxBySlug((await params).slug);
  if (!d) notFound();
  return <ConditionPage d={d} />;
}
