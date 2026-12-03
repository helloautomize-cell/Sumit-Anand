import type { LegalPageData } from "./types";

const d: LegalPageData = {
  slug: "editorial-policy",
  title: "Editorial and Medical Review Policy",
  shortTitle: "Editorial policy",
  metaTitle: "Editorial and Medical Review Policy | Dr. Sumit Anand",
  metaDesc: "How Dr. Sumit Anand's website writes, sources, reviews, updates and corrects medical content, including the use of AI-assisted drafts and imagery.",
  intro: "This policy explains how medical content on the website is written, checked, reviewed and corrected, and how photographs or AI-assisted images are used.",
  lastUpdated: "2026-12-03",
  sections: [
    {
      id: "purpose",
      title: "Editorial purpose",
      paras: [
        "The website exists to help patients and families understand knee, hip, revision and sports injury care in plain language. Pages explain symptoms, tests, treatment choices, recovery, risks and questions to ask.",
        "Content is written for education. It is not written to pressure anyone into surgery, and it does not use testimonials, ratings, fear-based claims or promises of results.",
      ],
    },
    {
      id: "medical-review",
      title: "Medical review",
      paras: [
        "Medical pages are reviewed by Dr. Sumit Anand, MS (Ortho), FACS, Delhi Medical Council Reg. No. 55866. A reviewer line and last-reviewed date are shown on medical pages.",
        "Review means the doctor checks medical accuracy, balance, wording and whether the page fairly reflects the choices discussed in clinic. Review does not turn general information into personal advice.",
      ],
    },
    {
      id: "sources",
      title: "Sources and evidence",
      paras: [
        "Medical statements are based on sources such as national joint registries, NICE guidance, AAOS education material, peer-reviewed systematic reviews, controlled trials and standard orthopaedic practice.",
        "Where a number is uncertain or depends on the person, the page uses cautious wording such as usually, most people or typical. Figures are used to explain context, not to predict an individual result.",
        "Where practice details still need confirmation from Dr. Anand or the hospital, those items are tracked internally and updated before launch sign-off.",
      ],
    },
    {
      id: "writing-process",
      title: "Writing process and AI assistance",
      paras: [
        "Pages may be drafted with the help of AI-assisted writing tools. Such drafts are edited for plain language, accuracy, local context and compliance with Indian medical advertising rules. Medical content is published only after review and approval by Dr. Anand.",
        "AI tools are not used to diagnose website visitors, answer personal medical questions automatically or make treatment decisions.",
      ],
    },
    {
      id: "images",
      title: "Photographs, illustrations and AI-assisted images",
      paras: [
        "The site uses real clinic, training and conference photographs where permission is available. It may also use illustrations or AI-assisted images to explain anatomy, hospital steps, rehabilitation or surgical concepts.",
        "AI-assisted or illustrative images are selected and approved by the clinical team before publication. They are visual explanations, not patient photographs, scan evidence or representations of a promised result. Real anonymised scans are preferred where they explain a point more accurately.",
        "No patient-identifiable photograph or scan should be published without explicit permission.",
      ],
    },
    {
      id: "advertising-rules",
      title: "What editorial content must not do",
      bullets: [
        "Claim superiority over other doctors or hospitals",
        "Use testimonials, review quotes, star ratings or review counts as promotion",
        "Promise a result, use before-and-after pressure or present patient numbers as a boast",
        "Promote a drug brand or unapproved therapy",
        "Use fear, urgency or price offers to push treatment",
      ],
    },
    {
      id: "corrections",
      title: "Corrections and updates",
      paras: [
        "If a factual error is found, the page is corrected as soon as practical. Major medical corrections should be reflected in the page's reviewed or updated date.",
        "Readers can report unclear or incorrect content through the contact page. Please include the page address and the sentence concerned.",
      ],
      links: [{ href: "/contact/", label: "Report a correction" }],
    },
    {
      id: "independence",
      title: "Editorial independence",
      paras: [
        "Automize Media Labs builds and maintains the website for Dr. Sumit Anand. Medical opinions, clinical claims and final approval of medical pages remain the responsibility of the reviewing doctor.",
        "The agency credit in the footer identifies who built and marketed the website. It is not a medical endorsement.",
      ],
    },
  ],
};

export default d;
