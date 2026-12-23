import type { Cx } from "./types";

const d: Cx = {
  slug: "knee-osteoarthritis", title: "Knee osteoarthritis", joint: "knee", reviewed: "2026-12-03",
  alt: ["Knee arthritis", "Wear and tear of the knee", "Osteoarthritis of the knee"],
  metaTitle: "Knee Osteoarthritis: Symptoms, Stages and Treatment in Gurugram | Dr. Sumit Anand",
  metaDesc: "Knee osteoarthritis explained: early signs, how it progresses, what raises the risk, how it is diagnosed and every treatment from exercise to knee replacement. Dr. Sumit Anand, Miracle Apollo Spectra, Gurugram.",
  parent: { href: "/knee/", t: "Knee" },
  hero: {
    lines: ["When the knee's", "*cushion* wears thin."], eyebrow: "Knee osteoarthritis",
    lede: "Osteoarthritis is the most common reason for knee pain after 45. The smooth cartilage that covers the ends of the bones slowly thins, the bone underneath reacts, and the knee becomes stiff and painful. Most people manage it well for years with the right exercise and care. Surgery is for when it stops working.",
    quick: [
      { k: "What it is", v: "Gradual wear of the cartilage and changes in the bone of the knee" },
      { k: "Main signs", v: "Pain on stairs and walking, morning stiffness, swelling, a creaky knee" },
      { k: "First treatment", v: "Exercise, weight care and pain relief, not surgery" },
    ],
    chips: ["Pain on stairs", "Stiff mornings", "Creaking", "Swelling"],
    pic: { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand examining a patient's knee", cap: "Every plan starts with an examination" },
    stage: { cart: 0.2, spur: 0.9, hot: 0.7 },
  },
  order: ["feels", "story", "why", "alike", "confirm", "ladder", "myths", "nums", "todo", "flags"],
  feels: {
    label: "How it feels", head: "Six signs most people *notice* first.", lede: "Symptoms build slowly over months or years and often come and go. Bad days and good days are normal.",
    clock: { t: "When it hurts most", vals: [0.7, 0.55, 0.85, 0.35], d: "Stiffness after rest and pain that builds through an active day are typical. Pain that wakes you every night is worth reporting." },
    items: [
      { t: "Pain with use", icon: "knee", size: "big", d: "An ache inside or around the knee that comes on with walking, standing, stairs or getting up from a chair, and eases with rest. In later stages it can be present at rest too.", pic: { ph: "Person pausing on a staircase holding the knee" } },
      { t: "Morning stiffness", icon: "clock", d: "The knee feels stiff for a short time after waking or sitting, usually loosening within 30 minutes." },
      { t: "Swelling", icon: "spark", d: "The knee may look puffy after a busy day, as the lining makes extra fluid." },
      { t: "Creaking and grinding", icon: "route", d: "A crackling feeling, called crepitus, as the rough surfaces move. On its own it is not harmful." },
      { t: "Changing shape", icon: "scan", size: "wide", d: "Over years, wear on the inner side can make the leg bow outwards, and the knee may not fully straighten or bend. This changes how you walk.", pic: { ph: "Standing X-ray showing a bowed leg from inner knee arthritis" } },
      { t: "Giving way", icon: "alert", d: "Weak thigh muscles and pain can make the knee feel unsteady, especially on uneven ground." },
    ],
  },
  story: {
    label: "How it changes", head: "Four stages, usually over *years*.", lede: "Scroll to see how the joint changes. Doctors often grade knee arthritis from 1 to 4 on an X-ray. The grade does not always match the pain you feel.",
    steps: [
      { tag: "Healthy knee", t: "Smooth and *cushioned*.", d: "Smooth cartilage covers the ends of the thigh and shin bones, and two menisci spread the load. The bones glide with very little friction, and the joint space looks clear on X-ray.", s: { cart: 1 } },
      { tag: "Grade 1 to 2", t: "Early *thinning*.", d: "The cartilage begins to soften and thin, often on the inner side. Small bony edges, called spurs, may start to form. Pain comes after long walks or sport, and settles with rest. Exercise works especially well at this stage.", s: { cart: 0.75, spur: 0.3, hot: 0.25 } },
      { tag: "Grade 3", t: "The gap *narrows*.", d: "The joint space narrows on X-ray as cartilage is lost. Spurs grow, and the lining becomes irritated, causing swelling. Pain shows up on most days, and stairs become hard. Most people still do well with non-surgical care.", s: { cart: 0.4, spur: 0.7, hot: 0.55 } },
      { tag: "Grade 4", t: "Bone on *bone*.", d: "In parts of the joint, the cartilage has worn through and bone rubs on bone. The knee may bow and stiffen. When pain limits walking and sleep despite good care, knee replacement is the usual answer.", s: { cart: 0, spur: 1, hot: 0.85 } },
      { tag: "After replacement", t: "New *surfaces*.", d: "In a partial or total knee replacement, the worn surfaces are replaced with metal and a smooth plastic insert. Most people get lasting pain relief and walk with more confidence.", s: { implant: 1 } },
    ],
  },
  why: {
    head: "Wear is not just *age*.", lede: "Osteoarthritis is not simply wear and tear. It is the joint's response to load, injury and genes over time. Some risks you can change.",
    can: ["Extra body weight", "Weak thigh muscles", "Low activity", "Jobs with heavy kneeling or squatting", "Untreated knee injuries"],
    cannot: ["Age over 45", "Being a woman", "Family history", "A past fracture or ligament tear", "Leg shape such as bow legs"],
    pic: { ph: "Older couple walking together in a park" },
    note: "Each extra kilogram of body weight puts several kilograms of extra force through the knee with every step. That is why **even modest weight loss** often eases pain.",
  },
  alike: {
    head: "Pain that *looks* like arthritis.", lede: "Not every painful knee over 45 is osteoarthritis. These conditions can feel similar but are treated differently.",
    items: [
      { t: "Meniscus tear", clue: "Catching or locking", d: "A torn meniscus can cause sharp pain on twisting and a knee that locks. Worn menisci and arthritis often occur together, which is why the examination matters more than the scan." },
      { t: "Pain from the hip or back", clue: "Knee looks normal on tests", d: "Hip arthritis and nerve irritation from the back can cause pain felt in the knee. A hip and back check is part of every knee assessment." },
      { t: "Inflammatory arthritis or gout", clue: "Hot, very swollen joints", d: "Rheumatoid arthritis and gout cause more heat and swelling, often in several joints. Blood tests and joint fluid tests help tell them apart." },
    ],
  },
  confirm: {
    head: "Diagnosis is *simple*.", lede: "Most knee osteoarthritis is diagnosed from your story, an examination and a standing X-ray. An MRI is rarely needed.",
    steps: [
      { t: "Your story", d: "Where it hurts, when, what makes it better or worse, and what you can no longer do.", pic: { src: "tashkent-opd-xray-consultation.webp", alt: "Dr. Sumit Anand discussing knee symptoms with a patient" } },
      { t: "Examination", d: "Movement, swelling, alignment, muscle strength, and a check of the hip and back.", pic: { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand examining the knee" } },
      { t: "Standing X-ray", d: "Taken while standing, so the true joint space under load can be seen.", pic: { src: "schulthess-long-leg-xray.webp", alt: "Long-leg standing X-ray used to assess knee alignment" } },
    ],
  },
  ladder: {
    head: "Treatment climbs *one step* at a time.", lede: "Most people never need the top steps. You move up only when the step below no longer gives you the life you want.",
    steps: [
      { tag: "Step 1", t: "Exercise and weight care", d: "Strengthening and low-impact exercise are the core treatment for every stage. Losing extra weight reduces pain." },
      { tag: "Step 2", t: "Physio and pain relief", d: "A guided physio plan, plus pain gels or tablets for bad spells, used safely." },
      { tag: "Step 3", t: "Injections and braces", d: "A steroid injection can calm a flare for weeks. An unloader brace or walking stick can take pressure off." },
      { tag: "Step 4", t: "Partial knee replacement", d: "When wear is limited to one part of the knee, only that part is replaced.", href: "/treatments/partial-knee-replacement/" },
      { tag: "Step 5", t: "Total knee resurfacing", d: "For advanced wear across the knee, when pain limits daily life.", href: "/treatments/total-knee-replacement/" },
    ],
  },
  myths: {
    head: "What people *believe*, and what is true.",
    items: [
      { m: "Exercise will wear my knee out faster.", f: "The opposite. Regular, well-chosen exercise reduces pain and improves function in knee arthritis, and is recommended for everyone with it." },
      { m: "A keyhole clean-out will fix my arthritic knee.", f: "Trials show arthroscopic washout and trimming does not help knee arthritis more than physio and medicines. We do not offer it for arthritis." },
      { m: "My X-ray looks bad, so my pain must be bad.", f: "X-ray changes and pain do not always match. Treatment is based on how the knee affects your life, not on the picture alone." },
      { m: "I should wait as long as possible for a replacement.", f: "There is no prize for waiting once good non-surgical care has failed. Long waits can lead to weak muscles and a stiffer knee." },
    ],
  },
  nums: {
    head: "Knee arthritis in *numbers*.", lede: "Large studies help put your knee in context.",
    items: [
      { n: 28.7, suffix: "%", t: "of adults in Indian population studies had knee osteoarthritis, rising with age.", src: "Pal CP et al. Indian J Orthop, 2016" },
      { n: 10, suffix: "%", t: "weight loss with diet and exercise gave less pain and better function than exercise alone in the IDEA trial.", src: "Messier SP et al. JAMA, 2013" },
      { n: 1, suffix: "st", t: "line treatment in national guidance is therapeutic exercise, with weight care where needed.", src: "NICE guideline NG226, 2022" },
    ],
  },
  todo: {
    head: "Five things for *this week*.", lede: "Small steps that help most knees with arthritis. Tick them off as you go.",
    items: ["Do 10 minutes of thigh-strengthening exercises each day", "Take a 15-minute walk on flat ground, or cycle", "Swap deep squats and floor sitting for a chair", "Wear cushioned, supportive shoes", "Note which activities hurt, to discuss at your visit"],
  },
  flags: {
    head: "See a doctor *soon* if:", note: "These are not typical of osteoarthritis and need checking.",
    items: ["The knee is hot, red and very swollen", "You have a fever with knee pain", "The knee suddenly locks or gives way", "You cannot take weight on the leg", "Pain wakes you every night", "Pain started after a fall or injury"],
  },
  doctor: {
    head: "Honest advice, *before* any surgery.", src: "knee-replacement-surgery-team.webp", alt: "Dr. Sumit Anand with his surgical team",
    text: "Dr. Sumit Anand trained in joint replacement at AIIMS, New Delhi, and completed fellowships in the USA, Germany and Switzerland. Most patients he sees with knee arthritis start with an exercise plan. When surgery is needed, he explains whether a partial or total knee replacement fits your knee.",
  },
  faqs: [
    { q: "Can knee osteoarthritis be reversed?", a: "Lost cartilage does not grow back, but symptoms can improve a lot. Many people have less pain and better function after a few months of exercise and weight care, even though the X-ray does not change." },
    { q: "Is walking good for knee arthritis?", a: "Yes. Walking on flat ground, cycling and swimming are good choices. Start with what is comfortable and build up slowly. Some ache during or after exercise is acceptable if it settles within a day." },
    { q: "Do supplements like glucosamine help?", a: "Large trials have not shown a clear benefit from glucosamine or chondroitin for most people. They are generally safe, but exercise and weight care have much stronger evidence." },
    { q: "Are knee injections useful?", a: "A steroid injection can ease a flare for a few weeks to months. Other injections, such as hyaluronic acid or PRP, have mixed evidence. We discuss the pros and cons for your knee." },
    { q: "When should I think about knee replacement?", a: "When pain limits walking, sleep and daily life despite a good trial of exercise, weight care and pain relief, and the X-ray shows advanced wear. It is your decision, made with clear information." },
    { q: "Can young people get knee arthritis?", a: "Yes, especially after a knee injury such as a ligament or meniscus tear, or with a bow-legged alignment. Treatment in younger people focuses on keeping the knee for as long as possible." },
    { q: "Should I stop sitting on the floor?", a: "Deep squatting and cross-legged sitting put high load on a worn knee. Using a chair or a raised seat often reduces pain." },
    { q: "Will a knee brace help?", a: "An unloader brace can ease pain when wear is mainly on one side of the knee. A simple sleeve can make the knee feel more secure." },
  ],
  related: [
    { href: "/treatments/partial-knee-replacement/", t: "Partial knee replacement", d: "When only one part of the knee is worn.", icon: "knee" },
    { href: "/treatments/total-knee-replacement/", t: "Total knee resurfacing", d: "For advanced wear across the knee.", icon: "knee" },
    { href: "/conditions/meniscus-tear/", t: "Meniscus tear", d: "A common cause of knee pain that can look similar.", icon: "scope" },
  ],
  cta: { head: "Knee pain *slowing* you down?", lede: "Send a line about your knee and bring any X-rays. You will leave with a plan for your stage, starting with what you can do yourself.", topic: "knee arthritis" },
};
export default d;
