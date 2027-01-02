// Partial knee replacement (unicompartmental knee replacement). Content reviewed against TOPKAT (Lancet 2019),
// National Joint Registry analyses (Liddle et al., Lancet 2014; BJJ 2016) and standard patient-selection criteria.
// Numbers marked as "typical" need Dr. Anand's sign-off before launch.

export const compartments = [
  {
    id: "inner",
    t: "Inner side",
    tech: "Medial compartment",
    share: "About 9 in 10 partial knees",
    d: "The inner side carries more of your weight with every step, so it is where arthritis usually starts. Pain sits on the inside of the knee, stairs hurt, and the leg slowly bows outward. This is the most common partial knee replacement by far.",
    img: "Standing X-ray: inner side bone on bone, outer side with a clear gap",
  },
  {
    id: "outer",
    t: "Outer side",
    tech: "Lateral compartment",
    share: "A small share of partial knees",
    d: "Wear on the outer side is less common and often follows an old injury or a meniscus removed years ago. The knee may drift into a knock-knee shape. An outer-side partial knee is technically more demanding and is chosen with care.",
    img: "Standing X-ray: outer side worn, knock-knee shape",
  },
  {
    id: "front",
    t: "Behind the kneecap",
    tech: "Patellofemoral compartment",
    share: "Chosen for isolated kneecap arthritis",
    d: "Here only the groove behind the kneecap is worn. Pain comes with stairs, squatting and getting up from a chair, and the rest of the knee feels normal. A kneecap replacement resurfaces just this groove. It suits fewer people and is weighed against a total knee.",
    img: "Side X-ray: narrowed space behind the kneecap",
  },
];

export const vsRows = [
  { k: "Cut on the skin", p: "About 8 to 10 cm", t: "About 12 to 18 cm", pv: 45, tv: 85 },
  { k: "Hospital stay", p: "3 to 4 days", t: "3 to 4 days", pv: 75, tv: 75 },
  { k: "Back to light daily life", p: "About 3 to 6 weeks", t: "About 6 to 12 weeks", pv: 40, tv: 80 },
  { k: "Typical bend afterwards", p: "Often 120 degrees or more", t: "Often 110 to 120 degrees", pv: 92, tv: 80 },
  { k: "Ligaments kept", p: "All four, including the ACL", t: "Usually the ACL is removed", pv: 100, tv: 60 },
];

export const fit = [
  { icon: "pin", t: "Pain you can point to", f: "One side hurts", b: "Pain that sits mainly on the inner side, or mainly on the outer side, points to wear in one compartment. Pain spread over the whole knee often means the whole joint is involved." },
  { icon: "scan", t: "X-rays that agree", f: "One side bone on bone", b: "Standing X-rays show the worn side has lost its cartilage gap, while the other side keeps a healthy gap. Stress X-rays, taken while the knee is gently pushed, confirm the good side is really good." },
  { icon: "ligament", t: "A working ACL", f: "The knee feels stable", b: "Most partial knee designs need an intact anterior cruciate ligament to guide movement. He tests it in clinic, and checks it again during surgery before the final step." },
  { icon: "route", t: "A bow that straightens", f: "The deformity corrects", b: "If the bowed leg straightens when the knee is gently stressed, the ligaments on the other side are healthy. A knee that is bent and stiff usually needs a total knee." },
  { icon: "knee", t: "A knee that still bends", f: "Good movement before surgery", b: "A knee that bends past about 100 degrees and almost fully straightens does well. Movement after surgery tends to follow movement before it." },
  { icon: "blood", t: "Not inflammatory arthritis", f: "Wear, not inflammation", b: "Rheumatoid and other inflammatory arthritis affect the whole joint lining, so a partial knee is not suitable. It is designed for osteoarthritis and some cases of bone death on one side." },
];

export const steps = [
  { n: "01", t: "Anaesthesia", d: "Usually a spinal injection makes you numb from the waist down, with medicine to make you sleepy if you wish. A nerve block around the thigh gives pain relief afterwards.", img: "Anaesthetist preparing the spinal injection" },
  { n: "02", t: "A small opening", d: "A cut of about 8 to 10 cm beside the kneecap. The kneecap is moved aside, not turned over, and the main thigh muscle is largely left alone.", img: "Marked incision line on the knee" },
  { n: "03", t: "A final check", d: "He looks directly at the worn side, the healthy side, the kneecap and the ACL. The knee may turn out to be more worn than the X-rays showed. Then a total knee is done instead, a change you agree to before surgery.", img: "Inside view of the knee: one side worn, one side healthy" },
  { n: "04", t: "Shaping the bone", d: "Precise guides remove a thin layer of worn bone on that one side, a few millimetres at a time. This is from the end of the thigh bone and the top of the shin bone.", img: "Cutting guide fixed on the shin bone" },
  { n: "05", t: "Trial and balance", d: "Trial parts go in first. He bends and straightens the knee and checks how tight the ligaments are. He then picks the bearing thickness that lets the knee move freely without being loose.", img: "Trial components in place, knee bent to 90 degrees" },
  { n: "06", t: "Final implants", d: "The metal parts are fixed to the bone, usually with bone cement, and the plastic bearing is placed between them. Local anaesthetic is injected around the joint before the wound is closed.", img: "Final partial knee implant before closure" },
];

export const recovery = [
  { when: "Day 0 to 1", t: "On your feet", d: "Most people stand and walk with a walker the same evening or the next morning. Pain is controlled with the nerve block, tablets and ice. Ankle pumps start straight away to keep blood moving.", img: "Patient walking with a walker beside the physiotherapist" },
  { when: "Day 2 to 4", t: "Stairs, then home", d: "Stair practice starts from about day 2. You go home on day 3 or 4. By then you can walk safely, manage a few stairs and get in and out of bed. A physiotherapy plan goes home with you.", img: "Patient climbing hospital stairs with a stick" },
  { when: "Day 12 to 15", t: "First review", d: "Dr. Anand checks the wound, removes stitches or clips if needed and looks at how far the knee bends. Most people are moving from a walker to a stick by now.", img: "Wound check and bend measurement in clinic" },
  { when: "Weeks 3 to 6", t: "Walking freely", d: "Many people walk without a stick at around three to four weeks. Desk work often restarts at two to four weeks. Driving restarts at around three to six weeks, once you can brake firmly and are off strong pain medicines.", img: "Patient walking outdoors without support" },
  { when: "Month 3", t: "Back to normal days", d: "Long walks, cycling and swimming are usually comfortable. Swelling settles a little more each week. Most people forget about the knee for much of the day.", img: "Patient cycling on a stationary bike" },
  { when: "Month 6 to 12", t: "Fully settled", d: "The knee keeps improving for up to a year. Golf, doubles tennis, hiking and travel are realistic goals. Running and jumping sports are discussed case by case.", img: "Patient on a hiking trail" },
];

export const risks = [
  { t: "Infection", how: "Uncommon", d: "Under 1 in 100 in most series. Antibiotics are given at surgery, and the theatre follows strict sterile steps. A deep infection may need further surgery." },
  { t: "Blood clots", how: "Uncommon", d: "Walking early, ankle exercises, mechanical calf pumps and aspirin for a few weeks reduce clots in the leg veins. You may get a different blood thinner if your own risk calls for it." },
  { t: "Stiffness or ongoing pain", how: "Occasional", d: "A few people have a knee that stays stiff or aches. Physiotherapy helps most. Pain without a clear cause is one reason some partial knees are later converted." },
  { t: "Arthritis in another part", how: "The main long-term reason for a redo", d: "Wear can slowly appear in a compartment that was healthy. If it becomes painful, the partial knee is usually converted to a total knee." },
  { t: "Loosening or bearing movement", how: "Uncommon", d: "Over years, an implant can loosen. In designs with a mobile plastic bearing, the bearing can rarely slip out of place and needs a short operation." },
  { t: "Fracture, nerve or vessel injury", how: "Rare", d: "A break in the shin bone near the implant, or injury to a nerve or blood vessel, is rare and is treated if it happens." },
];

export const evidence = [
  { big: "528", unit: "patients", t: "TOPKAT randomised trial", d: "People with inner-side arthritis were randomly given a partial or a total knee across 27 UK hospitals. At five years, pain and function scores were similar, and so were complication rates. The partial knee was the more cost-effective choice.", src: "Beard DJ et al. The Lancet, 2019" },
  { big: "100,000+", unit: "matched patients", t: "National registry comparison", d: "This comes from the National Joint Registry for England and Wales. People who had a partial knee stayed in hospital for less time than matched people who had a total knee. They also had fewer serious complications, such as blood clots, heart attacks and deep infection. Their chance of a later redo operation was higher.", src: "Liddle AD et al. The Lancet, 2014" },
  { big: "Experience", unit: "matters", t: "Results by surgeon practice", d: "Registry data compare surgeons who use partial knees regularly, for a good share of their knee replacements, with surgeons who use them now and then. The regular users have lower redo rates. Careful selection and practice both count.", src: "Liddle AD et al. Bone Joint J, 2016" },
];

export const faqs = [
  { q: "Is a partial knee better than a total knee?", a: "Neither is better for everyone. For a knee worn on one side only, with a healthy ACL, a partial knee has clear gains. It usually means a quicker recovery, a more natural feel and fewer serious complications. A total knee is the more reliable choice when wear is spread across the knee, the ligaments are damaged or the knee is bent and stiff. The X-rays and the examination decide." },
  { q: "How long does a partial knee replacement last?", a: "In large national registries, close to 9 in 10 partial knees are still in place at 10 years. Many last far longer. Total knees in the same registries last slightly longer on average. If a partial knee wears out or arthritis appears elsewhere in the knee, it can usually be converted to a total knee." },
  { q: "Can a partial knee be changed to a total knee later?", a: "Yes. Healthy bone was kept the first time. So changing a partial knee to a total knee is usually simpler than redoing a total knee. Results after conversion are generally good, though not always quite as good as a first total knee." },
  { q: "Will I be able to sit cross-legged or squat?", a: "Partial knees often bend further than total knees, and some people do sit on the floor again. Deep squatting and sitting cross-legged for long periods put heavy load on the implant, so Dr. Anand discusses what is sensible for your knee rather than giving one rule for everyone." },
  { q: "Am I too young or too heavy for a partial knee?", a: "Older guidance set strict limits on age and weight. Newer evidence shows many younger and heavier people do well when the knee itself is suitable. Your activity level, weight and expectations are discussed openly, because they affect how long any implant lasts." },
  { q: "Is the operation done with a robot or computer?", a: "Partial knees are done with precise instrument guides, and some surgeons add robot/navigation or a robotic arm. What matters most is correct patient selection and accurate placement. Ask Dr. Anand which method he plans for your knee and why." },
  { q: "How painful is the recovery?", a: "Most people find the pain after a partial knee milder and shorter than after a total knee. A nerve block, regular tablets, ice and early walking keep it manageable. Night aching can last a few weeks and slowly settles." },
  { q: "What does a partial knee replacement cost, and does insurance cover it?", a: "The cost depends on the implant, the room category and your insurance. Most health insurance policies cover knee replacement when it is medically needed. The hospital gives a written estimate after your consultation, so you know the figure before deciding." },
];

export const related = [
  { href: "/treatments/total-knee-replacement/", t: "Total knee resurfacing", d: "When wear is spread across the knee.", icon: "knee" },
  { href: "/treatments/navigation-knee-replacement/", t: "Robot/navigation knee replacement", d: "Computer-measured alignment for difficult knees.", icon: "scan" },
  { href: "/knee/", t: "Knee care overview", d: "Every knee treatment, in the order they are tried.", icon: "route" },
];
