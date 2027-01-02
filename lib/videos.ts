/* Dr. Anand's own videos. Long videos come from his YouTube channel; reels are the short clips he also posts on Instagram.
   Posters live in public/images/video/<id>.webp. Nothing loads from YouTube until a visitor presses play.
   embed: false = the channel has "Allow embedding" switched off for that video, so the card opens YouTube instead.
   Switch embedding on in YouTube Studio, then delete the flag here. */
export type Video = {
  id: string;
  t: string;
  kind: "long" | "reel";
  dur?: string;
  lang?: "Hindi";
  embed?: false;
  uploaded?: string; // YouTube upload date, needed for video schema
};

const list: Video[] = [
  { id: "YX5AVRurDGM", kind: "long", t: "Can you sit cross-legged after a knee replacement?", dur: "3:40", lang: "Hindi" },
  { id: "YsyQS3FfFqo", kind: "long", t: "Is the pain unbearable after knee or hip replacement?", dur: "4:13", lang: "Hindi" },
  { id: "VhCSmMab0sA", kind: "long", t: "X-rays before and after a knee replacement", dur: "4:01", lang: "Hindi" },
  { id: "1CwV_GYZRAw", kind: "long", t: "Can you have surgery with diabetes or high blood pressure?", dur: "3:06", lang: "Hindi" },
  { id: "7PmgwiLvZpY", kind: "long", t: "Is an MRI safe after a knee replacement?", dur: "2:54", lang: "Hindi" },
  { id: "CxYb5_C3Q3Y", kind: "long", t: "What should you eat after knee or hip replacement?", dur: "1:56", lang: "Hindi" },
  { id: "gFMZzOI2ODs", kind: "long", t: "How do you look after the stitches?", dur: "1:48" },
  { id: "GccAga3qeyA", kind: "long", t: "Joints that click: is it arthritis?", dur: "3:20", lang: "Hindi" },
  { id: "DZAukptBnto", kind: "long", t: "Five simple knee exercises", dur: "3:06", uploaded: "2024-07-04T07:30:05-07:00" },
  { id: "NNV8hgK-gdg", kind: "long", t: "Hip replacement recovery, step by step", dur: "2:53", embed: false },
  { id: "rRROqn5Esgk", kind: "long", t: "How long does a knee implant last?", dur: "2:56", embed: false },
  { id: "PitJgYdIcF4", kind: "long", t: "Spinal or general anaesthesia?", dur: "4:13", embed: false },
  { id: "zlCfkiiLtWw", kind: "long", t: "Leg length after a hip replacement", dur: "3:03", embed: false, uploaded: "2024-05-24T07:30:22-07:00" },
  { id: "K-5VKge3VNA", kind: "long", t: "Airport security after a joint replacement", dur: "1:53", embed: false },
  { id: "26rQejvVQ58", kind: "long", t: "Can you run after a hip replacement?", dur: "2:26", embed: false },
  { id: "9zfxbm1T2tE", kind: "long", t: "Signs that a knee needs replacement", dur: "6:12", embed: false },
  { id: "Q1FfBhaHhik", kind: "long", t: "Warning signs after a knee replacement", dur: "3:39", embed: false, uploaded: "2024-06-02T07:30:08-07:00" },
  { id: "VsYrLLqWt14", kind: "long", t: "Avascular necrosis: core decompression or a new hip?", dur: "3:49", embed: false },
  { id: "quOf4Jd_fKo", kind: "long", t: "Cold pack or hot pack?", dur: "2:48", embed: false },
  { id: "Kh32EEEXNvo", kind: "reel", t: "A knee implant, shown on a bone model" },
  { id: "RlSJPq_edcE", kind: "reel", t: "What is avascular necrosis?" },
  { id: "1XNOaQQGn10", kind: "reel", t: "Hip replacement: when, why and how" },
  { id: "C8JChCYGYbU", kind: "reel", t: "Why you stop smoking before a hip replacement" },
  { id: "tkqL6LEtuaM", kind: "reel", t: "Robotic knee replacement in selected cases" },
  { id: "WtyBY3B8aGo", kind: "reel", t: "ACL surgery with a JewelACL synthetic graft" },
  { id: "vSO_7YF5YXM", kind: "reel", t: "Inside an ACL revision" },
  { id: "RzdbCpzQ5UY", kind: "reel", t: "Five tips for healthy bones" },
];

export const videos: Record<string, Video> = Object.fromEntries(list.map((v) => [v.id, v]));
export const pick = (ids: readonly string[]) => ids.map((id) => videos[id]);
export const poster = (v: Video) => `video/${v.id}.webp`;
export const watchUrl = (v: Video) => (v.kind === "reel" ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`);
export const ratio = (v: Video) => (v.kind === "reel" ? 9 / 16 : 16 / 9);

/** Homepage: the questions on the main screen, grouped for the filter, and the reel rail. */
export const stage: { id: string; when: "before" | "after" | "daily" }[] = [
  { id: "YX5AVRurDGM", when: "daily" },
  { id: "YsyQS3FfFqo", when: "after" },
  { id: "VhCSmMab0sA", when: "before" },
  { id: "1CwV_GYZRAw", when: "before" },
  { id: "GccAga3qeyA", when: "before" },
  { id: "7PmgwiLvZpY", when: "daily" },
  { id: "CxYb5_C3Q3Y", when: "after" },
  { id: "gFMZzOI2ODs", when: "after" },
  { id: "DZAukptBnto", when: "daily" },
];
export const reels = ["Kh32EEEXNvo", "RlSJPq_edcE", "1XNOaQQGn10", "tkqL6LEtuaM", "C8JChCYGYbU", "WtyBY3B8aGo", "RzdbCpzQ5UY", "vSO_7YF5YXM"];

type Row = { head: string; ids: string[] };
/** Videos matched to a page by its last path segment. */
export const pageVideos: Record<string, Row> = {
  // treatments
  "total-knee-replacement": { head: "See the knee, and the *implant*.", ids: ["VhCSmMab0sA", "Kh32EEEXNvo", "YsyQS3FfFqo"] },
  "partial-knee-replacement": { head: "How much will it *hurt*?", ids: ["YsyQS3FfFqo"] },
  "navigation-knee-replacement": { head: "Guided surgery, in *theatre*.", ids: ["tkqL6LEtuaM", "VhCSmMab0sA"] },
  "revision-knee-replacement": { head: "How long knees last, and what to *watch* for.", ids: ["Q1FfBhaHhik", "rRROqn5Esgk"] },
  "total-hip-replacement": { head: "A new hip, in his *words*.", ids: ["1XNOaQQGn10", "YsyQS3FfFqo", "C8JChCYGYbU"] },
  "partial-hip-replacement": { head: "When a hip needs *replacing*.", ids: ["1XNOaQQGn10"] },
  "revision-hip-replacement": { head: "Leg length, *explained*.", ids: ["zlCfkiiLtWw"] },
  "acl-reconstruction": { head: "Inside ACL *surgery*.", ids: ["WtyBY3B8aGo", "vSO_7YF5YXM"] },
  "sports-medicine": { head: "Ice or *heat*?", ids: ["quOf4Jd_fKo"] },
  // conditions
  "knee-osteoarthritis": { head: "Clicking, stiff or *sore*?", ids: ["GccAga3qeyA", "DZAukptBnto"] },
  "hip-arthritis": { head: "Hip replacement, in *brief*.", ids: ["1XNOaQQGn10", "NNV8hgK-gdg"] },
  "avascular-necrosis-hip": { head: "Avascular necrosis, *explained*.", ids: ["RlSJPq_edcE", "VsYrLLqWt14"] },
  "acl-tear": { head: "What a repair looks like from *inside*.", ids: ["vSO_7YF5YXM", "WtyBY3B8aGo"] },
  "painful-joint-replacement": { head: "Warning signs and *scans*.", ids: ["Q1FfBhaHhik", "7PmgwiLvZpY"] },
  // hubs
  knee: { head: "Knee questions, *answered*.", ids: ["GccAga3qeyA", "Kh32EEEXNvo", "9zfxbm1T2tE"] },
  hip: { head: "Hip questions, *answered*.", ids: ["1XNOaQQGn10", "NNV8hgK-gdg", "RlSJPq_edcE"] },
  // blog
  "total-knee-replacement-operation-hospital-stay-risks": { head: "", ids: ["VhCSmMab0sA"] },
  "total-hip-replacement-approaches-implants-recovery": { head: "", ids: ["1XNOaQQGn10"] },
  "knee-replacement-diabetes-bp-heart-disease": { head: "", ids: ["1CwV_GYZRAw"] },
  "anaesthesia-for-knee-replacement": { head: "", ids: ["PitJgYdIcF4"] },
  "travelling-flying-airport-scanners-joint-replacement": { head: "", ids: ["K-5VKge3VNA"] },
  "leg-length-limp-after-hip-replacement": { head: "", ids: ["zlCfkiiLtWw"] },
  "pain-control-after-knee-replacement": { head: "", ids: ["YsyQS3FfFqo"] },
  "physiotherapy-after-knee-hip-replacement": { head: "", ids: ["DZAukptBnto"] },
  "first-two-weeks-home-after-knee-replacement": { head: "", ids: ["gFMZzOI2ODs"] },
  "golf-cycling-swimming-yoga-after-joint-replacement": { head: "", ids: ["26rQejvVQ58"] },
  "avascular-necrosis-hip-young-adults": { head: "", ids: ["VsYrLLqWt14"] },
  "knee-implant-materials-how-long-knee-replacement-lasts": { head: "", ids: ["rRROqn5Esgk"] },
  "life-with-an-implant-follow-up-xray-dental-antibiotics-when-to-call": { head: "", ids: ["7PmgwiLvZpY"] },
  "knee-osteoarthritis-stages-treatment-options": { head: "", ids: ["GccAga3qeyA"] },
  "preparing-for-joint-replacement": { head: "", ids: ["CxYb5_C3Q3Y"] },
  "acl-re-tear-revision-acl-reconstruction": { head: "", ids: ["vSO_7YF5YXM"] },
  "acl-graft-choices-hamstring-patellar-quadriceps-donor": { head: "", ids: ["WtyBY3B8aGo"] },
  "painful-stiff-knee-replacement-after-a-year": { head: "", ids: ["Q1FfBhaHhik"] },
  // answers
  "do-i-need-total-knee-replacement": { head: "", ids: ["9zfxbm1T2tE"] },
  "do-i-need-hip-replacement": { head: "", ids: ["1XNOaQQGn10"] },
  "sitting-on-floor-after-knee-replacement": { head: "", ids: ["YX5AVRurDGM"] },
  "knee-replacement-recovery-time": { head: "", ids: ["YsyQS3FfFqo"] },
  "navigation-assisted-knee-replacement-accuracy": { head: "", ids: ["tkqL6LEtuaM"] },
  "knee-arthritis-treatment-without-surgery": { head: "", ids: ["DZAukptBnto"] },
  "knee-swelling-after-sports": { head: "", ids: ["quOf4Jd_fKo"] },
};
