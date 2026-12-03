import type { Tx } from "./types";

const d: Tx = {
  slug: "navigation-knee-replacement", title: "Navigation-assisted knee replacement", body: "Knee",
  alt: ["Computer-navigated total knee replacement", "Computer-assisted knee arthroplasty"],
  metaTitle: "Navigation-Assisted Knee Replacement in Gurugram | Dr. Sumit Anand",
  metaDesc: "Computer navigation in knee replacement explained: what it measures, who benefits, the operation, recovery and what the research shows. Dr. Sumit Anand, Apollo Spectra, Sector 82, Gurugram.",
  parent: { href: "/knee/", t: "Knee care" }, reviewed: "2026-12-03",
  hero: {
    variant: "split", lines: ["Alignment, measured", "to the *degree*."], eyebrow: "Navigation-assisted knee replacement",
    lede: "In a navigation-assisted knee replacement, a computer tracks your leg during surgery and shows its alignment live on a screen, to within about a degree. It helps the surgeon line up the new knee with the hip and ankle, and balance the ligaments, especially in knees that are badly bowed, knock-kneed or changed by an old injury.",
    pics: [
      { src: "knee-replacement-surgery-team.webp", alt: "Dr. Sumit Anand and his team during a knee replacement", cap: "Theatre, Apollo Spectra" },
      { ph: "Navigation screen showing the leg's alignment in degrees" },
    ],
    kept: { t: "What navigation adds", items: ["Live alignment of hip, knee and ankle", "Gap and ligament balance in numbers", "A record of every cut, saved", "Help with deformed or post-fracture knees"] },
    stat: { n: 3, suffix: "°", t: "or less: the alignment window most surgeons aim for" },
  },
  ribbon: ["Infrared camera tracks the leg", "Readings to about 1 degree", "Same implant as a standard total knee", "Adds roughly 15 to 20 minutes", "No CT scan needed for most systems", "Walking the next day"],
  order: ["what", "vs", "explore", "fit", "op", "evidence", "recovery", "risks", "doctor"],
  what: {
    head: "The same new knee, placed with a *second check*.",
    paras: [
      "A navigation-assisted knee replacement is a total knee replacement in which a computer guides the bone cuts. Small markers are fixed to the thigh bone and shin bone, and an infrared camera follows them. By moving your leg and touching key points on the bone, the surgeon builds a live model of your leg on the screen.",
      "That model shows the line from the centre of the hip through the knee to the ankle. Before each cut, the screen shows exactly where the cut will sit and how it will change that line. After the trial parts go in, it shows how evenly the knee opens and closes as it bends, so the ligaments can be balanced in numbers rather than by feel alone.",
      "The implant, the cut on the skin and the recovery are the same as for a standard total knee. Navigation is a measuring tool, not a robot: the surgeon still makes every cut. It is most useful where the usual guides are least reliable, such as a severely bowed knee, a thigh bone bent by an old fracture, or metal already inside the bone.",
    ],
  },
  vs: {
    label: "Standard or navigated", head: "Two ways to line up the *same* knee.", lede: "Both use the same implant and the same operation. The difference is how the alignment is measured.",
    a: "Standard guides", b: "Navigation", pics: ["Rod placed inside the thigh bone to set the cut", "Surgeon checking the navigation screen before a cut"],
    rows: [
      { k: "How alignment is set", a: "Rods and jigs, checked by eye", b: "Measured live on screen", av: 60, bv: 95 },
      { k: "Typical precision", a: "Most knees within 3 degrees", b: "More knees within 3 degrees", av: 70, bv: 90 },
      { k: "Ligament balance", a: "Judged by feel", b: "Measured in millimetres", av: 60, bv: 92 },
      { k: "Extra time in theatre", a: "None", b: "About 15 to 20 minutes", av: 30, bv: 55 },
      { k: "Rod inside the thigh bone", a: "Usually needed", b: "Not needed", av: 70, bv: 20 },
    ],
  },
  explore: {
    label: "What the computer measures", head: "Three numbers that *matter*.", lede: "Navigation turns three things that used to be judged by eye into measurements. Tap each one.",
    caption: "Navigation screen readings",
    items: [
      { id: "axis", t: "Leg alignment", tech: "Mechanical axis", share: "The main reading", d: "A straight line from the centre of the hip to the centre of the ankle should pass through the middle of the knee. Navigation shows how far the leg is bowed or knock-kneed before surgery, and the angle after each cut, so the new knee sits on that line.", img: "Screen: leg bowed 12 degrees before, 0 degrees after" },
      { id: "gaps", t: "Gap balance", tech: "Flexion and extension gaps", share: "Checked with the trial parts in", d: "The space between the bones should be similar when the knee is straight and when it is bent, and similar on the inner and outer sides. The screen shows these gaps in millimetres, which guides any release of tight ligaments.", img: "Screen: inner and outer gaps in millimetres at 0 and 90 degrees" },
      { id: "rot", t: "Rotation", tech: "Femoral component rotation", share: "Affects the kneecap", d: "The thigh part of the implant must face the right way so the kneecap tracks smoothly in its groove. Navigation references landmarks on the bone to set this rotation, which matters for comfort on stairs and when rising from a chair.", img: "Screen: rotation of the thigh component against bone landmarks" },
    ],
  },
  fit: {
    label: "Who benefits most", head: "Knees where navigation *earns* its time.", lede: "Navigation can be used for any total knee. It adds the most where standard guides are least reliable.",
    wa: "whether navigation-assisted knee replacement suits my knee",
    items: [
      { icon: "route", t: "Severe bowing or knock knees", f: "Large deformity", b: "The bigger the deformity, the harder it is to judge the correction by eye. Navigation shows the angle at every step, so the correction can be made gradually and checked." },
      { icon: "bone", t: "An old fracture", f: "Bent or healed thigh bone", b: "A thigh bone that healed with a bend makes the usual rod inside the bone unreliable or impossible. Navigation does not need that rod." },
      { icon: "flask", t: "Metal already in the bone", f: "Plates, nails or screws", b: "Previous fixation can block the standard guides. Navigation can work around it, sometimes avoiding a separate operation to remove old metal." },
      { icon: "hand", t: "Loose or tight ligaments", f: "An unstable feeling knee", b: "Where the ligaments are stretched on one side and tight on the other, gap measurements help balance them precisely." },
      { icon: "blood", t: "Higher risk from rods", f: "Heart or lung concerns", b: "Avoiding the rod inside the thigh bone may lower the amount of fat that enters the bloodstream during surgery, which some surgeons prefer in frail patients." },
      { icon: "knee", t: "Arthritis that needs a total knee", f: "Wear across the knee", b: "Navigation is used with a total knee replacement, so the basic requirement is the same: arthritis that has not settled with exercises, medicines and other steps." },
    ],
    tests: [
      { src: "schulthess-long-leg-xray.webp", alt: "Standing long-leg X-ray showing the alignment of the whole leg", t: "Long-leg X-ray", d: "The whole leg on one film, hip to ankle, to measure the deformity." },
      { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand examining a patient's knee", t: "Examination", d: "Which ligaments are tight, which are loose, and how far the bow corrects." },
      { ph: "Old fracture plate on the thigh bone seen on X-ray", t: "Previous surgery", d: "Plates, nails or a healed bend that change the plan." },
    ],
  },
  op: {
    head: "Measure, cut, *check*, repeat.",
    steps: [
      { t: "Anaesthesia", d: "Usually a spinal injection so you are numb from the waist down, with sedation if you wish, and a nerve block for pain relief after surgery.", img: "Anaesthetist preparing the spinal injection" },
      { t: "Markers on the bone", d: "Two small pins in the thigh bone and two in the shin bone hold the tracking markers. They go in through the main cut or through tiny separate cuts.", img: "Reflective tracking markers fixed to the thigh and shin bones" },
      { t: "Building the model", d: "The hip is gently rotated to find its centre, the ankle points are touched, and key landmarks on the knee are mapped. The screen now shows your leg's alignment.", img: "Probe touching landmarks on the knee joint" },
      { t: "Guided cuts", d: "Each cutting block is positioned while watching the screen, and checked again after the cut. Thin layers of worn bone are removed from the thigh and shin bones.", img: "Cutting block positioned using live screen readings" },
      { t: "Trial and balance", d: "Trial parts go in. The knee is bent and straightened while the screen records alignment and gaps. Tight ligaments are released step by step until the knee is balanced.", img: "Knee bent through its range with gap readings on screen" },
      { t: "Final implants", d: "The final metal parts are fixed with bone cement, the plastic insert is placed, a final reading is saved, and the markers are removed before closing.", img: "Final knee implant with alignment reading saved" },
    ],
    end: "Navigation usually adds about **15 to 20 minutes** to a knee replacement. The total time in theatre is typically **1.5 to 2 hours**.",
  },
  evidence: {
    head: "What navigation does, and does *not*, change.", lede: "Navigation reliably improves alignment. Whether that turns into a longer-lasting knee for everyone is still debated. Here is the balance of the evidence.",
    items: [
      { big: "Fewer", unit: "alignment outliers", t: "Randomised trials and reviews", d: "Across many trials, navigated knees are less often placed more than 3 degrees off the planned alignment than knees placed with standard guides. That is the most consistent finding about navigation.", src: "Systematic reviews of randomised trials, 2007 to 2020" },
      { big: "Under 65", unit: "lower redo rate", t: "Australian joint registry", d: "In the Australian national registry, people under 65 who had a navigated knee replacement had a lower rate of revision for loosening than those who had a standard knee. The difference was not seen in older patients.", src: "de Steiger RN et al. J Bone Joint Surg Am, 2015" },
      { big: "Similar", unit: "day-to-day function", t: "Patient-reported scores", d: "In most trials, pain and function scores in the first years are similar with or without navigation. Its value lies in precision and in difficult knees, rather than in a quicker recovery.", src: "Meta-analyses of patient-reported outcomes" },
    ],
  },
  recovery: {
    head: "Recovery is the same as a *total knee*.", lede: "Navigation changes how the knee is placed, not how you heal. A typical timeline:",
    items: [
      { when: "Day 0 to 1", t: "Standing", d: "Most people stand and take their first steps with a walker on the day of surgery or the next morning, helped by the physiotherapist. Ankle pumps start straight away.", img: "Patient standing with a walker on day one" },
      { when: "Day 3 to 4", t: "Home", d: "You go home once you walk safely with a walker, manage stairs with help and bend the knee to around 90 degrees. Pain is controlled with tablets and ice.", img: "Patient practising stairs with the physiotherapist" },
      { when: "Day 12 to 15", t: "First review", d: "Stitches or clips come out if needed and the bend is checked. Many people move from a walker to a stick around this time.", img: "Wound check in clinic" },
      { when: "Weeks 4 to 6", t: "Walking with less support", d: "Most people walk without support at around six weeks. Driving usually restarts at about six weeks, once you can brake firmly and are off strong pain medicines.", img: "Patient walking outdoors with a stick" },
      { when: "Month 3", t: "Daily life", d: "Walking, stairs and most daily tasks are comfortable. Swelling and warmth around the knee settle gradually and can take several months.", img: "Patient climbing stairs at home" },
      { when: "Month 6 to 12", t: "Settled", d: "The knee keeps improving for up to a year. Walking, cycling, swimming, golf and travel are realistic goals.", img: "Patient cycling outdoors" },
    ],
  },
  risks: {
    head: "Risks, including the ones navigation *adds*.", lede: "The risks are those of a total knee replacement, plus a few small ones from the tracking pins. He explains each before you decide.",
    ph: "Dr. Anand explaining the plan on a knee model",
    items: [
      { t: "Infection", how: "About 1 in 100", d: "Antibiotics at surgery and strict theatre routines keep this low. A deep infection usually needs further surgery." },
      { t: "Blood clots", how: "Uncommon", d: "Early walking, ankle exercises, stockings and blood-thinning medicine for a few weeks reduce the risk." },
      { t: "Stiffness or ongoing pain", how: "Occasional", d: "Some knees stay stiff or ache. Physiotherapy helps most, and a few need a further procedure." },
      { t: "Pin site problems", how: "Rare", d: "The small pins that hold the markers can rarely cause a pin-site infection or, very rarely, a fracture through the pin hole." },
      { t: "Loosening over time", how: "Uncommon in the first 10 years", d: "Implants can loosen or wear over many years. Good alignment is one of the things that helps them last." },
      { t: "Nerve or blood vessel injury", how: "Rare", d: "Injury to a nerve or blood vessel around the knee is rare and is treated if it happens." },
    ],
    urgent: "if the knee becomes hot, red and more painful, the wound or a pin site leaks, you have a fever, the calf swells and hurts, or you feel short of breath.",
  },
  doctor: {
    head: "A measuring tool needs a *trained* eye.", src: "englewood-knee-replacement-theatre.webp", alt: "Dr. Sumit Anand in theatre during his knee replacement fellowship in Englewood, USA",
    text: "Navigation gives numbers; deciding what to do with them is the surgeon's job. Dr. Sumit Anand trained in hip and knee replacement at AIIMS, New Delhi, and in fellowships at Englewood in the USA, Carl Gustav Carus in Dresden and Schulthess Klinik in Zurich, where complex and deformed knees are routine work.",
  },
  faqs: [
    { q: "Is navigation the same as robotic knee replacement?", a: "No. Navigation measures and displays the alignment, and the surgeon makes every cut by hand using that information. Robotic systems add a powered arm or tool that limits where the saw can cut. Both aim for precise placement; neither replaces the surgeon's judgement." },
    { q: "Does a navigated knee last longer?", a: "Navigation reduces the number of knees placed outside the target alignment. The Australian registry found a lower revision rate for loosening in people under 65 with navigated knees. For older patients, and for day-to-day function, most studies show similar results with or without navigation." },
    { q: "Do I need a CT scan before surgery?", a: "Most navigation systems are image-free: they build the model during surgery from points the surgeon touches on the bone. You need standing X-rays, often including a long-leg X-ray. A CT scan is only needed for some systems or unusual deformities." },
    { q: "Does navigation make the operation longer?", a: "Yes, usually by about 15 to 20 minutes for setting up the markers and building the model. The anaesthesia and the cut on the skin are otherwise the same as a standard total knee replacement." },
    { q: "Will I have extra scars from the pins?", a: "Sometimes. The pins can often go in through the main cut. If not, there are one or two tiny cuts on the thigh or shin, each a few millimetres long, which usually heal to small marks." },
    { q: "Is recovery faster with navigation?", a: "Not noticeably. Recovery depends on the operation, your health and physiotherapy, all of which are the same as a standard total knee. Most people walk the next day, go home in three to four days and walk without support by about six weeks." },
    { q: "Can both knees be done with navigation?", a: "Yes. Both knees can be replaced on the same day or a few weeks apart, with or without navigation. The choice depends on your heart and lung health, your blood count and how much help you have at home." },
    { q: "Does navigation cost more?", a: "There is usually an extra charge for the navigation equipment and markers. The hospital gives a written estimate after your consultation, and most insurance policies cover medically needed knee replacement." },
  ],
  related: [
    { href: "/treatments/total-knee-replacement/", t: "Total knee replacement", d: "The operation navigation is used with.", icon: "knee" },
    { href: "/treatments/partial-knee-replacement/", t: "Partial knee replacement", d: "When only one side of the knee is worn.", icon: "knee" },
    { href: "/treatments/revision-knee-replacement/", t: "Revision knee replacement", d: "When an earlier knee replacement fails.", icon: "revision" },
  ],
  cta: { head: "Is your knee one that *needs* navigation?", lede: "Bring your X-rays, including a long-leg film if you have one. You will know whether navigation adds anything for your knee, and why.", topic: "navigation-assisted knee replacement" },
};
export default d;
