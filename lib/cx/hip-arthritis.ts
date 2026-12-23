import type { Cx } from "./types";

const d: Cx = {
  slug: "hip-arthritis", title: "Hip arthritis", joint: "hip", reviewed: "2026-12-03",
  alt: ["Hip osteoarthritis", "Arthritis of the hip joint", "Worn hip"],
  metaTitle: "Hip Arthritis: Symptoms, Stages and Treatment in Gurugram | Dr. Sumit Anand",
  metaDesc: "Hip arthritis explained: groin and thigh pain, stiffness, how it progresses, look-alike conditions, diagnosis and treatment from exercise to hip replacement. Dr. Sumit Anand, Miracle Apollo Spectra, Gurugram.",
  parent: { href: "/hip/", t: "Hip" },
  hero: {
    lines: ["Groin pain, stiff socks,", "a *hip* that sticks."], eyebrow: "Hip arthritis",
    lede: "Hip arthritis wears away the smooth cartilage of the ball and socket joint. The pain is often felt in the groin, the front of the thigh, or even the knee, and simple tasks like putting on socks become hard. Exercise and good habits help for years. When they no longer do, hip replacement works very well.",
    quick: [
      { k: "What it is", v: "Wear of the cartilage lining the ball and socket of the hip" },
      { k: "Main signs", v: "Groin or thigh pain, stiffness, a limp, trouble with socks and shoes" },
      { k: "First treatment", v: "Exercise, weight care and pain relief" },
    ],
    chips: ["Groin pain", "Limping", "Hard to put on socks", "Night ache"],
    pic: { ph: "Person struggling to put on socks while seated" },
    stage: { cart: 0.15, spur: 0.9, hot: 0.7 },
  },
  order: ["story", "feels", "alike", "why", "ladder", "confirm", "nums", "myths", "todo", "flags"],
  story: {
    label: "How it changes", head: "From smooth ball to *rough* joint.", lede: "Scroll to watch the joint change. Hip arthritis usually progresses over years, though some hips worsen faster.",
    steps: [
      { tag: "Healthy hip", t: "A smooth *ball* in a deep socket.", d: "The round head of the thigh bone sits in the cup-shaped socket of the pelvis. Both are lined with cartilage, letting the hip turn freely in every direction while carrying the whole body's weight.", s: { cart: 1 } },
      { tag: "Early", t: "Cartilage *softens*.", d: "The cartilage begins to thin and roughen. Pain comes after long walks and the hip feels stiff after sitting. Hip strengthening and staying active help most at this stage.", s: { cart: 0.7, spur: 0.25, hot: 0.25 } },
      { tag: "Moderate", t: "The joint space *narrows*.", d: "On X-ray, the gap between ball and socket narrows and bony spurs form at the edges. Turning the leg inwards becomes painful and limited, and a limp may start.", s: { cart: 0.35, spur: 0.7, hot: 0.55 } },
      { tag: "Severe", t: "Bone meets *bone*.", d: "The cartilage has worn away in places. The hip is stiff, pain may come at night, and walking distance shrinks. This is when total hip replacement gives the clearest benefit.", s: { cart: 0, spur: 1, hot: 0.85 } },
    ],
  },
  feels: {
    label: "How it feels", head: "The hip often hurts *somewhere* else.", lede: "Hip pain is not always felt over the hip. These are the signs we listen for.",
    clock: { t: "When it hurts most", vals: [0.65, 0.6, 0.85, 0.55], d: "Stiffness after rest is typical. As it advances, pain can come on at night when lying on the affected side." },
    items: [
      { t: "Groin and thigh pain", icon: "hip", size: "big", d: "The classic hip arthritis pain is deep in the groin, spreading down the front of the thigh. Some people feel it mainly in the knee, which can delay the diagnosis.", pic: { ph: "Illustration of pain spreading from groin to knee" } },
      { t: "Stiffness", icon: "clock", d: "Trouble putting on socks and shoes or cutting toenails, because the hip will not bend and turn." },
      { t: "A limp", icon: "route", d: "The body leans over the painful hip when walking, to reduce the load on it." },
      { t: "Getting in and out", icon: "users", d: "Climbing into a car, rising from a low chair or getting off the floor becomes difficult." },
      { t: "Shorter walks", icon: "spark", size: "wide", d: "The distance you can walk before stopping shrinks, and you may start to need a stick. Many people slowly give up activities without noticing.", pic: { ph: "Older man walking with a stick in a park" } },
      { t: "Clicking or catching", icon: "alert", d: "Grinding or catching in the hip, especially on twisting." },
    ],
  },
  alike: {
    head: "Is it *really* the hip?", lede: "Several common problems cause pain around the hip. The examination tells them apart.",
    items: [
      { t: "Pain from the back", clue: "Pain in the buttock, below the knee", d: "Nerve irritation from the lower back often causes buttock pain and pain running down the leg, sometimes with tingling. Hip movement is usually free." },
      { t: "Bursitis or tendon pain", clue: "Tender on the side of the hip", d: "Pain over the outer hip, worse lying on that side, often comes from tendons and the bursa rather than the joint. It is treated with exercise and load changes." },
      { t: "Avascular necrosis", clue: "Younger age, steroid or alcohol use", d: "Loss of blood supply to the ball of the hip can mimic arthritis in younger adults. An MRI is needed when this is suspected." },
    ],
  },
  why: {
    head: "Why some hips *wear* early.", lede: "Hip arthritis is linked to age, joint shape and past problems, more than to a lifetime of walking.",
    can: ["Extra body weight", "Weak hip and thigh muscles", "Low activity", "Very heavy manual work"],
    cannot: ["Age over 50", "Family history", "Hip shape problems from birth or childhood", "Past hip fracture or injury", "Avascular necrosis"],
    pic: { ph: "Physiotherapist guiding a hip strengthening exercise" },
    note: "Many hips that wear out early had **a subtle shape difference** from childhood, such as a shallow socket. This is a reason to look carefully at younger patients' X-rays.",
  },
  ladder: {
    head: "Five steps, from *gym* to new hip.", lede: "Treatment moves up only when the step below stops giving you the life you want.",
    steps: [
      { tag: "Step 1", t: "Exercise and weight care", d: "Hip strengthening, cycling, swimming and walking. Losing extra weight eases load." },
      { tag: "Step 2", t: "Physio and pain relief", d: "A supervised plan, plus pain relief used safely for bad spells." },
      { tag: "Step 3", t: "Aids and changes", d: "A stick in the opposite hand, raised seats and a sock aid make daily life easier." },
      { tag: "Step 4", t: "Injection", d: "A guided steroid injection can ease pain for a while and help confirm the hip is the source." },
      { tag: "Step 5", t: "Total hip replacement", d: "For advanced arthritis when pain limits daily life.", href: "/treatments/total-hip-replacement/" },
    ],
  },
  confirm: {
    head: "Three steps to a *clear* answer.", lede: "Hip arthritis is usually diagnosed from the story, a careful examination and an X-ray.",
    steps: [
      { t: "History", d: "Where the pain is felt, what makes it worse and what you can no longer do.", pic: { src: "tashkent-opd-xray-consultation.webp", alt: "Dr. Sumit Anand discussing hip symptoms with a patient" } },
      { t: "Movement tests", d: "Turning the bent hip inwards reproduces arthritis pain. The back and knee are checked too.", pic: { ph: "Doctor testing hip rotation on an examination couch" } },
      { t: "Pelvis X-ray", d: "Shows joint space, spurs and hip shape. MRI only when something else is suspected.", pic: { ph: "Pelvis X-ray showing a narrowed right hip joint" } },
    ],
  },
  nums: {
    head: "Hip arthritis in *numbers*.", lede: "What large studies tell us about risk and results.",
    items: [
      { n: 25, suffix: "%", t: "estimated lifetime risk of developing painful hip arthritis.", src: "Murphy LB et al. Osteoarthritis Cartilage, 2010" },
      { n: 58, suffix: "%", t: "of total hip replacements were still in place after 25 years in a large registry study.", src: "Evans JT et al. The Lancet, 2019" },
      { n: 1, suffix: "st", t: "line care in national guidance is exercise, with weight loss where needed, before surgery.", src: "NICE guideline NG226, 2022" },
    ],
  },
  myths: {
    head: "Hip myths, *checked*.",
    items: [
      { m: "Walking too much wore out my hip.", f: "Regular walking does not cause hip arthritis. Joint shape, genes, age and past injury play a bigger role." },
      { m: "If it hurts, I should rest it completely.", f: "Long rest stiffens the hip and weakens the muscles. Gentle, regular movement usually reduces pain." },
      { m: "A hip replacement only lasts 10 years.", f: "Most modern hip replacements last far longer. Registry data show more than half still in place at 25 years." },
      { m: "Knee pain means a knee problem.", f: "Hip arthritis often causes pain felt in the knee. Both joints should be checked." },
    ],
  },
  todo: {
    head: "Start *moving* the hip this week.", lede: "Simple habits that help most hips with arthritis.",
    items: ["Do hip strengthening exercises 4 days this week", "Cycle or swim for 20 minutes twice", "Use a firm, higher chair at home", "Hold a stick in the hand opposite the sore hip on longer walks", "Write down how far you can walk, to track change"],
  },
  flags: {
    head: "Get checked *quickly* if:", note: "These are not typical of hip arthritis.",
    items: ["Sudden severe hip pain after a fall", "You cannot stand or bear weight", "Fever with hip pain", "Pain at rest and night that is getting quickly worse", "Weight loss you cannot explain", "Numbness or weakness in the leg"],
  },
  doctor: {
    head: "A hip specialist who *starts* with you.", src: "hip-replacement-operating-theatre.webp", alt: "Dr. Sumit Anand performing hip replacement surgery",
    text: "Dr. Sumit Anand trained in hip and knee replacement at AIIMS, New Delhi, with fellowships in the USA, Germany and Switzerland. He helps people with hip arthritis stay active for as long as possible without surgery, and performs hip replacement when it is the right next step.",
  },
  faqs: [
    { q: "Why does my knee hurt if the problem is my hip?", a: "Nerves from the hip joint also supply the knee area, so the brain can feel hip pain in the knee. This is common and is why both joints are examined." },
    { q: "Can exercise really help a worn hip?", a: "Yes. Exercise strengthens the muscles that support and protect the hip, improves movement and reduces pain. It is recommended at every stage." },
    { q: "Is hip arthritis the same as avascular necrosis?", a: "No. Avascular necrosis is loss of blood supply to the ball of the hip, often in younger adults. It can lead to arthritis, but the cause and early treatment are different." },
    { q: "When should I consider a hip replacement?", a: "When hip pain limits walking, sleep or daily tasks despite good non-surgical care, and the X-ray shows significant wear. The decision is yours, made with clear information." },
    { q: "Are injections useful for hip arthritis?", a: "A guided steroid injection can reduce pain for weeks to months in some people. It is not a long-term fix and is used carefully if surgery is planned." },
    { q: "How long does a hip replacement last?", a: "Most last many years. In a large registry study, more than half of hip replacements were still working after 25 years." },
    { q: "Can young people get hip arthritis?", a: "Yes, often due to hip shape problems from childhood, past injury or avascular necrosis. Younger hips are assessed carefully for joint-saving options." },
    { q: "Does weather affect hip pain?", a: "Many people notice more stiffness in cold weather. Keeping warm and staying active usually helps." },
  ],
  related: [
    { href: "/treatments/total-hip-replacement/", t: "Total hip replacement", d: "For advanced hip arthritis.", icon: "hip" },
    { href: "/conditions/avascular-necrosis-hip/", t: "Avascular necrosis", d: "A different cause of hip pain in younger adults.", icon: "bone" },
    { href: "/hip/", t: "Hip pain overview", d: "Causes and treatments for hip problems.", icon: "hip" },
  ],
  cta: { head: "Hip *holding* you back?", lede: "Tell us about your hip and bring any X-rays. You will get a plain plan for your stage.", topic: "hip arthritis" },
};
export default d;
