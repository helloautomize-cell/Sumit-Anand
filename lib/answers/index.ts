import { answers } from "./data";
import type { Answer } from "./types";
export type { Answer, Block } from "./types";
export { answers };

/** Hand-drawn icon for each answer (components/AnswerIcons.tsx). */
export const answerIcon: Record<string, string> = {
  "how-to-choose-joint-replacement-surgeon-gurugram": "choose",
  "joint-replacement-specialist-vs-orthopaedic-doctor": "specialist",
  "second-opinion-before-joint-replacement": "second",
  "do-i-need-total-knee-replacement": "kneeQ",
  "knee-replacement-cost-gurugram": "kneeCost",
  "knee-arthritis-treatment-without-surgery": "noSurgery",
  "knee-replacement-over-65": "elderly",
  "both-knees-replaced-same-time": "twoKnees",
  "knee-replacement-recovery-time": "recovery",
  "knee-pain-at-rest": "night",
  "sitting-on-floor-after-knee-replacement": "floor",
  "do-i-need-hip-replacement": "hipQ",
  "hip-pain-standing-sitting-walking": "postures",
  "damaged-hip-without-surgery": "hipCrack",
  "hip-replacement-cost-gurugram": "hipCost",
  "partial-vs-total-knee-replacement": "halfKnee",
  "partial-knee-replacement-eligibility": "oneSide",
  "partial-hip-replacement": "hemi",
  "navigation-assisted-knee-replacement-accuracy": "target",
  "minimally-invasive-vs-traditional-knee-replacement": "incision",
  "torn-acl-heal-without-surgery": "ligament",
  "knee-pop-giving-way-acl-tear": "pop",
  "return-to-sport-after-acl-reconstruction": "cricket",
  "cannot-bend-knee-meniscus-tear": "lock",
  "meniscus-tear-surgery-or-not": "crossroads",
  "acl-reconstruction-cost-gurugram": "aclCost",
  "what-knee-problems-can-arthroscopy-treat": "scope",
  "keyhole-vs-open-knee-surgery": "keyhole",
  "knee-swelling-after-sports": "swell",
  "knee-pain-after-running-gym": "run",
};

/** Clusters in reading order, with a short line for the index page. */
export const clusters: { name: string; short: string; line: string }[] = [
  { name: "Joint Replacement Decisions", short: "Choosing a surgeon", line: "Who to see, what to ask and when a second view helps." },
  { name: "Total Knee Replacement", short: "Knee replacement", line: "Signs, cost, age, recovery and life after a new knee." },
  { name: "Total Hip Replacement", short: "Hip replacement", line: "Hip pain, when surgery helps and what it costs." },
  { name: "Partial Joint Replacement", short: "Partial replacement", line: "When only part of the knee or hip needs replacing." },
  { name: "Advanced Knee Replacement Techniques", short: "Techniques", line: "Navigation and smaller-incision surgery, explained plainly." },
  { name: "ACL and Meniscus Injuries", short: "ACL and meniscus", line: "Twists, pops, locking knees and getting back to play." },
  { name: "Arthroscopy and Sports Medicine", short: "Keyhole and sport", line: "Swelling, running pain and what keyhole surgery can fix." },
];

export const answerBySlug = (slug: string): Answer | undefined => answers.find((a) => a.slug === slug);

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*?/g, "");
/** Visible words, used for the reading time. */
export function wordCount(a: Answer): number {
  const parts = [a.h1, a.quick, ...a.keyPoints, ...a.caseStudy, ...a.seeDoctor, ...a.doctorNote, a.consult,
    ...a.faqs.flatMap((f) => [f.q, f.a]),
    ...a.sections.flatMap((s) => [s.h, ...s.blocks.flatMap((b) => ("x" in b ? [b.x] : "items" in b ? b.items : [...b.head, ...b.rows.flat()]))])];
  return parts.map(plain).join(" ").split(/\s+/).filter(Boolean).length;
}
export const readMins = (a: Answer) => Math.max(3, Math.round(wordCount(a) / 220));

export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
