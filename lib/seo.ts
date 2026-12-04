import { site } from "./site";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://${site.domain}`).replace(/\/+$/, "");
export const SITE_ENV = process.env.VERCEL_ENV ?? process.env.NEXT_PUBLIC_SITE_ENV ?? "local";
// Production deployments are indexable automatically. Previews and local builds stay
// blocked unless indexing is explicitly allowed for a QA crawl.
export const IS_INDEXABLE = process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export function abs(path: string) {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function socialMeta(title: string, description: string, path: string) {
  const url = abs(path);
  return {
    openGraph: { title, description, url, type: "website" as const },
    twitter: { card: "summary_large_image" as const, title, description },
  };
}
