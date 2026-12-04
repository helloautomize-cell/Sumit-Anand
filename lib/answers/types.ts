export type Block =
  | { t: "p"; x: string }
  | { t: "h3"; x: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] };

export type Answer = {
  n: number;
  slug: string;
  title: string; // SEO title
  description: string; // meta description
  h1: string; // the patient's question
  keyword: string;
  cluster: string;
  level: string; // L2 = lead page of a cluster, L3 = spoke
  date: string; // published and last reviewed (YYYY-MM-DD)
  quick: string;
  keyPoints: string[];
  sections: { h: string; blocks: Block[] }[];
  caseStudy: string[];
  seeDoctor: string[];
  doctorNote: string[];
  faqs: { q: string; a: string }[];
  consult: string;
  related: { t: string; href: string }[];
  refs: string[];
};
