// Data shape for every treatment page built on components/TreatmentPage.tsx.
// Text with *word* renders that word as the italic cobalt accent.
export type Pic = { src?: string; ph?: string; alt?: string; cap?: string }; // src = real photo in /images, ph = placeholder label
export type Block = "what" | "explore" | "vs" | "fit" | "case" | "op" | "recovery" | "evidence" | "risks" | "doctor" | "front";
export type Tx = {
  proc?: string; // schema.org procedureType, default "Surgical"
  slug: string; title: string; alt?: string[]; body: string; metaTitle: string; metaDesc: string;
  parent: { href: string; t: string };
  hero: { variant: "mosaic" | "split" | "dark"; lines: string[]; eyebrow: string; lede: string; pics: Pic[];
    kept?: { t: string; items: string[] }; stat?: { n: number; suffix?: string; t: string } };
  ribbon: string[];
  order: Block[];
  what: { head: string; paras: string[] };
  front?: { label: string; head: string; paras: string[]; points: { t: string; icon: string; items: string[] }[] }; // direct anterior approach section, with the route picture
  explore?: { label: string; head: string; lede: string; art?: "knee"; caption?: string;
    items: { id: string; t: string; tech: string; share: string; d: string; img: string }[] };
  vs?: { label: string; head: string; lede: string; a: string; b: string; art?: "knee"; pics?: [string, string]; at?: [string, string]; // object-position of each picture
    rows: { k: string; a: string; b: string; av: number; bv: number }[] };
  case?: { label: string; head: string; lede: string; before: string; after: string; beforeAlt: string; afterAlt: string;
    points: { icon: string; t: string; d: string }[]; note: string };
  fit: { label: string; head: string; lede: string; items: { icon: string; t: string; f: string; b: string }[];
    tests: (Pic & { t: string; d: string })[]; wa: string };
  op: { head: string; steps: { t: string; d: string; img: string }[]; end: string };
  recovery: { head: string; lede: string; items: { when: string; t: string; d: string; img: string }[] };
  evidence: { head: string; lede: string; items: { big: string; count?: number; unit: string; t: string; d: string; src: string }[];
    ring?: { t: string; a: number; b: number; d: string; src: string } };
  risks: { head: string; lede: string; ph: string; items: { t: string; how: string; d: string }[]; urgent: string };
  doctor: { head: string; text: string; src: string; alt: string };
  faqs: { q: string; a: string }[];
  related: { href: string; t: string; d: string; icon: string }[];
  cta: { head: string; lede: string; topic: string };
  reviewed: string;
};
