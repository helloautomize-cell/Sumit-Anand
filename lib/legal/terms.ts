import type { LegalPageData } from "./types";
import { site } from "@/lib/site";

const d: LegalPageData = {
  slug: "terms",
  title: "Terms of Use",
  shortTitle: "Terms",
  metaTitle: "Terms of Use | Dr. Sumit Anand, Gurugram",
  metaDesc: "Terms for using Dr. Sumit Anand's website, including educational content, appointment requests, external services, intellectual property and liability.",
  intro: "These terms explain how you may use this website, what its content means, and the limits of what a website can do for medical care.",
  lastUpdated: "2026-12-27",
  sections: [
    {
      id: "about-site",
      title: "About this website",
      paras: [
        "This website is published for Dr. Sumit Anand, MS (Ortho), FACS, joint replacement and sports injury surgeon at Miracle Apollo Spectra, Gurugram. It provides factual information about knee, hip, revision and sports injury care, clinic hours, location and appointment contact routes.",
        "By using this website, you accept these terms. If you do not accept them, please do not use the website.",
      ],
    },
    {
      id: "not-medical-advice",
      title: "Education, not personal medical advice",
      paras: [
        "The content is general education for patients and families. It is not a diagnosis, prescription, surgical recommendation or personal treatment plan. Reading a page, sending a message or receiving a general reply does not create a doctor-patient relationship.",
        "The right advice depends on your examination, imaging, medical history, medicines, allergies and goals. Please consult Dr. Anand or another qualified doctor before making a medical decision.",
      ],
      links: [{ href: "/medical-disclaimer/", label: "Read the medical disclaimer" }],
    },
    {
      id: "emergencies",
      title: "Emergencies",
      paras: [
        "This website and WhatsApp are not emergency services. Do not wait for a reply if you have a severe injury, a deformed limb, a hot swollen joint with fever, sudden inability to walk, chest pain, breathlessness or any other urgent symptom.",
        "Call 108 or 112, or go to the nearest emergency department.",
      ],
    },
    {
      id: "appointments",
      title: "Appointment requests",
      paras: [
        "A WhatsApp message, phone call or email is a request, not a confirmed appointment. The clinic team confirms the date, time, consultation fee and instructions directly.",
        "You are responsible for providing accurate contact details and for telling the clinic if you cannot attend. Hospital rules, deposits, cancellation terms and refund terms may apply to consultations, procedures and admissions.",
      ],
      links: [{ href: "/appointments-policy/", label: "Appointment and cancellation policy" }],
    },
    {
      id: "accuracy",
      title: "Accuracy and changes in medicine",
      paras: [
        "Medical knowledge changes. Pages are written and reviewed carefully, but no website can cover every person, implant, technique or complication. A statement that is generally true may not apply to you.",
        "The website may be updated, corrected or withdrawn without notice. If you think something is wrong or unclear, please contact the clinic so it can be reviewed.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      bullets: [
        "Do not misuse the website, interfere with its operation or try to access systems without permission",
        "Do not copy large parts of the site for commercial reuse without written permission",
        "Do not send unlawful, abusive or misleading messages through the contact routes",
        "Do not use the content to claim a medical qualification or to replace professional care",
      ],
    },
    {
      id: "content-and-images",
      title: "Content, images and intellectual property",
      paras: [
        "Unless credited otherwise, the text, design, illustrations and photographs on this website belong to the practice, the hospital, the photographer or Automize Media Labs. You may read, print or share a page link for personal, non-commercial use.",
        "Clinical images, AI-assisted illustrations and hospital photographs must not be copied or reused without permission. The Dr. Sumit Anand logo must not be redrawn, recoloured or used in a way that suggests endorsement.",
        "Map credit: the outline of India on the international patients page is adapted (simplified) from the India boundaries file by the DataMeet India community (github.com/datameet/maps), used under the CC BY 4.0 licence.",
      ],
    },
    {
      id: "external-services",
      title: "External links and services",
      paras: [
        "Links to WhatsApp, Google Maps, YouTube, medical references or other websites are provided for convenience. Their availability, content, security and privacy practices are controlled by their own providers.",
        "A link to a medical source does not mean every statement on that external website applies to your care.",
      ],
    },
    {
      id: "liability",
      title: "Limits of liability",
      paras: [
        "The website is provided as available. To the extent permitted by law, the practice is not liable for loss arising from reliance on general website content, technical interruptions, external services or use of the website outside these terms.",
        "Nothing in these terms removes a right or duty that cannot be removed under Indian law, including duties owed in actual medical care.",
      ],
    },
    {
      id: "law-and-contact",
      title: "Law and contact",
      paras: [
        "These terms are governed by Indian law. Courts in Gurugram, Haryana will usually be the appropriate courts, subject to mandatory legal rights.",
        `Questions about these terms can be sent through the contact page or by email to ${site.emailUser}@${site.emailDomain}.`,
      ],
      links: [{ href: "/contact/", label: "Contact the clinic" }],
    },
  ],
};

export default d;
