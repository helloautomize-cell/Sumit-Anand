import type { Tx } from "./types";

const d: Tx = {
  slug: "revision-hip-replacement", title: "Revision hip replacement", body: "Hip",
  alt: ["Revision total hip arthroplasty", "Redo hip replacement"],
  metaTitle: "Revision Hip Replacement in Gurugram | Dr. Sumit Anand",
  metaDesc: "Revision (redo) hip replacement in Gurugram by Dr. Sumit Anand, revision fellow at Schulthess Klinik, Zurich: why hips fail, tests, surgery and recovery.",
  parent: { href: "/hip/", t: "Hip care" }, reviewed: "2026-12-03",
  hero: {
    variant: "dark", lines: ["Revision hip", "*replacement*", "in Gurugram"], eyebrow: "Dr. Sumit Anand, Miracle Apollo Spectra",
    lede: "A hip replacement can loosen, wear, dislocate or become infected, sometimes after many good years. A revision operation removes the failed parts, rebuilds any lost bone and fits a new, stable hip. It starts with finding out exactly why the hip has failed.",
    pics: [
      { src: "revision-joint-replacement-surgery.webp", alt: "Dr. Sumit Anand during revision joint replacement surgery" },
      { ph: "X-ray of a loosened hip cup before revision" },
    ],
    kept: { t: "What revision aims for", items: ["A clear cause, found before surgery", "A secure cup and stem", "Lost bone rebuilt", "A hip that stays in joint"] },
    stat: { n: 85, suffix: "%", t: "or more of hip replacements are still working 15 years on, in registry data" },
  },
  ribbon: ["Infection ruled out first", "Revision cups and long stems", "Bone graft and metal augments", "Hospital stay of about 3 to 4 days", "Dual mobility for unstable hips", "Trained at Schulthess Klinik, Zurich"],
  order: ["what", "explore", "vs", "fit", "op", "evidence", "recovery", "risks", "doctor"],
  what: {
    head: "Redoing a hip, *part* by part.",
    paras: [
      "A revision hip replacement removes some or all of an existing hip replacement and fits new parts. Sometimes only the ball and liner need changing, a quick and smaller operation. Sometimes the whole cup and stem must come out and the bone around them must be rebuilt.",
      "Revision implants are built for weaker or missing bone: cups with extra screws and porous metal, metal augments that fill gaps in the pelvis, and longer stems that grip the thigh bone lower down where it is still strong. For hips that keep slipping out, a dual mobility cup, with a ball inside a larger ball, makes the hip firmer.",
      "Because a revision is a larger operation, Dr. Sumit Anand first works out exactly why the hip has failed. A careful history, serial X-rays, blood tests and often a joint fluid test come before any decision about surgery.",
    ],
  },
  explore: {
    label: "Why hip replacements fail", head: "Four common *causes*.", lede: "Each cause needs a different plan. Tap through to see how each one shows itself.",
    caption: "Common reasons for hip revision",
    items: [
      { id: "loose", t: "Loosening and wear", tech: "Aseptic loosening, osteolysis", share: "A main cause over the long term", d: "Over years, the bond between implant and bone can fail. Tiny worn bits from older plastic liners can eat away bone around the implant. The result is thigh or groin pain on walking, and gaps around the implant on X-ray.", img: "X-ray showing bone loss around a hip cup" },
      { id: "disloc", t: "Dislocation", tech: "Instability", share: "Often in the first years", d: "A hip may slip out of joint more than once. The parts may not be ideally angled, the muscles may be weak, or the liner may be worn. Repeated dislocation usually needs revision with a more stable design.", img: "X-ray of a dislocated hip replacement" },
      { id: "inf", t: "Infection", tech: "Periprosthetic joint infection", share: "Always ruled out", d: "Infection can appear early or years later. Persistent pain, a warm or leaking wound, or fevers are warning signs. Infected hips need the implant removed and the infection cleared, in one or two stages.", img: "Joint fluid sample being tested for infection" },
      { id: "fract", t: "Fracture around the implant", tech: "Periprosthetic fracture", share: "Often after a fall", d: "A fall can break the thigh bone around the stem. If the stem is still well fixed, the bone is plated. If the stem is loose, it is changed to a longer stem.", img: "X-ray of a fracture around a hip stem" },
    ],
  },
  vs: {
    label: "Before and after", head: "From a failed hip to a *rebuilt* one.", lede: "What a revision changes, side by side. Every revision is planned around the bone that is left.",
    a: "Failed hip", b: "Revised hip", pics: ["X-ray: loose cup with bone loss in the pelvis", "X-ray: revision cup with augment and screws, long stem"], at: ["4% 50%", "4% 50%"],
    rows: [
      { k: "Cup hold", a: "Loose, bone lost", b: "Fixed with screws and augments", av: 25, bv: 88 },
      { k: "Stem hold", a: "Loosening in the upper bone", b: "Long stem gripping lower bone", av: 30, bv: 88 },
      { k: "Stability", a: "Dislocates", b: "Larger head or dual mobility", av: 25, bv: 85 },
      { k: "Walking", a: "Painful, limping", b: "Walking with less pain", av: 25, bv: 75 },
      { k: "Bone stock", a: "Thinning", b: "Restored with graft or metal", av: 30, bv: 75 },
    ],
  },
  fit: {
    label: "Is revision right for me?", head: "Signs your hip *needs* review.", lede: "A painful hip replacement deserves a full check. These signs make it worth investigating.",
    wa: "a problem with my hip replacement",
    items: [
      { icon: "clock", t: "New groin or thigh pain", f: "After years of comfort", b: "Start-up pain, felt when you first stand and walk, can mean a loose stem or cup. Pain in the groin suggests the cup, in the thigh the stem." },
      { icon: "route", t: "Dislocations", f: "Hip slipping out", b: "If the hip has slipped out more than once, or feels like it is about to slip, the implant angles and the muscles need a check." },
      { icon: "blood", t: "Warmth, swelling, fever", f: "Possible infection", b: "These need urgent review. Early infection, within weeks of surgery, can sometimes be treated without removing the whole implant." },
      { icon: "spark", t: "Clicking or squeaking", f: "Noises from the hip", b: "New noises, especially from older implants, can mean wear or a problem with the bearing surfaces." },
      { icon: "scan", t: "X-ray changes", f: "Even with little pain", b: "Bone loss around the implant can progress quietly. Revising before too much bone is lost makes surgery simpler." },
      { icon: "bone", t: "A fall and fracture", f: "Broken bone near the stem", b: "A fracture around a hip replacement needs prompt surgery, either fixation or revision, depending on whether the stem is loose." },
    ],
    tests: [
      { src: "schulthess-long-leg-xray.webp", alt: "Long-leg X-ray used to plan revision surgery", t: "X-rays over time", d: "Old and new films compared to see loosening and bone loss." },
      { ph: "Blood sample for CRP and ESR", t: "Blood tests", d: "Inflammation markers screen for hidden infection." },
      { ph: "CT scan showing bone stock in the pelvis", t: "CT scan", d: "Shows how much bone is left in the pelvis to plan the cup." },
    ],
  },
  op: {
    head: "A *planned* rebuild, step by step.",
    steps: [
      { t: "Anaesthesia", d: "A spinal anaesthetic, often with a general anaesthetic for longer operations. Blood-saving measures are used, and blood is kept ready.", img: "Anaesthesia team preparing for revision surgery" },
      { t: "Samples first", d: "The hip is opened, usually through the old scar. Tissue samples are sent for culture before antibiotics, so hidden infection is found.", img: "Tissue samples labelled for the laboratory" },
      { t: "Removing the old parts", d: "Special instruments remove the old cup, stem and cement while saving bone. Sometimes a window is made in the thigh bone to free a well-fixed stem.", img: "Removed hip cup and stem on the instrument table" },
      { t: "Rebuilding the socket", d: "Gaps in the pelvis are filled with bone graft or metal augments, and a revision cup is fixed with several screws.", img: "Revision cup with metal augment in the pelvis" },
      { t: "Fixing the new stem", d: "A longer stem is fitted to grip strong bone lower in the thigh. Trial parts check leg length and how firm the hip is.", img: "Long revision stem being fitted" },
      { t: "Stability and closing", d: "A larger head or dual mobility bearing is chosen if needed. Muscles are repaired carefully, as they protect against dislocation.", img: "Dual mobility bearing before final reduction" },
    ],
    end: "A revision hip usually takes **2 to 4 hours**. You stay in hospital for about **3 to 4 days**, or longer if an infection is being treated.",
  },
  evidence: {
    head: "What the *data* tell us.", lede: "Registries and long-term studies guide how revisions are planned and what to expect.",
    items: [
      { big: "58%", count: 58, unit: "of hips at 25 years", t: "How long hips last", d: "Pooled registry data show about 58 in 100 hip replacements still in place at 25 years. At 15 years, the number is far higher. Revision is needed by a minority, often many years after the first operation.", src: "Evans JT et al. The Lancet, 2019" },
      { big: "Dual", unit: "mobility cups", t: "For unstable hips", d: "Registry and cohort studies show lower dislocation rates after revision with dual mobility cups than with standard cups. This is why they are often chosen for hips that have dislocated.", src: "Registry and cohort studies of revision hips" },
      { big: "Two-stage", unit: "for chronic infection", t: "Treating infection", d: "Removing the implant, placing an antibiotic spacer, then re-implanting clears infection in a high proportion of patients. One-stage exchange suits selected patients with a known, sensitive germ.", src: "Systematic reviews of periprosthetic joint infection" },
    ],
  },
  recovery: {
    head: "Patient, steady *progress*.", lede: "Recovery after a revision is longer than after a first hip. Weight-bearing advice depends on how much bone was rebuilt.",
    items: [
      { when: "Day 1 to 2", t: "First steps", d: "Most people stand with a walker within a day or two. Some need to keep weight off the leg partly for a few weeks while bone graft takes.", img: "Patient standing with a walker" },
      { when: "Day 3 to 4", t: "Home", d: "You go home once you can walk safely and manage stairs. Antibiotics continue if infection was treated.", img: "Patient practising stairs" },
      { when: "Week 2", t: "Results review", d: "The wound is checked and laboratory results from the samples are reviewed to confirm or rule out infection.", img: "Clinic review of results" },
      { when: "Weeks 6 to 12", t: "More weight, less support", d: "Weight on the leg increases as X-rays show the bone healing. Most move to a stick in this period.", img: "Follow-up X-ray review" },
      { when: "Month 3 to 6", t: "Strength", d: "Stronger hip muscles are the key to a firm hip and a good walk. Physiotherapy continues.", img: "Patient doing hip strengthening exercises" },
      { when: "Month 6 to 12", t: "Settled", d: "Most people walk with much less pain. Regular X-ray checks continue every few years.", img: "Patient walking outdoors" },
    ],
  },
  risks: {
    head: "More complex surgery, *clearly* explained.", lede: "Risks are higher than with a first hip replacement. He goes through the risks for your hip in detail.",
    ph: "Dr. Anand explaining a revision plan with a hip model",
    items: [
      { t: "Dislocation", how: "Higher than a first hip", d: "Weaker muscles and scar tissue raise the risk. Larger heads, dual mobility cups and careful muscle repair reduce it." },
      { t: "Infection", how: "Higher than a first hip", d: "Longer surgery raises the risk. If the revision was for infection, there is a chance it returns." },
      { t: "Blood loss", how: "Common", d: "Some people need a transfusion. Medicines and techniques that reduce bleeding are used." },
      { t: "Fracture during surgery", how: "Uncommon", d: "Thin bone can crack while the old implant is removed. It is usually fixed during the same operation." },
      { t: "Leg length difference", how: "Occasional", d: "Getting both the leg length and a firm hip right together can be hard. Differences are kept as small as possible." },
      { t: "Nerve injury or clots", how: "Uncommon", d: "The sciatic nerve is at more risk in revision. Clots are reduced with early walking and blood thinners." },
    ],
    urgent: "if the hip suddenly gives way with severe pain, the wound leaks, you have a fever or chills, the calf swells, or you feel short of breath.",
  },
  doctor: {
    head: "Trained for the *hard* hips.", src: "schulthess-klinik-zurich.webp", alt: "Schulthess Klinik in Zurich, where Dr. Sumit Anand trained in revision joint replacement",
    text: "Revision is where training shows. Dr. Sumit Anand did a revision fellowship at Schulthess Klinik in Zurich. Before that, he trained in hip and knee replacement at AIIMS, New Delhi, and did fellowships in Englewood, USA, and Dresden, Germany. He sees hips that were operated on elsewhere, and plans every revision from the cause up.",
  },
  faqs: [
    { q: "How do I know my hip replacement needs revision?", a: "Get a full check-up if you have new pain after years of comfort, or if the hip slips out again and again. Warmth or leaking, new noises, or bone loss on X-ray are also reasons. Many painful hips have causes outside the implant, so tests come first." },
    { q: "Can only part of the hip be changed?", a: "Yes. If the cup and stem are well fixed and well placed, changing the ball and liner may be enough. This is a smaller operation with a quicker recovery." },
    { q: "My hip was replaced in another hospital. Can he revise it?", a: "Yes. Bring operation notes, implant stickers if you have them, and all X-rays, old and new. Knowing the implant type helps plan the parts and tools needed." },
    { q: "What is a dual mobility cup?", a: "It has a small ball inside a larger plastic ball, which moves inside the metal cup. The extra joint gives more movement before the hip can dislocate, which helps hips that have dislocated before." },
    { q: "How long does a revision hip last?", a: "Many revision hips last well for years, though on average not as long as a first hip. Results depend on the reason for revision, the bone available and whether infection was present." },
    { q: "Will I need a walker for long?", a: "If bone graft was used, you may need to limit weight on the leg for six weeks or more. Most people use a walker, then a stick, for a few months." },
    { q: "Is it safe to wait?", a: "It depends on the cause. Loosening with growing bone loss is better treated sooner, while the bone is still strong. A stable hip with mild symptoms can sometimes be watched with regular X-rays." },
    { q: "What does a revision cost?", a: "Revision costs more than a first hip replacement because of special implants, longer surgery and more detailed planning. Most insurance policies cover medically needed revision. The hospital gives a written estimate once the plan is made." },
  ],
  related: [
    { href: "/treatments/revision-knee-replacement/", t: "Revision knee replacement", d: "Redoing a failed knee replacement.", icon: "revision" },
    { href: "/treatments/total-hip-replacement/", t: "Total hip replacement", d: "The first hip replacement explained.", icon: "hip" },
    { href: "/treatments/partial-hip-replacement/", t: "Partial hip replacement", d: "For a broken hip in an older adult.", icon: "hip" },
  ],
  cta: { head: "Problem with a hip *replacement*?", lede: "Bring every X-ray you have, old and new, and your operation notes. You will understand what has gone wrong and what can be done about it.", topic: "a problem with my hip replacement" },
};
export default d;
