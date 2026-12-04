import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TreatmentPage from "@/components/TreatmentPage";
import { txBySlug, txPages } from "@/lib/tx";
import { socialMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return txPages.map((t) => ({ slug: t.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = txBySlug((await params).slug);
  if (!d) return {};
  return {
    title: d.metaTitle,
    description: d.metaDesc,
    alternates: { canonical: `https://${site.domain}/treatments/${d.slug}/` },
    ...socialMeta(d.metaTitle, d.metaDesc, `/treatments/${d.slug}/`),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const d = txBySlug((await params).slug);
  if (!d) notFound();
  return <TreatmentPage d={d} />;
}
