// Data shape for every condition page built on components/ConditionPage.tsx.
// Text with *word* renders the italic cobalt accent, **word** renders bold.
import type { Pic } from "@/lib/tx/types";
export type { Pic };

// Illustration state: each value 0..1 drives one layer of the joint drawing (components/JointArt)
export type Stage = { cart?: number; spur?: number; hot?: number; dead?: number; flat?: number; tear?: number; acl?: number; implant?: number; loose?: number };

export type CxBlock = "feels" | "story" | "why" | "alike" | "confirm" | "ladder" | "myths" | "nums" | "todo" | "flags";

export type Cx = {
  slug: string; title: string; alt?: string[]; metaTitle: string; metaDesc: string; reviewed: string;
  joint: "knee" | "hip"; parent: { href: string; t: string };
  hero: { lines: string[]; eyebrow: string; lede: string; quick: { k: string; v: string }[]; chips: string[]; pic: Pic; stage: Stage };
  order: CxBlock[];
  feels: { label: string; head: string; lede: string; items: { t: string; d: string; icon: string; size?: "big" | "wide" | "tall"; pic?: Pic }[]; clock: { t: string; vals: number[]; d: string } };
  story: { label: string; head: string; lede: string; steps: { tag: string; t: string; d: string; s: Stage }[] };
  why: { head: string; lede: string; can: string[]; cannot: string[]; pic: Pic; note: string };
  alike: { head: string; lede: string; items: { t: string; clue: string; d: string }[] };
  confirm: { head: string; lede: string; steps: { t: string; d: string; pic: Pic }[] };
  ladder: { head: string; lede: string; steps: { tag: string; t: string; d: string; href?: string }[] };
  myths: { head: string; items: { m: string; f: string }[] };
  nums: { head: string; lede: string; items: { n: number; pre?: string; suffix?: string; t: string; src: string }[] };
  todo: { head: string; lede: string; items: string[] };
  flags: { head: string; items: string[]; note: string };
  doctor: { head: string; text: string; src: string; alt: string };
  faqs: { q: string; a: string }[];
  related: { href: string; t: string; d: string; icon: string }[];
  cta: { head: string; lede: string; topic: string };
};
