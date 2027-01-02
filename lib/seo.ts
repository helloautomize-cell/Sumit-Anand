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

const DEFAULT_IMAGE = { url: "/images/miracles-apollo-spectra-exterior-day.webp", width: 1400, height: 933, alt: site.hospital };
export const doctorImage = { url: site.photo.path, width: site.photo.width, height: site.photo.height, alt: site.photo.alt };

export function socialMeta(title: string, description: string, path: string, image = DEFAULT_IMAGE) {
  const url = abs(path);
  return {
    openGraph: { title, description, url, type: "website" as const, siteName: site.name, locale: "en_IN", images: [image] },
    twitter: { card: "summary_large_image" as const, title, description, images: [image.url] },
  };
}
