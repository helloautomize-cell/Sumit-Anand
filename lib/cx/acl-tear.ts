import type { Cx } from "./types";

const d: Cx = {
  slug: "acl-tear", title: "ACL tear", joint: "knee", reviewed: "2026-12-03",
  alt: ["Anterior cruciate ligament tear", "Torn ACL", "ACL injury"],
  metaTitle: "ACL Tear: Symptoms, Tests and Treatment Options in Gurugram | Dr. Sumit Anand",
  metaDesc: "ACL tear explained: the pop and swelling, how it is diagnosed, rehab or reconstruction, what happens if it is left, and how to lower the risk. Dr. Sumit Anand, Miracle Apollo Spectra, Gurugram.",
  parent: { href: "/sports-injuries/", t: "Sports injuries" },
  hero: {
    lines: ["A pop, a swollen knee,", "and a *wobble* that stays."], eyebrow: "ACL tear",
    lede: "The anterior cruciate ligament (ACL) holds the shin bone steady under the thigh bone when you twist, land or change direction. It usually tears in sport, often without any contact. Some people cope well with rehab alone. Others need the ligament rebuilt to stop the knee giving way.",
    quick: [
      { k: "What it is", v: "A tear of the main ligament that stops the knee twisting and shifting" },
      { k: "Main signs", v: "A pop, fast swelling, then a knee that gives way on turning" },
      { k: "Treatment", v: "Structured rehab, with reconstruction if the knee stays unstable or for pivoting sport" },
    ],
    chips: ["Heard a pop", "Swelled fast", "Gives way", "Can't trust it"],
    pic: { ph: "Footballer on the ground holding the knee after a twist" },
    stage: { acl: 0, hot: 0.8 },
  },
  order: ["feels", "story", "confirm", "alike", "ladder", "nums", "myths", "why", "flags", "todo"],
  feels: {
    label: "How it feels", head: "What most people *describe*.", lede: "The story of the injury is often enough to suspect an ACL tear before any scan.",
    clock: { t: "After the injury", vals: [1, 0.7, 0.4, 0.2], d: "Pain and swelling peak in the first days, then settle over a few weeks. Instability is often what remains." },
    items: [
      { t: "A pop and a twist", icon: "spark", size: "big", d: "Most tears happen when the foot is planted and the knee twists or buckles, often while landing, cutting or stopping suddenly. Many people hear or feel a pop and cannot carry on playing.", pic: { ph: "Basketball player landing awkwardly on one leg" } },
      { t: "Fast swelling", icon: "alert", d: "The knee swells within hours as the torn ligament bleeds into the joint." },
      { t: "Giving way", icon: "route", d: "Weeks later, the knee may shift or buckle on turning, stairs or uneven ground." },
      { t: "Loss of trust", icon: "users", d: "Many people describe a knee they no longer trust in sport or daily life." },
      { t: "Hard to straighten", icon: "knee", size: "wide", d: "Early on, swelling and pain can stop the knee straightening fully. A knee that stays locked may also have a torn meniscus, which needs checking.", pic: { ph: "Swollen knee after an ACL injury" } },
      { t: "Pain on the side", icon: "scan", d: "Bone bruising and other injured structures often cause pain on the outer or inner side." },
    ],
  },
  story: {
    label: "What happens inside", head: "From *pop* to unstable knee.", lede: "Scroll to see what happens to the knee after an ACL tear, and why an unstable knee can damage other parts over time.",
    steps: [
      { tag: "Healthy knee", t: "The ACL holds the *centre*.", d: "The ACL runs through the middle of the knee, from the thigh bone to the shin bone. It stops the shin sliding forward and controls twisting.", s: { acl: 1 } },
      { tag: "The injury", t: "The ligament *tears*.", d: "During a twist or awkward landing, the ACL tears, usually completely. Blood fills the joint and the knee swells fast. Other parts, such as the meniscus, can be injured at the same time.", s: { acl: 0, hot: 1 } },
      { tag: "First weeks", t: "Swelling *settles*.", d: "With early physio, swelling goes down and movement returns. The torn ACL does not usually heal back on its own, but the muscles can learn to protect the knee.", s: { acl: 0, hot: 0.35 } },
      { tag: "If it keeps giving way", t: "Damage *adds up*.", d: "Each episode of giving way can tear the meniscus or bruise the cartilage. This is why repeated instability is a strong reason to consider reconstruction.", s: { acl: 0, tear: 1, hot: 0.4 } },
      { tag: "Years later", t: "Higher risk of *arthritis*.", d: "Knees that have had an ACL injury, especially with meniscus damage, have a higher risk of arthritis later in life. Strength, a stable knee and a healthy weight help.", s: { acl: 0, tear: 1, cart: 0.55, spur: 0.4, hot: 0.3 } },
    ],
  },
  confirm: {
    head: "How we *confirm* a torn ACL.", lede: "A careful examination is very accurate in experienced hands. An MRI shows the tear and any other injuries.",
    steps: [
      { t: "The injury story", d: "How it happened, the pop, the swelling and whether the knee gives way.", pic: { src: "tashkent-opd-xray-consultation.webp", alt: "Dr. Sumit Anand discussing a knee injury with a patient" } },
      { t: "Lachman and pivot tests", d: "Gentle tests show how far the shin moves forward and whether the knee shifts on twisting.", pic: { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand testing knee ligament stability" } },
      { t: "MRI scan", d: "Confirms the tear and shows meniscus, cartilage and bone bruise injuries.", pic: { ph: "MRI showing a torn anterior cruciate ligament" } },
    ],
  },
  alike: {
    head: "Other injuries with a *similar* story.", lede: "A swollen knee after a twist is not always the ACL. These injuries can look alike, and can also occur with it.",
    items: [
      { t: "Meniscus tear", clue: "Catching, locking, joint-line pain", d: "A torn meniscus causes pain along the joint line and can lock the knee. It often happens with an ACL tear." },
      { t: "Kneecap dislocation", clue: "Kneecap slipped out to the side", d: "The kneecap can slip out and back, causing swelling and a feeling of giving way, especially in young people." },
      { t: "MCL sprain", clue: "Pain on the inner side", d: "The ligament on the inner side of the knee is often injured by a blow from the outside. Most heal with a brace and rehab." },
    ],
  },
  ladder: {
    head: "Two roads, *one* goal: a stable knee.", lede: "Every ACL plan starts with rehab. Reconstruction is added when the knee keeps giving way or you want to return to pivoting sport.",
    steps: [
      { tag: "Week 0 to 2", t: "Settle the knee", d: "Ice, compression, crutches if needed and early exercises to get the knee straight." },
      { tag: "Week 2 to 12", t: "Prehab", d: "Physio to restore movement and strength. A strong knee before surgery recovers better after." },
      { tag: "Decision", t: "Rehab alone or rebuild", d: "Lower-demand activities may do well with rehab alone. Repeated giving way points to reconstruction." },
      { tag: "Surgery", t: "ACL reconstruction", d: "A graft rebuilds the ligament through keyhole cuts, often with meniscus repair.", href: "/treatments/acl-reconstruction/" },
      { tag: "9 months +", t: "Return to sport", d: "Only after strength and hop tests are passed.", href: "/treatments/sports-medicine/" },
    ],
  },
  nums: {
    head: "ACL tears in *numbers*.", lede: "What trials and studies show about treatment choices and returning to sport.",
    items: [
      { n: 72, suffix: "%", t: "of sports knees that filled with blood within hours had an ACL tear in a classic study.", src: "Noyes FR et al. J Bone Joint Surg Am, 1980" },
      { n: 49, suffix: "%", t: "of people who started with rehab had not needed reconstruction at 5 years in the KANON trial.", src: "Frobell RB et al. BMJ, 2013" },
      { n: 51, suffix: "%", t: "lower re-injury rate for each month return to sport was delayed, up to 9 months after surgery.", src: "Grindem H et al. Br J Sports Med, 2016" },
    ],
  },
  myths: {
    head: "ACL myths, *untangled*.",
    items: [
      { m: "A torn ACL always needs surgery.", f: "Not always. Some people do well with structured rehab alone, especially in lower-demand activities. Surgery is for knees that keep giving way or for pivoting sport." },
      { m: "If I can walk, it cannot be the ACL.", f: "Many people walk within days of a full ACL tear. Instability on turning is the clue." },
      { m: "Surgery must be done within days.", f: "Most reconstructions are done once swelling has settled and movement has returned. An urgent operation is needed only for some combined injuries, such as a locked knee." },
      { m: "I can play once the knee feels fine.", f: "Feeling fine is not the same as being ready. Strength and hop tests, and time, lower the re-injury risk." },
    ],
  },
  why: {
    head: "Who *tears* an ACL?", lede: "ACL tears are most common in sports with jumping, cutting and pivoting. Some risks can be trained away.",
    can: ["Poor landing technique", "Weak hip and thigh muscles", "Fatigue late in a game", "No warm-up programme"],
    cannot: ["Female athletes have a higher risk", "A narrow notch in the thigh bone", "A past ACL tear", "Family history of ACL tears"],
    pic: { ph: "Coach teaching a group of players how to land safely" },
    note: "Structured warm-ups that train landing, balance and strength, such as **FIFA 11+**, lower the rate of knee injuries in young athletes.",
  },
  flags: {
    head: "See a specialist *promptly* if:", note: "Early review protects the meniscus and cartilage.",
    items: ["Your knee swelled within hours of a twist", "You heard or felt a pop", "The knee is locked and will not straighten", "The knee keeps giving way", "Your kneecap slipped out of place", "You cannot bear weight"],
  },
  todo: {
    head: "The *first week* after a twist.", lede: "While you wait to be seen, these steps help.",
    items: ["Rest the knee and use crutches if walking hurts", "Ice for 15 minutes a few times a day", "Work on getting the knee fully straight", "Tighten the thigh muscle for 10 seconds, 10 times, several times a day", "Avoid sport and twisting until you are assessed"],
  },
  doctor: {
    head: "From diagnosis to *back on the field*.", src: "ircad-faculty.webp", alt: "Dr. Sumit Anand teaching keyhole surgery as IRCAD faculty",
    text: "Dr. Sumit Anand treats ACL injuries from the first examination to return to play. He is IRCAD faculty for arthroscopy and trained at AIIMS, New Delhi, with fellowships in the USA, Germany and Switzerland. He will tell you plainly whether rehab alone or reconstruction suits your knee and goals.",
  },
  faqs: [
    { q: "Can a torn ACL heal on its own?", a: "A complete ACL tear rarely heals back to normal on its own. But many people can build enough muscle control to have a stable knee for daily life with rehab alone." },
    { q: "Do I need an MRI?", a: "An examination can often diagnose an ACL tear. An MRI confirms it and shows other injuries, such as meniscus tears, which affect the plan." },
    { q: "How soon should I have surgery?", a: "Usually after swelling settles and the knee moves well, often a few weeks after injury. Earlier surgery may be advised if the knee is locked by a torn meniscus." },
    { q: "What if I do not have surgery?", a: "You will need a strong rehab programme and may need to avoid pivoting sports. If the knee keeps giving way, reconstruction can still be done later." },
    { q: "How long is recovery after reconstruction?", a: "Most people walk without crutches in a few weeks, run at about 3 to 4 months and return to pivoting sport at around 9 to 12 months." },
    { q: "Can children tear their ACL?", a: "Yes. Treatment in growing children needs special care to protect the growth plates, and is planned case by case." },
    { q: "Will I get arthritis?", a: "An ACL injury raises the long-term risk of arthritis, especially with meniscus damage. Keeping the knee stable and strong helps protect it." },
    { q: "Can I prevent another ACL tear?", a: "Prevention programmes that train landing, balance and strength reduce the risk. Waiting until you pass return-to-sport tests also helps." },
  ],
  related: [
    { href: "/treatments/acl-reconstruction/", t: "ACL reconstruction", d: "How the ligament is rebuilt.", icon: "ligament" },
    { href: "/conditions/meniscus-tear/", t: "Meniscus tear", d: "Often injured with the ACL.", icon: "knee" },
    { href: "/treatments/sports-medicine/", t: "Sports injury care", d: "Rehab and return-to-sport testing.", icon: "sport" },
  ],
  cta: { head: "Twisted knee, *swollen* fast?", lede: "Send a line about how it happened. You will get a clear answer on whether it is the ACL and what to do next.", topic: "an ACL tear" },
};
export default d;
