import type { Cx } from "./types";

const d: Cx = {
  slug: "painful-joint-replacement", title: "Painful joint replacement", joint: "knee", reviewed: "2026-12-03",
  alt: ["Pain after knee replacement", "Pain after hip replacement", "Failed joint replacement"],
  metaTitle: "Pain After Knee or Hip Replacement: Causes and Treatment in Gurugram | Dr. Sumit Anand",
  metaDesc: "Still in pain after a knee or hip replacement? Common causes such as infection, loosening, instability and stiffness, how they are found, and when revision helps. Dr. Sumit Anand, Miracle Apollo Spectra, Gurugram.",
  parent: { href: "/treatments/", t: "Treatments" },
  hero: {
    lines: ["Still in pain after", "a *new* joint?"], eyebrow: "Painful joint replacement",
    lede: "Most people are pleased with their knee or hip replacement. Some are not, and pain that lasts or returns has a cause that can often be found. Infection, loosening, instability and stiffness are the common ones. The aim is a clear diagnosis first, and further surgery only when it will help.",
    quick: [
      { k: "What it is", v: "Pain or problems that last or return after a knee or hip replacement" },
      { k: "Common causes", v: "Infection, loosening, instability, stiffness, pain from elsewhere" },
      { k: "First step", v: "A careful work-up with blood tests, X-rays and sometimes joint fluid testing" },
    ],
    chips: ["Pain at rest", "Swelling", "Feels loose", "Can't bend it"],
    pic: { ph: "Patient discussing an X-ray of a knee replacement with a doctor" },
    stage: { implant: 1, loose: 0.9, hot: 0.6 },
  },
  order: ["flags", "feels", "story", "alike", "confirm", "ladder", "nums", "myths", "why", "todo"],
  flags: {
    head: "Call *the same day* if:", note: "These can be signs of infection or a serious problem.",
    items: ["The joint is hot, red and newly swollen", "You have a fever or chills", "A wound leaks fluid or pus", "Pain suddenly becomes severe", "The joint dislocates or gives way badly", "The calf is swollen and painful"],
  },
  feels: {
    label: "What patients notice", head: "Different problems, *different* clues.", lede: "The pattern of pain often points to the cause before any test.",
    clock: { t: "Pain pattern to note", vals: [0.6, 0.5, 0.6, 0.8], d: "Pain at rest and at night can point to infection. Pain on first standing up, easing after a few steps, can point to loosening." },
    items: [
      { t: "Pain that never settled", icon: "clock", size: "big", d: "Pain that has not improved since the operation, or improved and then returned, needs a full assessment. Pain that was good for years and then came back raises the question of wear or loosening.", pic: { ph: "Older woman holding her knee while sitting" } },
      { t: "Swelling and warmth", icon: "spark", d: "Persistent swelling or warmth can be a sign of infection, even without fever." },
      { t: "Wobbly feeling", icon: "route", d: "A knee that feels loose on stairs, or a hip that dislocates, points to instability." },
      { t: "Stiffness", icon: "knee", d: "A knee that will not bend past about 90 degrees makes stairs and sitting hard." },
      { t: "Start-up pain", icon: "alert", size: "wide", d: "Pain in the thigh or shin on the first steps after rest, easing as you walk, can suggest an implant has loosened from the bone.", pic: { ph: "X-ray showing a dark line around a loose implant" } },
      { t: "Pain felt elsewhere", icon: "scan", d: "Pain from the back or hip can be felt around a replaced knee." },
    ],
  },
  story: {
    label: "What can go wrong", head: "The common *causes*, one by one.", lede: "Scroll through the main reasons a replaced joint becomes painful. Most can be identified with the right tests.",
    steps: [
      { tag: "Working well", t: "A settled *replacement*.", d: "Metal parts cover the bone ends, with a smooth plastic insert between them. They are fixed firmly to the bone, and the soft tissues hold the joint stable.", s: { implant: 1 } },
      { tag: "Infection", t: "Germs on the *implant*.", d: "Bacteria can settle on the implant, early after surgery or years later. It causes pain, swelling and sometimes fever, and needs prompt treatment, often surgery with antibiotics.", s: { implant: 1, hot: 1 } },
      { tag: "Loosening", t: "The bond with bone *fails*.", d: "Over time, an implant can loosen from the bone, from wear, bone loss or hidden infection. X-rays show a dark line around it. A loose implant usually needs revision.", s: { implant: 1, loose: 1, hot: 0.35 } },
      { tag: "Instability or stiffness", t: "Too loose, or too *tight*.", d: "If the soft tissues are not balanced, the knee may feel wobbly or may not bend enough. Physio helps some; others need adjustment or revision.", s: { implant: 1, hot: 0.4 } },
      { tag: "After revision", t: "A new, *stable* joint.", d: "Revision surgery replaces the failed parts and rebuilds lost bone. When the cause is found and fixed, most people get a clear improvement.", s: { implant: 1 } },
    ],
  },
  alike: {
    head: "Pain *near* the joint, not in it.", lede: "Not all pain after a replacement comes from the implant. These need ruling out before any surgery.",
    items: [
      { t: "Pain from the back or hip", clue: "Pain spreading down the leg", d: "Nerve irritation from the spine or a worn hip can cause pain around a replaced knee." },
      { t: "Tendon and bursa pain", clue: "Tender spot on the outside", d: "Irritated tendons around a replaced hip or knee often settle with physio and local treatment." },
      { t: "Nerve pain", clue: "Burning, numb patch", d: "Small skin nerves cut during surgery can cause burning or sensitive patches, treated differently from joint pain." },
    ],
  },
  confirm: {
    head: "Find the cause *before* operating.", lede: "Revision without a clear cause often disappoints. A structured work-up comes first.",
    steps: [
      { t: "Blood tests", d: "Inflammation markers (ESR and CRP) help screen for infection.", pic: { ph: "Blood sample tubes in a hospital lab" } },
      { t: "X-rays over time", d: "Comparing films shows loosening, wear or implant position.", pic: { src: "schulthess-long-leg-xray.webp", alt: "Long-leg X-ray showing alignment of a knee" } },
      { t: "Joint fluid test", d: "If infection is suspected, fluid drawn from the joint is tested for germs and white cells.", pic: { ph: "Joint fluid sample being prepared for testing" } },
    ],
  },
  ladder: {
    head: "From answers to *action*.", lede: "Treatment depends entirely on the cause found.",
    steps: [
      { tag: "Step 1", t: "Full work-up", d: "Examination, blood tests, X-rays and, when needed, joint fluid testing and scans." },
      { tag: "Step 2", t: "Physio and pain care", d: "For stiffness, muscle weakness and pain from nearby tissues." },
      { tag: "Step 3", t: "Treat infection", d: "Surgery to clean the joint, with or without changing parts, plus targeted antibiotics." },
      { tag: "Step 4", t: "Revision knee", d: "Replacing failed parts for loosening, instability or wear.", href: "/treatments/revision-knee-replacement/" },
      { tag: "Step 5", t: "Revision hip", d: "For loose, worn or dislocating hip replacements.", href: "/treatments/revision-hip-replacement/" },
    ],
  },
  nums: {
    head: "Why this page *exists*.", lede: "Most joint replacements do well, but a minority of people need more help.",
    items: [
      { n: 19, suffix: "%", t: "of people were not satisfied with their knee replacement in a large Canadian study.", src: "Bourne RB et al. Clin Orthop Relat Res, 2010" },
      { n: 34, pre: "Up to ", suffix: "%", t: "of knee replacement patients reported long-term pain in some studies, so lasting pain deserves a proper look.", src: "Beswick AD et al. BMJ Open, 2012" },
      { n: 82, suffix: "%", t: "of knee replacements were still in place after 25 years in a large registry study.", src: "Evans JT et al. The Lancet, 2019" },
    ],
  },
  myths: {
    head: "Common *worries*, answered.",
    items: [
      { m: "Pain after a replacement is just something to live with.", f: "Lasting pain deserves a proper work-up. A cause is often found, and many causes can be treated." },
      { m: "A second operation will fix it.", f: "Revision helps when there is a clear cause, such as loosening or infection. Without one, more surgery may not help." },
      { m: "No fever means no infection.", f: "Low-grade infection can cause pain and swelling without fever. Blood tests and joint fluid tests are needed." },
      { m: "Revision is impossible at my age.", f: "Revision is planned around your health. Many people in their 70s and 80s have successful revision surgery." },
    ],
  },
  why: {
    head: "What raises the *risk*?", lede: "Some factors make problems after a joint replacement more likely.",
    can: ["Smoking", "Poorly controlled diabetes", "Extra body weight", "Skipping physio after surgery", "Dental or skin infections left untreated"],
    cannot: ["Previous surgery on the joint", "Rheumatoid arthritis", "Weak immune system", "Long time since the first operation"],
    pic: { ph: "Physiotherapist helping a patient bend a replaced knee" },
    note: "Good diabetes control and stopping smoking **lower the risk of infection** before and after any revision surgery.",
  },
  todo: {
    head: "Before your *review* visit.", lede: "What to gather so the work-up is quick and complete.",
    items: ["Find your operation notes and implant sticker, if you have them", "Collect old X-rays, especially the first one after surgery", "Write down when the pain started and what makes it worse", "Note any wound problems or fevers since surgery", "List your medicines and recent blood test results"],
  },
  doctor: {
    head: "Revision is *specialist* work.", src: "revision-joint-replacement-surgery.webp", alt: "Dr. Sumit Anand performing revision joint replacement surgery",
    text: "Dr. Sumit Anand trained in complex primary and revision joint replacement at AIIMS, New Delhi, and in fellowships in the USA, Germany and Switzerland. He sees patients whose replacements were done elsewhere, finds the cause first, and only advises revision when it is likely to help.",
  },
  faqs: [
    { q: "Is some pain normal after a joint replacement?", a: "Yes. Pain and swelling can take several months to settle, especially after a knee replacement. Pain that is getting worse, returns after a good period, or stops you sleeping deserves review." },
    { q: "How is infection diagnosed?", a: "Through blood tests, examination and, often, testing fluid drawn from the joint. Sometimes tissue samples taken during surgery are needed to confirm it." },
    { q: "What is revision surgery?", a: "An operation to replace some or all parts of a joint replacement, and rebuild bone if needed. It is more complex than the first operation." },
    { q: "Can my replacement be checked if it was done elsewhere?", a: "Yes. Bring your operation notes, implant details and X-rays. These help plan any further treatment." },
    { q: "My knee replacement is stiff. Is it too late?", a: "Stiffness responds most to early physio. Some knees benefit from a manipulation under anaesthesia within the first few months, and later stiffness may need surgery." },
    { q: "Do I need antibiotics before dental work?", a: "Advice varies. Most people do not need routine antibiotics, but keeping teeth and skin healthy matters. Ask your surgeon about your own case." },
    { q: "How long does a revision last?", a: "Revisions are designed to last many years, though results depend on the cause, bone quality and overall health." },
    { q: "Will revision fix all my pain?", a: "When a clear cause such as loosening is fixed, most people improve a lot. When no cause is found, surgery is less likely to help." },
  ],
  related: [
    { href: "/treatments/revision-knee-replacement/", t: "Revision knee replacement", d: "Redoing a failed knee replacement.", icon: "revision" },
    { href: "/treatments/revision-hip-replacement/", t: "Revision hip replacement", d: "Redoing a failed hip replacement.", icon: "revision" },
    { href: "/treatments/total-knee-replacement/", t: "Total knee resurfacing", d: "How the first operation is done.", icon: "knee" },
  ],
  cta: { head: "Your replacement *still* hurts?", lede: "Send your X-ray and a line about the pain on WhatsApp. You will get a clear plan to find the cause.", topic: "pain after a joint replacement" },
};
export default d;
