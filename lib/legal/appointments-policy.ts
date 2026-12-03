import type { LegalPageData } from "./types";

const d: LegalPageData = {
  slug: "appointments-policy",
  title: "Appointment, Cancellation and Refund Policy",
  shortTitle: "Appointments",
  metaTitle: "Appointment, Cancellation and Refund Policy | Dr. Sumit Anand",
  metaDesc: "How consultation requests, confirmation, cancellation, late arrival, refunds and hospital admission payments work for Dr. Sumit Anand's clinic.",
  intro: "This policy explains how appointment requests are made, when a slot is confirmed, how to change or cancel, and how payments or refunds are handled.",
  lastUpdated: "2026-12-03",
  sections: [
    {
      id: "requesting",
      title: "Requesting an appointment",
      paras: [
        "The primary booking route is WhatsApp. Tap a booking button on the website, check the prepared message and press Send in WhatsApp. The website itself does not store the request.",
        "You may also call the clinic during clinic hours for help with timings. Email is useful for long reports or documents, but it is not the standard booking channel.",
      ],
      links: [{ href: "/contact/", label: "Book or contact the clinic" }],
    },
    {
      id: "what-to-share",
      title: "What to share when booking",
      bullets: [
        "Patient name and age",
        "Mobile number for confirmation",
        "The main problem, such as knee pain, hip pain, a sports injury or pain after replacement",
        "Preferred day or time",
        "Reports or scan photos already available, if the clinic asks for them",
        "For a patient under 18, the parent or legal guardian's name and confirmation that they consent to the appointment",
      ],
      paras: ["Please do not send detailed medical information before the clinic asks. Bring original reports and scans to the visit."],
    },
    {
      id: "confirmation",
      title: "When an appointment is confirmed",
      paras: [
        "Sending a WhatsApp message does not confirm the appointment. The clinic team confirms the date, time, consultation fee and instructions by WhatsApp or phone.",
        "Clinic hours can change on public holidays, hospital operating days or emergencies. The team will tell you if a confirmed slot needs to move.",
      ],
    },
    {
      id: "before-visit",
      title: "Before and during the visit",
      bullets: [
        "Arrive a little early so registration and records can be completed",
        "Bring original X-rays, MRI discs or reports, prescriptions, operation notes and a list of medicines",
        "Tell the team about diabetes, blood pressure, heart disease, allergies, blood thinners, pregnancy or infection symptoms",
        "If walking is difficult, tell the clinic in advance so a wheelchair or lift directions can be arranged where available",
      ],
      links: [{ href: "/plan-your-visit/", label: "See the visit checklist" }],
    },
    {
      id: "late-arrival",
      title: "Late arrival",
      paras: [
        "If you are running late, message or call as soon as possible. The clinic will try to fit you in, but patients who arrive on time cannot be kept waiting unfairly. A long delay may need a new slot.",
      ],
    },
    {
      id: "cancellation",
      title: "Changing or cancelling",
      paras: [
        "Please cancel or reschedule as early as you can, preferably by WhatsApp or phone. Early notice allows the slot to be offered to another patient, including someone in pain or after an injury.",
        "Repeated missed appointments without notice may make it harder to hold future slots without confirmation close to the visit.",
      ],
    },
    {
      id: "refunds",
      title: "Fees, cancellations and refunds",
      paras: [
        "Consultation fee, payment method and any cancellation rule are shared at the time of booking or registration. If a consultation is cancelled before the service is used, any refund follows the clinic or hospital's applicable policy and payment-channel timelines.",
        "Procedure estimates, admission deposits, implants, anaesthesia, room charges, investigations and hospital packages are governed by Apollo Spectra Hospital's written estimate and billing rules. Please check the exact cancellation and refund position before paying a deposit or planning admission.",
        "The website does not take payment and does not process refunds.",
      ],
    },
    {
      id: "records-and-followup",
      title: "Reports and follow-up",
      paras: [
        "Follow-up timing depends on the condition and treatment. Surgical review is often planned around stitch removal and later recovery milestones, but Dr. Anand may advise a different schedule for you.",
        "A message with a report does not replace a follow-up examination when one is needed. The clinic will tell you whether a report can be reviewed remotely or whether you should come in person.",
      ],
    },
    {
      id: "emergencies",
      title: "Urgent problems",
      paras: [
        "Appointment messages are not monitored as an emergency service. For severe injury, fever with a hot swollen joint, wound leakage after surgery, calf swelling, breathlessness or sudden inability to walk, call 108 or 112 or go to the nearest emergency department.",
      ],
    },
  ],
};

export default d;
