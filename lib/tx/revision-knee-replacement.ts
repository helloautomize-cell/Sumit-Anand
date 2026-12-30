import type { Tx } from "./types";

const d: Tx = {
  slug: "revision-knee-replacement", title: "Revision knee replacement", body: "Knee",
  alt: ["Revision total knee arthroplasty", "Redo knee replacement"],
  metaTitle: "Revision Knee Replacement in Gurugram | Redo Knee Surgery | Dr. Sumit Anand",
  metaDesc: "Revision knee replacement explained: why knee replacements fail, tests, one-stage and two-stage surgery, recovery and risks. Dr. Sumit Anand, revision fellowship at Schulthess Klinik, Zurich. Miracle Apollo Spectra, Gurugram.",
  parent: { href: "/knee/", t: "Knee care" }, reviewed: "2026-12-03",
  hero: {
    variant: "dark", lines: ["When a new knee", "needs a *second* look."], eyebrow: "Revision knee replacement",
    lede: "Most knee replacements work well for many years. When one becomes painful, loose, unstable or infected, a revision operation removes the failed parts and fits new ones, often with extra support for lost bone. The first step is finding exactly why the knee is failing.",
    pics: [
      { src: "revision-joint-replacement-surgery.webp", alt: "Dr. Sumit Anand performing revision joint replacement surgery" },
      { ph: "X-ray of a loosened knee implant beside the revised knee" },
    ],
    kept: { t: "What revision aims for", items: ["A clear diagnosis before any surgery", "A stable, well-fixed new knee", "Lost bone rebuilt and supported", "Infection cleared, if present"] },
    stat: { n: 90, suffix: "%", t: "or more of knee replacements are still working 15 years on, in registry data" },
  },
  ribbon: ["Diagnosis comes first", "Infection is always ruled out", "Specialised revision implants", "One-stage or two-stage", "Hospital stay of about 3 to 4 days", "Trained at Schulthess Klinik, Zurich"],
  order: ["what", "explore", "fit", "vs", "op", "recovery", "evidence", "risks", "doctor"],
  what: {
    head: "Redoing a knee replacement, *carefully*.",
    paras: [
      "A revision knee replacement is an operation to remove some or all of an existing knee replacement and put in new parts. It is a bigger operation than the first one, because the old implant and its cement must be taken out while saving as much bone as possible, and because bone is often thinner or missing where the old implant was fixed.",
      "Revision implants are designed for this. They have longer stems that reach further into the thigh and shin bones for grip, metal blocks or cones that fill gaps where bone has been lost, and more constrained bearings that add stability when the ligaments are weak. Sometimes only one part needs changing, such as a worn plastic insert.",
      "No two revisions are the same. Dr. Sumit Anand begins with a careful search for the cause, because a revision only helps if it fixes what went wrong. Pain alone, with no cause found, is a reason for more tests, not for surgery.",
    ],
  },
  explore: {
    label: "Why knee replacements fail", head: "Find the *cause* first.", lede: "These are the common reasons a knee replacement needs revision. Each one leads to a different plan.",
    caption: "Common reasons for revision",
    items: [
      { id: "inf", t: "Infection", tech: "Periprosthetic joint infection", share: "Among the most common reasons", d: "Bacteria can settle on the implant, early after surgery or years later. Signs include persistent pain, warmth, swelling, a leaking wound or fever. Infection must be ruled out before every revision, because the treatment is different.", img: "Joint fluid sample being sent to the laboratory" },
      { id: "loose", t: "Loosening", tech: "Aseptic loosening", share: "A main cause in the long term", d: "The bond between the implant and the bone can fail over the years, sometimes because of wear particles from the plastic insert. The knee aches when you stand and walk, and X-rays may show a clear line around the implant.", img: "X-ray showing a dark line around a loose shin implant" },
      { id: "unstable", t: "Instability", tech: "Ligament imbalance", share: "Often in the first years", d: "A knee that feels wobbly, gives way or swells after activity may have ligaments that are too loose, or parts that are not balanced. Bracing and strengthening help some; others need parts changed for more stability.", img: "Examination of a knee replacement for side-to-side looseness" },
    ],
  },
  fit: {
    label: "Is revision right for me?", head: "Signs that a knee *needs* review.", lede: "Not every painful knee replacement needs a revision. These are the signs that make it worth investigating.",
    wa: "a problem with my knee replacement",
    items: [
      { icon: "clock", t: "Pain after good years", f: "New pain in an old knee", b: "A knee that was comfortable for years and has started to hurt suggests something has changed, such as loosening, wear or a low-grade infection." },
      { icon: "blood", t: "Warmth, swelling, leaking", f: "Possible infection", b: "A hot, swollen knee, a wound that keeps leaking, or fevers after a knee replacement need urgent review. Early infection is easier to treat." },
      { icon: "route", t: "Giving way", f: "Instability", b: "A knee that wobbles, buckles on stairs or slides forward when bent may be unstable. The pattern of looseness shows which parts need attention." },
      { icon: "knee", t: "Stiffness", f: "Cannot bend or straighten", b: "A knee that stays very stiff despite physiotherapy can sometimes be helped by releasing scar tissue or, in some cases, changing parts that are too tight." },
      { icon: "bone", t: "A fracture near the implant", f: "After a fall", b: "A break in the bone around a knee replacement may need fixation or, if the implant has become loose, a revision with longer stems." },
      { icon: "scan", t: "Changes on X-ray", f: "Even without much pain", b: "Wear of the plastic insert or bone loss around the implant seen on X-ray can be a reason to plan surgery before more bone is lost." },
    ],
    tests: [
      { ph: "Comparing old and new X-rays side by side", t: "Serial X-rays", d: "Comparing films over time shows loosening, wear and bone loss." },
      { ph: "Blood sample for infection markers (CRP and ESR)", t: "Blood tests", d: "Raised CRP and ESR suggest infection and lead to the next test." },
      { ph: "Fluid drawn from the knee joint for testing", t: "Joint fluid test", d: "Cell count and culture of fluid from the knee confirm or rule out infection." },
    ],
  },
  vs: {
    label: "If there is infection", head: "One stage or *two*?", lede: "An infected knee replacement can be revised in one operation or two. The choice depends on the germ, the soft tissues and your health.",
    a: "One-stage", b: "Two-stage", pics: ["Old implant removed and new implant fitted in one operation", "Temporary antibiotic cement spacer in the knee between stages"], at: ["11% 50%", "50% 50%"],
    rows: [
      { k: "Operations", a: "One", b: "Two, about 6 to 12 weeks apart", av: 35, bv: 80 },
      { k: "Between stages", a: "Not applicable", b: "Antibiotic spacer and antibiotics", av: 20, bv: 75 },
      { k: "Suited to", a: "Known germ, healthy tissues", b: "Unknown or resistant germ, poor tissues", av: 55, bv: 85 },
      { k: "Infection control", a: "High in selected patients", b: "High, widely used standard", av: 82, bv: 88 },
      { k: "Total recovery time", a: "Shorter", b: "Longer", av: 50, bv: 85 },
    ],
  },
  op: {
    head: "Remove, rebuild, *stabilise*.",
    steps: [
      { t: "Anaesthesia", d: "A spinal anaesthetic, sometimes with a general anaesthetic for longer operations, plus a nerve block for pain relief. Antibiotics are given unless samples need to be taken first.", img: "Anaesthesia team preparing for a long operation" },
      { t: "Opening and samples", d: "The knee is opened through the old scar where possible. Several tissue samples are taken and sent for culture, so any hidden infection is found.", img: "Tissue samples being labelled for the laboratory" },
      { t: "Removing the implant", d: "The old parts and cement are removed with special thin saws and chisels, taking care to save as much bone as possible.", img: "Removed knee components laid out on the instrument table" },
      { t: "Rebuilding bone", d: "Lost bone is filled with metal cones, blocks or bone graft so the new implant has a solid base. Long stems are prepared in the thigh and shin bones.", img: "Metal cone used to fill a bone defect" },
      { t: "Trial and balance", d: "Trial parts go in and the knee is tested for stability and movement. A more constrained bearing is chosen if the ligaments are weak.", img: "Trial revision components with long stems" },
      { t: "Final implants", d: "The final revision implant is fixed and the knee is closed in layers. A drain may be used for a day.", img: "Final revision knee implant before closure" },
    ],
    end: "A revision usually takes **2 to 4 hours**, depending on what needs replacing. You stay in hospital for about **3 to 4 days**, or longer if an infection is being treated.",
  },
  recovery: {
    head: "A slower *climb*, but a steady one.", lede: "Recovery after a revision takes longer than after the first knee replacement. A typical timeline:",
    items: [
      { when: "Day 1 to 2", t: "First steps", d: "Most people stand with a walker within a day or two. If bone was rebuilt, weight on the leg may be limited for a few weeks.", img: "Patient standing with a walker and physiotherapist" },
      { when: "Day 3 to 4", t: "Home", d: "You go home when walking safely and pain is controlled. If infection was treated, a course of antibiotics continues, sometimes through a drip line.", img: "Patient practising stairs with support" },
      { when: "Week 2", t: "Wound and results", d: "The wound is checked and the laboratory results from the operation are reviewed, which confirm whether any infection was present.", img: "Clinic review of laboratory results" },
      { when: "Weeks 6 to 12", t: "Walking with less support", d: "Most people move from a walker to a stick, and walk without support by around three months.", img: "Patient walking with a stick outdoors" },
      { when: "Month 3 to 6", t: "Strength returns", d: "Strength, balance and confidence build with physiotherapy. Swelling settles slowly.", img: "Patient doing strengthening exercises" },
      { when: "Month 6 to 12", t: "Settled", d: "The knee continues to improve for up to a year. Regular check-ups and X-rays continue every few years.", img: "Patient walking in a park" },
    ],
  },
  evidence: {
    head: "What the *registries* tell us.", lede: "National joint registries track hundreds of thousands of knee replacements, so we know how long they last and why they fail.",
    items: [
      { big: "82%", count: 82, unit: "of knees at 25 years", t: "How long knee replacements last", d: "Pooling registry data from several countries, about 82 in 100 total knee replacements were still in place 25 years after surgery. Most people never need a revision.", src: "Evans JT et al. The Lancet, 2019" },
      { big: "Cause", unit: "drives the result", t: "Why revisions are done", d: "Infection, loosening, instability, stiffness and fractures around the implant are the main reasons for knee revision. Revisions done for a clear mechanical cause tend to do better than those done for pain alone.", src: "National joint registry annual reports" },
      { big: "Two-stage", unit: "a widely used standard", t: "Treating infection", d: "Two-stage revision clears infection in a high proportion of patients in published series. One-stage revision has similar results in carefully selected patients and avoids a second operation.", src: "Systematic reviews of periprosthetic joint infection" },
    ],
  },
  risks: {
    head: "A bigger operation, with *bigger* risks.", lede: "Revision carries more risk than a first knee replacement. He explains the specific risks for your knee before you decide.",
    ph: "Dr. Anand reviewing revision X-rays with a patient and family",
    items: [
      { t: "Infection", how: "Higher than a first knee", d: "Longer surgery and scar tissue raise the risk. If the revision was for infection, there is a chance it returns." },
      { t: "Blood loss", how: "Common", d: "Some people need a blood transfusion. Medicines that reduce bleeding are used during surgery." },
      { t: "Stiffness", how: "Occasional", d: "Scar tissue from earlier surgery can limit the final bend. Early physiotherapy is important." },
      { t: "Instability or loosening", how: "Uncommon", d: "Even revision implants can loosen or feel unstable over time, sometimes needing further surgery." },
      { t: "Fracture during surgery", how: "Uncommon", d: "Bone weakened by the old implant can crack while the implant is removed. It is usually fixed during the same operation." },
      { t: "Blood clots, nerve or vessel injury", how: "Uncommon to rare", d: "Clots are reduced by early walking and blood thinners. Nerve and vessel injuries are rare." },
    ],
    urgent: "if the knee becomes hot, red and more painful, the wound leaks, you have a fever or chills, the calf swells and hurts, or you feel short of breath.",
  },
  doctor: {
    head: "Revision is *specialist* work.", src: "schulthess-klinik-zurich.webp", alt: "Schulthess Klinik in Zurich, where Dr. Sumit Anand trained in revision joint replacement",
    text: "Dr. Sumit Anand did a dedicated fellowship in revision joint replacement at Schulthess Klinik in Zurich, after hip and knee replacement training at AIIMS, New Delhi, and fellowships in Englewood, USA, and Dresden, Germany. He plans each revision around the cause, and stays with you through the full recovery.",
  },
  faqs: [
    { q: "How do I know if my knee replacement has failed?", a: "Warning signs include new pain after years of comfort, swelling, warmth, a knee that gives way, increasing stiffness, or changes seen on X-ray. Many of these have causes that can be treated without revision, so the first step is a careful examination and tests." },
    { q: "Is revision always needed for a painful knee replacement?", a: "No. Pain can come from the back, the hip, the tendons or nerves around the knee. If no clear cause is found in the knee replacement itself, revision is unlikely to help and other treatments are tried first." },
    { q: "How is infection tested for?", a: "Blood tests for inflammation markers (CRP and ESR) are the first step. If raised, fluid is drawn from the knee with a needle and tested for white cells and bacteria. Tissue samples taken during surgery confirm the result." },
    { q: "How long does a revision knee replacement last?", a: "Revision implants generally last well, though not quite as long as a first knee replacement. Results depend on why the revision was needed, the quality of the bone and whether infection was involved." },
    { q: "Will the knee feel like it did after my first replacement?", a: "Many people get back to comfortable walking and daily activity. The knee may be a little stiffer or less strong than a successful first knee replacement, and recovery takes longer." },
    { q: "Can only the plastic part be changed?", a: "Sometimes. If the metal parts are well fixed and well placed and only the plastic insert is worn, changing the insert can be enough. This is decided from the X-rays and confirmed during surgery." },
    { q: "My knee replacement was done elsewhere. Can he revise it?", a: "Yes. Bring all previous operation notes, implant stickers if you have them, and old and new X-rays. Knowing the implant type helps plan the parts needed." },
    { q: "What does revision surgery cost?", a: "Revision costs more than a first knee replacement because of special implants, longer surgery and more detailed planning. Most insurance policies cover medically needed revision. The hospital gives a written estimate after the plan is made." },
  ],
  related: [
    { href: "/treatments/revision-hip-replacement/", t: "Revision hip replacement", d: "Redoing a failed hip replacement.", icon: "revision" },
    { href: "/treatments/total-knee-replacement/", t: "Total knee resurfacing", d: "The first knee replacement explained.", icon: "knee" },
    { href: "/treatments/navigation-knee-replacement/", t: "Robot/navigation knee replacement", d: "Computer-measured alignment for difficult knees.", icon: "scan" },
  ],
  cta: { head: "Problem with a knee *replacement*?", lede: "Bring your old operation notes, implant details and every X-ray you have. You leave with a clear idea of what is wrong and what can be done.", topic: "a problem with my knee replacement" },
};
export default d;
