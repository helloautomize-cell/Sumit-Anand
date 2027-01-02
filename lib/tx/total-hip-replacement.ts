import type { Tx } from "./types";

const d: Tx = {
  slug: "total-hip-replacement", title: "Total hip replacement", body: "Hip",
  alt: ["Total hip arthroplasty", "Hip joint replacement"],
  metaTitle: "Total Hip Replacement in Gurugram | Dr. Sumit Anand",
  metaDesc: "Total hip replacement in Gurugram by Dr. Sumit Anand, including the direct anterior approach: who it is for, parts of the new hip, recovery and risks.",
  parent: { href: "/hip/", t: "Hip care" }, reviewed: "2026-12-03",
  hero: {
    variant: "mosaic", lines: ["Total hip", "*replacement*", "in Gurugram"], eyebrow: "Dr. Sumit Anand, Miracle Apollo Spectra",
    lede: "A total hip replacement replaces the worn ball and socket of the hip with smooth new surfaces. It is one of the most reliable operations in medicine for relieving hip pain from arthritis or avascular necrosis. Most people walk within a few hours to a day.",
    pics: [
      { src: "hip-replacement-operating-theatre.webp", alt: "Dr. Sumit Anand during a hip replacement operation", cap: "Hip replacement in theatre" },
      { ph: "Patient putting on socks easily, three months after a hip replacement" },
      { ph: "X-ray of a total hip replacement" },
    ],
    kept: { t: "What a new hip gives back", items: ["Relief from groin and thigh pain", "Sleep without hip pain", "Putting on socks and shoes", "Walking without a limp"] },
    stat: { n: 58, suffix: "%", t: "of hip replacements still in place after 25 years, in pooled registry data" },
  },
  ribbon: ["Walking within a day", "Home in 3 to 4 days", "About 1 to 1.5 hours in theatre", "Direct anterior approach available", "Ball, liner, cup and stem", "Cemented or uncemented", "Called the operation of the century"],
  order: ["what", "front", "explore", "fit", "vs", "recovery", "op", "evidence", "risks", "doctor"],
  what: {
    head: "Replacing a worn ball and *socket*.",
    paras: [
      "The hip is a ball and socket joint. The ball, at the top of the thigh bone, moves inside a cup-shaped socket in the pelvis. Both are lined with smooth cartilage. Arthritis can wear the cartilage away, or the ball can collapse from avascular necrosis. Bone then rubs on bone, and the hip becomes painful and stiff.",
      "In a total hip replacement, the worn socket is shaped and lined with a metal cup and a smooth liner. A new head on a stem replaces the worn ball. The stem fits inside the thigh bone. The new parts are sized to fit your body. This restores the leg lengths and the hip's balance as closely as possible.",
      "A total hip replacement is offered when hip pain keeps limiting walking, sleep and daily tasks. Exercises, weight care, a walking stick and medicines have been tried first. It is not a race: it is done when the hip is holding back the life you want to lead.",
    ],
  },
  front: {
    label: "Direct anterior approach",
    head: "Hip replacement from the *front*.",
    paras: [
      "Dr. Sumit Anand performs direct anterior hip replacement himself. In this approach, the surgeon reaches the hip through a cut at the front of the thigh. He works through a natural gap between the muscles and moves them aside instead of cutting across them. You lie on your back.",
      "Many patients now ask for it by name. It suits many hips, though not all of them. He decides with you after examining the hip and studying the X-rays.",
    ],
    points: [
      { t: "What it can offer", icon: "spark", items: ["Easier walking in the first weeks, in pooled trials", "Less pain in the first days, in some studies", "Fewer movement limits early on, for many patients", "Leg length that can be checked directly, with you lying flat"] },
      { t: "What to weigh", icon: "scan", items: ["The operation usually takes longer", "A numb patch on the outer thigh is more common", "The early lead narrows over weeks to months", "Long-term results are similar to other approaches"] },
      { t: "When another route may be safer", icon: "route", items: ["Very soft or fragile bone", "Metalwork or scars from earlier hip surgery", "Unusual hip shape since childhood", "A deep skin fold over the front of the hip"] },
    ],
  },
  explore: {
    label: "Parts of a new hip", head: "Four parts, one *smooth* joint.", lede: "A total hip replacement is made of four parts that work together. Tap each to see what it does.",
    caption: "Parts of a total hip replacement",
    items: [
      { id: "cup", t: "Cup", tech: "Acetabular shell", share: "Fits into the pelvis", d: "A metal hemisphere pressed or cemented into the reshaped socket of the pelvis. Most have a rough coated surface that bone grows into, and some take screws for extra hold.", img: "Metal cup implant with a porous coating" },
      { id: "liner", t: "Liner", tech: "Bearing surface", share: "Clips inside the cup", d: "A smooth liner, usually of highly cross-linked polyethylene or ceramic, sits inside the cup. Modern liners wear far more slowly than older plastics, which helps the hip last.", img: "Polyethylene liner beside a ceramic liner" },
      { id: "head", t: "Head", tech: "Femoral head", share: "The new ball", d: "A polished ball of ceramic or metal that moves inside the liner. A larger head can make the hip more stable and less likely to dislocate.", img: "Ceramic femoral head" },
      { id: "stem", t: "Stem", tech: "Femoral stem", share: "Fits inside the thigh bone", d: "A tapered metal stem that fits into the hollow centre of the thigh bone and carries the head. It is held either by bone growing onto it or by bone cement.", img: "Femoral stem implant" },
    ],
  },
  fit: {
    label: "Is it right for me?", head: "Six signs a hip may be *ready*.", lede: "Age alone does not decide it. These are the signs that a total hip replacement is worth discussing.",
    wa: "whether I need a total hip replacement",
    items: [
      { icon: "pin", t: "Groin or thigh pain", f: "Pain from the joint", b: "Hip arthritis is felt mainly in the groin and the front of the thigh, sometimes down to the knee. Pain in the buttock alone often comes from the back." },
      { icon: "clock", t: "Night pain", f: "Pain that wakes you", b: "Pain at rest and at night, as well as with walking, is a sign that the joint is badly worn." },
      { icon: "hand", t: "Socks and shoes", f: "Daily tasks are hard", b: "Difficulty putting on socks, cutting toenails or getting in and out of a car shows how stiff the hip has become." },
      { icon: "scan", t: "X-ray changes", f: "Bone on bone", b: "Standing X-rays of the pelvis show the narrowed or lost joint space, bone spurs, or collapse of the ball in avascular necrosis." },
      { icon: "route", t: "Other steps have not helped", f: "Exercises, stick, medicines", b: "Strengthening, weight loss, a stick in the opposite hand and pain relief have been tried and the hip still limits your life." },
      { icon: "blood", t: "Fit for surgery", f: "Health checked", b: "Heart, lungs, diabetes and blood pressure are checked and brought under control before surgery. This keeps the operation as safe as possible." },
    ],
    tests: [
      { src: "tashkent-opd-xray-consultation.webp", alt: "Dr. Sumit Anand explaining an X-ray to a patient", t: "Pelvis X-ray", d: "Both hips on one film, to compare and to plan the size of the new parts." },
      { ph: "Examination of hip rotation with the patient lying down", t: "Examination", d: "How the hip moves, leg lengths, the way you walk, and the back." },
      { ph: "Digital templating of hip implants on an X-ray", t: "Planning", d: "Implant sizes and leg length are planned on the X-ray before surgery." },
    ],
  },
  vs: {
    label: "How the parts are fixed", head: "Cemented or *uncemented*?", lede: "Both are proven. The choice depends mainly on your bone quality and age.",
    a: "Uncemented", b: "Cemented", pics: ["Uncemented stem with a coated surface that bone grows onto", "Cemented stem held with bone cement inside the thigh bone"], at: ["52% 50%", "100% 50%"],
    rows: [
      { k: "How it holds", a: "Bone grows onto the coating", b: "Bone cement grips at once", av: 70, bv: 85 },
      { k: "Usually chosen for", a: "Good, strong bone", b: "Softer bone, older adults", av: 70, bv: 70 },
      { k: "Fracture risk during surgery", a: "Slightly higher in soft bone", b: "Lower in soft bone", av: 55, bv: 30 },
      { k: "Full weight on the leg", a: "Usually straight away", b: "Straight away", av: 90, bv: 95 },
      { k: "Long-term results", a: "Excellent in good bone", b: "Excellent, longest record", av: 88, bv: 90 },
    ],
  },
  recovery: {
    head: "Walking *within a day*, freely in weeks.", lede: "Hip replacement recovery is usually quicker than people expect. A typical timeline:",
    items: [
      { when: "Day 0 to 1", t: "First steps", d: "Most people walk with a walker within a few hours or by the next morning. The physiotherapist shows you how to get in and out of bed safely, and stair practice starts around day 2.", img: "Patient taking first steps with a walker" },
      { when: "Day 3 to 4", t: "Home", d: "You go home once you walk safely, manage stairs and can use the toilet and dress with any aids you need.", img: "Patient climbing stairs with crutches" },
      { when: "Day 12 to 15", t: "First review", d: "The wound is checked, stitches or clips are removed if needed, and your walking is reviewed.", img: "Wound check in clinic" },
      { when: "Weeks 4 to 6", t: "Walking without support", d: "Most people walk without a stick at around six weeks. Hip precautions, such as avoiding deep bending, are usually relaxed around this time.", img: "Patient walking outdoors without support" },
      { when: "Weeks 6 to 8", t: "Driving and travel", d: "Driving usually restarts around six weeks, once you can brake firmly. Ask before long flights.", img: "Patient getting into a car safely" },
      { when: "Month 3 to 12", t: "Back to life", d: "Walking, swimming, cycling, golf and dancing are realistic. The hip keeps improving for up to a year.", img: "Patient swimming" },
    ],
  },
  op: {
    head: "A new hip in about *an hour*.",
    steps: [
      { t: "Anaesthesia", d: "Usually a spinal anaesthetic with sedation if you wish. Antibiotics are given and a medicine to reduce bleeding.", img: "Anaesthetist preparing the spinal injection" },
      { t: "The approach", d: "The route is chosen for your hip. In the direct anterior approach you lie on your back and the cut is at the front of the thigh. In the other approaches, you lie on your side. The cut is about 10 to 15 cm, on the side or back of the hip.", img: "Patient positioned on the side for hip surgery" },
      { t: "Removing the worn ball", d: "The hip is gently moved out of its socket and the worn ball is removed at a planned level on the thigh bone.", img: "Removed femoral head showing worn cartilage" },
      { t: "Preparing the socket", d: "The socket is shaped with round reamers until healthy bone is reached, and the new cup and liner are fitted.", img: "Reamer shaping the hip socket" },
      { t: "Preparing the thigh bone", d: "The thigh bone is shaped with rasps to take the stem. A trial head is fitted. The surgeon checks the leg length and that the hip is firm.", img: "Trial stem and head in place" },
      { t: "Final implants", d: "The final stem and head go in, and the hip is put back in its socket. The muscles and skin are closed in layers.", img: "Final hip implant before closure" },
    ],
    end: "Most total hip replacements take about **1 to 1.5 hours**. You are usually on your feet within **24 hours**.",
  },
  evidence: {
    head: "One of the most *reliable* operations.", lede: "Total hip replacement has decades of data behind it. These are the headline findings.",
    items: [
      { big: "Century", unit: "operation of the century", t: "A landmark review", d: "A widely cited review in The Lancet called total hip replacement the operation of the century. The reason was how reliably it relieves pain and restores movement across age groups.", src: "Learmonth ID et al. The Lancet, 2007" },
      { big: "58%", count: 58, unit: "in place at 25 years", t: "How long hips last", d: "Pooling national registry data, about 58 in 100 hip replacements were still in place 25 years after surgery. Many were older designs: a 2026 analysis of modern hips found 93.6 in 100 in place at 20 years.", src: "Evans JT et al. The Lancet, 2019" },
      { big: "Wear", unit: "much lower today", t: "Modern bearings", d: "Highly cross-linked polyethylene (a tougher plastic) and ceramic heads wear far more slowly than older plastics. Registry data show fewer redo operations for wear with these bearings.", src: "Pentland V et al. The Lancet, 2026" },
    ],
  },
  risks: {
    head: "Risks to *know* before deciding.", lede: "Serious complications are uncommon, but every operation carries risk. He explains each one in clinic.",
    ph: "Dr. Anand explaining hip precautions to a patient",
    items: [
      { t: "Dislocation", how: "About 1 to 2 in 100", d: "The new ball can slip out of the socket, most often in the first weeks. It is usually put back without surgery. Following the movement advice helps prevent it." },
      { t: "Leg length difference", how: "Occasional", d: "The leg can feel slightly longer or shorter. Careful planning keeps differences small, and most are not noticed after a few months." },
      { t: "Infection", how: "About 1 in 100", d: "Antibiotics and sterile routines keep this low. A deep infection may need further surgery." },
      { t: "Blood clots", how: "Uncommon", d: "Walking early, mechanical calf pumps and aspirin for a few weeks reduce the risk. If your own risk is higher, a different blood thinner may be chosen." },
      { t: "Fracture around the implant", how: "Uncommon", d: "The thigh bone can crack during surgery or after a fall years later. Most are fixed when found." },
      { t: "Nerve injury", how: "Rare", d: "The sciatic nerve runs behind the hip. Injury is rare and often recovers over months." },
    ],
    urgent: "if the hip suddenly gives way with severe pain or the leg looks shorter and turned, the wound leaks, you have a fever, the calf swells, or you feel short of breath.",
  },
  doctor: {
    head: "Hips, from first visit to *follow-up*.", src: "dresden-morning-conference.webp", alt: "Dr. Sumit Anand at the morning conference during his fellowship in Dresden, Germany",
    text: "Dr. Sumit Anand trained in hip and knee replacement for three years at AIIMS, New Delhi. He then did fellowships at Englewood in the USA, Carl Gustav Carus in Dresden and Schulthess Klinik in Zurich. He offers the direct anterior approach where it suits the hip. He plans each operation on your X-rays, operates himself and sees you through recovery.",
  },
  faqs: [
    { q: "Am I too young for a hip replacement?", a: "There is no fixed age. Younger people do have a higher chance of needing a redo in their lifetime, because they live longer and are more active. Modern bearings last well. If the hip is badly damaged and limiting your life, age alone is not a reason to wait." },
    { q: "How long does a hip replacement last?", a: "Most last many years. Pooled registry data show about 58 in 100 still in place at 25 years. At 15 years, the share is much higher. Wear and loosening are the main reasons for a redo, and both can usually be treated." },
    { q: "Will I be able to sit cross-legged or on the floor?", a: "Deep bending and sitting cross-legged put the hip in positions where dislocation is more likely, especially early on. Many people can sit on the floor later with care. Dr. Anand advises you on which positions are safe for your hip." },
    { q: "What are hip precautions?", a: "For the first six weeks or so, avoid bending the hip past 90 degrees, crossing your legs and very low seats. This depends on the approach used. A raised toilet seat and a long-handled shoe horn make this easier." },
    { q: "Will my legs be the same length?", a: "The aim is equal leg lengths and a firm hip, planned on the X-ray before surgery. Small differences can happen and usually are not noticed. Occasionally a shoe raise is used." },
    { q: "Can both hips be replaced?", a: "Yes. Both hips can be replaced at the same operation or a few weeks to months apart. The choice depends on your health and how much help you have at home." },
    { q: "Does Dr. Anand do the direct anterior approach?", a: "Yes, he performs it himself. The direct anterior approach reaches the hip from the front, between muscles. Early recovery is often a little faster, with a higher chance of numbness over the outer thigh. Long-term results are similar between approaches, so he explains which one he advises for your hip and why." },
    { q: "What does it cost, and does insurance cover it?", a: "The cost depends on the implant type, the room category and your insurance. Most health insurance policies cover medically needed hip replacement. The hospital gives a written estimate after your consultation." },
  ],
  related: [
    { href: "/treatments/partial-hip-replacement/", t: "Partial hip replacement", d: "For a broken hip in an older adult.", icon: "hip" },
    { href: "/treatments/revision-hip-replacement/", t: "Revision hip replacement", d: "When an earlier hip replacement fails.", icon: "revision" },
    { href: "/hip/", t: "Hip care overview", d: "Every hip treatment, in the order they are tried.", icon: "route" },
  ],
  cta: { head: "Ready to talk about your *hip*?", lede: "Bring your pelvis X-ray and your questions. You leave knowing whether a hip replacement makes sense now, later or not at all.", topic: "total hip replacement" },
};
export default d;
