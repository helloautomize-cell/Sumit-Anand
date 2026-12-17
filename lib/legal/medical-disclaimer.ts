import type { LegalPageData } from "./types";

const d: LegalPageData = {
  slug: "medical-disclaimer",
  title: "Medical Disclaimer",
  shortTitle: "Disclaimer",
  metaTitle: "Medical Disclaimer | Dr. Sumit Anand, Gurugram",
  metaDesc: "Medical disclaimer for Dr. Sumit Anand's website: educational information, personal diagnosis limits, emergencies, surgery, medicines and evidence.",
  intro: "The medical information on this website is written to help you understand joints, injuries and treatment choices. It cannot examine you, read your scans or replace advice from a qualified doctor.",
  lastUpdated: "2026-12-03",
  sections: [
    {
      id: "general-information",
      title: "General information only",
      paras: [
        "Content on this website is general medical education. It is not a diagnosis, prescription, referral, operation note or personal treatment plan. It should not be used to start, stop or change any medicine, exercise or treatment without medical advice.",
        "Reading this website or sending a message through it does not by itself create a doctor-patient relationship with Dr. Sumit Anand.",
      ],
    },
    {
      id: "personal-care",
      title: "Your care needs a personal assessment",
      paras: [
        "Two people with the same scan report can need different treatment. Age, bone quality, muscle strength, weight, diabetes, heart and lung conditions, medicines, allergies, infection risk, work, sport and personal goals all matter.",
        "Dr. Anand can advise you only after taking your history, examining you and reviewing the right imaging. Please bring original X-rays, MRI discs or reports, operation notes and medicine lists to your consultation.",
      ],
    },
    {
      id: "emergency-care",
      title: "Emergency symptoms",
      paras: [
        "Do not use this website or WhatsApp for an emergency. Call 108 or 112, or go to the nearest emergency department if you have severe injury, a deformed limb, a hot swollen joint with fever, sudden inability to walk, chest pain, breathlessness, stroke symptoms or any other urgent problem.",
        "After surgery, fever, wound leakage, a red hot joint, calf swelling or breathing difficulty need urgent medical assessment.",
      ],
    },
    {
      id: "surgery-and-results",
      title: "Surgery, recovery and results",
      paras: [
        "Descriptions of knee replacement, hip replacement, revision surgery, arthroscopy and sports injury care explain what usually happens. They are not promises about your operation, pain relief, movement, hospital stay, return to work or return to sport.",
        "Every operation carries risk. Recovery varies with the condition of the joint, general health, rehabilitation and complications. Dr. Anand explains the benefits, risks and alternatives for your own situation before asking for consent.",
      ],
    },
    {
      id: "medicines-and-devices",
      title: "Medicines, injections and implants",
      paras: [
        "This website does not promote a medicine brand, injection product or implant brand. References to types of treatment, such as physiotherapy, injections, partial replacement or robot/navigation-assisted surgery, are educational.",
        "A treatment mentioned on the site may not be suitable or available for every patient. The final choice is made after consultation, clinical assessment and informed consent.",
      ],
    },
    {
      id: "evidence",
      title: "Evidence and numbers",
      paras: [
        "Statistics on this site come from sources such as national joint registries, NICE guidance, AAOS material and peer-reviewed studies. They describe groups of patients, not what will happen to one person.",
        "Evidence changes as new studies are published. A date of medical review is shown on medical pages, but even a recently reviewed page cannot replace advice about your own condition.",
      ],
    },
    {
      id: "external-content",
      title: "External content",
      paras: [
        "External links, embedded maps and videos are provided for convenience. Their content is controlled by their providers. The practice is not responsible for changes, errors or privacy practices on external services.",
      ],
    },
    {
      id: "questions",
      title: "Questions about your own condition",
      paras: [
        "If a page raises a question about your knee, hip or sports injury, write the question down and ask during your consultation. For general clinic questions, contact the clinic through the contact page.",
      ],
      links: [
        { href: "/contact/", label: "Contact the clinic" },
        { href: "/editorial-policy/", label: "How medical content is reviewed" },
      ],
    },
  ],
};

export default d;
