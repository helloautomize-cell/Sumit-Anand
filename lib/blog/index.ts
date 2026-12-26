import type { Post } from "./types";
import { post as preparing } from "./posts/preparing-for-joint-replacement";
import { post as kneeOa } from "./posts/knee-osteoarthritis-stages-treatment-options";
import { post as kneeInjections } from "./posts/knee-injections-steroid-hyaluronic-acid-prp";
import { post as bowLegs } from "./posts/bow-legs-adults-osteotomy-knee-replacement";
import { post as weightDiet } from "./posts/weight-diet-knee-arthritis-pain";
import { post as stairsPain } from "./posts/knee-pain-on-stairs-in-your-50s";
import { post as bracesSupplements } from "./posts/knee-braces-sticks-insoles-supplements";
import { post as totalKnee } from "./posts/total-knee-replacement-operation-hospital-stay-risks";
import { post as anaesthesia } from "./posts/anaesthesia-for-knee-replacement";
import { post as implantMaterials } from "./posts/knee-implant-materials-how-long-knee-replacement-lasts";
import { post as bloodClots } from "./posts/blood-clots-after-joint-replacement";
import { post as painControl } from "./posts/pain-control-after-knee-replacement";
import { post as chronicConditions } from "./posts/knee-replacement-diabetes-bp-heart-disease";
import { post as physiotherapy } from "./posts/physiotherapy-after-knee-hip-replacement";
import { post as swellingClicking } from "./posts/swelling-numbness-clicking-after-knee-replacement";
import { post as sleeping } from "./posts/sleeping-after-knee-or-hip-replacement";
import { post as dailyLife } from "./posts/driving-stairs-intimacy-work-after-joint-replacement";
import { post as firstTwoWeeks } from "./posts/first-two-weeks-home-after-knee-replacement";
import { post as jointActivities } from "./posts/golf-cycling-swimming-yoga-after-joint-replacement";
import { post as totalHip } from "./posts/total-hip-replacement-approaches-implants-recovery";
import { post as hipApproaches } from "./posts/hip-replacement-approaches-anterior-posterior-lateral";
import { post as hipImplants } from "./posts/hip-implant-bearings-cemented-uncemented";
import { post as hipPrecautions } from "./posts/hip-precautions-dislocation-after-replacement";
import { post as legLength } from "./posts/leg-length-limp-after-hip-replacement";
import { post as hipUnder50 } from "./posts/hip-replacement-under-50";
import { post as hipPain } from "./posts/hip-and-groin-pain-in-adults-causes-beyond-arthritis";
import { post as fai } from "./posts/femoroacetabular-impingement-fai-hip-pain";
import { post as labralTear } from "./posts/hip-labral-tear-clicking-catching-groin-pain";
import { post as avn } from "./posts/avascular-necrosis-hip-young-adults";
import { post as outerHip } from "./posts/outer-hip-pain-lying-on-side-trochanteric-bursitis";
import { post as hipOrBack } from "./posts/hip-pain-or-back-pain-where-pain-comes-from";
import { post as revisionPillar } from "./posts/revision-joint-replacement-why-implants-fail-warning-signs";
import { post as jointInfection } from "./posts/infection-after-joint-replacement-signs-tests-treatment";
import { post as looseningWear } from "./posts/implant-loosening-wear-xray-when-revision-needed";
import { post as stiffKneeReplacement } from "./posts/painful-stiff-knee-replacement-after-a-year";
import { post as groinAfterHip } from "./posts/groin-thigh-pain-after-hip-replacement";
import { post as implantFracture } from "./posts/fracture-around-knee-or-hip-implant-after-fall";
import { post as ligamentPillar } from "./posts/knee-ligament-injuries-acl-pcl-mcl-lcl-explained";
import { post as aclGraft } from "./posts/acl-graft-choices-hamstring-patellar-quadriceps-donor";
import { post as aclOver40 } from "./posts/acl-tear-after-40-is-reconstruction-worth-it";
import { post as aclTeen } from "./posts/acl-injuries-teenagers-growth-plates-timing-surgery";
import { post as aclRehab } from "./posts/acl-rehab-cricketers-footballers-nine-month-road-back";
import { post as aclRevision } from "./posts/acl-re-tear-revision-acl-reconstruction";
import { post as meniscusPillar } from "./posts/cartilage-meniscus-damage-knee-repair-vs-removal";
import { post as meniscusRoot } from "./posts/meniscus-root-ramp-tears-repair-not-trimming";
import { post as meniscusRepairRecovery } from "./posts/meniscus-repair-recovery-crutches-brace-timeline";
import { post as cartilageDefect } from "./posts/cartilage-defects-young-knees-microfracture-transfer-cell-based";
import { post as bakersCyst } from "./posts/bakers-cyst-behind-knee";
import { post as mriReportGuide } from "./posts/how-to-read-knee-mri-report-bone-bruise-effusion";
import { post as kneePainActive } from "./posts/knee-pain-active-people-runners-jumpers-itb-kneecap-problems";
import { post as kneecapDislocation } from "./posts/kneecap-dislocation-instability-mpfl-repair";
import { post as jumpersKnee } from "./posts/jumpers-knee-patellar-tendinopathy";
import { post as itbSyndrome } from "./posts/iliotibial-band-syndrome-outer-knee-pain-runners-cyclists";
import { post as osgoodSchlatter } from "./posts/osgood-schlatter-disease-teen-athletes";
import { post as racquetSports } from "./posts/padel-pickleball-badminton-knee-hip-injuries";
import { post as planningPillar } from "./posts/joint-replacement-india-cashless-insurance-estimate-hospital-stay-medical-travel";
import { post as claimTypes } from "./posts/cashless-vs-reimbursement-claims-knee-hip-replacement";
import { post as insuranceCover } from "./posts/does-health-insurance-cover-joint-replacement";
import { post as travelImplant } from "./posts/travelling-flying-airport-scanners-joint-replacement";
import { post as travelGurugram } from "./posts/travelling-to-gurugram-for-joint-replacement-out-of-town-international";
import { post as implantLife } from "./posts/life-with-an-implant-follow-up-xray-dental-antibiotics-when-to-call";
export type { Post, BBlock } from "./types";

/** All posts, newest first. Add a new post file in lib/blog/posts/ and list it here. */
export const posts: Post[] = [
  preparing,
  kneeOa,
  kneeInjections,
  bowLegs,
  weightDiet,
  stairsPain,
  bracesSupplements,
  totalKnee,
  anaesthesia,
  implantMaterials,
  bloodClots,
  painControl,
  chronicConditions,
  physiotherapy,
  swellingClicking,
  sleeping,
  dailyLife,
  firstTwoWeeks,
  jointActivities,
  totalHip,
  hipApproaches,
  hipImplants,
  hipPrecautions,
  legLength,
  hipUnder50,
  hipPain,
  revisionPillar,
  implantFracture,
  looseningWear,
  stiffKneeReplacement,
  groinAfterHip,
  outerHip,
  hipOrBack,
  jointInfection,
  fai,
  labralTear,
  avn,
  ligamentPillar,
  meniscusPillar,
  meniscusRepairRecovery,
  cartilageDefect,
  bakersCyst,
  mriReportGuide,
  aclGraft,
  aclOver40,
  aclTeen,
  aclRehab,
  aclRevision,
  meniscusRoot,
  kneePainActive,
  planningPillar,
  claimTypes,
  insuranceCover,
  travelImplant,
  travelGurugram,
  implantLife,
  kneecapDislocation,
  jumpersKnee,
  itbSyndrome,
  osgoodSchlatter,
  racquetSports,
].sort((a, b) => b.date.localeCompare(a.date));
export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

/** Blog categories shown on the hub, in order, with the line under each. */
export const categories: { name: string; line: string; icon: string }[] = [
  { name: "Before surgery", line: "Tests, medicines, exercises and getting the house ready.", icon: "clip" },
  { name: "Recovery", line: "The first weeks at home, physiotherapy and getting back to normal life.", icon: "recovery" },
  { name: "Knee", line: "Arthritis, knee pain, partial and total replacement.", icon: "kneeQ" },
  { name: "Hip", line: "Groin pain, avascular necrosis and hip replacement.", icon: "hipQ" },
  { name: "Sport", line: "ACL, meniscus and running injuries, and returning to play.", icon: "cricket" },
  { name: "Living well", line: "Weight, bones, travel and keeping a new joint healthy for years.", icon: "run" },
];

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
export function postWords(p: Post): number {
  const parts: string[] = [p.title, p.dek, ...p.summary, ...p.faqs.flatMap((f) => [f.q, f.a])];
  for (const b of p.body) {
    if ("x" in b) parts.push(b.x);
    if ("items" in b && Array.isArray(b.items)) for (const it of b.items) parts.push(typeof it === "string" ? it : `${it.t} ${"d" in it ? it.d : ""} ${"n" in it ? it.n : ""}`);
    if (b.t === "table") parts.push(...b.head, ...b.rows.flat());
    if (b.t === "timeline") for (const w of b.weeks) parts.push(w.w, w.t, ...w.items);
    if (b.t === "rooms") for (const r of b.rooms) parts.push(r.t, ...r.items);
  }
  return parts.map(plain).join(" ").split(/\s+/).filter(Boolean).length;
}
export const postMins = (p: Post) => Math.max(4, Math.round(postWords(p) / 230));

/** Planned topics shown as "coming soon" cards on the hub until the posts exist. Delete an entry once its post is live. */
export const upcoming: { t: string; category: string; d: string }[] = [
];
