import type { Cx } from "./types";

const d: Cx = {
  slug: "avascular-necrosis-hip", title: "Avascular necrosis of the hip", joint: "hip", reviewed: "2026-12-03",
  alt: ["AVN hip", "Osteonecrosis of the femoral head", "Hip bone death"],
  metaTitle: "Avascular Necrosis (AVN) of the Hip: Stages and Treatment in Gurugram | Dr. Sumit Anand",
  metaDesc: "Avascular necrosis of the hip explained: causes such as steroids and alcohol, early signs, stages, MRI diagnosis, hip-saving surgery and hip replacement. Dr. Sumit Anand, Miracle Apollo Spectra, Gurugram.",
  parent: { href: "/hip/", t: "Hip" },
  hero: {
    lines: ["When the hip's ball", "loses its *blood* supply."], eyebrow: "Avascular necrosis",
    lede: "In avascular necrosis, part of the ball of the hip loses its blood supply and the bone begins to die. At first the X-ray can look normal. Without treatment, the weakened bone can collapse and the hip wears out, often in people aged 30 to 50. Found early, the hip can sometimes be saved.",
    quick: [
      { k: "What it is", v: "Death of bone in the ball of the hip from lost blood supply" },
      { k: "Main causes", v: "High-dose steroids, heavy alcohol use, injury, some blood disorders" },
      { k: "Key test", v: "MRI, which finds it before the X-ray changes" },
    ],
    chips: ["Deep groin pain", "Pain at rest", "Steroid history", "Limp"],
    pic: { ph: "MRI of both hips showing avascular necrosis" },
    stage: { cart: 0.7, dead: 1, flat: 0.8, hot: 0.6 },
  },
  order: ["story", "why", "feels", "confirm", "ladder", "nums", "alike", "myths", "flags", "todo"],
  story: {
    label: "How it progresses", head: "Time *matters* with AVN.", lede: "Scroll through the stages. Treatment options shrink once the ball of the hip collapses, which is why early diagnosis matters.",
    steps: [
      { tag: "Healthy hip", t: "Living, *round* bone.", d: "Small blood vessels feed the ball of the hip. The bone renews itself and keeps the round shape that lets the joint move smoothly.", s: { cart: 1 } },
      { tag: "Stage 1", t: "Silent *start*.", d: "Blood supply to part of the ball is lost. The X-ray is normal, but an MRI shows the dead area. There may be little or no pain. Hip-saving surgery has its strongest results here.", s: { cart: 1, dead: 0.5 } },
      { tag: "Stage 2", t: "Changes on *X-ray*.", d: "The dead bone shows on X-ray as patchy areas, but the ball is still round. Pain in the groin becomes more common. Joint-saving options can still be considered.", s: { cart: 1, dead: 1, hot: 0.3 } },
      { tag: "Stage 3", t: "The ball *collapses*.", d: "A crack forms under the surface and the dead bone gives way. The ball flattens, and pain usually rises sharply. Joint-saving surgery is far less reliable from here.", s: { cart: 0.8, dead: 1, flat: 1, hot: 0.65 } },
      { tag: "Stage 4", t: "Arthritis *follows*.", d: "The misshapen ball wears the socket, and the hip becomes arthritic. Total hip replacement gives reliable pain relief at this stage.", s: { cart: 0, dead: 1, flat: 1, spur: 0.8, hot: 0.85 } },
    ],
  },
  why: {
    head: "What *cuts off* the blood supply?", lede: "The exact cause is not always clear, but most cases not caused by injury are linked to a few risk factors.",
    can: ["High-dose or long courses of steroids", "Heavy alcohol use", "Smoking", "Unmanaged high cholesterol"],
    cannot: ["Hip fracture or dislocation", "Sickle cell disease", "Some clotting disorders", "Organ transplant or chemotherapy", "Deep-sea diving decompression"],
    pic: { ph: "Prescription steroid tablets on a table" },
    note: "Doctors in India reported AVN of the hip in some people **after high-dose steroids for COVID-19**. If you received steroids and now have groin pain, tell your doctor.",
  },
  feels: {
    label: "How it feels", head: "Early AVN can be *quiet*.", lede: "Some people have no pain at first. When symptoms start, they often look like this.",
    clock: { t: "When it hurts most", vals: [0.55, 0.65, 0.75, 0.7], d: "Unlike early arthritis, AVN pain may come at rest and at night, even before the X-ray changes." },
    items: [
      { t: "Deep groin pain", icon: "hip", size: "big", d: "A deep, aching pain in the groin or buttock, sometimes spreading to the thigh or knee. It can start suddenly or build over weeks.", pic: { ph: "Young man holding his groin while standing" } },
      { t: "Pain on walking", icon: "route", d: "Pain worse on standing and walking, with a limp as it progresses." },
      { t: "Stiffness", icon: "clock", d: "Turning the hip inwards becomes painful and limited." },
      { t: "Both hips", icon: "users", d: "AVN often affects both hips, even if only one hurts. Both are checked on MRI." },
      { t: "Sudden worsening", icon: "alert", size: "wide", d: "A sharp increase in pain can mean the ball has started to collapse. This needs prompt review, as it changes the treatment options.", pic: { ph: "X-ray showing a flattened femoral head" } },
      { t: "Younger age", icon: "spark", d: "Most people with AVN are between 30 and 50, younger than typical hip arthritis." },
    ],
  },
  confirm: {
    head: "MRI finds it *first*.", lede: "Early AVN is easy to miss on X-ray. An MRI is the key test whenever AVN is suspected.",
    steps: [
      { t: "History", d: "Steroid courses, alcohol use, past injuries and medical conditions are asked about carefully.", pic: { src: "tashkent-opd-xray-consultation.webp", alt: "Dr. Sumit Anand taking a history from a patient" } },
      { t: "X-ray", d: "Shows later changes and collapse. A normal X-ray does not rule AVN out.", pic: { ph: "Pelvis X-ray of both hips" } },
      { t: "MRI of both hips", d: "Shows early AVN, its size and position, which guide whether the hip can be saved.", pic: { ph: "MRI showing the dead area in the ball of the hip" } },
    ],
  },
  ladder: {
    head: "The *stage* decides the step.", lede: "Earlier stages allow hip-saving options. After collapse, replacement becomes the dependable choice.",
    steps: [
      { tag: "Any stage", t: "Remove the cause", d: "Stopping alcohol and smoking, and reviewing steroids with your doctors, protects both hips." },
      { tag: "Early", t: "Protect and monitor", d: "Pain relief, limiting heavy load and regular MRI or X-ray checks for small lesions." },
      { tag: "Before collapse", t: "Core decompression", d: "A keyhole drilling procedure to relieve pressure and encourage new blood supply, sometimes with bone graft." },
      { tag: "Selected hips", t: "Osteotomy", d: "In some young people, the bone is re-angled so healthy cartilage takes the load." },
      { tag: "After collapse", t: "Total hip replacement", d: "Gives reliable pain relief once the ball has collapsed or arthritis has set in.", href: "/treatments/total-hip-replacement/" },
    ],
  },
  nums: {
    head: "AVN in *numbers*.", lede: "Why early diagnosis and both-hip checks matter.",
    items: [
      { n: 80, pre: "Up to ", suffix: "%", t: "of AVN not caused by injury is linked to steroids or heavy alcohol use.", src: "Mont MA et al. J Bone Joint Surg Am, 2015" },
      { n: 50, pre: "Over ", suffix: "%", t: "of people with AVN not caused by injury have it in both hips, even if only one hurts.", src: "Reviews of osteonecrosis of the femoral head" },
      { n: 50, pre: "Under ", t: "is the age of most people diagnosed with AVN of the hip, younger than typical arthritis.", src: "Reviews of osteonecrosis of the femoral head" },
    ],
  },
  alike: {
    head: "Conditions that can *look* similar.", lede: "Groin pain in a young adult has several possible causes.",
    items: [
      { t: "Hip arthritis", clue: "Older age, gradual onset", d: "Classic arthritis builds slowly in older adults and shows joint narrowing on X-ray. AVN can lead to arthritis later." },
      { t: "Transient bone marrow oedema", clue: "MRI pattern differs", d: "A painful swelling of the bone marrow that usually settles on its own over months. MRI helps tell it apart from AVN." },
      { t: "Stress fracture", clue: "Recent rise in running or training", d: "A small crack in the neck of the thigh bone causes groin pain on activity. It needs urgent recognition." },
    ],
  },
  myths: {
    head: "AVN myths, *answered*.",
    items: [
      { m: "My X-ray is normal, so it cannot be AVN.", f: "Early AVN often does not show on X-ray. An MRI is needed if AVN is suspected." },
      { m: "A short course of steroids cannot cause it.", f: "Risk rises with higher doses and longer courses, but AVN has been reported after shorter, high-dose courses too." },
      { m: "Nothing can be done until I need a new hip.", f: "Before collapse, hip-saving procedures can be considered. This is why early review matters." },
      { m: "Young people are too young for hip replacement.", f: "Once the ball has collapsed, hip replacement is a well-established option even in younger adults, and modern implants last many years." },
    ],
  },
  flags: {
    head: "Ask for an *MRI* if:", note: "Early checks give the most options.",
    items: ["Groin pain after a course of steroids", "Groin pain with heavy alcohol use", "Hip pain at rest or night in your 30s or 40s", "Sudden sharp rise in hip pain", "Hip pain with sickle cell disease", "Pain in the other hip after AVN in one"],
  },
  todo: {
    head: "Protect your hips *starting now*.", lede: "Steps that lower the risk to both hips.",
    items: ["Stop or cut down alcohol", "Stop smoking", "Never stop prescribed steroids suddenly; ask your doctor about the dose", "Use a stick to reduce load while waiting for review", "Bring all old X-rays and MRIs to your visit"],
  },
  doctor: {
    head: "Hip care from early *MRI* to new hip.", src: "schulthess-klinik-zurich.webp", alt: "Dr. Sumit Anand during his fellowship at Schulthess Klinik, Zurich",
    text: "Dr. Sumit Anand assesses AVN from the first MRI, explains which options fit your stage, and performs hip replacement when it is needed. He trained at AIIMS, New Delhi, with fellowships in the USA, Germany and Switzerland.",
  },
  faqs: [
    { q: "What is avascular necrosis?", a: "It is the death of bone tissue because its blood supply is lost. In the hip, it affects the ball at the top of the thigh bone, which can weaken and collapse." },
    { q: "Can AVN heal by itself?", a: "Small lesions that are not in a weight-bearing area sometimes stay stable. Larger ones usually progress, so regular checks are important." },
    { q: "Did my steroid treatment cause it?", a: "Steroids are one of the most common links, especially high doses or long courses. Other causes include alcohol, injury and some medical conditions. Sometimes no cause is found." },
    { q: "What is core decompression?", a: "A procedure where a channel is drilled into the dead area through a small cut, to lower pressure and encourage new blood vessels. It works most reliably before the ball collapses." },
    { q: "Will I need a hip replacement?", a: "If the ball has collapsed or arthritis has set in, hip replacement is usually the most reliable treatment. In earlier stages, hip-saving options may be tried first." },
    { q: "Can AVN affect other joints?", a: "Yes. The knee and shoulder can also be affected, especially after steroids. Your doctor may check them if you have symptoms." },
    { q: "Should both hips be scanned?", a: "Yes. AVN often affects both hips, even when only one hurts, so an MRI of both is standard." },
    { q: "How quickly does it get worse?", a: "It varies. Some hips collapse within months, others stay stable for years. Size and location on MRI help predict the risk." },
  ],
  related: [
    { href: "/treatments/total-hip-replacement/", t: "Total hip replacement", d: "When the ball has collapsed.", icon: "hip" },
    { href: "/conditions/hip-arthritis/", t: "Hip arthritis", d: "How AVN can lead to a worn hip.", icon: "hip" },
    { href: "/hip/", t: "Hip pain overview", d: "Causes and treatments for hip problems.", icon: "bone" },
  ],
  cta: { head: "Groin pain after *steroids*?", lede: "Send your MRI or X-ray on WhatsApp. You will know your stage and every option for it.", topic: "avascular necrosis of the hip" },
};
export default d;
