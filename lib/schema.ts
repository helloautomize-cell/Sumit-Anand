import { SITE_URL, abs } from "./seo";
import { site } from "./site";
import { txPages } from "./tx";
import { poster, watchUrl, type Video } from "./videos";

export type JsonNode = Record<string, unknown>;

export const ids = {
  website: `${SITE_URL}/#website`,
  organization: `${SITE_URL}/#organization`,
  clinic: `${SITE_URL}/#clinic`,
  physician: `${SITE_URL}/#physician`,
  logo: `${SITE_URL}/#logo`,
  photo: `${SITE_URL}/#doctor-photo`,
  hospital: `${SITE_URL}/#hospital`,
};

const ref = (id: string) => ({ "@id": id });
export const websiteRef = () => ref(ids.website);
export const organizationRef = () => ref(ids.organization);
export const clinicRef = () => ref(ids.clinic);
export const physicianRef = () => ref(ids.physician);

const dayNames: Record<string, string> = {
  Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday",
};
const hm = (mins: number) => `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

function prune<T>(value: T): T {
  if (Array.isArray(value)) return value.map(prune).filter((x) => x !== undefined && x !== null) as T;
  if (!value || typeof value !== "object") return value;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (v === undefined || v === null) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    out[k] = prune(v);
  }
  return out as T;
}

export function graph(nodes: JsonNode[]) {
  return prune({ "@context": "https://schema.org", "@graph": nodes });
}

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function logoNode(): JsonNode {
  return {
    "@type": "ImageObject",
    "@id": ids.logo,
    url: abs("/images/logo-horizontal.png"),
    contentUrl: abs("/images/logo-horizontal.png"),
    width: 587,
    height: 146,
    caption: site.name,
  };
}

export function organizationNode(): JsonNode {
  return {
    "@type": "Organization",
    "@id": ids.organization,
    name: site.name,
    legalName: site.name,
    url: `${SITE_URL}/`,
    logo: ref(ids.logo),
    email: `${site.emailUser}@${site.emailDomain}`,
    telephone: site.phoneTel,
    contactPoint: [{
      "@type": "ContactPoint",
      contactType: "appointments",
      telephone: site.phoneTel,
      url: `https://wa.me/${site.whatsapp}`,
      availableLanguage: site.languages,
    }],
  };
}

export function clinicNode(): JsonNode {
  return {
    "@type": ["MedicalClinic", "LocalBusiness"],
    "@id": ids.clinic,
    name: `${site.name} at ${site.hospital}`,
    alternateName: `${site.hospitalShort}, Sector 82, Gurugram`,
    url: `${SITE_URL}/contact/`,
    image: [abs("/images/miracles-apollo-spectra-exterior-day.webp"), abs("/images/hospital-reception-lounge.webp")],
    logo: ref(ids.logo),
    telephone: site.phoneTel,
    email: `${site.emailUser}@${site.emailDomain}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122004",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapLink,
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayNames[h.day],
      opens: hm(h.open),
      closes: hm(h.close),
    })),
    medicalSpecialty: ["Musculoskeletal", "Surgical"],
    areaServed: [
      { "@type": "City", name: "Gurugram" },
      { "@type": "State", name: "Haryana" },
      { "@type": "Country", name: "India" },
    ],
    parentOrganization: organizationRef(),
    founder: physicianRef(),
    employee: physicianRef(),
    availableService: [
      {
        "@type": "MedicalProcedure",
        "@id": `${abs("/treatments/total-knee-replacement/")}#procedure`,
        name: "Total knee replacement",
        url: abs("/treatments/total-knee-replacement/"),
      },
      ...txPages.map((t) => ({
      "@type": "MedicalProcedure",
      "@id": `${abs(`/treatments/${t.slug}/`)}#procedure`,
      name: t.title,
      url: abs(`/treatments/${t.slug}/`),
      })),
    ],
  };
}

export function photoNode(): JsonNode {
  return {
    "@type": "ImageObject",
    "@id": ids.photo,
    url: abs(site.photo.path),
    contentUrl: abs(site.photo.path),
    width: site.photo.width,
    height: site.photo.height,
    caption: site.photo.caption,
    representativeOfPage: true,
  };
}

export function hospitalNode(): JsonNode {
  return {
    "@type": "Hospital",
    "@id": ids.hospital,
    name: site.hospital,
    image: abs("/images/miracles-apollo-spectra-exterior-day.webp"),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122004",
      addressCountry: "IN",
    },
  };
}

// Same names as the memberships list on the About page
const memberships = [
  "American College of Surgeons",
  "Delhi Orthopaedic Association",
  "Indian Society for Knee Surgeons, Arthroscopy and Arthroplasty (ISKSAA)",
];

export function physicianNode(): JsonNode {
  return {
    "@type": ["Physician", "Person"],
    "@id": ids.physician,
    name: site.name,
    honorificSuffix: site.degrees,
    jobTitle: site.role,
    description: `${site.name} is a joint replacement and sports injury surgeon at ${site.hospital}, with ${site.experience} in orthopaedics and fellowship training in the USA, Germany and Switzerland.`,
    url: abs("/about/"),
    image: ref(ids.photo),
    telephone: site.phoneTel,
    sameAs: site.social.map((s) => s.href),
    email: `${site.emailUser}@${site.emailDomain}`,
    identifier: { "@type": "PropertyValue", propertyID: "Delhi Medical Council Reg. No.", value: "55866" },
    medicalSpecialty: ["Musculoskeletal", "Surgical"],
    worksFor: clinicRef(),
    hospitalAffiliation: ref(ids.hospital),
    memberOf: memberships.map((name) => ({ "@type": "Organization", name })),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122004",
      addressCountry: "IN",
    },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Grant Medical College, Mumbai" },
      { "@type": "CollegeOrUniversity", name: "Lady Hardinge Medical College, University of Delhi" },
      { "@type": "CollegeOrUniversity", name: "All India Institute of Medical Sciences, New Delhi" },
    ],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MBBS" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MS (Orthopaedics)" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "fellowship", name: "Fellow, American College of Surgeons" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "registration", name: site.registration },
    ],
    knowsLanguage: site.languages,
    knowsAbout: [
      "total knee replacement", "partial knee replacement", "total hip replacement", "partial hip replacement",
      "revision joint replacement", "ACL reconstruction", "meniscus repair", "knee arthroscopy", "sports injuries",
    ],
  };
}

export function websiteNode(): JsonNode {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: `${SITE_URL}/`,
    name: site.name,
    alternateName: `${site.name} Orthopaedics`,
    description: "Knee and hip replacement, revision joint surgery, arthroscopy and sports injury care in Gurugram.",
    publisher: organizationRef(),
    inLanguage: "en-IN",
  };
}

export function sitewideGraph() {
  return graph([logoNode(), photoNode(), websiteNode(), organizationNode(), hospitalNode(), clinicNode(), physicianNode()]);
}

export function breadcrumbNode(items: { name: string; path: string }[], id?: string): JsonNode {
  return {
    "@type": "BreadcrumbList",
    "@id": id ?? `${abs(items.at(-1)?.path ?? "/")}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqNode(faqs: { q: string; a: string }[], id?: string): JsonNode {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function webpageNode(opts: {
  path: string;
  name: string;
  description?: string;
  type?: string | string[];
  datePublished?: string;
  dateModified?: string;
  lastReviewed?: string;
  about?: unknown;
  mainEntity?: unknown;
  breadcrumbId?: string;
  primaryImage?: string;
}): JsonNode {
  const url = abs(opts.path);
  return prune({
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    isPartOf: websiteRef(),
    publisher: organizationRef(),
    inLanguage: "en-IN",
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    lastReviewed: opts.lastReviewed,
    reviewedBy: opts.lastReviewed ? physicianRef() : undefined,
    about: opts.about,
    mainEntity: opts.mainEntity,
    breadcrumb: opts.breadcrumbId ? ref(opts.breadcrumbId) : undefined,
    primaryImageOfPage: opts.primaryImage ? { "@type": "ImageObject", url: abs(opts.primaryImage) } : undefined,
  });
}

/** Only videos with a confirmed upload date are marked up */
export function videoNodes(list: Video[]): JsonNode[] {
  return list.filter((v) => v.uploaded).map((v) => ({
    "@type": "VideoObject",
    "@id": `${watchUrl(v)}#video`,
    name: v.t,
    description: `${v.t} A video by ${site.name}, ${site.role}.`,
    thumbnailUrl: abs(`/images/${poster(v)}`),
    uploadDate: v.uploaded,
    duration: v.dur ? `PT${v.dur.split(":")[0]}M${Number(v.dur.split(":")[1])}S` : undefined,
    contentUrl: watchUrl(v),
    embedUrl: v.embed === false ? undefined : `https://www.youtube-nocookie.com/embed/${v.id}`,
    inLanguage: v.lang === "Hindi" ? "hi" : undefined,
    creator: physicianRef(),
  }));
}

/** Conditions each treatment page covers */
const treats: Record<string, [string, string][]> = {
  "total-knee-replacement": [["knee-osteoarthritis", "Knee osteoarthritis"]],
  "partial-knee-replacement": [["knee-osteoarthritis", "Knee osteoarthritis"]],
  "navigation-knee-replacement": [["knee-osteoarthritis", "Knee osteoarthritis"]],
  "revision-knee-replacement": [["painful-joint-replacement", "Painful joint replacement"]],
  "revision-hip-replacement": [["painful-joint-replacement", "Painful joint replacement"]],
  "total-hip-replacement": [["hip-arthritis", "Hip arthritis"], ["avascular-necrosis-hip", "Avascular necrosis of the hip"]],
  "acl-reconstruction": [["acl-tear", "ACL tear"]],
  "meniscus-repair": [["meniscus-tear", "Meniscus tear"]],
  "arthroscopy": [["meniscus-tear", "Meniscus tear"]],
};
export const conditionRefs = (slug: string) =>
  (treats[slug] ?? []).map(([s, name]) => medicalEntityRef(`/conditions/${s}/`, name, "condition"));

export function medicalEntityRef(path: string, name: string, kind: "procedure" | "condition"): JsonNode {
  return { "@type": kind === "procedure" ? "MedicalProcedure" : "MedicalCondition", "@id": `${abs(path)}#${kind}`, name };
}
