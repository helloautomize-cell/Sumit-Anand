import type { Tx } from "./types";

const d: Tx = {
  slug: "acl-reconstruction", title: "ACL reconstruction", body: "Knee",
  alt: ["Anterior cruciate ligament reconstruction", "Arthroscopic ACL reconstruction"],
  metaTitle: "ACL Reconstruction Surgery in Gurugram | Dr. Sumit Anand",
  metaDesc: "ACL reconstruction in Gurugram by Dr. Sumit Anand: surgery or rehab, graft choices, the keyhole operation, recovery and when you can play sport again.",
  parent: { href: "/sports-injuries/", t: "Sports injuries" }, reviewed: "2026-12-03",
  hero: {
    variant: "mosaic", lines: ["ACL", "*reconstruction*", "in Gurugram"], eyebrow: "Dr. Sumit Anand, Miracle Apollo Spectra",
    lede: "A torn anterior cruciate ligament (ACL) leaves many knees unstable when you twist, cut or land. ACL reconstruction rebuilds the ligament with a graft through keyhole surgery. With a staged rehab plan, most active people return to sport at around 9 to 12 months.",
    pics: [
      { src: "knee-arthroscopy-acl-surgery.webp", alt: "Dr. Sumit Anand performing arthroscopic ACL reconstruction", cap: "Keyhole ACL surgery" },
      { ph: "Footballer cutting on the pitch, a year after ACL reconstruction" },
      { ph: "Arthroscopic view of a new ACL graft in place" },
    ],
    kept: { t: "What the plan aims for", items: ["A stable knee for turning and landing", "Protection for the meniscus and cartilage", "A safe, tested return to sport", "Lower risk of a second injury"] },
    stat: { n: 9, suffix: "+", t: "months before cutting and contact sport, to lower the risk of re-injury" },
  },
  ribbon: ["Keyhole surgery, 3 to 4 small cuts", "Day care or one night", "Own-tendon or synthetic graft", "Walking with crutches the same day", "Running at around 3 to 4 months", "Sport at 9 to 12 months, once tests are passed"],
  order: ["what", "vs", "explore", "fit", "op", "recovery", "evidence", "risks", "doctor"],
  what: {
    head: "Rebuilding the knee's *steering* ligament.",
    paras: [
      "The ACL runs diagonally through the middle of the knee, from the thigh bone to the shin bone. It stops the shin sliding forward and twisting under the thigh bone. It usually tears without any contact: a sudden change of direction, a twist on a planted foot, or a bad landing. Many people feel or hear a pop, and the knee swells within hours.",
      "A torn ACL does not heal back on its own in a way that makes the knee firm again. Some people manage well with rehab alone, especially if they avoid sports with twisting. Others find the knee gives way, and each episode of giving way risks tearing the meniscus or damaging the cartilage.",
      "ACL reconstruction replaces the torn ligament with a graft. The graft is most often taken from your own hamstring tendons, patellar tendon or quadriceps tendon. The graft is passed through tunnels drilled in the thigh and shin bones and fixed at both ends. Over months, it remodels into a new ligament.",
    ],
  },
  vs: {
    label: "Rehab or surgery", head: "Two paths after an ACL *tear*.", lede: "Both are valid. The choice depends on your sport, how the knee behaves and whether other parts are damaged.",
    a: "Rehab first", b: "Reconstruction", pics: ["Athlete doing single-leg strength work with a physiotherapist", "Keyhole ACL reconstruction in theatre"],
    rows: [
      { k: "Suits", a: "Straight-line activity, lower demand", b: "Cutting and pivoting sport, unstable knee", av: 60, bv: 85 },
      { k: "Knee stability", a: "Can stay loose on turning", b: "Restored in most knees", av: 50, bv: 88 },
      { k: "Time away from sport", a: "Months of rehab", b: "About 9 to 12 months", av: 50, bv: 80 },
      { k: "Later surgery", a: "Some need it if the knee gives way", b: "A small risk of graft re-tear", av: 55, bv: 25 },
      { k: "Protects the meniscus", a: "Less, if the knee gives way", b: "Yes, once stable", av: 45, bv: 85 },
    ],
  },
  explore: {
    label: "Graft choices", head: "Which graft becomes your new *ACL*?", lede: "Each graft has strengths. The choice depends on your sport, age, knee shape and any previous surgery.",
    caption: "ACL graft options",
    items: [
      { id: "ham", t: "Hamstring tendons", tech: "Semitendinosus and gracilis", share: "Very widely used", d: "Two tendons from the inner back of the thigh are folded into a strong graft. The cut is small and kneeling is usually comfortable afterwards. Hamstring strength takes some months to fully return.", img: "Folded hamstring tendon graft before passing" },
      { id: "bptb", t: "Patellar tendon", tech: "Bone-patellar tendon-bone", share: "Often chosen for high-demand athletes", d: "The middle third of the tendon below the kneecap is taken with a small block of bone at each end. The bone heals strongly into the tunnels. Kneeling can be uncomfortable for some time afterwards.", img: "Patellar tendon graft with bone blocks" },
      { id: "syn", t: "Synthetic graft", tech: "Artificial ligament", share: "Chosen for some athletes", d: "A strong artificial ligament made of medical-grade fibres replaces the torn ACL. No tendon is taken from your leg, so there is no pain or weakness where a graft was taken. Suitable patients can often follow a faster early rehab. It suits fresh tears best and is not right for every knee. Often combined with LET for pivoting sport.", img: "Synthetic ACL graft before it is passed into the knee" },
      { id: "quad", t: "Quadriceps tendon", tech: "Quadriceps tendon graft", share: "Increasingly used", d: "A strip of the thick tendon above the kneecap gives a large, strong graft with less kneeling pain. It is a good option for revision surgery or when hamstrings are small.", img: "Quadriceps tendon graft being prepared" },
    ],
  },
  fit: {
    label: "Is surgery right for me?", head: "Six signs ACL reconstruction *helps*.", lede: "Not every torn ACL needs surgery. These factors make reconstruction more likely to help.",
    wa: "whether I need ACL reconstruction",
    items: [
      { icon: "sport", t: "Pivoting sport", f: "Football, badminton, basketball", b: "Sports with cutting, turning and jumping load the ACL heavily. Most people who want to return to them do better with a reconstructed ACL." },
      { icon: "route", t: "The knee gives way", f: "Despite rehab", b: "If the knee buckles during daily activity or sport even after strengthening, it is unstable, and each episode risks further damage." },
      { icon: "scope", t: "Other damage", f: "Meniscus or cartilage", b: "A repairable meniscus tear or other ligament injury often tips the decision toward surgery, so both can be fixed together." },
      { icon: "users", t: "Young and active", f: "Long sporting life ahead", b: "Younger, active people put more demand on the knee over more years, so a firm knee matters more." },
      { icon: "hand", t: "Physical job", f: "Climbing, lifting, turning", b: "Jobs such as police, army, construction or farming need a knee that holds on uneven ground." },
      { icon: "clock", t: "Ready for the rehab", f: "9 to 12 months", b: "Reconstruction only works with committed rehab. The graft needs time and loading to become a ligament." },
    ],
    tests: [
      { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand examining a knee for ligament injury", t: "Examination", d: "Lachman and pivot shift tests show how loose the knee is." },
      { ph: "MRI showing a torn ACL", t: "MRI scan", d: "Confirms the tear and shows the meniscus, cartilage and other ligaments." },
      { ph: "Athlete doing a hop test", t: "Function tests", d: "Strength and hop tests guide rehab and the decision on surgery." },
    ],
  },
  op: {
    head: "Keyhole, *precise*, often day care.",
    steps: [
      { t: "Anaesthesia", d: "A spinal or general anaesthetic, with a nerve block or local anaesthetic for pain relief afterwards.", img: "Anaesthesia for knee arthroscopy" },
      { t: "Look inside", d: "A camera goes in through a small cut. The torn ACL, meniscus and cartilage are checked, and any meniscus tear is repaired or trimmed.", img: "Arthroscopic view of a torn ACL" },
      { t: "Harvest the graft", d: "The chosen tendon is taken through a small separate cut and prepared into a strong, measured graft.", img: "Graft being sized on the back table" },
      { t: "Drill the tunnels", d: "Tunnels are drilled in the thigh and shin bones at the exact points where the natural ACL attached.", img: "Guide wire placed at the ACL's original attachment" },
      { t: "Pass and fix", d: "The graft is pulled through the tunnels with the knee held in the right position. Buttons or screws fix it at both ends.", img: "New ACL graft in place, viewed through the camera" },
      { t: "Check and close", d: "The graft is tested through full movement. The small cuts are closed and a brace may be fitted.", img: "Small closed keyhole cuts on the knee" },
    ],
    end: "ACL reconstruction usually takes about **1 to 1.5 hours**. Most people go home **the same day or the next day**.",
  },
  recovery: {
    head: "Months, not weeks, and every stage *earned*.", lede: "Return to sport depends on the tests you pass, as well as the calendar. A typical timeline:",
    items: [
      { when: "Week 0 to 2", t: "Calm and straighten", d: "Crutches, ice and elevation. The priority is a fully straight knee, a working thigh muscle and less swelling.", img: "Patient doing straight-leg raises at home" },
      { when: "Week 2 to 6", t: "Walk normally", d: "Crutches are dropped once you walk without a limp. Bending improves and gentle cycling starts.", img: "Patient on a stationary bike" },
      { when: "Month 2 to 3", t: "Build strength", d: "Squats, step-ups and balance work build the thigh, hip and calf muscles.", img: "Athlete doing step-ups in the gym" },
      { when: "Month 3 to 4", t: "Start running", d: "Straight-line jogging begins once strength and control tests are met.", img: "Athlete jogging on a track" },
      { when: "Month 6 to 9", t: "Sport-specific drills", d: "Cutting, jumping and landing drills, then training with the team without contact.", img: "Athlete doing agility ladder drills" },
      { when: "Month 9 to 12", t: "Back to sport", d: "Full return once strength and hop tests are close to the other leg and you feel confident. Prevention exercises continue.", img: "Player back in a match" },
    ],
  },
  evidence: {
    head: "What ACL *research* shows.", lede: "These studies shape how decisions about surgery and return to sport are made.",
    items: [
      { big: "121", count: 121, unit: "young adults", t: "KANON trial", d: "Young active adults with an acute ACL tear were randomised to early reconstruction or rehab with the option of later surgery. At two and five years, average results were similar, but many in the rehab group went on to have a reconstruction.", src: "Frobell RB et al. N Engl J Med, 2010; BMJ, 2013" },
      { big: "9", count: 9, unit: "months, at least", t: "Timing of return", d: "This study followed athletes after ACL reconstruction. Some returned to pivoting sport before nine months, or without passing strength and hop tests. They had a much higher re-injury rate.", src: "Grindem H et al. Br J Sports Med, 2016" },
      { big: "65%", count: 65, unit: "back to pre-injury level", t: "Return to sport", d: "Across many studies, about 8 in 10 people returned to some sport after ACL reconstruction. About 65 in 100 returned to their previous level. Fear of re-injury is a common reason for not returning.", src: "Ardern CL et al. Br J Sports Med, 2014" },
    ],
  },
  risks: {
    head: "Risks, and how to *lower* them.", lede: "ACL reconstruction is a common and safe operation, but it has risks. The most important one, a second injury, is reduced by good rehab.",
    ph: "Dr. Anand explaining an ACL model to a young athlete",
    items: [
      { t: "Graft re-tear", how: "Higher in young athletes", d: "The new graft can tear, especially with an early return to sport. Meeting the return-to-sport tests lowers the risk." },
      { t: "Tear of the other ACL", how: "Not uncommon", d: "The other knee is also at risk. Prevention exercises for both legs continue after return to sport." },
      { t: "Stiffness", how: "Occasional", d: "Loss of full straightening or bending. Early work on straightening the knee prevents most cases." },
      { t: "Kneeling pain or numbness", how: "Common, usually mild", d: "A patch of numbness near the cut, or discomfort kneeling, is common and often improves." },
      { t: "Infection", how: "Rare", d: "Antibiotics and sterile technique keep it under 1 in 100. It needs urgent treatment." },
      { t: "Blood clots", how: "Uncommon", d: "Early movement and, for some, blood-thinning medicine reduce the risk." },
    ],
    urgent: "if the knee becomes hot, red and very painful, the wound leaks, you have a fever, the calf swells and hurts, or you feel short of breath.",
  },
  doctor: {
    head: "Sports knees, from injury to *return*.", src: "ircad-faculty.webp", alt: "Dr. Sumit Anand teaching as faculty at IRCAD",
    text: "Dr. Sumit Anand treats sports injuries alongside joint replacement, with keyhole surgery for the ACL and meniscus. He teaches arthroscopy as IRCAD faculty and trained at AIIMS, New Delhi, and in fellowships in the USA, Germany and Switzerland. He plans your surgery and your return to sport together.",
  },
  faqs: [
    { q: "What is LET, and do I need it?", a: "LET (lateral extra-articular tenodesis) adds a small strip of tissue on the outer side of the knee to control twisting. In a large trial of young, high-risk athletes, adding LET to ACL reconstruction lowered the rate of graft failure. It is often advised for pivoting sport, a very loose knee or a repeat tear." },
    { q: "Is a synthetic (artificial) ACL graft a good option?", a: "For some patients, yes. No tendon is taken from your leg, and a faster early rehab is often possible. It works best for a fresh tear and is not suitable for every knee. Dr. Anand explains whether your knee suits a synthetic or an own-tendon graft." },
    { q: "Can a torn ACL heal by itself?", a: "A completely torn ACL usually does not heal back in a way that makes the knee firm again. Some partial tears and some people with lower demands do well with rehab alone. The examination, MRI and how the knee behaves decide." },
    { q: "How soon after the injury should surgery be done?", a: "Most surgeons wait until the swelling has settled, the knee straightens fully and the thigh muscle is working. This usually takes a few weeks. A locked knee from a meniscus tear may need earlier surgery." },
    { q: "When can I return to football or badminton?", a: "Usually at 9 to 12 months, once strength and hop tests are close to the other leg and you are confident. Returning earlier raises the risk of tearing the graft or the other knee." },
    { q: "Will I need a brace?", a: "A brace is sometimes used for the first few weeks, especially if the meniscus was repaired. A brace is not a substitute for strength and control when you return to sport." },
    { q: "Which graft should I choose?", a: "There is no single right graft for everyone. Hamstring, patellar tendon and quadriceps tendon grafts all give good results. The choice depends on your sport, kneeling needs, previous surgery and anatomy." },
    { q: "Will I get arthritis later?", a: "An ACL injury raises the risk of arthritis over decades. The main reason is damage to the meniscus and cartilage at the time of injury or later. Keeping the knee stable and protecting the meniscus helps." },
    { q: "Can children have ACL reconstruction?", a: "Yes, with techniques that protect the growth plates. Children and teenagers need careful planning and a longer, supervised rehab." },
    { q: "Is it covered by insurance?", a: "Most health insurance policies cover ACL reconstruction for a torn ligament. The hospital gives a written estimate after your consultation." },
  ],
  related: [
    { href: "/athletes/", t: "Professional athletes", d: "Synthetic graft and LET for pivoting sport.", icon: "sport" },
    { href: "/treatments/meniscus-repair/", t: "Meniscus repair", d: "Saving the knee's shock absorber.", icon: "scope" },
    { href: "/treatments/arthroscopy/", t: "Knee arthroscopy", d: "What keyhole surgery can and cannot fix.", icon: "scope" },
    { href: "/treatments/sports-medicine/", t: "Sports injury care", d: "Rehab, prevention and return to sport.", icon: "sport" },
  ],
  cta: { head: "Felt a pop? Let's *check* it.", lede: "Bring your MRI if you have one, or come for an examination first. You will know whether rehab or surgery suits your knee and your sport.", topic: "an ACL injury" },
};
export default d;
