import { phoneWidths } from "@/lib/images-phone";
// Single source of facts (kit M2 Part 9). Items marked CONFIRM need the doctor's sign-off before launch.
export const site = {
  name: "Dr. Sumit Anand",
  role: "Joint Replacement and Sports Injury Surgeon",
  degrees: "MS (Ortho), FACS",
  registration: "Delhi Medical Council Reg. No. 55866",
  languages: ["English", "Hindi"],
  experienceYears: 15, // Confirmed by Dr. Anand, 22 Dec 2026: always shown as "15+ years"
  experience: "15+ years",
  // Confirmed 22-23 Dec 2026: the hospital is always named "Miracle Apollo Spectra, Gurugram"
  hospital: "Miracle Apollo Spectra, Gurugram",
  hospitalShort: "Miracle Apollo Spectra",
  address: { line1: "Miracle Apollo Spectra, H Block", line2: "Sector 82, Gurugram", line3: "Haryana 122004" },
  phoneDisplay: "+91 93303 93301",
  phoneTel: "+919330393301",
  whatsapp: "919330393301",
  emailUser: "drsumitanandortho",
  emailDomain: "gmail.com",
  domain: "www.drsumitanandortho.com", // canonical host; apex 308-redirects here
  // 0 = Sunday. Times in minutes from midnight, Asia/Kolkata.
  hours: [
    { day: "Sun", open: 630, close: 720 },
    { day: "Mon", open: 600, close: 1200 },
    { day: "Tue", open: 600, close: 1200 },
    { day: "Wed", open: 600, close: 1200 },
    { day: "Thu", open: 600, close: 1200 },
    { day: "Fri", open: 600, close: 1200 },
    { day: "Sat", open: 600, close: 1200 },
  ],
  hoursText: "Mon to Sat, 10 am to 8 pm · Sun, 10:30 am to 12 pm",
  mapEmbed:
    "https://maps.google.com/maps?q=Apollo%20Spectra%20Hospital%2C%20Sector%2082%2C%20Gurugram%2C%20Haryana%20122004&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Apollo+Spectra+Hospital+Sector+82+Gurugram",
  geo: { lat: 28.3926184, lng: 76.9530944 }, // from the clinic's earlier website
  photo: {
    file: "dr-sumit-anand-orthopaedic-surgeon-gurugram.webp",
    path: "/images/dr-sumit-anand-orthopaedic-surgeon-gurugram.webp",
    width: 956,
    height: 1200,
    alt: "Dr. Sumit Anand, orthopaedic surgeon in Gurugram",
    caption: "Dr. Sumit Anand, MS (Ortho), FACS, Joint Replacement and Sports Injury Surgeon",
  },
  coreUpdated: "2027-01-02", // last edit of the main pages (sitemap, schema, llms.txt)
  // Instagram and YouTube confirmed 30 Dec 2026
  social: [
    { id: "instagram", name: "Instagram", handle: "@dr.sumit.anand", href: "https://www.instagram.com/dr.sumit.anand/" },
    { id: "youtube", name: "YouTube", handle: "Dr Sumit Anand", href: "https://www.youtube.com/@drsumitanand7936" },
    { id: "facebook", name: "Facebook", handle: "Dr Sumit Anand", href: "https://www.facebook.com/people/Dr-Sumit-Anand-Knee-Hip-Joint-Replacement/100086720546468/" },
  ] as const,
  credit: { label: "Automize Media Labs", href: "https://www.automizemedialabs.com/" },
};

export function wa(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
export const bookWa = wa(`Hello Dr. Sumit Anand, I would like to request an appointment.\n\nSent from ${site.domain}`);
export function askWa(topic: string) {
  return wa(`Hello Dr. Sumit Anand, I would like to ask about ${topic}.\n\nSent from ${site.domain}`);
}
const base = process.env.NEXT_PUBLIC_BASE ?? "";
// In the self-contained preview, window.__IMG maps file names to data: URIs, so images survive a client-side re-render.
export const img = (name: string): string => {
  const m = typeof window !== "undefined" ? (window as unknown as { __IMG?: Record<string, string> }).__IMG : undefined;
  return m?.[name] ?? `${base}/images/${name}`;
};

/* Image attributes with an 800px copy for phones (public/images/phone, listed by scripts/sync-images.mjs). */
export const pic = (name: string) => {
  const w = phoneWidths[name];
  return w
    ? { src: img(name), srcSet: `${img(`phone/${name}`)} 800w, ${img(name)} ${w}w`, sizes: "(max-width: 700px) 60vw, 1200px" }
    : { src: img(name) };
};
