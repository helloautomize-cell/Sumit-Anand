import type { LegalPageData } from "./types";
import privacy from "./privacy";
import terms from "./terms";
import medicalDisclaimer from "./medical-disclaimer";
import editorialPolicy from "./editorial-policy";
import patientRights from "./patient-rights";
import appointmentsPolicy from "./appointments-policy";
import accessibility from "./accessibility";

export const legalPages: LegalPageData[] = [
  privacy,
  terms,
  medicalDisclaimer,
  editorialPolicy,
  patientRights,
  appointmentsPolicy,
  accessibility,
];

export const legalBySlug = (slug: string) => legalPages.find((p) => p.slug === slug);
export type { LegalPageData, LegalSection } from "./types";
