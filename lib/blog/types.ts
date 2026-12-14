/* Blog post data. Every post is one file in lib/blog/posts/, registered in lib/blog/index.ts.
   Body is a list of blocks; the special blocks (timeline, rooms, pack, stats) render as interactive
   pieces, so a new post gets the same premium layout without new code. */
export type BBlock =
  | { t: "p"; x: string; lead?: boolean }
  | { t: "h2"; id: string; x: string; kicker?: string }
  | { t: "h3"; x: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][]; cap?: string }
  | { t: "quote"; x: string; by?: string }
  | { t: "callout"; tone: "why" | "ask" | "warn"; title: string; x: string }
  | { t: "img"; label: string; cap?: string; wide?: boolean }
  | { t: "stats"; items: { n: string; t: string }[] }
  | { t: "timeline"; title: string; weeks: { w: string; t: string; items: string[] }[] }
  | { t: "rooms"; title: string; rooms: { id: "bed" | "bath" | "stairs" | "living" | "kitchen" | "entry"; t: string; items: string[] }[] }
  | { t: "pack"; title: string; items: { t: string; d: string; tag?: string }[] };

export type Post = {
  slug: string;
  title: string; // H1
  metaTitle: string;
  metaDesc: string;
  dek: string; // one or two sentence standfirst
  category: string;
  tags: string[];
  date: string; // YYYY-MM-DD published
  updated?: string;
  author: string;
  /** Date Dr. Anand reviewed it; null shows "awaiting medical review" and keeps the page out of the sitemap. */
  reviewed: string | null;
  hero?: { label: string };
  art: "prep" | "knee" | "hip" | "sport"; // hand-drawn cover illustration
  icon?: string; // hand-drawn HIcon name used instead of a hero/card photo
  summary: string[]; // "In this article" key takeaways
  body: BBlock[];
  faqs: { q: string; a: string }[];
  refs: string[];
  related: { t: string; href: string; kind: "Answer" | "Treatment" | "Condition" | "Guide" }[];
};
