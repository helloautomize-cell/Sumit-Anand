import { site } from "./site";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://${site.domain}`).replace(/\/+$/, "");
export const SITE_ENV = process.env.NEXT_PUBLIC_SITE_ENV ?? "local";
export const IS_INDEXABLE = SITE_ENV === "production";

export function abs(path: string) {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
