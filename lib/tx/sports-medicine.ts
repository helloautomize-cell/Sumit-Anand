import type { Tx } from "./types";

const d: Tx = {
  slug: "sports-medicine", title: "Sports injury care", body: "Knee, ankle, shoulder and muscles", proc: "Noninvasive",
  alt: ["Sports medicine", "Sports injury treatment", "Return to sport rehabilitation"],
  metaTitle: "Sports Injury Treatment and Sports Medicine in Gurugram | Dr. Sumit Anand",
  metaDesc: "Sports injury care explained: common injuries, rest versus active rehab, return-to-sport testing, injury prevention and when surgery is needed. Dr. Sumit Anand, Apollo Spectra, Sector 82, Gurugram.",
  parent: { href: "/sports-injuries/", t: "Sports injuries" }, reviewed: "2026-12-03",
  hero: {
    variant: "split", lines: ["Back to the game,", "*safely*."], eyebrow: "Sports injury care",
    lede: "Most sports injuries never need an operation. They need the right diagnosis, a planned rehab and a clear test before you go back. This is care for runners, weekend players and serious athletes, with surgery kept for the injuries that truly need it.",
    pics: [
      { ph: "Athlete doing a single-leg hop test with a physiotherapist" },
      { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand examining an injured knee", cap: "Examination first" },
    ],
    kept: { t: "What good care gives you", items: ["A clear diagnosis", "A rehab plan with stages", "A test before you return", "Exercises that lower the risk of the next injury"] },
    stat: { n: 6, suffix: "", t: "stages from injury to full return, each with a clear goal" },
  },
  ribbon: ["Most injuries heal without surgery", "Active rehab beats long rest", "Return is tested, not guessed", "Prevention programmes cut injuries", "Runners, gym and field sports", "Surgery only when needed"],
  order: ["what", "explore", "fit", "vs", "recovery", "op", "evidence", "risks", "doctor"],
  what: {
    head: "More than *rest* and painkillers.",
    paras: [
      "Sports medicine covers the diagnosis, treatment and prevention of injuries caused by exercise and sport. It includes sudden injuries, such as a twisted ankle or a torn ligament, and overuse injuries, such as tendon pain or runner's knee, which build up over weeks of training.",
      "The most common advice after an injury, to rest until it stops hurting, often leads to a weak joint and a return to the same injury. Tissues heal more strongly when they are loaded gradually. Good care protects the injury for a short time, then builds strength, control and confidence in planned stages.",
      "Dr. Sumit Anand works with physiotherapists to set a plan for each stage and a clear test before you go back to sport. When an injury does need surgery, such as a torn ACL in someone who wants to return to pivoting sport, he can carry out the operation and the plan continues afterwards.",
    ],
  },
  explore: {
    label: "Common injuries", head: "Four injuries we *see* every week.", lede: "Tap each one to see what it is and how it is usually treated.",
    caption: "Common sports injuries",
    items: [
      { id: "ankle", t: "Ankle sprain", tech: "Lateral ligament sprain", share: "Mostly rehab", d: "A roll of the ankle stretches or tears the outer ligaments. Most heal with early movement, balance training and a brace for sport. Repeated sprains or a loose ankle may need further assessment.", img: "Physiotherapist testing an ankle after a sprain" },
      { id: "tendon", t: "Tendon pain", tech: "Tendinopathy", share: "Loading programme", d: "Pain in the Achilles, kneecap or other tendons after a rise in training. Tendons respond to a planned, progressive loading programme over about 12 weeks. Complete rest and repeated steroid injections are usually avoided.", img: "Athlete doing a slow heel-drop exercise" },
      { id: "pfp", t: "Runner's knee", tech: "Patellofemoral pain", share: "Strength and load", d: "Pain around or behind the kneecap, worse on stairs, squats or long sitting. Hip and thigh strengthening with smart changes to training load are the main treatment.", img: "Runner doing hip strengthening exercises" },
      { id: "muscle", t: "Muscle strain", tech: "Hamstring or calf strain", share: "Graded return", d: "A sudden pull at the back of the thigh or calf during sprinting. Early gentle loading and a staged return to running lower the chance of it happening again.", img: "Athlete doing a hamstring strengthening exercise" },
    ],
  },
  fit: {
    label: "When to see a specialist", head: "Six signs it is *more* than a strain.", lede: "Many minor injuries settle in a week or two. These signs mean it is worth getting checked.",
    wa: "a sports injury",
    items: [
      { icon: "spark", t: "A pop and swelling", f: "Within hours", b: "A pop with fast swelling of the knee after a twist often means a torn ligament, such as the ACL, or a broken bone." },
      { icon: "route", t: "Giving way", f: "Unstable joint", b: "A knee or ankle that keeps giving way on turns may have a torn ligament that needs assessment, and sometimes surgery." },
      { icon: "alert", t: "Cannot bear weight", f: "Right after injury", b: "Being unable to take four steps, or pain over the bone, needs an X-ray to rule out a fracture." },
      { icon: "clock", t: "Not settling", f: "After 2 to 3 weeks", b: "Pain that does not improve with sensible rest and exercise needs a proper diagnosis." },
      { icon: "knee", t: "Locking or catching", f: "Mechanical symptoms", b: "A knee that locks may have a torn meniscus or a loose body inside the joint." },
      { icon: "users", t: "Keeps coming back", f: "Repeated injury", b: "The same injury again and again usually means a weakness or training problem that a plan can fix." },
    ],
    tests: [
      { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand testing the stability of a knee", t: "Examination", d: "Stability tests, strength, movement and where it hurts." },
      { ph: "Ultrasound scan of a tendon", t: "Ultrasound or MRI", d: "Only when the result will change the plan." },
      { ph: "Athlete doing a strength test on a machine", t: "Strength and hop tests", d: "Measures the gap between the injured and healthy side." },
    ],
  },
  vs: {
    label: "Rest or rehab", head: "Rest it, or *load* it?", lede: "Short protection helps in the first days. After that, planned activity usually heals better than long rest.",
    a: "Active rehab", b: "Long rest", pics: ["Athlete doing guided strength work", "Injured leg resting on a cushion"],
    rows: [
      { k: "Tissue healing", a: "Gradual load helps tissue rebuild", b: "Unloaded tissue heals weaker", av: 80, bv: 35 },
      { k: "Strength", a: "Kept and built", b: "Lost within weeks", av: 85, bv: 25 },
      { k: "Confidence", a: "Tested step by step", b: "Uncertain when going back", av: 80, bv: 30 },
      { k: "Re-injury risk", a: "Lower", b: "Higher", av: 30, bv: 70 },
      { k: "Time to return", a: "Planned, often sooner", b: "Longer, often with setbacks", av: 70, bv: 40 },
    ],
  },
  recovery: {
    head: "Six stages, each with a *goal*.", lede: "Every injury is different, but most plans move through these stages. You move on when you pass the goal, not when the calendar says so.",
    items: [
      { when: "Stage 1", t: "Protect", d: "Calm the pain and swelling for the first few days. Gentle movement starts early.", img: "Ice and compression on an injured ankle" },
      { when: "Stage 2", t: "Move", d: "Get back full, pain-free movement of the joint.", img: "Athlete doing range of motion exercises" },
      { when: "Stage 3", t: "Strengthen", d: "Build strength until the injured side is close to the healthy side.", img: "Athlete doing single-leg strength work" },
      { when: "Stage 4", t: "Control", d: "Balance, landing and change-of-direction drills.", img: "Athlete doing balance and landing drills" },
      { when: "Stage 5", t: "Train", d: "Back to full team or sport training, building up the load.", img: "Athlete back at team training" },
      { when: "Stage 6", t: "Play", d: "Return to matches once the tests are passed and you feel ready.", img: "Athlete back playing a match" },
    ],
  },
  op: {
    head: "How we decide you are *ready*.",
    steps: [
      { t: "Diagnosis", d: "A clear name for the injury, based on examination and, if needed, a scan.", img: "Doctor explaining the diagnosis to an athlete" },
      { t: "Plan", d: "A staged plan agreed with you and your physiotherapist, with your sport and season in mind.", img: "Rehab plan written for the athlete" },
      { t: "Measure", d: "Strength and hop tests compare the injured side with the healthy side.", img: "Single-leg hop test" },
      { t: "Sport drills", d: "Running, cutting and sport-specific drills under supervision.", img: "Athlete doing cutting drills on the field" },
      { t: "Mind ready", d: "Fear of re-injury is common. Confidence is checked and built, not ignored.", img: "Athlete talking with the physiotherapist" },
      { t: "Return", d: "A planned return to matches, with a prevention programme to keep you there.", img: "Athlete warming up before a match" },
    ],
    end: "A common target before return is strength and hop tests at **90% or more** of the healthy side.",
  },
  evidence: {
    head: "What the research *supports*.", lede: "Strong studies back planned exercise, both for treating injuries and for preventing them.",
    items: [
      { big: "1/3", unit: "fewer injuries", t: "FIFA 11+ warm-up", d: "In a large trial in young female footballers, a structured warm-up programme lowered the risk of injury by about a third, and severe injuries by about half.", src: "Soligard T et al. BMJ, 2008" },
      { big: "ACL", unit: "prevention works", t: "Neuromuscular training", d: "Programmes that train landing, balance and strength lower the rate of ACL injuries, especially in young athletes in pivoting sports.", src: "Meta-analyses of ACL injury prevention programmes" },
      { big: "Load", unit: "heals tendons", t: "Tendon rehab", d: "Progressive loading programmes are a first-line treatment for tendon pain such as Achilles and patellar tendinopathy.", src: "Systematic reviews of exercise for tendinopathy" },
    ],
  },
  risks: {
    head: "Mistakes that *slow* recovery.", lede: "Non-surgical care is low-risk, but a few common mistakes cause most setbacks.",
    ph: "Dr. Anand reviewing an athlete's rehab progress",
    items: [
      { t: "Going back too soon", how: "Most common", d: "Returning before strength and control recover is the main cause of re-injury." },
      { t: "Resting too long", how: "Common", d: "Weeks of complete rest weaken muscle and tendon, making the next injury more likely." },
      { t: "Missed diagnosis", how: "Occasional", d: "A torn ligament or a stress fracture treated as a sprain can lead to lasting problems." },
      { t: "Repeated steroid injections", how: "Avoided", d: "Repeated injections into tendons can weaken them and are usually avoided." },
      { t: "Ignoring load", how: "Common", d: "A sudden jump in training is a common cause of overuse injury." },
      { t: "No prevention plan", how: "Common", d: "Stopping exercises after recovery leaves the same weakness that caused the injury." },
    ],
    urgent: "if you cannot bear weight, the joint looks out of shape, the limb is numb or cold, or the calf swells and hurts.",
  },
  doctor: {
    head: "A surgeon who knows when *not* to operate.", src: "dresden-morning-conference.webp", alt: "Dr. Sumit Anand at a sports orthopaedics conference in Dresden",
    text: "Dr. Sumit Anand treats sports injuries from first diagnosis to return to play. He trained at AIIMS, New Delhi, and completed fellowships in the USA, Germany and Switzerland, and is IRCAD faculty for arthroscopy. Most athletes he sees are treated with a rehab plan, with surgery kept for injuries that need it.",
  },
  faqs: [
    { q: "Should I rest completely after a sports injury?", a: "Protect it for the first few days, then start gentle movement and loading as pain allows. Long, complete rest usually weakens the area and slows recovery." },
    { q: "Do I need an MRI?", a: "Not always. Many injuries can be diagnosed from the story and examination. A scan is advised when it will change the treatment, such as a suspected ligament tear or a stress fracture." },
    { q: "When can I go back to my sport?", a: "When you pass clear tests of strength, movement and control, and feel confident, rather than after a fixed number of weeks. Your plan sets these goals for each stage." },
    { q: "Do I need surgery for my injury?", a: "Most sports injuries do not need surgery. Surgery is considered for problems such as a torn ACL in someone returning to pivoting sport, a repairable meniscus tear, or a joint that keeps dislocating." },
    { q: "Are injections helpful?", a: "Some injections can help in selected cases, but they are not a substitute for rehab. Repeated steroid injections into tendons are usually avoided." },
    { q: "Can injuries be prevented?", a: "Yes. Warm-up programmes that include strength, balance and landing training lower injury rates, and sensible changes to training load reduce overuse injuries." },
    { q: "I only play at weekends. Is this care for me?", a: "Yes. Weekend players are often at higher risk because training is irregular. The same principles of diagnosis, rehab and prevention apply." },
    { q: "Do you work with physiotherapists?", a: "Yes. Dr. Anand sets the plan and goals and works with physiotherapists, including your own if you have one." },
  ],
  related: [
    { href: "/treatments/acl-reconstruction/", t: "ACL reconstruction", d: "When a torn ligament needs rebuilding.", icon: "ligament" },
    { href: "/treatments/meniscus-repair/", t: "Meniscus repair", d: "Treatment for tears that lock or catch.", icon: "knee" },
    { href: "/treatments/arthroscopy/", t: "Knee arthroscopy", d: "What keyhole surgery can and cannot fix.", icon: "scope" },
  ],
  cta: { head: "Injured? Get a *plan* this week.", lede: "Tell us what happened and your sport. You will get a diagnosis, a staged plan and a clear date to aim for.", topic: "a sports injury" },
};
export default d;
