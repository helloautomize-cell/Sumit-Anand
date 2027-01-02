import type { Chapter } from "./types";

// Professional athletes: five short, visual chapters that sit between the return-to-sport timeline and the FAQ.
export const athChapters: Chapter[] = [
  {
    id: "first-48",
    nav: "The first 48 hours",
    kicker: "Right after injury",
    tone: "cream",
    title: "The first *48 hours* after a knee injury",
    intro: "A pop, the knee giving way and swelling within hours usually mean the ACL. What you do next shapes how fast rehab can start.",
    blocks: [
      {
        type: "steps",
        items: [
          { when: "On the field", t: "Stop playing", d: "Playing on a torn ACL risks the meniscus and cartilage." },
          { when: "First hours", t: "Ice, compress, elevate", d: "15 to 20 minutes of ice at a time. Crutches if walking hurts." },
          { when: "Day 1", t: "Move gently", d: "Easy bending, straightening and thigh squeezes keep stiffness away." },
          { when: "Day 1 to 2", t: "Get examined", d: "By a knee specialist, before swelling hides the findings." },
          { when: "Within days", t: "MRI", d: "Confirms the tear and shows the meniscus and other ligaments." },
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "A knee that will not straighten",
        text: "If the knee feels blocked rather than stiff, a torn piece of meniscus may be caught in the joint. That needs prompt review, because early repair saves more of it.",
      },
    ],
  },
  {
    id: "diagnosis",
    nav: "Diagnosis and MRI",
    kicker: "Examination and scan",
    tone: "light",
    title: "Getting the *diagnosis* right",
    intro: "The MRI confirms the tear. The plan comes from putting it together with the examination, your sport and your goals.",
    blocks: [
      {
        type: "split",
        art: "mri",
        caption: "MRI shows the ligament, the menisci and bone bruising",
        head: "What the scan *does and does not* tell you",
        paras: [
          "MRI shows the torn ACL, the bone bruises a pivoting injury leaves behind, and anything else that is hurt. Ramp lesions (tears at the back of the inner meniscus) are common with ACL tears and easy to miss on MRI. So they are looked for at surgery.",
          "Examination matters as much. The Lachman test checks front-to-back looseness. The pivot shift recreates the giving-way feeling. A large pivot shift is one of the reasons to add LET.",
        ],
      },
    ],
  },
  {
    id: "meniscus",
    nav: "Saving the meniscus",
    kicker: "Repair, not removal",
    tone: "dark",
    title: "Why *saving the meniscus* matters",
    intro: "The menisci spread load across the knee. Losing them raises the chance of arthritis years later, so they are stitched wherever the tear allows.",
    blocks: [
      {
        type: "split",
        art: "meniscus",
        caption: "Stitched in the same keyhole operation as the ACL",
        flip: true,
        head: "A cushion you *cannot replace*",
        paras: [
          "Meniscus repairs done with ACL reconstruction tend to heal well. Repair can mean a more careful first few weeks of rehab. For a young athlete with decades of sport ahead, it is usually worth it.",
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "search", t: "Ramp lesion", d: "Hidden at the back of the inner meniscus. Repaired to make the knee firm again.", size: "wide" },
          { icon: "bone", t: "Root tear", d: "The meniscus loses its anchor. Reattached to bone.", size: "wide" },
          { icon: "alert", t: "Bucket-handle tear", d: "Can lock the knee. Repaired early wherever possible.", size: "wide", tone: "yellow" },
          { icon: "check", t: "Small, stable tears", d: "Some need no treatment at all.", size: "wide" },
        ],
      },
    ],
  },
  {
    id: "synthetic",
    nav: "Synthetic graft evidence",
    kicker: "The evidence",
    tone: "yellow",
    title: "Synthetic grafts: what the *evidence says*",
    intro: "Early artificial ligaments had a poor record. Modern designs perform far better, though the research is smaller than for own-tendon grafts.",
    blocks: [
      {
        type: "stats",
        items: [
          { n: "521", unit: "patients", t: "Across 9 studies comparing a modern synthetic ligament with own-tendon grafts", src: "Meta-analysis, PMC7189042" },
          { n: "7.9", unit: "% vs 8.2%", t: "Failure at about ten years, synthetic vs own tendon: no clear difference", src: "Same meta-analysis" },
          { n: "92.7", unit: "% vs 82.9%", t: "Knees rated normal or nearly normal on the IKDC score", src: "Same meta-analysis" },
        ],
      },
      {
        type: "prose",
        paras: [
          "**The caveats matter.** The studies were small and mostly looked back at past patients. Synovitis, inflammation of the joint lining, was reported only in synthetic groups. A synthetic graft suits a fresh tear with a healthy ACL stump, not every knee. You must still pass all the tests before playing again.",
        ],
      },
    ],
  },
  {
    id: "return-test",
    nav: "Return-to-sport tests",
    kicker: "The green light",
    tone: "light",
    title: "Return to sport: *passing the test*, not the date",
    intro: "Returning too early is the biggest avoidable risk after ACL reconstruction.",
    blocks: [
      {
        type: "split",
        art: "hop",
        caption: "Hop tests compare the operated leg with the other",
        head: "Why *nine months* and 90%",
        paras: [
          "In the Delaware-Oslo cohort, the reinjury rate was 39.5% in athletes who returned to sport before nine months. It was 19.4% in those who returned later. Each month of delay up to nine months cut the risk by about half. Each 1% gain in quadriceps (front thigh muscle) strength symmetry lowered it by about 3%.",
        ],
      },
      {
        type: "checklist",
        title: "A typical green-light checklist",
        cols: true,
        items: [
          "At least **nine months** since surgery for pivoting sport",
          "**Quadriceps and hamstring strength** at least 90% of the other leg",
          "Each **hop test** at least 90% of the other leg",
          "Good **knee control** on landing and cutting",
          "**No swelling** after full training",
          "**Confidence** to play, measured on a questionnaire",
        ],
      },
      {
        type: "sources",
        items: [
          "Grindem H, et al. Br J Sports Med 2016. PubMed Central, PMC4912389.",
          "Getgood AMJ, et al. STABILITY study. Am J Sports Med 2020.",
          "Synthetic (LARS) vs autograft ACL reconstruction: systematic review and meta-analysis. PubMed Central, PMC7189042.",
        ],
      },
    ],
  },
];

export const athNav = athChapters.map((c) => ({ id: c.id, nav: c.nav }));

// A few extra questions for the FAQ section and its schema.
export const athFaqs = [
  { q: "How soon after injury should I have surgery?", a: "Usually once swelling has settled, the knee straightens fully and the thigh muscle is working, often a few weeks after injury. A locked knee may need earlier surgery." },
  { q: "Can I play on a torn ACL with a brace?", a: "In pivoting sport the knee often gives way again, and each episode risks the meniscus and cartilage. Discuss the risks openly before deciding to play on." },
  { q: "I live outside Gurugram. Can I still be treated?", a: "Yes. Send your MRI and a short video of your knee on WhatsApp for a first opinion. Rehab can continue near you with video reviews." },
];
