import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnswerPage from "@/components/AnswerPage";
import { answerBySlug, answers } from "@/lib/answers";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return answers.map((a) => ({ slug: a.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = answerBySlug((await params).slug);
  if (!a) return {};
  const url = `https://${site.domain}/answers/${a.slug}/`;
  return {
    title: `${a.title} | Dr. Sumit Anand`,
    description: a.description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: a.h1, description: a.description, publishedTime: a.date, modifiedTime: a.date },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = answerBySlug((await params).slug);
  if (!a) notFound();
  return <AnswerPage a={a} />;
}
