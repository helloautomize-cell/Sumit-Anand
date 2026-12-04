import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPost from "@/components/BlogPost";
import { postBySlug, posts } from "@/lib/blog";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = postBySlug((await params).slug);
  if (!p) return {};
  const url = `https://${site.domain}/blog/${p.slug}/`;
  return {
    title: `${p.metaTitle} | Dr. Sumit Anand`,
    description: p.metaDesc,
    alternates: { canonical: url },
    // Unreviewed posts stay out of search until Dr. Anand signs them off.
    robots: p.reviewed ? undefined : { index: false, follow: true },
    openGraph: { type: "article", url, title: p.title, description: p.metaDesc, publishedTime: p.date },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  return <BlogPost p={p} />;
}
