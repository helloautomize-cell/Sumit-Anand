import type { Tx } from "./types";

const d: Tx = {
  slug: "navigation-knee-replacement", title: "Robot/navigation knee replacement", body: "Knee",
  alt: ["Robot/navigation total knee replacement", "Computer-assisted knee arthroplasty"],
  metaTitle: "Robot/Navigation Knee Replacement | Dr. Sumit Anand",
  metaDesc: "Robot/navigation knee replacement in Gurugram by Dr. Sumit Anand: what the system measures, who it helps most, the operation, recovery and risks.",
  parent: { href: "/knee/", t: "Knee care" }, reviewed: "2026-12-03",
  hero: {
    variant: "split", lines: ["Robot/navigation", "knee *replacement*"], eyebrow: "Dr. Sumit Anand, Miracle Apollo Spectra",
    lede: "In a robot/navigation knee replacement, a robotic and computer-navigation system tracks your leg during surgery. It shows the alignment live on a screen, to within about a degree. It helps the surgeon line up the new knee with the hip and ankle, and balance the ligaments. This matters most in knees that are badly bowed, knock-kneed or changed by an old injury.",
    pics: [
      { src: "knee-replacement-surgery-team.webp", alt: "Dr. Sumit Anand and his team during a knee replacement", cap: "Theatre, Miracle Apollo Spectra, Gurugram" },
      { ph: "Robot/navigation screen showing the leg's alignment in degrees" },
    ],
    kept: { t: "What robot/navigation adds", items: ["Live alignment of hip, knee and ankle", "Gap and ligament balance in numbers", "A record of every cut, saved", "Help with deformed or post-fracture knees"] },
    stat: { n: 3, suffix: "°", t: "or less: the alignment window most surgeons aim for" },
  },
  ribbon: ["Infrared camera tracks the leg", "Readings to about 1 degree", "Same implant as a standard total knee", "Adds roughly 15 to 20 minutes", "Usually no CT scan needed", "Walking within a day"],
  order: ["what", "vs", "case", "explore", "fit", "op", "evidence", "recovery", "risks", "doctor"],
  what: {
    head: "The same new knee, placed with a *second check*.",
    paras: [
      "A robot/navigation knee replacement is a total knee replacement in which a robotic and computer-navigation system guides the bone cuts. Small markers are fixed to the thigh bone and shin bone, and an infrared camera follows them. By moving your leg and touching key points on the bone, the surgeon builds a live model of your leg on the screen.",
      "That model shows the line from the centre of the hip through the knee to the ankle. Before each cut, the screen shows exactly where the cut will sit and how it will change that line. After the trial parts go in, it shows how evenly the knee opens and closes as it bends. The ligaments can then be balanced in numbers rather than by feel alone.",
      "The implant, the cut on the skin and the recovery are the same as for a standard total knee. The system measures and guides with great precision, while the surgeon stays in control of every step. It is most useful where the usual guides are least reliable. Examples are a severely bowed knee, a thigh bone bent by an old fracture, or metal already inside the bone.",
    ],
  },
  vs: {
    label: "Standard or robot/navigation", head: "Two ways to line up the *same* knee.", lede: "Both use the same implant and the same operation. The difference is how the alignment is measured.",
    a: "Standard guides", b: "Robot/navigation", pics: ["Rod placed inside the thigh bone to set the cut", "Surgeon checking the robot/navigation screen before a cut"], at: ["50% 50%", "42% 50%"],
    rows: [
      { k: "How alignment is set", a: "Rods and jigs, checked by eye", b: "Measured live on screen", av: 60, bv: 95 },
      { k: "Typical precision", a: "Most knees within 3 degrees", b: "More knees within 3 degrees", av: 70, bv: 90 },
      { k: "Ligament balance", a: "Judged by feel", b: "Measured in millimetres", av: 60, bv: 92 },
      { k: "Extra time in theatre", a: "None", b: "About 15 to 20 minutes", av: 30, bv: 55 },
      { k: "Rod inside the thigh bone", a: "Usually needed", b: "Not needed", av: 70, bv: 20 },
    ],
  },
  explore: {
    label: "What the computer measures", head: "Three numbers that *matter*.", lede: "Robot/navigation turns three things that used to be judged by eye into measurements. Tap each one.",
    caption: "Robot/navigation screen readings",
    items: [
      { id: "axis", t: "Leg alignment", tech: "Mechanical axis", share: "The main reading", d: "A straight line from the centre of the hip to the centre of the ankle should pass through the middle of the knee. Robot/navigation shows how far the leg is bowed or knock-kneed before surgery. It also shows the angle after each cut, so the new knee sits on that line.", img: "Screen: leg bowed 12 degrees before, 0 degrees after" },
      { id: "gaps", t: "Gap balance", tech: "Flexion and extension gaps", share: "Checked with the trial parts in", d: "The space between the bones should be similar when the knee is straight and when it is bent. It should also be similar on the inner and outer sides. The screen shows these gaps in millimetres, which guides any release of tight ligaments.", img: "Screen: inner and outer gaps in millimetres at 0 and 90 degrees" },
      { id: "rot", t: "Rotation", tech: "Femoral component rotation", share: "Affects the kneecap", d: "The thigh part of the implant must face the right way so the kneecap tracks smoothly in its groove. Robot/navigation uses fixed points on the bone to set this rotation. It matters for comfort on stairs and when you rise from a chair.", img: "Screen: rotation of the thigh component against bone landmarks" },
    ],
  },
  case: {
    label: "A complex case", head: "Where robot/navigation *proves* its worth.",
    lede: "Both knees of this patient were badly deformed by arthritis, and neither leg stood straight. Standard guides are least reliable in knees like these. With robot/navigation, every cut was measured against the line from hip to ankle.",
    before: "robot-navigation-case-before.webp", after: "robot-navigation-case-after.webp",
    beforeAlt: "Before surgery: both legs severely bent at the knees by arthritis, standing barefoot",
    afterAlt: "After surgery: both legs standing straight, knees aligned over the ankles",
    points: [
      { icon: "route", t: "Alignment measured live", d: "The leg's line was checked on screen before and after each cut." },
      { icon: "hand", t: "Ligaments balanced in numbers", d: "Tight and loose sides were evened out step by step." },
      { icon: "check", t: "Straight legs, both sides", d: "The knees now sit over the ankles again." },
    ],
    note: "Drag the handle to compare. Dr. Anand's patient, shared with consent. Results vary from person to person.",
  },
  fit: {
    label: "Who benefits most", head: "Knees where robot/navigation *earns* its time.", lede: "Robot/navigation can be used for any total knee. It adds the most where standard guides are least reliable.",
    wa: "whether robot/navigation knee replacement suits my knee",
    items: [
      { icon: "route", t: "Severe bowing or knock knees", f: "Large deformity", b: "The more bent the knee, the harder it is to judge the correction by eye. Robot/navigation shows the angle at every step, so the correction can be made slowly and checked." },
      { icon: "bone", t: "An old fracture", f: "Bent or healed thigh bone", b: "A thigh bone that healed with a bend makes the usual rod inside the bone unreliable or impossible. Robot/navigation does not need that rod." },
      { icon: "flask", t: "Metal already in the bone", f: "Plates, nails or screws", b: "Previous fixation can block the standard guides. Robot/navigation can work around it, sometimes avoiding a separate operation to remove old metal." },
      { icon: "hand", t: "Loose or tight ligaments", f: "An unstable feeling knee", b: "Where the ligaments are stretched on one side and tight on the other, gap measurements help balance them precisely." },
      { icon: "blood", t: "Higher risk from rods", f: "Heart or lung concerns", b: "Avoiding the rod inside the thigh bone may lower the amount of fat that enters the blood during surgery. Some surgeons prefer this in frail patients." },
      { icon: "knee", t: "Arthritis that needs a total knee", f: "Wear across the knee", b: "Robot/navigation is used with a total knee replacement, so the basic requirement is the same: arthritis that has not settled with exercises, medicines and other steps." },
    ],
    tests: [
      { src: "schulthess-long-leg-xray.webp", alt: "Standing long-leg X-ray showing the alignment of the whole leg", t: "Long-leg X-ray", d: "The whole leg on one film, hip to ankle, to measure how bent it is." },
      { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand examining a patient's knee", t: "Examination", d: "Which ligaments are tight, which are loose, and how far the bow corrects." },
      { ph: "Old fracture plate on the thigh bone seen on X-ray", t: "Previous surgery", d: "Plates, nails or a healed bend that change the plan." },
    ],
  },
  op: {
    head: "Measure, cut, *check*, repeat.",
    steps: [
      { t: "Anaesthesia", d: "Usually a spinal injection makes you numb from the waist down, with medicine to make you sleepy if you wish. A nerve block gives pain relief after surgery.", img: "Anaesthetist preparing the spinal injection" },
      { t: "Markers on the bone", d: "Two small pins in the thigh bone and two in the shin bone hold the tracking markers. They go in through the main cut or through tiny separate cuts.", img: "Reflective tracking markers fixed to the thigh and shin bones" },
      { t: "Building the model", d: "The hip is gently rotated to find its centre, the ankle points are touched, and key landmarks on the knee are mapped. The screen now shows your leg's alignment.", img: "Probe touching landmarks on the knee joint" },
      { t: "Guided cuts", d: "Each cutting block is positioned while watching the screen, and checked again after the cut. Thin layers of worn bone are removed from the thigh and shin bones.", img: "Cutting block positioned using live screen readings" },
      { t: "Trial and balance", d: "Trial parts go in. The knee is bent and straightened while the screen records alignment and gaps. Tight ligaments are released step by step until the knee is balanced.", img: "Knee bent through its range with gap readings on screen" },
      { t: "Final implants", d: "The final metal parts are fixed with bone cement and the plastic insert is placed. A final reading is saved, and the markers are removed before closing.", img: "Final knee implant with alignment reading saved" },
    ],
    end: "Robot/navigation usually adds about **15 to 20 minutes** to a knee replacement. The total time in theatre is typically **1.5 to 2 hours**.",
  },
  evidence: {
    head: "What robot/navigation does, and does *not*, change.", lede: "Robot/navigation reliably improves alignment. Whether that turns into a longer-lasting knee for everyone is still debated. Here is the balance of the evidence.",
    items: [
      { big: "Fewer", unit: "alignment outliers", t: "Randomised trials and reviews", d: "Across many trials, robot/navigation knees are less often placed more than 3 degrees off the planned alignment than knees placed with standard guides. That is the most consistent finding about robot/navigation.", src: "Systematic reviews of randomised trials, 2007 to 2020" },
      { big: "Under 65", unit: "lower redo rate", t: "Australian joint registry", d: "This comes from the Australian national registry, in people under 65. Those who had a robot/navigation knee replacement had a lower rate of revision for loosening than those who had a standard knee. The difference was not seen in older patients.", src: "de Steiger RN et al. J Bone Joint Surg Am, 2015" },
      { big: "Similar", unit: "day-to-day function", t: "Patient-reported scores", d: "In most trials, pain and function scores in the first years are similar with or without robot/navigation. Its value lies in precision and in difficult knees, rather than in a quicker recovery.", src: "Meta-analyses of patient-reported outcomes" },
    ],
  },
  recovery: {
    head: "Recovery is the same as a *total knee*.", lede: "Robot/navigation changes how the knee is placed, not how you heal. A typical timeline:",
    items: [
      { when: "Day 0 to 1", t: "Standing", d: "Most people stand and take their first steps with a walker on the day of surgery or the next morning, helped by the physiotherapist. Ankle pumps start straight away.", img: "Patient standing with a walker on day one" },
      { when: "Day 3 to 4", t: "Home", d: "You go home once you walk safely with a walker and manage stairs with help. Your knee should also bend to around 90 degrees. Pain is controlled with tablets and ice.", img: "Patient practising stairs with the physiotherapist" },
      { when: "Day 12 to 15", t: "First review", d: "Stitches or clips come out if needed and the bend is checked. Many people move from a walker to a stick around this time.", img: "Wound check in clinic" },
      { when: "Weeks 4 to 6", t: "Walking with less support", d: "Most people walk without support at around six weeks. Driving usually restarts at about six weeks, once you can brake firmly and are off strong pain medicines.", img: "Patient walking outdoors with a stick" },
      { when: "Month 3", t: "Daily life", d: "Walking, stairs and most daily tasks are comfortable. Swelling and warmth around the knee settle slowly and can take several months.", img: "Patient climbing stairs at home" },
      { when: "Month 6 to 12", t: "Settled", d: "The knee keeps improving for up to a year. Walking, cycling, swimming, golf and travel are realistic goals.", img: "Patient cycling outdoors" },
    ],
  },
  risks: {
    head: "Risks, including the ones robot/navigation *adds*.", lede: "The risks are those of a total knee replacement, plus a few small ones from the tracking pins. He explains each before you decide.",
    ph: "Dr. Anand explaining the plan on a knee model",
    items: [
      { t: "Infection", how: "About 1 in 100", d: "Antibiotics at surgery and strict theatre routines keep this low. A deep infection usually needs further surgery." },
      { t: "Blood clots", how: "Uncommon", d: "Walking early, mechanical calf pumps and aspirin for a few weeks reduce the risk. If your own risk is higher, a different blood thinner may be chosen." },
      { t: "Stiffness or ongoing pain", how: "Occasional", d: "Some knees stay stiff or ache. Physiotherapy helps most, and a few need a further procedure." },
      { t: "Pin site problems", how: "Rare", d: "The small pins that hold the markers can rarely cause an infection at the pin site. Very rarely, they cause a fracture through the pin hole." },
      { t: "Loosening over time", how: "Uncommon in the first 10 years", d: "Implants can loosen or wear over many years. Good alignment is one of the things that helps them last." },
      { t: "Nerve or blood vessel injury", how: "Rare", d: "Injury to a nerve or blood vessel around the knee is rare and is treated if it happens." },
    ],
    urgent: "if the knee becomes hot, red and more painful, the wound or a pin site leaks, you have a fever, the calf swells and hurts, or you feel short of breath.",
  },
  doctor: {
    head: "A measuring tool needs a *trained* eye.", src: "englewood-knee-replacement-theatre.webp", alt: "Dr. Sumit Anand in theatre during his knee replacement fellowship in Englewood, USA",
    text: "The system gives numbers. Deciding what to do with them is the surgeon's job. Dr. Sumit Anand trained in hip and knee replacement at AIIMS, New Delhi. He also did fellowships at Englewood in the USA, Carl Gustav Carus in Dresden and Schulthess Klinik in Zurich, where complex and badly bent knees are routine work.",
  },
  faqs: [
    { q: "What does robot/navigation mean?", a: "It means a robotic and computer-navigation system assists the operation. It tracks your leg, shows its alignment and ligament balance in numbers, and guides exactly where each bone cut sits. The system assists. Dr. Anand stays in control of every step and every decision." },
    { q: "Does a robot/navigation knee last longer?", a: "Robot/navigation reduces the number of knees placed outside the target alignment. The Australian registry found a lower revision rate for loosening in people under 65 with robot/navigation knees. For older patients, and for day-to-day function, most studies show similar results with or without robot/navigation." },
    { q: "Do I need a CT scan before surgery?", a: "Usually not. Many systems build the model during surgery from points the surgeon touches on the bone, and some use a scan beforehand. He tells you if your plan needs one. You need standing X-rays, often including a long-leg X-ray. A CT scan is only needed for some systems or for knees with an unusual shape." },
    { q: "Does robot/navigation make the operation longer?", a: "Yes, usually by about 15 to 20 minutes for setting up the markers and building the model. The anaesthesia and the cut on the skin are otherwise the same as a standard total knee replacement." },
    { q: "Will I have extra scars from the pins?", a: "Sometimes. The pins can often go in through the main cut. If not, there are one or two tiny cuts on the thigh or shin, each a few millimetres long. They usually heal to small marks." },
    { q: "Is recovery faster with robot/navigation?", a: "Not noticeably. Recovery depends on the operation, your health and physiotherapy, all of which are the same as a standard total knee. Most people walk within a few hours to a day and manage stairs from about day two. They go home in three to four days and walk without support by about six weeks." },
    { q: "Can both knees be done with robot/navigation?", a: "Yes. Both knees can be replaced on the same day or a few weeks apart, with or without robot/navigation. The choice depends on your heart and lung health, your blood count and how much help you have at home." },
    { q: "Does robot/navigation cost more?", a: "There is usually an extra charge for the robot/navigation equipment and markers. The hospital gives a written estimate after your consultation, and most insurance policies cover medically needed knee replacement." },
  ],
  related: [
    { href: "/treatments/total-knee-replacement/", t: "Total knee resurfacing", d: "The operation robot/navigation is used with.", icon: "knee" },
    { href: "/treatments/partial-knee-replacement/", t: "Partial knee replacement", d: "When only one side of the knee is worn.", icon: "knee" },
    { href: "/treatments/revision-knee-replacement/", t: "Revision knee replacement", d: "When an earlier knee replacement fails.", icon: "revision" },
  ],
  cta: { head: "Is your knee one that *needs* robot/navigation?", lede: "Bring your X-rays, including a long-leg film if you have one. You will know whether robot/navigation adds anything for your knee, and why.", topic: "robot/navigation knee replacement" },
};
export default d;
