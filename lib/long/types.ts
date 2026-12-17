// Long-form chapters for deep pages (international patients, athletes).
// Text with *word* renders that word as the italic accent. **word** renders bold.
export type Tone = "light" | "cream" | "dark" | "yellow";

export type LBlock =
  | { type: "prose"; paras: string[]; cols?: boolean }
  | { type: "lead"; text: string }
  | { type: "bento"; items: { icon: string; t: string; d: string; size?: "wide" | "tall" | "big"; tone?: "dark" | "yellow" | "line" }[] }
  | { type: "tabs"; label: string; items: { t: string; sub?: string; body: string[]; points?: string[] }[] }
  | { type: "steps"; items: { when?: string; t: string; d: string }[] }
  | { type: "carousel"; label: string; items: { k: string; t: string; d: string; icon: string }[] }
  | { type: "stats"; items: { n: string; unit: string; t: string; src?: string }[] }
  | { type: "quote"; text: string; cite: string }
  | { type: "compare"; a: string; b: string; rows: { k: string; a: string; b: string }[] }
  | { type: "checklist"; title: string; items: string[]; cols?: boolean }
  | { type: "deep"; title: string; items: { q: string; a: string[] }[] }
  | { type: "callout"; tone?: "warn" | "info" | "good"; title: string; text: string }
  | { type: "split"; art: string; caption?: string; head: string; paras: string[]; flip?: boolean }
  | { type: "sources"; items: string[] };

export type Chapter = { id: string; nav: string; kicker: string; title: string; intro: string; tone: Tone; blocks: LBlock[] };
