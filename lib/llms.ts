import { answers } from "./answers";
import { doctorFacts, pubs, roles } from "./about";
import { posts } from "./blog";
import { cxPages } from "./cx";
import { hubs } from "./hubs";
import { abs } from "./seo";
import { site } from "./site";
import { txPages } from "./tx";

// llms.txt: a short plain-text guide to the site. Every fact comes from lib/site.ts, lib/about.ts or the page data.
const clean = (s: string) => s.replace(/\*/g, "").replace(/\s+/g, " ").trim();
const firstLine = (s: string) => clean(s).match(/^(?:Dr\. |[^.])*\./)?.[0] ?? clean(s);
const link = (t: string, href: string, d: string) => `- [${t}](${abs(href)}): ${d}`;
const date = (iso: string) => new Date(`${iso}T12:00:00+05:30`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function llmsTxt() {
  return `# ${site.name} | ${site.hospital}

> ${site.name} is a joint replacement and sports injury surgeon in Gurugram, Haryana, India. He trained at AIIMS, New Delhi, and did fellowships in the USA, Germany and Switzerland.

Last updated: ${date(site.coreUpdated)}

## Doctor

- Name: ${site.name}
- Degrees: MBBS, MS (Orthopaedics), FACS
- Registration: ${site.registration}
- Experience: ${site.experience} in orthopaedics
- Hospital and role: ${site.hospital}, ${site.role}
- Official photo: ${abs(site.photo.path)}
${doctorFacts.slice(1, 5).map((f) => `- ${f}`).join("\n")}

### Memberships, awards and roles

${roles.map((r) => `- ${r.t}`).join("\n")}

### Publications

${pubs.map((p) => `- ${clean(p.t)}${p.j ? `. ${clean(p.j)}` : ""}${p.y ? `, ${p.y}` : ""}`).join("\n")}

### Talks and media

- Faculty, knee arthroplasty cadaveric course, IRCAD India
- Faculty lecture on knee replacement, Patna Knee Course 2026
- International faculty, 7th Egyptian Pelvis and Hip Society meeting, 2023
- Invited speaker, Ortho Academica 2024
- Article on knee replacement for senior citizens, The Times of India, 26 December 2024
- Radio show on preventing knee injuries, Fever FM 104, Delhi

## Why patients choose this doctor

- Trained in hip and knee replacement for three years at AIIMS, New Delhi
- Did fellowships in the USA, Germany and Switzerland, including one in revision surgery at Schulthess Klinik, Zurich
- Uses high-flex knee implants made for deep bending, with a muscle-sparing approach
- Does direct anterior hip replacement himself, where it suits the hip
- Offers robot/navigation knee replacement for difficult knees
- Examines you, does your operation and sees you at follow-up himself
- Starts with exercises, weight care, medicines and injections wherever they can still help
- Speaks with international patients on a video call before they travel

## Treatments and conditions

${link("Total knee resurfacing (total knee replacement)", "/treatments/total-knee-replacement/", "Replaces the worn surfaces of the knee. For people whose knee pain keeps limiting walking, stairs or sleep after other steps have stopped helping.")}
${txPages.map((t) => link(t.title, `/treatments/${t.slug}/`, firstLine(t.hero.lede))).join("\n")}
${link("ACL surgery for professional athletes", "/athletes/", "Synthetic graft ACL surgery, LET and a return to sport that is based on tests.")}
${cxPages.map((c) => link(c.title, `/conditions/${c.slug}/`, firstLine(c.hero.lede))).join("\n")}

## Clinic details

- Address: ${site.address.line1}, ${site.address.line2}, ${site.address.line3}
- Google Maps: ${site.mapLink}
- Phone: ${site.phoneDisplay}
- WhatsApp: ${site.phoneDisplay} (https://wa.me/${site.whatsapp})
- Email: ${site.emailUser}@${site.emailDomain}
- Hours: ${site.hoursText.replace(" · ", ". ")}
- Languages: ${site.languages.join(" and ")}
- Consultation fee: the clinic team shares it when you book
- Areas served: Gurugram, Haryana, patients from other Indian cities, and international patients

## Key pages

${link("Home", "/", "Who Dr. Sumit Anand is, what he treats and how to book")}
${link("About Dr. Sumit Anand", "/about/", "Training, fellowships, research, memberships and talks")}
${link("Contact and booking", "/contact/", "WhatsApp, phone, clinic hours, address and directions")}
${link("Plan your visit", "/plan-your-visit/", "What to bring and what happens on the day")}
${link("International patients", "/international-patients/", "Prices in US dollars, video call, visa letter and follow-up")}
${Object.values(hubs).map((h) => link(h.crumb, h.path, firstLine(h.metaDesc))).join("\n")}
${link("Editorial and medical review policy", "/editorial-policy/", "How health pages are written, reviewed and corrected")}
${link("Main pages as plain text", "/llms-full.txt", "Home, doctor, treatment and contact pages in one file")}

## Patient guides

${link("Blog", "/blog/", `${posts.filter((p) => p.reviewed).length} longer guides for patients and families`)}
${link("Answers", "/answers/", `${answers.length} short answers to common questions`)}
`;
}
