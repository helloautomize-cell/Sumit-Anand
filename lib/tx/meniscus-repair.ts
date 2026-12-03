import type { Tx } from "./types";

const d: Tx = {
  slug: "meniscus-repair", title: "Meniscus repair", body: "Knee",
  alt: ["Arthroscopic meniscus repair", "Meniscal tear surgery"],
  metaTitle: "Meniscus Tear Treatment and Meniscus Repair in Gurugram | Dr. Sumit Anand",
  metaDesc: "Meniscus tears explained: types of tear, rehab or surgery, repair or trim, keyhole operation, recovery and what the research shows. Dr. Sumit Anand, Apollo Spectra, Sector 82, Gurugram.",
  parent: { href: "/sports-injuries/", t: "Sports injuries" }, reviewed: "2026-12-03",
  hero: {
    variant: "split", lines: ["Save the knee's", "*shock* absorber."], eyebrow: "Meniscus repair",
    lede: "Each knee has two menisci, C-shaped cushions of tough cartilage that spread load and steady the joint. Some tears settle with rehab. When a tear locks or catches the knee, keyhole surgery can stitch it back where it can heal, saving the meniscus rather than removing it.",
    pics: [
      { src: "knee-arthroscopy-acl-surgery.webp", alt: "Dr. Sumit Anand performing knee arthroscopy", cap: "Keyhole knee surgery" },
      { ph: "Arthroscopic view of stitches holding a meniscus tear" },
    ],
    kept: { t: "Why saving it matters", items: ["Spreads load across the joint", "Protects the cartilage", "Steadies the knee", "Lowers the risk of arthritis later"] },
    stat: { n: 2, suffix: "", t: "menisci in each knee, inner and outer, each shaped like a C" },
  },
  ribbon: ["Repair when possible, trim only when needed", "Day care keyhole surgery", "Rehab first for many tears", "Crutches for about 4 to 6 weeks after repair", "Locked knee needs early review", "Often treated with the ACL"],
  order: ["what", "explore", "vs", "fit", "op", "evidence", "recovery", "risks", "doctor"],
  what: {
    head: "Two small cushions, a *big* job.",
    paras: [
      "The menisci sit between the thigh bone and the shin bone, one on the inner side and one on the outer side. They spread the body's weight over a larger area of cartilage, absorb shock and help keep the knee stable. Losing a meniscus raises the load on the cartilage and the risk of arthritis.",
      "Tears happen in two main ways. In younger people, a twist on a bent knee during sport can split a healthy meniscus. In people over about 40, the meniscus becomes weaker with age, and a tear can happen with a simple squat or no clear injury at all. These two kinds of tear are treated very differently.",
      "Only the outer part of the meniscus has a good blood supply. Tears in that zone can be stitched and often heal. Tears in the inner part, or tears in a worn meniscus, usually cannot heal, and are managed with rehab or, if they cause locking, by trimming the loose piece.",
    ],
  },
  explore: {
    label: "Types of tear", head: "The *shape* of the tear guides the treatment.", lede: "Tap each tear type to see what it means and how it is usually treated.",
    caption: "Meniscus tear patterns",
    items: [
      { id: "long", t: "Vertical or bucket-handle", tech: "Longitudinal tear", share: "Often repairable", d: "A split along the length of the meniscus, common after a sports twist. A large one can flip into the joint like a bucket handle and lock the knee. Many can be stitched, especially in young people.", img: "MRI of a bucket-handle meniscus tear" },
      { id: "rad", t: "Radial", tech: "Radial tear", share: "Sometimes repairable", d: "A tear across the meniscus from its inner edge. It disrupts the ring that holds load, so repair is considered where possible, depending on its size and site.", img: "Arthroscopic view of a radial tear" },
      { id: "degen", t: "Degenerative", tech: "Horizontal or complex tear", share: "Usually rehab first", d: "A tear in a worn meniscus, often in people over 40 with early arthritis. Research shows physiotherapy works as well as surgery for most of these, unless the knee truly locks.", img: "MRI of a degenerative meniscus tear" },
      { id: "root", t: "Root tear", tech: "Meniscal root tear", share: "Repaired in suitable knees", d: "The meniscus tears off its anchor point at the back of the knee, so it no longer holds load. In a knee without significant arthritis, re-attaching the root can protect the cartilage.", img: "MRI of a meniscal root tear" },
    ],
  },
  vs: {
    label: "Repair or trim", head: "Stitch it, or *remove* the torn part?", lede: "Repair keeps the meniscus but takes longer to recover. Trimming is quicker but removes tissue for good.",
    a: "Repair", b: "Trim (partial meniscectomy)", pics: ["Stitches holding a torn meniscus together", "Loose fragment trimmed with a small shaver"],
    rows: [
      { k: "Meniscus kept", a: "Yes, all of it", b: "Torn part removed", av: 95, bv: 50 },
      { k: "Crutches", a: "About 4 to 6 weeks", b: "A few days", av: 75, bv: 20 },
      { k: "Back to sport", a: "About 4 to 6 months", b: "About 4 to 8 weeks", av: 80, bv: 35 },
      { k: "Long-term arthritis risk", a: "Lower", b: "Higher, more so on the outer side", av: 30, bv: 65 },
      { k: "Chance of a second operation", a: "Some repairs fail", b: "Lower in the short term", av: 50, bv: 25 },
    ],
  },
  fit: {
    label: "Do I need surgery?", head: "Six signs that point to *surgery*.", lede: "Many tears do well without an operation. These signs make keyhole surgery more likely to help.",
    wa: "my meniscus tear",
    items: [
      { icon: "spark", t: "A locked knee", f: "Cannot straighten", b: "A knee that is stuck bent and will not straighten often has a torn piece caught in the joint. This needs prompt review, as early repair gives the strongest chance of saving the meniscus." },
      { icon: "route", t: "Catching or giving way", f: "Mechanical symptoms", b: "True catching or the knee giving way from the meniscus, not just pain, is a sign that the tear is unstable." },
      { icon: "users", t: "Young knee, sports tear", f: "Healthy meniscus", b: "In young people with a clear injury, tears in the outer zone are often repairable and are worth saving." },
      { icon: "ligament", t: "ACL torn too", f: "Combined injury", b: "When the ACL is reconstructed, a meniscus tear is usually repaired at the same operation, and heals better with the ACL rebuilt." },
      { icon: "clock", t: "Rehab has not helped", f: "After about 3 months", b: "For degenerative tears, a proper course of physiotherapy comes first. Surgery is considered only if real symptoms persist." },
      { icon: "scan", t: "MRI matches the symptoms", f: "Scan and story agree", b: "Meniscus tears are common on MRI in people without pain. Surgery is only considered when the tear explains your symptoms." },
    ],
    tests: [
      { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand examining the knee for joint-line tenderness", t: "Examination", d: "Joint-line tenderness and special tests point to the torn side." },
      { ph: "MRI showing a meniscus tear", t: "MRI scan", d: "Shows the tear's type, size and location." },
      { ph: "Standing X-ray to check for arthritis", t: "Standing X-ray", d: "Checks for arthritis, which changes the plan." },
    ],
  },
  op: {
    head: "Small cuts, *careful* stitches.",
    steps: [
      { t: "Anaesthesia", d: "A spinal or general anaesthetic, with local anaesthetic in the knee for comfort afterwards.", img: "Anaesthesia for knee arthroscopy" },
      { t: "Camera in", d: "A small camera goes in through a cut of about 1 cm. Fluid fills the joint so everything can be seen clearly.", img: "Arthroscope entering the knee" },
      { t: "Assess the tear", d: "The tear's type, size and blood supply zone are checked to confirm whether it can be repaired.", img: "Probe testing the meniscus tear" },
      { t: "Prepare the edges", d: "The torn edges are freshened with a small rasp to encourage healing.", img: "Rasp freshening the torn edges" },
      { t: "Stitch", d: "Special devices place stitches across the tear, from inside the joint or through small extra cuts, until it is firmly closed.", img: "Stitches placed across the meniscus" },
      { t: "Check and close", d: "The repair is tested as the knee moves. The cuts are closed with small stitches or strips and a brace may be fitted.", img: "Final repaired meniscus viewed through the camera" },
    ],
    end: "Meniscus repair usually takes **45 to 90 minutes**. Most people go home **the same day**.",
  },
  evidence: {
    head: "What trials *found*.", lede: "Research has changed how meniscus tears are treated, especially in older knees.",
    items: [
      { big: "Sham", unit: "surgery comparison", t: "FIDELITY trial", d: "In people with degenerative meniscus tears and no arthritis, trimming the meniscus was no better than placebo surgery for knee pain and function at one year.", src: "Sihvonen R et al. N Engl J Med, 2013" },
      { big: "Physio", unit: "worked as well", t: "ESCAPE trial", d: "For non-locking degenerative tears in people aged 45 to 70, physiotherapy was not inferior to arthroscopic trimming at two years. Some people in the physio group later chose surgery.", src: "van de Graaf VA et al. JAMA, 2018" },
      { big: "Save", unit: "the meniscus", t: "Repair over removal", d: "Long-term studies link removing meniscus tissue with a higher risk of arthritis, which is why repair is preferred for suitable tears in younger, active people.", src: "Systematic reviews of meniscal repair and meniscectomy" },
    ],
  },
  recovery: {
    head: "Protect the repair, then *build*.", lede: "Recovery depends on whether the meniscus was repaired or trimmed. This timeline is for a repair:",
    items: [
      { when: "Week 0 to 2", t: "Protect", d: "Crutches and often a brace. Bending may be limited to protect the stitches. Straightening the knee and thigh exercises start straight away.", img: "Patient using crutches with a knee brace" },
      { when: "Week 2 to 6", t: "Bend gradually", d: "Bending is increased step by step. Weight on the leg is built up as advised.", img: "Patient doing heel slides" },
      { when: "Week 6 to 12", t: "Walk and strengthen", d: "Crutches are dropped. Cycling, swimming and strengthening build the muscles. Deep squats wait.", img: "Patient swimming" },
      { when: "Month 3 to 4", t: "Running", d: "Straight-line jogging begins once strength and control allow.", img: "Patient jogging on grass" },
      { when: "Month 4 to 6", t: "Sport", d: "Cutting and pivoting sports return once the knee is strong and comfortable.", img: "Player returning to training" },
      { when: "Trim only", t: "Faster path", d: "After a trim, most walk normally within days and return to sport in about 4 to 8 weeks.", img: "Patient walking comfortably a week after a trim" },
    ],
  },
  risks: {
    head: "Risks, plainly *stated*.", lede: "Keyhole surgery on the meniscus is low-risk, but no operation is risk-free.",
    ph: "Dr. Anand showing a patient where the tear was on a knee model",
    items: [
      { t: "Repair does not heal", how: "Some repairs", d: "A minority of repairs fail and may need trimming later. Healing is better in younger people, outer-zone tears and with ACL reconstruction." },
      { t: "Stiffness", how: "Occasional", d: "Bending limits after repair can make the knee stiff for a while. Physiotherapy usually resolves it." },
      { t: "Nerve irritation", how: "Uncommon", d: "Small nerves near the stitch sites can cause numbness or tingling, which usually improves." },
      { t: "Infection", how: "Rare", d: "Under 1 in 100 after arthroscopy. It needs urgent treatment." },
      { t: "Blood clots", how: "Uncommon", d: "Moving the ankle, walking and, for some, blood thinners reduce the risk." },
      { t: "Arthritis later", how: "Linked to lost meniscus", d: "Removing meniscus tissue raises the long-term arthritis risk, which is why repair is preferred where possible." },
    ],
    urgent: "if the knee becomes hot, red and very painful, the wounds leak, you have a fever, the calf swells and hurts, or you feel short of breath.",
  },
  doctor: {
    head: "Saving tissue is a *skill*.", src: "ircad-faculty.webp", alt: "Dr. Sumit Anand teaching keyhole surgery as IRCAD faculty",
    text: "Meniscus repair takes careful judgement about which tears can heal and precise keyhole technique. Dr. Sumit Anand teaches arthroscopy as IRCAD faculty and trained at AIIMS, New Delhi, and in fellowships in the USA, Germany and Switzerland. He will tell you plainly when surgery is not needed.",
  },
  faqs: [
    { q: "Does every meniscus tear need surgery?", a: "No. Many tears, especially degenerative ones in people over 40, settle with physiotherapy and activity changes. Surgery is for tears that lock or catch the knee, sports tears in young knees that can be repaired, or tears that keep causing problems after proper rehab." },
    { q: "My MRI shows a tear but my knee hardly hurts. What should I do?", a: "Meniscus tears are very common on MRI in people over 40, including many without pain. If the knee is not locking or catching, physiotherapy and watching how it behaves is usually the right start." },
    { q: "Can a meniscus tear heal on its own?", a: "Small tears in the outer zone, which has a blood supply, can heal. Tears in the inner zone, or in a worn meniscus, usually do not heal but often stop causing symptoms." },
    { q: "Why is repair slower than trimming?", a: "Stitched tissue needs weeks to knit together, so bending and weight are limited at first. Trimming removes the torn piece, so there is nothing to protect, but the meniscus is permanently smaller." },
    { q: "What if my knee is locked?", a: "A knee that suddenly will not straighten after a twist may have a torn fragment caught in the joint. It should be seen promptly, as early surgery gives the strongest chance of repairing rather than removing the tear." },
    { q: "Will I get arthritis?", a: "Losing meniscus tissue raises the long-term risk of arthritis, especially on the outer side. Keeping as much meniscus as possible, staying strong and managing weight all help." },
    { q: "Can older people have a repair?", a: "Age alone does not rule out repair, but tears in older knees are more often degenerative and less likely to heal. Root tears in knees without arthritis can be repaired at older ages." },
    { q: "Is it covered by insurance?", a: "Most health insurance policies cover medically needed knee arthroscopy and meniscus repair. The hospital gives a written estimate after your consultation." },
  ],
  related: [
    { href: "/treatments/acl-reconstruction/", t: "ACL reconstruction", d: "Often done with meniscus repair.", icon: "ligament" },
    { href: "/treatments/arthroscopy/", t: "Knee arthroscopy", d: "What keyhole surgery can and cannot fix.", icon: "scope" },
    { href: "/treatments/sports-medicine/", t: "Sports injury care", d: "Rehab, prevention and return to sport.", icon: "sport" },
  ],
  cta: { head: "Knee catching or *locking*?", lede: "Bring your MRI if you have one. You will know whether your tear needs rehab, repair or nothing at all.", topic: "a meniscus tear" },
};
export default d;
