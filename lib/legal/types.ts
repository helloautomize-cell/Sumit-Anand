export type LegalLink = { href: string; label: string };

export type LegalSection = {
  id: string;
  title: string;
  paras?: string[];
  bullets?: string[];
  groups?: { title: string; items: string[] }[];
  note?: string;
  links?: LegalLink[];
};

export type LegalPageData = {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDesc: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
};
