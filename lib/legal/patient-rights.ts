import type { LegalPageData } from "./types";

const d: LegalPageData = {
  slug: "patient-rights",
  title: "Patient Rights and Responsibilities",
  shortTitle: "Patient rights",
  metaTitle: "Patient Rights and Responsibilities | Dr. Sumit Anand",
  metaDesc: "Patient rights and responsibilities when consulting Dr. Sumit Anand, including information, consent, privacy, records, second opinions and respectful care.",
  intro: "Good orthopaedic care is a shared process. This page explains what you can expect when you consult Dr. Sumit Anand, and what the clinical team may need from you.",
  lastUpdated: "2026-12-03",
  sections: [
    {
      id: "dignity-and-respect",
      title: "Dignity, respect and non-discrimination",
      paras: [
        "You have the right to be treated with dignity, courtesy and privacy regardless of age, sex, gender, religion, caste, disability, language, income or place of origin.",
        "You may bring a family member, friend or attendant to help you understand the discussion, especially if you prefer another language or need physical support.",
      ],
    },
    {
      id: "information",
      title: "Clear information",
      paras: [
        "You have the right to know your diagnosis, the meaning of your reports, treatment choices, benefits, risks, alternatives, likely costs and what may happen if you wait.",
        "You can ask for explanations in plain English or Hindi. You can take time, write down questions and involve your family before deciding. You should not feel rushed into a procedure.",
      ],
    },
    {
      id: "consent",
      title: "Informed consent and refusal",
      paras: [
        "Before surgery or another procedure, you have the right to an explanation of what is planned, why it is advised, the anaesthesia, important risks, alternatives and recovery. You can ask questions before signing consent.",
        "You may refuse or postpone a proposed treatment after understanding the consequences. You may also withdraw consent before a procedure, subject to safety and the stage of care already reached.",
      ],
    },
    {
      id: "emergency-care",
      title: "Emergency care",
      paras: [
        "In a medical emergency, call 108 or 112 or go to the nearest emergency department. Emergency care should not be delayed by website messages or appointment processes.",
        "For sudden severe problems after surgery, contact the hospital or emergency services rather than waiting for a routine clinic reply.",
      ],
    },
    {
      id: "privacy-records",
      title: "Privacy, confidentiality and records",
      paras: [
        "Your medical information is private. It is shared only with people involved in your care, payment, legal compliance or others you authorise.",
        "You have the right to access your medical records and receive copies according to law and hospital policy. Hospital processes may require identity verification and a written request.",
      ],
      links: [{ href: "/privacy/", label: "Read the privacy policy" }],
    },
    {
      id: "second-opinion",
      title: "Second opinion",
      paras: [
        "You have the right to seek a second opinion before surgery or another major decision. Dr. Anand also sees patients who want a second opinion after being advised treatment elsewhere.",
        "Bring prior X-rays, scans, operation notes, prescriptions and the advice you were given, so the comparison is meaningful.",
      ],
    },
    {
      id: "costs-and-hospital",
      title: "Costs, hospital rules and complaints",
      paras: [
        "You have the right to know consultation fees, estimated procedure costs, deposit rules and major additional charges before planned care, as far as they can reasonably be predicted.",
        "Apollo Spectra Hospital's admission, billing, visitor, infection-control and refund rules apply to hospital services. You may raise a concern with the clinic team or hospital administration and ask how it will be reviewed.",
      ],
    },
    {
      id: "responsibilities",
      title: "Your responsibilities as a patient",
      bullets: [
        "Share accurate symptoms, medical history, allergies, medicines, implants, previous surgery and lifestyle information",
        "Bring reports, scans and operation notes that may affect decisions",
        "Ask when something is unclear, especially before signing consent",
        "Follow the agreed treatment, medicine, wound-care, movement and physiotherapy instructions, or explain if you cannot",
        "Attend follow-up visits and report fever, wound leakage, severe pain, swelling, breathing difficulty or other warning signs promptly",
        "Treat clinicians, staff, other patients and hospital property with respect",
        "Tell the clinic early if you need to change or cancel an appointment",
      ],
    },
    {
      id: "shared-decisions",
      title: "Shared decisions",
      paras: [
        "A good decision combines medical evidence, the condition of your joint, your health and your priorities. You can choose comfort, independence, sport, work, family duties or another goal as the centre of the discussion.",
        "Dr. Anand's role is to explain what he sees, what choices exist and what he recommends. Your role is to decide once you understand the choices.",
      ],
      links: [{ href: "/plan-your-visit/", label: "Prepare for your visit" }],
    },
  ],
};

export default d;
