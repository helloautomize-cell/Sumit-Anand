import type { LegalPageData } from "./types";
import { site, wa } from "@/lib/site";

const d: LegalPageData = {
  slug: "privacy",
  title: "Privacy Policy",
  shortTitle: "Privacy",
  metaTitle: "Privacy Policy | Dr. Sumit Anand, Gurugram",
  metaDesc: "How Dr. Sumit Anand's website handles information shared through WhatsApp, phone, maps, videos, analytics and appointment enquiries.",
  intro: "This notice explains what information this website handles, why it is used, when outside services are involved, and how you can use your privacy rights under the Digital Personal Data Protection Act, 2023.",
  lastUpdated: "2026-12-03",
  sections: [
    {
      id: "who-we-are",
      title: "Who this notice covers",
      paras: [
        "This website is published for Dr. Sumit Anand, MS (Ortho), FACS, joint replacement and sports injury surgeon at Apollo Spectra Hospital, Sector 82, Gurugram. It explains privacy practices for this website and for enquiries made through the phone number, WhatsApp number and email address shown here.",
        "Care received at Apollo Spectra Hospital is also subject to the hospital's own registration, medical record and privacy processes. This notice does not replace those processes.",
      ],
    },
    {
      id: "information-we-handle",
      title: "Information we handle",
      paras: ["We keep the amount of information small. The website itself does not have an account system, database or form that stores your details."],
      groups: [
        { title: "You choose to share", items: [
          "Your name, phone number and city when you send them by WhatsApp, phone or email",
          "The reason for your consultation and your preferred day or time",
          "X-ray reports, MRI reports, discharge summaries or other medical documents you choose to send",
          "Questions, corrections, feedback or complaints you send to the clinic",
        ] },
        { title: "Collected by your browser or device", items: [
          "Your cookie consent choice, stored in this browser so the banner does not keep appearing",
          "Technical information normally needed to deliver a website, such as the requested page, browser type and approximate time of access",
          "If analytics are accepted and enabled, pages visited and button actions such as a WhatsApp or directions click, without form text or medical details",
        ] },
      ],
    },
    {
      id: "purposes",
      title: "Why we use it",
      bullets: [
        "To respond to your appointment request or question",
        "To confirm, change or cancel an appointment",
        "To review reports you choose to send before advising whether a visit is needed",
        "To plan your visit, including directions, timings and what to bring",
        "To keep the website secure and working properly",
        "To understand which pages and actions are useful, only after consent where analytics are used",
        "To meet legal, medical record, tax, accounting or hospital compliance duties",
      ],
      paras: ["Your information is not used for advertising profiles, sold, rented or shared with data brokers."],
    },
    {
      id: "whatsapp-booking",
      title: "WhatsApp booking",
      paras: [
        "Appointment requests are sent by you through WhatsApp, operated by WhatsApp LLC, part of Meta, to the practice's WhatsApp number. The website itself does not store or email them.",
        "When you tap a WhatsApp button, WhatsApp opens with a prepared message. You can edit it before pressing Send. Nothing reaches the clinic until you press Send in WhatsApp. Once you use WhatsApp, Meta's own privacy policy also applies.",
        "Please do not send more medical detail than needed in the first message. If reports are required, the clinic team will tell you what is useful.",
      ],
    },
    {
      id: "maps-videos-analytics",
      title: "Maps, videos and analytics",
      paras: [
        "The Google Map on the contact and visit pages is lazy-loaded. It does not load when the page first opens. It loads only when the map area comes close to view or when you choose to open it. After it loads, Google may process technical information as described in Google's privacy policy.",
        "If a YouTube video is embedded on a page, the video is meant to load only after you choose to play it. YouTube and Google may process viewing information once the video loads.",
        "Google Analytics 4 may be enabled only after you accept analytics in the consent banner. It is not loaded after a rejection. Analytics events are limited to actions such as a page view, WhatsApp click, call click, directions click or map load. They must not include your name, phone number, message text, diagnosis or report contents.",
      ],
    },
    {
      id: "consent-and-cookies",
      title: "Consent choices and browser storage",
      paras: [
        "The consent banner offers Accept, Reject and Settings. Your choice is stored in localStorage in this browser. Strictly necessary storage is used only to remember that choice and to run features you request, such as text size or the map.",
        "You can withdraw or change analytics consent by clearing this browser's site storage, or by contacting the clinic and asking for help. Rejecting analytics does not affect your ability to use the website or book care.",
      ],
      links: [{ href: "/accessibility/", label: "Accessibility and support" }],
    },
    {
      id: "retention",
      title: "How long information is kept",
      paras: [
        "Enquiry messages are kept only as long as needed to respond and manage the requested appointment. Where no visit happens and no other legal duty applies, routine enquiries should be deleted after a reasonable follow-up period.",
        "If you become a patient, medical records are retained for at least the period required by applicable medical record law and hospital policy. Billing, tax and medico-legal records may need to be kept longer.",
      ],
    },
    {
      id: "sharing",
      title: "Who information may be shared with",
      bullets: [
        "Dr. Sumit Anand and the clinic team involved in responding to you",
        "Apollo Spectra Hospital staff involved in registration, admission, surgery, billing or care",
        "Laboratories, imaging centres, anaesthesia doctors, physicians or other clinicians involved in your care, when needed",
        "Technology providers such as WhatsApp, Google Maps, YouTube or analytics providers, only when you use or allow those features",
        "Government authorities, courts, insurers or other parties where disclosure is required by law",
      ],
      paras: ["Information is not shared for marketing by unrelated third parties."],
    },
    {
      id: "security-and-breach",
      title: "Security and data breach steps",
      paras: [
        "Access to enquiry information is limited to people who need it for your care or appointment. Devices and accounts used by the clinic are expected to use access controls, passwords and updates appropriate to clinical work.",
        "No internet service can be risk-free. If a personal data breach occurs, the clinic will assess the impact, inform affected people without delay where required, and report to the Data Protection Board within the legally required period.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights and how to use them",
      paras: ["Subject to applicable law, you may ask to:"],
      bullets: [
        "Access a summary of your personal information",
        "Correct inaccurate or incomplete information",
        "Erase information when it is no longer needed, unless another law requires retention",
        "Withdraw consent for an activity that relies on consent",
        "Raise a grievance about how your information was handled",
        "Nominate another person to use certain rights for you if you are unable to do so",
      ],
      note: "To use these rights, send a WhatsApp message or email with your name, contact details and request. The clinic may need to verify that the request is genuinely from you. If the response does not resolve your concern, you may complain to the Data Protection Board of India when that route is available under law.",
      links: [
        { href: `mailto:${site.emailUser}@${site.emailDomain}?subject=Privacy%20request`, label: "Email a privacy request" },
        { href: wa("Hello Dr. Sumit Anand, I would like to make a privacy request."), label: "Send a privacy request on WhatsApp" },
      ],
    },
    {
      id: "children",
      title: "Children and guardians",
      paras: [
        "A parent or legal guardian should make an appointment enquiry for anyone under 18. By sending that enquiry, the adult confirms that they are authorised to share the child's information for the appointment.",
        "Children's information is used only for care, appointment planning and legally required records. It is not used for behavioural monitoring or targeted advertising.",
      ],
    },
    {
      id: "grievance-and-changes",
      title: "Privacy contact, grievance officer and changes",
      paras: [
        "Grievance officer: the named officer will be confirmed by the clinic before launch. Until then, privacy questions and grievances are handled by Dr. Sumit Anand's clinic team through the contact details below.",
        `Postal address: ${site.address.line1}, ${site.address.line2}, ${site.address.line3}. Phone: ${site.phoneDisplay}. Email: ${site.emailUser}@${site.emailDomain}.`,
        "This notice may be updated when the website, law or clinic process changes. The date at the top shows the current version. Material changes should be explained in plain language on this page.",
      ],
    },
  ],
};

export default d;
