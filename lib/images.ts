import { ready } from "./images-ready";
import { pool, assign } from "./image-pool";

// Each placeholder label points at a shared image id in lib/image-pool.ts. Save that image as
// public/images/ph/<id>.webp and every slot using it fills on the next build.
// Labels not in the pool fall back to an id made from the label itself.
export const slug = (label: string) =>
  label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70).replace(/-+$/, "");

// Real photos already supplied, placed by hand into specific placeholders.
export const phMap: Record<string, { src: string; alt: string }> = {
  "Front entrance of Apollo Spectra Hospital, Sector 82": { src: "miracles-apollo-spectra-entrance-gate.webp", alt: "Entrance of Miracles Apollo Spectra Hospital, Sector 82, Gurugram" },
  "Reception desk at Apollo Spectra Hospital": { src: "hospital-reception-lounge.webp", alt: "Reception and waiting lounge at Apollo Spectra Hospital, Sector 82" },
  "Family arriving at Apollo Spectra Hospital reception": { src: "miracles-apollo-spectra-exterior-night.webp", alt: "Miracles Apollo Spectra Hospital, Sector 82, Gurugram, in the evening" },
  "Keyhole ACL reconstruction in theatre": { src: "surgical-team-operating.webp", alt: "Surgical team operating on a knee in theatre" },
  "Dr. Anand reviewing revision X-rays with a patient and family": { src: "patna-knee-course-lecture-survival.webp", alt: "Dr. Sumit Anand presenting 25-year knee replacement survival data at Patna Knee Course 2026" },
  "Dr. Anand explaining the plan on a knee model": { src: "patna-knee-course-lecture-robotic.webp", alt: "Dr. Sumit Anand lecturing on knee replacement positioning and alignment at Patna Knee Course 2026" },
  "Dr. Anand talking through the consent form with a patient": { src: "dr-sumit-anand-white-coat.webp", alt: "Dr. Sumit Anand, joint replacement and sports injury surgeon" },
  "Dr. Anand explaining hip precautions to a patient": { src: "dr-sumit-anand-patna-knee-course-podium.webp", alt: "Dr. Sumit Anand speaking at Patna Knee Course 2026" },
  "Dr. Anand explaining the arthroscopy plan using MRI images": { src: "ircad-india-award.webp", alt: "Dr. Sumit Anand receiving recognition at IRCAD India" },
  "Dr. Anand explaining an ACL model to a young athlete": { src: "patna-knee-course-award.webp", alt: "Dr. Sumit Anand honoured at Patna Knee Course 2026" },
  "Dr. Anand showing a patient where the tear was on a knee model": { src: "conference-spotlight-sessions.webp", alt: "Dr. Sumit Anand at an orthopaedic conference" },
  "Patient discussing an X-ray of a knee replacement with a doctor": { src: "hospital-facilities-collage.webp", alt: "Facilities at Miracles Apollo Spectra Hospital, Sector 82" },
};

export const phId = (label: string) => assign[label] ?? slug(label);

export function phImage(label: string): { src: string; alt: string } | null {
  if (phMap[label]) return phMap[label];
  const id = phId(label);
  const f = ready[id];
  return f ? { src: `ph/${f}`, alt: pool[id]?.alt ?? label } : null;
}
