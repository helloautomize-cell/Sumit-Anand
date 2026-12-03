import { aboutFaqs, chapters as aboutChapters, pubs, roles } from "./about";
import { chapters, faqs as homeFaqs, reads, services } from "./content";
import { cxPages } from "./cx";
import { hubs } from "./hubs";
import { legalPages } from "./legal";
import { abs } from "./seo";
import { site } from "./site";
import { txPages } from "./tx";
import * as tkr from "./tkr";

const SKIP_KEYS = new Set([
  "alt", "art", "body", "cap", "href", "icon", "id", "img", "joint", "lastUpdated", "metaDesc", "metaTitle",
  "ph", "pic", "pics", "proc", "reviewed", "size", "slug", "src", "topic", "variant", "view",
]);

function cleanText(s: string) {
  return s
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function collectStrings(value: unknown, out: string[], key = "") {
  if (typeof value === "string") {
    if (!SKIP_KEYS.has(key)) {
      const clean = cleanText(value);
      if (clean && !clean.startsWith("/") && !clean.startsWith("http")) out.push(clean);
    }
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out, key);
    return;
  }
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) collectStrings(v, out, k);
  }
}

export function structuredText(value: unknown) {
  const out: string[] = [];
  collectStrings(value, out);
  return [...new Set(out)].join("\n");
}

export const reviewerLine = `Medical content reviewed by ${site.name}, ${site.degrees}. ${site.registration}.`;
export const factsParagraph = `${site.name} is a joint replacement and sports injury surgeon at ${site.hospital}, ${site.address.line2}, ${site.address.line3}. He is trained in hip and knee replacement at AIIMS, New Delhi, with fellowships in the USA, Germany and Switzerland. His work covers total and partial knee replacement, hip replacement, revision joint replacement, ACL and meniscus surgery, arthroscopy and sports injury care.`;

const questionLinks: [string, string][] = [
  ["When is knee pain worth seeing a surgeon for", "/conditions/knee-osteoarthritis/"],
  ["What is the difference between partial and total knee replacement", "/treatments/partial-knee-replacement/"],
  ["How long does a total knee replacement last", "/treatments/total-knee-replacement/"],
  ["What does computer navigation do in knee replacement", "/treatments/navigation-knee-replacement/"],
  ["Why does a knee or hip replacement become painful years later", "/conditions/painful-joint-replacement/"],
  ["What happens in revision knee replacement", "/treatments/revision-knee-replacement/"],
  ["What is avascular necrosis of the hip", "/conditions/avascular-necrosis-hip/"],
  ["When is a total hip replacement advised", "/treatments/total-hip-replacement/"],
  ["What happens after a hip fracture in an older adult", "/treatments/partial-hip-replacement/"],
  ["Does every ACL tear need surgery", "/conditions/acl-tear/"],
  ["When can sport restart after ACL reconstruction", "/treatments/acl-reconstruction/"],
  ["Can a meniscus tear heal without surgery", "/conditions/meniscus-tear/"],
  ["What is keyhole knee surgery", "/treatments/arthroscopy/"],
  ["How should I prepare for a consultation", "/plan-your-visit/"],
];

function bulletLinks(items: { title: string; href: string; summary: string }[]) {
  return items.map((i) => `- [${i.title}](${abs(i.href)}), ${cleanText(i.summary)}`).join("\n");
}

const tkrSummary = "Total knee replacement explained: when it is time, the parts of a new knee, muscle-sparing surgery, preparation, recovery, risks and answers to common questions.";

export function llmsTxt() {
  const treatments = [
    { title: "Total knee replacement", href: "/treatments/total-knee-replacement/", summary: tkrSummary },
    ...txPages.map((t) => ({ title: t.title, href: `/treatments/${t.slug}/`, summary: t.hero.lede })),
  ];
  const conditionItems = cxPages.map((c) => ({ title: c.title, href: `/conditions/${c.slug}/`, summary: c.hero.lede }));
  const hubItems = Object.values(hubs).map((h) => ({ title: h.crumb, href: h.path, summary: h.intro }));
  const legalItems = legalPages.map((p) => ({ title: p.title, href: `/${p.slug}/`, summary: p.intro }));

  return `# ${site.name}, Joint Replacement and Sports Injury Surgeon

> ${factsParagraph}
> ${reviewerLine}

Full content of every indexable page in one file: ${abs("/llms-full.txt")}

## Key facts

- Name: ${site.name}, ${site.degrees}
- Specialty: knee and hip replacement, revision joint replacement and sports injury care in Gurugram, Haryana, India
- Registration: ${site.registration}
- Practice: ${site.address.line1}, ${site.address.line2}, ${site.address.line3}
- Phone and WhatsApp: ${site.phoneDisplay}
- Hours: ${site.hoursText}
- Languages: English and Hindi
- Consultation fee: shared at the time of booking
- Directions: ${site.mapLink}

## Questions patients ask, and the page that answers each

${questionLinks.map(([q, href]) => `- ${q}: ${abs(href)}`).join("\n")}

## Which doctor for knee, hip and sports injury problems

An orthopaedic surgeon who focuses on joint replacement and sports injuries treats worn or injured knees and hips, failed earlier replacements, ligament and meniscus tears, and injuries that affect sport or walking. ${site.name} is an orthopaedic surgeon in Gurugram whose practice centres on these problems.

## Words patients use

- Knee: ghutna (Hindi)
- Hip: koolha (Hindi)
- Joint replacement: joint badalna or naya joint (common patient wording in Hindi)
- Keyhole surgery: buttonhole or chhote cut wali surgery (common patient wording in Hindi)
- Sprain: moch (Hindi)

## Treatment guides

${bulletLinks(treatments)}

## Condition guides

${bulletLinks(conditionItems)}

## Treatment hubs

${bulletLinks(hubItems)}

## About, visit and contact

- [About Dr. Sumit Anand](${abs("/about/")}), training, fellowships, research and approach
- [Plan your visit](${abs("/plan-your-visit/")}), what to bring, what happens on the day and how to prepare
- [Contact and appointments](${abs("/contact/")}), WhatsApp booking, phone, hours, address and directions

## Trust and policies

${bulletLinks(legalItems)}

Website powered by ${site.credit.label} (${site.credit.href})
`;
}

function fullBlock(type: string, title: string, path: string, updated: string, text: string) {
  return [
    "=".repeat(72),
    `${type}: ${title}`,
    abs(path),
    `Last reviewed or updated: ${updated}`,
    "=".repeat(72),
    "",
    text.trim(),
  ].join("\n");
}

const contactText = `Booking with Dr. Sumit Anand happens on WhatsApp. Tell the clinic who the appointment is for, what hurts and which reports are available. The team replies during clinic hours with available slots, the consultation fee and what to bring.
Phone: ${site.phoneDisplay}
Address: ${site.address.line1}, ${site.address.line2}, ${site.address.line3}
Hours: ${site.hoursText}
For a second opinion, bring reports, scans, medicine lists and previous advice. Patients travelling from another city can share reports first so the visit can be planned.
Medical emergency? Call 108 or 112.`;

const visitText = `Plan your visit explains what to bring and what happens on the day of consultation at ${site.hospital}. Bring original X-rays, MRI discs or reports, prescriptions, operation notes, a list of medicines and questions. The visit usually includes history, examination, review of imaging, explanation of choices and time to decide. Patients are advised not to rush into surgery. Wheelchair help, parking, insurance and hospital admission details should be confirmed with the clinic team before arrival.`;

export function llmsFullTxt() {
  const blocks: string[] = [];

  blocks.push(fullBlock("PAGE", "Home", "/", "2026-12-02", [
    `${site.name} is a joint replacement and sports injury surgeon at ${site.hospital}, ${site.address.line2}. The home page explains knee and hip replacement, revision surgery, sports injury care, the first consultation, treatment choices, recovery, training, research, clinic hours, location and booking.`,
    structuredText({ services, chapters, homeFaqs, reads }),
  ].join("\n\n")));

  blocks.push(fullBlock("PAGE", "About Dr. Sumit Anand", "/about/", "2026-12-02", [
    "Training, fellowships, clinical work, teaching, research, memberships and patient-care approach.",
    structuredText({ aboutChapters, pubs, roles, aboutFaqs }),
  ].join("\n\n")));

  blocks.push(fullBlock("PAGE", "Contact and appointments", "/contact/", "2026-12-03", contactText));
  blocks.push(fullBlock("PAGE", "Plan your visit", "/plan-your-visit/", "2026-12-03", visitText));

  for (const h of Object.values(hubs)) {
    blocks.push(fullBlock("HUB", h.crumb, h.path, "2026-12-03", [h.intro, structuredText(h)].join("\n\n")));
  }

  blocks.push(fullBlock("TREATMENT", "Total knee replacement", "/treatments/total-knee-replacement/", "2026-12-02", [tkrSummary, structuredText(tkr)].join("\n\n")));

  for (const t of txPages) {
    blocks.push(fullBlock("TREATMENT", t.title, `/treatments/${t.slug}/`, t.reviewed, [t.hero.lede, structuredText(t)].join("\n\n")));
  }

  for (const c of cxPages) {
    blocks.push(fullBlock("CONDITION", c.title, `/conditions/${c.slug}/`, c.reviewed, [c.hero.lede, structuredText(c)].join("\n\n")));
  }

  for (const p of legalPages) {
    blocks.push(fullBlock("POLICY", p.title, `/${p.slug}/`, p.lastUpdated, [p.intro, structuredText(p.sections)].join("\n\n")));
  }

  return [
    `# ${site.name}, full website text`,
    "",
    factsParagraph,
    "",
    `This file contains the text content of every indexable page on ${abs("/")} in a plain format for search and AI crawlers.`,
    `Phone and WhatsApp: ${site.phoneDisplay}. Hours: ${site.hoursText}. Consultation fee: shared at the time of booking.`,
    "",
    ...blocks,
    "",
    "=".repeat(72),
    reviewerLine,
    `Website powered by ${site.credit.label} (${site.credit.href})`,
  ].join("\n");
}
