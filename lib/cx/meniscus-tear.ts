import type { Cx } from "./types";

const d: Cx = {
  slug: "meniscus-tear", title: "Meniscus tear", joint: "knee", reviewed: "2026-12-03",
  alt: ["Torn meniscus", "Cartilage tear in the knee", "Meniscal tear"],
  metaTitle: "Meniscus Tear: Symptoms, Types and Treatment in Gurugram | Dr. Sumit Anand",
  metaDesc: "Meniscus tear explained: sports and age-related tears, locking and catching, MRI findings, when physio works, and when repair is needed. Dr. Sumit Anand, Miracle Apollo Spectra, Gurugram.",
  parent: { href: "/sports-injuries/", t: "Sports injuries" },
  hero: {
    lines: ["A small tear,", "a knee that *catches*."], eyebrow: "Meniscus tear",
    lede: "The menisci are two C-shaped cushions inside each knee. A twist in sport can tear a healthy meniscus, while after 40 the meniscus can tear from simple daily movements. Many tears settle with physio. Tears that lock the knee, or sports tears in young knees, often need keyhole repair.",
    quick: [
      { k: "What it is", v: "A split in one of the two cartilage cushions inside the knee" },
      { k: "Main signs", v: "Pain along the joint line, swelling, catching or locking" },
      { k: "Treatment", v: "Physio for most worn tears; repair for locking or young sports tears" },
    ],
    chips: ["Catching", "Locking", "Pain on twisting", "Swelling next day"],
    pic: { ph: "Runner stopping with a hand on the inner knee" },
    stage: { tear: 1, hot: 0.65 },
  },
  order: ["feels", "alike", "story", "confirm", "myths", "ladder", "nums", "why", "todo", "flags"],
  feels: {
    label: "How it feels", head: "Signs of a *torn* meniscus.", lede: "Symptoms depend on the tear's size and type. Many small tears cause few symptoms.",
    clock: { t: "When it hurts most", vals: [0.5, 0.75, 0.7, 0.3], d: "Pain usually comes with twisting, squatting and stairs. Swelling often builds over the day after an injury." },
    items: [
      { t: "Pain on the joint line", icon: "knee", size: "big", d: "Pain is felt along the inner or outer edge of the knee, where the meniscus sits. It is often sharp on twisting, pivoting or deep squatting, and may ache afterwards.", pic: { ph: "Doctor pointing to the inner joint line of the knee" } },
      { t: "Catching", icon: "spark", d: "A feeling of something getting caught or clicking inside the knee as it moves." },
      { t: "Locking", icon: "alert", d: "The knee gets stuck and will not fully straighten. This suggests a torn piece is caught in the joint." },
      { t: "Swelling", icon: "scan", d: "Swelling that builds over 24 hours after an injury, rather than within minutes." },
      { t: "Squatting is hard", icon: "users", size: "wide", d: "Deep squats, sitting cross-legged and getting up from the floor become painful. In India, this often affects daily life and prayer, so we plan rehab around it.", pic: { ph: "Person rising slowly from a squatting position" } },
      { t: "Giving way", icon: "route", d: "The knee may feel unstable, especially if the ACL is also injured." },
    ],
  },
  alike: {
    head: "Two *very different* tears.", lede: "Doctors split meniscus tears into two groups, because they behave and are treated differently. A third condition often hides behind the same MRI result.",
    items: [
      { t: "Sports tear", clue: "Younger, clear twisting injury", d: "A healthy meniscus splits during a twist, often with an ACL injury. Many of these can be stitched and saved." },
      { t: "Degenerative tear", clue: "Over 40, little or no injury", d: "An aging meniscus frays and tears with everyday movements. Physio works as well as surgery for most of these." },
      { t: "Early knee arthritis", clue: "Stiffness, gradual pain", d: "Worn menisci often come with early arthritis, which causes the pain. Treating the tear alone may not help." },
    ],
  },
  story: {
    label: "Inside the knee", head: "Where it tears, and *why* it matters.", lede: "Scroll to see the meniscus in a healthy knee, after a tear, and what happens if it is lost.",
    steps: [
      { tag: "Healthy knee", t: "Two *cushions*.", d: "The inner and outer menisci sit between the thigh and shin bones. They spread weight across the joint, absorb shock and help keep the knee stable.", s: { cart: 1 } },
      { tag: "Sports tear", t: "A split in a *healthy* meniscus.", d: "A twist on a bent knee splits the meniscus. If the tear is in the outer zone, which has a blood supply, it can often be stitched and heal.", s: { tear: 1, hot: 0.6 } },
      { tag: "Degenerative tear", t: "Frayed with *age*.", d: "In older knees, the meniscus becomes weaker and develops tears without a big injury, often alongside early cartilage thinning.", s: { tear: 1, cart: 0.7, hot: 0.3 } },
      { tag: "Locked knee", t: "A piece gets *stuck*.", d: "A large tear can flip into the middle of the joint and block movement. This is one of the clearest reasons for early surgery.", s: { tear: 1, hot: 0.85 } },
      { tag: "Meniscus lost", t: "More load on *cartilage*.", d: "When much of a meniscus is removed or no longer works, the cartilage takes more load, raising the risk of arthritis later. This is why repair is preferred when possible.", s: { tear: 1, cart: 0.35, spur: 0.5, hot: 0.4 } },
    ],
  },
  confirm: {
    head: "Diagnosis starts with *hands*, not scans.", lede: "Meniscus tears are very common on MRI in people without pain, so the examination and story come first.",
    steps: [
      { t: "History", d: "How it started, whether it catches or locks, and what you want to get back to.", pic: { src: "tashkent-opd-xray-consultation.webp", alt: "Dr. Sumit Anand discussing knee symptoms" } },
      { t: "Examination", d: "Joint-line tenderness and twisting tests point to the torn side.", pic: { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand examining the knee" } },
      { t: "MRI when needed", d: "Shows the tear type and location, and other injuries. An X-ray checks for arthritis.", pic: { ph: "MRI showing a meniscus tear" } },
    ],
  },
  myths: {
    head: "What the MRI *does not* tell you.",
    items: [
      { m: "My MRI shows a tear, so I need surgery.", f: "Meniscus tears are common on MRI in people over 50 with no pain. Treatment depends on your symptoms, not the scan alone." },
      { m: "Removing the torn part fixes the problem for good.", f: "Trimming can help a locked knee, but removing meniscus raises the long-term arthritis risk. Repair is preferred where possible." },
      { m: "Physio cannot help a torn meniscus.", f: "For worn tears in people over 40, physio worked as well as surgery in large trials." },
      { m: "I should avoid all exercise.", f: "Guided exercise is the main treatment for most tears. Avoid only deep twisting and squatting while it settles." },
    ],
  },
  ladder: {
    head: "Treatment that *matches* the tear.", lede: "Most worn tears stay at the first steps. Sports tears and locked knees move up faster.",
    steps: [
      { tag: "Step 1", t: "Calm it down", d: "Load changes, ice and short-term pain relief while the knee settles." },
      { tag: "Step 2", t: "Physio", d: "Strength and control work for 6 to 12 weeks. First choice for most worn tears." },
      { tag: "Step 3", t: "Injection", d: "Sometimes used for pain from early arthritis around a worn tear." },
      { tag: "Step 4", t: "Meniscus repair", d: "Keyhole stitching for repairable tears, often with ACL reconstruction.", href: "/treatments/meniscus-repair/" },
      { tag: "Step 5", t: "Keyhole trim", d: "For locking tears that cannot be repaired. As little as possible is removed.", href: "/treatments/arthroscopy/" },
    ],
  },
  nums: {
    head: "Meniscus tears in *numbers*.", lede: "Research that changed how tears are treated.",
    items: [
      { n: 61, suffix: "%", t: "of people over 50 with a meniscus tear on MRI had no knee pain or stiffness in the past month.", src: "Englund M et al. N Engl J Med, 2008" },
      { n: 146, t: "people in the FIDELITY trial, where trimming a worn meniscus was no better than placebo surgery.", src: "Sihvonen R et al. N Engl J Med, 2013" },
      { n: 321, t: "people aged 45 to 70 in the ESCAPE trial, where physio was not inferior to surgery at 2 years.", src: "van de Graaf VA et al. JAMA, 2018" },
    ],
  },
  why: {
    head: "What makes a meniscus *tear*?", lede: "Young menisci tear with force. Older ones tear with ordinary movements.",
    can: ["Deep squatting with twisting", "Weak thigh muscles", "Extra body weight", "Sports without a warm-up"],
    cannot: ["Age over 40", "A past ACL tear", "Early knee arthritis", "Jobs that need kneeling"],
    pic: { ph: "Footballer twisting on a planted foot" },
    note: "An ACL tear makes meniscus tears **more likely over time**, because the knee shifts with each giving-way episode.",
  },
  todo: {
    head: "Help the knee *settle* this week.", lede: "Simple steps for a tear that is not locking.",
    items: ["Avoid deep squats and twisting on the sore knee", "Do thigh-strengthening exercises daily", "Cycle or swim instead of running", "Ice after activity if it swells", "Note any catching or locking to report at your visit"],
  },
  flags: {
    head: "Get seen *soon* if:", note: "These signs change the plan.",
    items: ["The knee is locked and will not straighten", "It swelled quickly after a twist", "The knee gives way", "You cannot bear weight", "The knee is hot and red", "Pain is getting worse despite rest"],
  },
  doctor: {
    head: "Knows when to stitch, and when to *wait*.", src: "dresden-morning-conference.webp", alt: "Dr. Sumit Anand at a conference in Dresden",
    text: "Dr. Sumit Anand is IRCAD faculty for arthroscopy and trained at AIIMS, New Delhi, with fellowships in the USA, Germany and Switzerland. He repairs meniscus tears that can heal, and recommends physio for the many tears that do not need an operation.",
  },
  faqs: [
    { q: "Can a meniscus tear heal by itself?", a: "Small tears in the outer zone, which has a blood supply, can heal. Most other tears do not heal, but many stop causing symptoms with physio." },
    { q: "How long does a meniscus tear take to settle?", a: "Many tears improve over 6 to 12 weeks of physio. After a repair, return to sport usually takes 4 to 6 months." },
    { q: "Is surgery needed if my knee locks?", a: "A truly locked knee usually needs keyhole surgery to free and, ideally, repair the torn piece. Early review gives the strongest chance of saving it." },
    { q: "My MRI says degenerative tear. What does that mean?", a: "It means the meniscus has worn and frayed, usually with age. Physio is the usual first treatment." },
    { q: "Can I walk with a torn meniscus?", a: "Usually yes. Many people walk normally, with pain on twisting or squatting." },
    { q: "Will I need a knee replacement later?", a: "Not necessarily. Keeping the meniscus, staying strong and managing weight all reduce the chance of arthritis." },
    { q: "Is a meniscus tear the same as a cartilage tear?", a: "People often call the meniscus cartilage. It is a different type of cartilage from the smooth layer on the ends of the bones." },
    { q: "Can I play sport with a torn meniscus?", a: "Some people can, once pain and swelling settle and strength returns. A tear that catches or locks should be checked first." },
  ],
  related: [
    { href: "/treatments/meniscus-repair/", t: "Meniscus repair", d: "Saving the knee's shock absorber.", icon: "knee" },
    { href: "/conditions/acl-tear/", t: "ACL tear", d: "Often injured with the meniscus.", icon: "ligament" },
    { href: "/conditions/knee-osteoarthritis/", t: "Knee osteoarthritis", d: "Often found with worn meniscus tears.", icon: "knee" },
  ],
  cta: { head: "Knee *catching* or locking?", lede: "Bring your MRI if you have one. You will know whether your tear needs physio, repair or nothing at all.", topic: "a meniscus tear" },
};
export default d;
