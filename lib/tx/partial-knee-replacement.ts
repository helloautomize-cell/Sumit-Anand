import type { Tx } from "./types";
import * as p from "@/lib/pkr";

const d: Tx = {
  slug: "partial-knee-replacement", title: "Partial knee replacement", body: "Knee",
  alt: ["Unicompartmental knee replacement", "Unicondylar knee arthroplasty"],
  metaTitle: "Partial Knee Replacement in Gurugram | Dr. Sumit Anand",
  metaDesc: "Partial (unicompartmental) knee replacement explained: who it suits, how it compares with a total knee, the operation, recovery and the research. Dr. Sumit Anand, Miracle Apollo Spectra, Gurugram.",
  parent: { href: "/knee/", t: "Knee care" }, reviewed: "2026-12-03",
  hero: {
    variant: "mosaic", lines: ["Replace only", "the side that", "is *worn*."], eyebrow: "Partial knee replacement",
    lede: "When arthritis has worn out just one part of the knee, a partial knee replacement resurfaces that part and keeps the rest: your ligaments, your healthy cartilage and more of your own bone. Recovery is usually quicker, and the knee tends to feel more like your own.",
    pics: [
      { src: "partial-knee-replacement-surgery.webp", alt: "Dr. Sumit Anand performing a partial knee replacement", cap: "In theatre at Miracle Apollo Spectra, Gurugram" },
      { ph: "Patient walking up stairs, six weeks after a partial knee" },
      { src: "schulthess-long-leg-xray.webp", alt: "Long-leg standing X-ray used to plan knee alignment", cap: "Standing long-leg X-ray" },
    ],
    kept: { t: "What stays yours", items: ["Both cruciate ligaments, including the ACL", "The healthy side of the knee", "The cartilage behind the kneecap", "More of your own bone"] },
    stat: { n: 90, suffix: "%", t: "of partial knees replace the inner side, where wear usually starts" },
  },
  ribbon: ["About 1 to 1.5 hours in theatre", "Walking the same day or next morning", "Home in 3 to 4 days", "Cut of about 8 to 10 cm", "All four ligaments kept", "Can be converted to a total knee later"],
  order: ["what", "explore", "vs", "fit", "op", "recovery", "evidence", "risks", "doctor"],
  what: {
    head: "A smaller operation, for a knee worn in *one place*.",
    paras: [
      "A partial knee replacement, also called a unicompartmental knee replacement, replaces the worn surfaces in only one of the knee's three compartments. A thin metal cap goes on the end of the thigh bone, a metal tray on the top of the shin bone, and a smooth plastic bearing between them, all on the worn side. Everything else stays as it was.",
      "Because the ligaments are kept, the knee keeps its natural rolling and gliding movement. That is why many people say a partial knee feels more like their own knee than a total knee does, and why it often bends further. The operation is smaller, the cut is shorter, and less bone is removed.",
      "It is not for every worn knee. It works when the arthritis really is limited to one part, the ACL is healthy and the knee still moves well. Dr. Sumit Anand checks each of these on examination and standing X-rays, and explains plainly whether a partial knee, a total knee or no surgery yet makes most sense for you.",
    ],
  },
  explore: { label: "Three parts of the knee", head: "Where is *your* wear?", lede: "The knee has three compartments. A partial knee replaces one of them. Tap each part to see what wear there feels like.", art: "knee", caption: "Right knee, seen from the front", items: p.compartments },
  vs: { label: "Partial or total", head: "One knee, two ways to *resurface* it.", lede: "Partial and total knee replacement side by side. Figures are typical for a healthy adult, not promises.", a: "Partial knee", b: "Total knee", art: "knee", rows: p.vsRows.map((r) => ({ k: r.k, a: r.p, b: r.t, av: r.pv, bv: r.tv })) },
  fit: {
    label: "Is it right for me?", head: "Six things that make a knee *suited*.",
    lede: "Most people who do well tick all six. Older limits on age and weight have relaxed, because newer studies show many younger and heavier people do well when the knee itself is suitable.",
    items: p.fit, wa: "whether a partial knee replacement suits me",
    tests: [
      { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand examining a patient's knee in clinic", t: "Examination", d: "Where the pain sits, how the knee moves, whether the ACL holds." },
      { src: "tashkent-opd-xray-consultation.webp", alt: "Dr. Sumit Anand explaining a knee X-ray to a patient", t: "Standing X-rays", d: "Which compartment has lost its cartilage gap, and which has not." },
      { ph: "Stress X-ray showing the healthy side opening normally", t: "Stress X-rays", d: "Proof that the good side is truly good and the bow corrects." },
    ],
  },
  op: { head: "About an hour, *six steps*.", steps: p.steps, end: "Most partial knees take about **1 to 1.5 hours** in theatre. You wake in recovery with the knee wrapped and the nerve block still working." },
  recovery: { head: "From the first steps to *forgetting* the knee.", lede: "A typical timeline. Everyone heals at their own pace, and physiotherapy at home makes the biggest difference.", items: p.recovery },
  evidence: {
    head: "Honest numbers, from the *large* studies.", lede: "A partial knee trades a slightly higher chance of a later redo for a quicker, gentler recovery. Here is the evidence behind that sentence.",
    items: p.evidence.map((e) => ({ ...e, count: e.big === "528" ? 528 : undefined })),
    ring: { t: "Still in place at 10 years", a: 89, b: 95, d: "Partial knee: close to 9 in 10. Total knee: about 19 in 20. National registry averages; results in experienced hands are often better, and a worn partial knee can usually be converted.", src: "National joint registries, 10-year implant survival" },
  },
  risks: { head: "What can go *wrong*, said plainly.", lede: "Serious problems are less common after a partial knee than after a total knee, but every operation carries risk. He goes through each one with you before you decide.", ph: "Dr. Anand talking through the consent form with a patient", items: p.risks, urgent: "if the knee becomes hot, red and more painful, the wound leaks, you have a fever, the calf swells and hurts, or you feel short of breath." },
  doctor: { head: "Choosing *partial* takes judgement.", src: "englewood-knee-replacement-theatre.webp", alt: "Dr. Sumit Anand in theatre during his knee replacement fellowship in Englewood, USA",
    text: "The research is clear that results depend on picking the right knees and placing the implant precisely. Dr. Sumit Anand trained in hip and knee replacement at AIIMS, New Delhi, then in fellowships at Englewood in the USA, Carl Gustav Carus in Dresden and Schulthess Klinik in Zurich. He does your examination, your surgery and your follow-up himself." },
  faqs: p.faqs, related: p.related,
  cta: { head: "Find out if a partial knee *fits* you.", lede: "Bring your X-rays and your questions. You leave knowing which option suits your knee, and why, with time to think it over.", topic: "partial knee replacement" },
};
export default d;
