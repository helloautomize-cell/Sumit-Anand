import type { Tx } from "./types";

const d: Tx = {
  slug: "partial-hip-replacement", title: "Partial hip replacement", body: "Hip",
  alt: ["Hip hemiarthroplasty", "Hemiarthroplasty for femoral neck fracture"],
  metaTitle: "Partial Hip Replacement in Gurugram | Dr. Sumit Anand",
  metaDesc: "Partial hip replacement for a broken hip, by Dr. Sumit Anand in Gurugram: types of hip fracture, partial or total, timing, the operation and recovery.",
  parent: { href: "/hip/", t: "Hip care" }, reviewed: "2026-12-03",
  hero: {
    variant: "split", lines: ["Partial hip", "*replacement*", "in Gurugram"], eyebrow: "Dr. Sumit Anand, Miracle Apollo Spectra",
    lede: "An older adult may break the neck of the thigh bone in a fall. The broken ball of the hip often cannot heal. A partial hip replacement, also called a hemiarthroplasty, replaces only the ball. The person can stand and walk again within a day or two. Speed matters: surgery within a day or two of the fall gives the strongest chance of recovery.",
    pics: [
      { src: "hip-replacement-operating-theatre.webp", alt: "Dr. Sumit Anand operating on a hip", cap: "Hip surgery at Miracle Apollo Spectra, Gurugram" },
      { ph: "Older patient standing with a walker and physiotherapist the day after surgery" },
    ],
    kept: { t: "The goals", items: ["Surgery within a day or two", "Standing the next day", "Pain relief from the first day", "Back to where you lived before"] },
    stat: { n: 36, suffix: "h", t: "the target time from arrival to surgery in UK hip fracture standards" },
  },
  ribbon: ["Surgery within 24 to 48 hours", "Standing the day after", "Only the ball is replaced", "Cemented stems for most", "Hospital stay of about 3 to 4 days", "Rehab starts on day one"],
  order: ["what", "explore", "vs", "op", "recovery", "fit", "evidence", "risks", "doctor"],
  what: {
    head: "Replacing the *broken* ball.",
    paras: [
      "The hip is a ball and socket joint. In older adults, a fall onto the side can break the narrow neck just below the ball. When the broken bone has moved out of place, the blood supply to the ball is usually torn. The ball would not heal reliably if it were simply pinned back in place.",
      "A partial hip replacement removes the broken ball and replaces it with a metal or ceramic ball on a stem that fits inside the thigh bone. The patient's own socket is kept. The new hip is firm straight away. People can stand and put full weight on the leg, usually the day after surgery.",
      "Hip fractures are serious injuries in older adults. Long periods in bed bring pneumonia, clots, bed sores and confusion. That is why the operation is done as soon as it is safe, usually within one or two days. The heart, blood and medicines are checked first.",
    ],
  },
  explore: {
    label: "Types of hip fracture", head: "Where it breaks decides the *repair*.", lede: "Not every broken hip needs a replacement. The site of the break and how far it has moved guide the operation.",
    caption: "Hip fracture types on X-ray",
    items: [
      { id: "disp", t: "Displaced neck fracture", tech: "Displaced intracapsular", share: "Usually needs replacement", d: "The break is inside the joint capsule and the ball has shifted. The blood supply to the ball is often damaged, so the ball is replaced with a partial or total hip replacement.", img: "X-ray of a displaced femoral neck fracture" },
      { id: "undisp", t: "Undisplaced neck fracture", tech: "Undisplaced intracapsular", share: "Often fixed with screws", d: "The break is inside the capsule but has not moved. The blood supply may still be intact. So the bone is often held with screws and allowed to heal, especially in younger or fitter people.", img: "X-ray of an undisplaced femoral neck fracture fixed with screws" },
      { id: "extra", t: "Break below the neck", tech: "Extracapsular (intertrochanteric)", share: "Fixed with a nail or plate", d: "The break is lower down, outside the joint, where the blood supply is good. It heals well, so it is fixed with a nail inside the bone or a plate and screw, not replaced.", img: "X-ray of an intertrochanteric fracture fixed with a nail" },
    ],
  },
  vs: {
    label: "Partial or total", head: "Two ways to replace a *broken* hip.", lede: "For a displaced neck fracture (a break that has moved), both partial and total hip replacement are used. Guidelines suggest a total hip for people who were walking well and are fit and mentally sharp.",
    a: "Partial hip", b: "Total hip", pics: ["X-ray of a partial hip replacement: new ball, own socket", "X-ray of a total hip replacement: new ball and new socket"], at: ["100% 50%", "0% 50%"],
    rows: [
      { k: "What is replaced", a: "The ball only", b: "Ball and socket", av: 45, bv: 90 },
      { k: "Operation time", a: "Shorter", b: "Slightly longer", av: 45, bv: 65 },
      { k: "Dislocation risk", a: "Lower", b: "Somewhat higher", av: 30, bv: 50 },
      { k: "Usually chosen for", a: "Frailer, lower demand", b: "Active, independent walkers", av: 60, bv: 85 },
      { k: "Function at 2 years", a: "Good", b: "Slightly better", av: 75, bv: 82 },
    ],
  },
  op: {
    head: "Fast, safe, and on your feet *tomorrow*.",
    steps: [
      { t: "Getting ready", d: "Pain relief, often a nerve block in the groin, is given in the emergency department. Blood tests, ECG and blood thinners are checked so surgery is not delayed.", img: "Nerve block being given for hip fracture pain" },
      { t: "Anaesthesia", d: "A spinal anaesthetic is often used, with light sedation. It is gentle on older patients and gives pain relief after surgery.", img: "Spinal anaesthesia in the lateral position" },
      { t: "Removing the broken ball", d: "The broken ball is removed through a cut on the side of the hip. It is measured so the new ball matches its size.", img: "Removed broken femoral head being measured" },
      { t: "Preparing the thigh bone", d: "The thigh bone is shaped to take the stem. In older bone the stem is usually fixed with bone cement for a secure hold.", img: "Rasp preparing the thigh bone for the stem" },
      { t: "Fitting the new ball", d: "The stem and new ball are fitted, and the ball is placed into your own socket. The surgeon checks that the hip is firm and the leg length is right.", img: "Partial hip implant in place" },
      { t: "Closing", d: "Muscles and skin are closed in layers. You go to recovery and then the ward, where rehab starts the next morning.", img: "Wound closure and dressing" },
    ],
    end: "A partial hip replacement usually takes about **1 hour**. Most people stand with help **the day after surgery**.",
  },
  recovery: {
    head: "Rehab starts on *day one*.", lede: "Recovery after a hip fracture depends a lot on health and walking before the fall. A typical timeline:",
    items: [
      { when: "Day 1", t: "Standing", d: "The physiotherapist helps you sit out of bed and stand with a walker. You put full weight on the leg unless told otherwise.", img: "Older patient standing with a walker and physiotherapist" },
      { when: "Day 2", t: "Walking further, first stairs", d: "Walking distance builds each day and stair practice starts when you are ready. Bowel, bladder, eating, drinking and confusion are watched closely, as they often need attention after a fracture.", img: "Patient walking in the ward corridor" },
      { when: "Day 3 to 4", t: "Home or rehab", d: "You go home with support, or to a rehabilitation setting, once walking is safe. If another illness needs treatment first, you stay a little longer. Home is checked for loose rugs, lighting and bathroom rails.", img: "Bathroom with grab rails and raised toilet seat" },
      { when: "Day 12 to 15", t: "First review", d: "Wound check, walking review and a plan for bone strength, including vitamin D, calcium and medicines for osteoporosis.", img: "Clinic review with family present" },
      { when: "Weeks 6 to 12", t: "More independence", d: "Most people move from a walker to a stick. Balance and strength exercises reduce the risk of another fall.", img: "Patient doing balance exercises" },
      { when: "Month 3 to 12", t: "Settling", d: "Many people return close to their walking before the fall, though some need more support than before. Progress continues for months.", img: "Patient walking in a garden with a stick" },
    ],
  },
  fit: {
    label: "Which operation?", head: "Six things that shape the *plan*.", lede: "The type of fracture comes first. Then these factors help decide between partial and total hip replacement.",
    wa: "my parent's hip fracture",
    items: [
      { icon: "route", t: "Walking before the fall", f: "Independent outdoors?", b: "People who walked outdoors with no more than a stick tend to do better with a total hip. Those who walked little do well with a partial hip." },
      { icon: "spark", t: "Memory and thinking", f: "Clear or confused", b: "Dementia raises the risk of a total hip slipping out of place. So a partial hip is often preferred for people with serious memory problems." },
      { icon: "blood", t: "General health", f: "Heart, lungs, kidneys", b: "A shorter, simpler operation suits frailer patients. Health problems are treated quickly so surgery is not delayed." },
      { icon: "hip", t: "Arthritis in the hip", f: "Was the hip already worn?", b: "If the socket was already arthritic, a total hip replacement deals with both the fracture and the arthritis." },
      { icon: "bone", t: "Bone quality", f: "Osteoporosis", b: "Soft bone is why the hip broke. Cemented stems give a secure hold in soft bone, and bone strength treatment starts after surgery." },
      { icon: "clock", t: "Time since the fall", f: "Sooner is safer", b: "Surgery within a day or two of the fall is linked with fewer complications and better survival. Delay should only be for problems that can be quickly corrected." },
    ],
    tests: [
      { ph: "Hip X-ray in the emergency department", t: "X-rays", d: "Pelvis and hip X-rays show the fracture type." },
      { ph: "Blood tests and ECG before surgery", t: "Health checks", d: "Blood count, kidneys, heart rhythm and blood thinners are checked quickly." },
      { ph: "Family conversation with the surgeon at the bedside", t: "Family talk", d: "Walking, memory and home life before the fall help choose the operation." },
    ],
  },
  evidence: {
    head: "What large studies *show*.", lede: "Hip fracture care is well researched. These findings shape how it is done.",
    items: [
      { big: "1,495", count: 1495, unit: "patients", t: "HEALTH trial", d: "People aged 50 and over with a displaced neck fracture were randomly given a partial or total hip. At two years, the rate of further surgery was similar. Function was slightly better with total hips, but dislocation was more common.", src: "HEALTH Investigators. N Engl J Med, 2019" },
      { big: "Early", unit: "surgery helps", t: "Timing", d: "Studies and national audits link surgery within 24 to 48 hours of admission with fewer complications and fewer deaths. This is why guidelines push for fast surgery once medical problems are corrected.", src: "NICE guideline CG124; national hip fracture audits" },
      { big: "Cement", unit: "for most stems", t: "Fixing the stem", d: "In older adults with soft bone, cemented stems have lower rates of fracture around the implant and of thigh pain than uncemented stems. Guidelines recommend them for hip fracture.", src: "NICE guideline CG124; WHiTE 5 trial, N Engl J Med 2022" },
    ],
  },
  risks: {
    head: "Honest about the *risks*.", lede: "A hip fracture is a serious injury, and older patients often have other health problems. He talks these through with you and your family.",
    ph: "Dr. Anand speaking with a patient's family on the ward",
    items: [
      { t: "Confusion after surgery", how: "Common in older adults", d: "Delirium can follow surgery, especially with dementia. Good pain control, fluids, glasses, hearing aids and familiar faces help." },
      { t: "Chest infection or clots", how: "Uncommon", d: "Getting up early, breathing exercises and blood thinners reduce these risks." },
      { t: "Dislocation", how: "Uncommon", d: "Less common with a partial hip than a total hip. Movement advice helps prevent it." },
      { t: "Infection", how: "About 1 to 2 in 100", d: "Antibiotics and careful wound care keep this low. A deep infection may need further surgery." },
      { t: "Wear of the socket", how: "Over years", d: "The new ball can slowly wear the natural socket, causing groin pain. A small number later need conversion to a total hip." },
      { t: "Cement reaction", how: "Rare", d: "Rarely, blood pressure drops when cement is used. The anaesthetist watches closely and treats it at once." },
    ],
    urgent: "if the hip gives way with severe pain, the leg looks shorter and turned out, the wound leaks, there is a fever, new confusion, a swollen calf, or shortness of breath.",
  },
  doctor: {
    head: "Fast decisions, *careful* hands.", src: "knee-replacement-surgery-team.webp", alt: "Dr. Sumit Anand with his surgical team in theatre",
    text: "Hip fracture surgery needs a quick plan, a steady team and good joint replacement technique. Dr. Sumit Anand trained in hip and knee replacement at AIIMS, New Delhi, and in fellowships at Englewood, Dresden and Schulthess Klinik in Zurich. He works with the anaesthesia and physiotherapy teams at Miracle Apollo Spectra, Gurugram, so surgery is not delayed.",
  },
  faqs: [
    { q: "My parent has fallen and cannot stand. What should we do?", a: "Keep them still and comfortable. Do not give food or drink, in case surgery is needed. Get them to hospital the same day, or call 108 or 112. A leg that looks shorter and turned out suggests a hip fracture." },
    { q: "Can we leave the bone to heal?", a: "In a neck fracture that has moved out of place, the blood supply to the ball is usually damaged. The ball then often fails to heal or collapses. Weeks in bed waiting for healing also bring serious risks such as pneumonia, clots and bed sores." },
    { q: "Is surgery safe at 85 or 90?", a: "Hip fracture surgery is routinely done in people in their 80s and 90s. Not operating is usually riskier, because it means long immobility and severe pain. The team first checks heart, kidney and blood health and gets them as good as possible." },
    { q: "How soon can surgery be done?", a: "Ideally within 24 to 48 hours of admission. Some problems, such as a very low blood count or a blood thinner that needs reversing, may be corrected first. Delay should be kept short." },
    { q: "Will they walk again?", a: "Most people walk again, usually with a walker at first. Many return close to how they walked before the fall, though some need more support than before. Walking ability before the fall is the strongest guide." },
    { q: "How can another fracture be prevented?", a: "Many steps lower the risk of another fall and fracture. Treat osteoporosis, check vitamin D and review medicines that cause dizziness. At home, improve lighting, remove loose rugs, fit grab rails and do balance exercises." },
    { q: "When is a total hip used instead?", a: "Guidelines suggest a total hip replacement for some people with a displaced neck fracture (a break that has moved). They walked on their own outdoors, are mentally sharp and are fit for a slightly longer operation. It is suggested especially if the hip already had arthritis." },
    { q: "Is it covered by insurance?", a: "Hip fracture surgery is usually covered by health insurance as an emergency. The hospital's insurance desk helps with approvals so surgery is not delayed." },
  ],
  related: [
    { href: "/treatments/total-hip-replacement/", t: "Total hip replacement", d: "Ball and socket replaced, for arthritis or fracture.", icon: "hip" },
    { href: "/treatments/revision-hip-replacement/", t: "Revision hip replacement", d: "When an earlier hip replacement fails.", icon: "revision" },
    { href: "/hip/", t: "Hip care overview", d: "Every hip treatment, in the order they are tried.", icon: "route" },
  ],
  cta: { head: "A broken hip needs a *quick* plan.", lede: "Call or WhatsApp with the X-ray and a short note on how your family member walked before the fall. For an emergency, go to hospital or call 108 or 112.", topic: "a hip fracture in my family" },
};
export default d;
