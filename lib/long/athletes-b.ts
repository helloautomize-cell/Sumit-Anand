import type { Chapter } from "./types";

// Athletes, chapters 7 to 12: synthetic graft evidence, LET, meniscus, other injuries, rehab, return-to-sport testing.
export const athB: Chapter[] = [
  {
    id: "synthetic",
    nav: "Synthetic graft evidence",
    kicker: "The evidence",
    tone: "cream",
    title: "Synthetic ACL grafts: what the *evidence says*",
    intro: "Artificial ligaments have a mixed history and a better recent record. Here is an honest summary of what studies show, and what they do not yet show.",
    blocks: [
      {
        type: "stats",
        items: [
          { n: "9", unit: "studies", t: "Compared a modern synthetic ligament with own-tendon grafts in one meta-analysis, covering 521 patients", src: "Meta-analysis, PMC7189042" },
          { n: "7.9", unit: "% vs 8.2%", t: "Reported failure at about ten years, synthetic vs own tendon, in that analysis: no clear difference", src: "Same meta-analysis" },
          { n: "92.7", unit: "% vs 82.9%", t: "Patients rated normal or nearly normal on the IKDC knee score, synthetic vs own tendon", src: "Same meta-analysis" },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "Early synthetic ligaments, used in the 1980s and 1990s, had a poor record. Some wore through, some stretched, and some shed fibres that inflamed the joint lining. Many surgeons stopped using them, and that history still shapes how synthetic grafts are discussed today.",
          "Modern designs work differently. They are made of fibres arranged to resist wear and to let the body's own tissue grow around them, and they are usually placed within the remaining stump of the torn ACL in fresh injuries. Studies of these newer ligaments show much better results than the early generations.",
          "In a meta-analysis that pooled nine studies and 521 patients comparing a modern synthetic ligament with own-tendon grafts, failure rates were similar between the groups. Patient-reported knee scores were as good or better with the synthetic graft, and some complications linked to tendon harvesting were less frequent. Synovitis, inflammation of the joint lining, was reported only in synthetic groups.",
          "The evidence has limits, and they matter. The studies were small, most looked back at past patients rather than following randomised groups forward, and follow-up varied. That means the results are encouraging but not as strong as the evidence for own-tendon grafts, which comes from far larger numbers of patients over decades.",
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "check", t: "Where it fits", d: "Fresh tears, a healthy ACL stump, athletes who want to avoid a tendon harvest, and those who need their own tendons kept for later.", size: "big", tone: "dark" },
          { icon: "alert", t: "Where it does not", d: "Old tears with no usable stump, some revision cases and knees with other problems that need a biological graft.", tone: "yellow" },
          { icon: "flask", t: "Synovitis", d: "Inflammation of the joint lining reported in some synthetic cases. Usually managed, but worth knowing about." },
          { icon: "book", t: "Evidence quality", d: "Encouraging but mostly retrospective. Own-tendon grafts have the larger, longer evidence base." },
          { icon: "clock", t: "Return to sport", d: "Still decided by testing, not by graft type alone." },
        ],
      },
      {
        type: "deep",
        title: "Questions athletes ask about synthetic grafts",
        items: [
          { q: "Does a synthetic graft mean I can return sooner?", a: ["Some athletes with synthetic grafts meet return-to-sport criteria earlier because they have no donor-site weakness to recover from. But the knee still has to regain strength, control and confidence, and the brain still has to relearn how to protect it. The return date is decided by testing, not by the graft type alone.", "Returning before the knee passes those tests raises the risk of another injury whatever graft was used."] },
          { q: "Can a synthetic graft stretch or fail?", a: ["Any graft can fail. Failure after reconstruction usually comes from a new injury, a graft placed in a less than ideal position, or a return to sport before the knee was ready. Studies of modern synthetic ligaments report failure rates in the same range as own-tendon grafts, though the evidence base is smaller."] },
          { q: "What if I need another operation later?", a: ["Because no tendon was taken from your leg, your hamstring, patellar and quadriceps tendons all remain available for any future reconstruction. That is one reason some athletes prefer a synthetic graft for a first operation."] },
          { q: "Can a synthetic graft be combined with LET?", a: ["Yes. LET addresses rotational control on the outer side of the knee and can be added to a reconstruction with either a synthetic or an own-tendon graft when the knee needs it."] },
          { q: "Is a synthetic graft right for me?", a: ["That depends on how recent your tear is, the state of the ACL stump on MRI and at surgery, your sport, your age and any other injuries. Dr. Anand explains whether your knee suits a synthetic or an own-tendon graft after examining you and reviewing your MRI. Sometimes the final decision is confirmed during the arthroscopy, once the stump can be seen directly, and this is discussed with you in advance."] },
        ],
      },
      {
        type: "sources",
        items: [
          "Comparison of synthetic (LARS) and autograft ACL reconstruction: a systematic review and meta-analysis. PubMed Central, PMC7189042.",
          "Historical reviews of first-generation synthetic ligaments in ACL surgery.",
        ],
      },
    ],
  },
  {
    id: "let-detail",
    nav: "LET in depth",
    kicker: "Rotational control",
    tone: "light",
    title: "LET: adding *rotational control* on the outside of the knee",
    intro: "Lateral extra-articular tenodesis is a small addition to an ACL reconstruction that has strong trial evidence for lowering re-tear risk in young, high-risk athletes.",
    blocks: [
      {
        type: "split",
        art: "let",
        caption: "A strip of the iliotibial band re-anchored on the outer thigh bone",
        head: "What *LET* is",
        paras: [
          "LET uses a narrow strip of the iliotibial band, the tough band of tissue running down the outer side of the thigh. The strip is left attached at the shin bone, passed under the outer collateral ligament and fixed to the outer side of the thigh bone. It acts like a check-rein against the inward twist of the shin bone that strains an ACL graft.",
          "It adds a small extra cut on the outside of the knee and a little time to the operation. It does not replace the ACL reconstruction; it protects it, particularly in the first year while the graft matures.",
        ],
      },
      {
        type: "stats",
        items: [
          { n: "11", unit: "%", t: "Graft rupture with hamstring ACL reconstruction alone in young, high-risk patients", src: "STABILITY trial, 2020" },
          { n: "4", unit: "%", t: "Graft rupture when LET was added in the same trial", src: "STABILITY trial, 2020" },
          { n: "≤25", unit: "years", t: "Age of patients in the trial, all at high risk of re-tear", src: "STABILITY trial, 2020" },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "The STABILITY trial randomised young patients at high risk of re-tear, those returning to pivoting sport, with a very loose knee or a high-grade pivot shift, to a hamstring ACL reconstruction with or without LET. Adding LET lowered the graft rupture rate from about 11 in 100 to about 4 in 100 at two years, and also lowered the rate of persistent rotational looseness. It is one of the strongest pieces of evidence in ACL surgery in recent years.",
          "LET has a cost, though a modest one. Athletes may have some extra pain on the outer side of the knee in the early weeks, and thigh strength may take slightly longer to recover. In the trial, these differences mostly evened out by a few months.",
          "LET is most often advised for athletes under about 25 returning to pivoting sport, knees with a high-grade pivot shift, general ligament laxity, revision ACL surgery, and athletes who have already torn the other ACL. It is less often needed in older, less active patients.",
          "The older history of extra-articular procedures, some of which were large operations with stiffness problems, gave LET a mixed reputation. Modern LET is a smaller, more precise procedure, and the recent trial evidence has brought it back into widespread use.",
        ],
      },
      {
        type: "checklist",
        title: "When LET is commonly considered",
        cols: true,
        items: [
          "Age under about 25 and returning to pivoting sport",
          "High-grade (explosive) pivot shift on examination",
          "General ligament laxity or knee hyperextension",
          "Revision ACL reconstruction",
          "Previous ACL tear in the other knee",
          "Certain bone shapes linked to higher re-tear risk",
        ],
      },
    ],
  },
  {
    id: "meniscus",
    nav: "Meniscus repair",
    kicker: "Save the cushion",
    tone: "dark",
    title: "The meniscus: why *saving it* matters for an athlete",
    intro: "Meniscus tears often come with ACL tears. Repairing rather than removing them protects the knee for decades. Here are the main tear types and what each means for recovery.",
    blocks: [
      {
        type: "split",
        art: "meniscus",
        caption: "Stitching a tear preserves the knee's shock absorber",
        flip: true,
        head: "A cushion you *cannot replace*",
        paras: [
          "The two menisci are C-shaped cushions of tough cartilage that spread load across the knee and help keep it stable. Removing even part of a meniscus increases the pressure on the cartilage beneath it, and losing a large part raises the chance of arthritis years later.",
          "That is why, wherever the tear pattern and blood supply allow, the meniscus is stitched rather than trimmed, in the same keyhole operation as the ACL reconstruction. Meniscus repairs done at the same time as ACL reconstruction tend to heal well, helped by the blood and growth factors released by the bone tunnels.",
        ],
      },
      {
        type: "tabs",
        label: "Meniscus tear types",
        items: [
          {
            t: "Ramp lesion",
            sub: "Hidden at the back",
            body: [
              "A tear where the back of the inner meniscus attaches to the joint capsule. It is common with ACL tears and is easy to miss on MRI. It is looked for specifically during surgery and repaired, because left alone it can keep the knee loose even after ACL reconstruction.",
            ],
            points: ["Common with ACL tears", "Often missed on MRI", "Looked for at surgery", "Repaired to restore stability"],
          },
          {
            t: "Root tear",
            sub: "Loses its anchor",
            body: [
              "A tear at the point where the meniscus anchors to the shin bone. Without its root, the meniscus cannot hold load, which in mechanical terms is similar to having it removed. Root tears are repaired by reattaching the root to bone.",
            ],
            points: ["Meniscus loses its anchor", "Acts like losing the meniscus", "Reattached to bone", "Slower rehab"],
          },
          {
            t: "Bucket-handle tear",
            sub: "Can lock the knee",
            body: [
              "A long tear where the inner part flips into the middle of the knee like the handle of a bucket, often locking it so it will not straighten. In young athletes these are repaired whenever possible, and sooner rather than later, before the displaced fragment is damaged further.",
            ],
            points: ["Can lock the knee", "Repair early where possible", "Big tears, big benefit", "Protected rehab"],
          },
          {
            t: "Radial and other tears",
            sub: "Depends on pattern",
            body: [
              "Radial tears cut across the meniscus fibres and, when complete, disrupt its ability to hold load. Many can be repaired with modern techniques. Small, stable tears may need nothing at all, and some frayed, degenerate tears are better trimmed. The decision is made based on what is seen during surgery.",
            ],
            points: ["Pattern decides", "Many repairable", "Small stable tears may be left", "Degenerate tears sometimes trimmed"],
          },
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Repair changes the early rehab",
        text: "When a meniscus is repaired, the first weeks of rehab usually include limits on deep bending and sometimes on weight-bearing, to protect the stitches. This can feel slower, but it protects a structure that matters for the rest of your sporting life and beyond.",
      },
      {
        type: "prose",
        paras: [
          "Athletes sometimes ask for the meniscus to be trimmed so they can return faster. In the short term that can be true. In the long term, losing meniscus tissue is one of the strongest predictors of early arthritis after ACL injury. For a young athlete with decades of activity ahead, a successful repair is usually worth the extra weeks.",
          "Cartilage injuries found during surgery are noted and, depending on their size and depth, may be left alone, smoothed or treated with techniques that encourage repair. A significant cartilage injury can change the rehab plan and the return timeline, and is discussed openly afterwards.",
        ],
      },
    ],
  },
  {
    id: "other-injuries",
    nav: "Other ligaments",
    kicker: "Combined injuries",
    tone: "cream",
    title: "When the ACL is *not the only injury*",
    intro: "Many athletes injure more than one structure. Recognising and treating combined injuries protects the new graft.",
    blocks: [
      {
        type: "bento",
        items: [
          { icon: "ligament", t: "Medial collateral ligament", d: "The ligament on the inner side, often injured with the ACL in contact injuries. Most heal with a brace and rehab before or alongside ACL surgery; a few need repair.", size: "wide" },
          { icon: "route", t: "Posterolateral corner", d: "A group of structures at the outer back of the knee. Missed injuries here overload an ACL graft, so they are checked carefully and repaired or reconstructed when needed.", size: "wide", tone: "dark" },
          { icon: "bone", t: "Bone bruise", d: "Almost universal after a pivoting injury. It settles over months and usually needs no specific treatment." },
          { icon: "knee", t: "Cartilage", d: "Injuries to the joint surface are graded at surgery and treated according to size and depth." },
          { icon: "scan", t: "Bone shape", d: "A steep slope at the top of the shin bone raises ACL graft strain. In repeat failures, correcting it may be discussed.", tone: "yellow" },
          { icon: "revision", t: "Repeat tears", d: "Revision ACL surgery needs careful planning, sometimes in two stages, and very often includes LET." },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "A combined ACL and medial collateral ligament injury is common, especially in contact sports. The MCL has a good blood supply and usually heals with a hinged brace and early movement. ACL reconstruction is then done once the MCL has settled and the knee moves well, typically after several weeks. If the MCL does not heal well or the knee stays loose on the inner side, it can be repaired or reconstructed at the same time.",
          "Injuries to the posterolateral corner are less common but important. If missed, they leave the knee loose in rotation and put extra strain on the new ACL, which is one recognised cause of graft failure. Careful examination, MRI and assessment under anaesthetic help find them.",
          "When an ACL reconstruction fails, the question is always why. A new injury, a tunnel in the wrong position, a missed injury elsewhere, a steep shin bone slope or an early return to sport may each be the cause. Revision surgery addresses the reason as well as replacing the graft, and LET is very often added.",
        ],
      },
    ],
  },
  {
    id: "rehab",
    nav: "Rehab, phase by phase",
    kicker: "The long middle",
    tone: "yellow",
    title: "Rehab, *phase by phase*",
    intro: "Rehabilitation is where most of the work of returning to sport happens. Progress is decided by goals met, not by dates on a calendar.",
    blocks: [
      {
        type: "split",
        art: "rehab",
        caption: "From calming the knee to playing again",
        head: "Criteria, *not calendar*",
        paras: [
          "Modern ACL rehab is built on criteria. Each phase has goals, and you move to the next when you meet them. Two athletes having the same operation on the same day may reach running weeks apart. That is normal. What matters is that each step is earned.",
          "The rough timings below are a guide, not a promise. Meniscus repair, cartilage treatment, other ligament injuries and individual healing all change them.",
        ],
      },
      {
        type: "carousel",
        label: "Phases of ACL rehab",
        items: [
          { k: "Weeks 0 to 2", t: "Calm the knee", d: "Control swelling, get the knee fully straight, switch the thigh muscle back on, walk with crutches, then without as control returns.", icon: "clock" },
          { k: "Weeks 2 to 6", t: "Move and walk", d: "Bend to full range gradually, normal walking without a limp, cycling, and early strength work for hip, thigh and calf.", icon: "route" },
          { k: "Weeks 6 to 12", t: "Build strength", d: "Progressive strength training with weights, balance on one leg, step-downs with good knee control.", icon: "sport" },
          { k: "Months 3 to 5", t: "Run", d: "Straight-line running once strength and control targets are met, then jumping and landing drills on two legs, then one.", icon: "spark" },
          { k: "Months 5 to 8", t: "Sport-specific", d: "Change of direction, cutting, deceleration and agility work, building towards sport-specific drills without contact.", icon: "ligament" },
          { k: "Months 8 to 10+", t: "Return to training", d: "Full training with the team, then contact, then match play, once return-to-sport tests are passed.", icon: "award" },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "**Full straightening first.** A knee that does not straighten fully after surgery causes a limp, overloads the front of the knee and weakens the thigh. Getting the knee straight in the first weeks is the single most important early goal.",
          "**Quadriceps strength is the long pole.** The thigh muscle weakens quickly after injury and surgery and is slow to return. Quadriceps strength close to the other side is one of the strongest predictors of a safe return. Expect to train it hard for months.",
          "**Quality over quantity.** In single-leg work, landing and cutting drills, how the knee moves matters more than how many repetitions are done. A knee that collapses inward on landing is training the very pattern that tore the ligament.",
          "**The whole chain.** Hip strength, trunk control, ankle mobility and the other leg all matter. Athletes who come back well usually come back stronger and better-moving overall than before the injury.",
          "**Load management.** Swelling after a session is feedback. If the knee swells more the next day, the load was too much. Adjust, then progress again.",
          "**Work with your physio.** Whether you rehab with a club physiotherapist, at a clinic in Gurugram or at home with video support, a shared plan between surgeon and physio keeps everyone aligned on the goals for each phase.",
        ],
      },
      {
        type: "checklist",
        title: "Common milestones before running",
        cols: true,
        items: [
          "Full straightening and nearly full bend",
          "No more than a trace of swelling after training",
          "Normal walking without a limp",
          "Single-leg squat with good knee control",
          "Quadriceps strength at an agreed percentage of the other side",
          "Pain-free hopping in place on the operated leg",
        ],
      },
    ],
  },
  {
    id: "return-test",
    nav: "Return-to-sport testing",
    kicker: "The green light",
    tone: "dark",
    title: "Return to sport: *passing the test*, not the date",
    intro: "Returning too early is the biggest avoidable risk after ACL reconstruction. Testing strength, hopping and movement makes the decision objective.",
    blocks: [
      {
        type: "stats",
        items: [
          { n: "51", unit: "%", t: "Lower reinjury rate for each month return to sport was delayed, up to nine months after surgery", src: "Grindem et al., 2016" },
          { n: "39.5", unit: "% vs 19.4%", t: "Knee reinjury rate in athletes returning before vs after nine months", src: "Grindem et al., 2016" },
          { n: "~3", unit: "%", t: "Lower reinjury risk for each 1% improvement in quadriceps strength symmetry before return", src: "Grindem et al., 2016" },
        ],
      },
      {
        type: "split",
        art: "hop",
        caption: "Hop tests compare the operated leg with the other",
        flip: true,
        head: "The *test battery*",
        paras: [
          "Return-to-sport testing compares the operated leg with the healthy one. The comparison is expressed as a limb symmetry index: the operated leg's result as a percentage of the other leg's. A common target is at least 90 per cent on each test.",
          "Tests usually include quadriceps and hamstring strength measured on a machine or with a hand-held device, and a series of hop tests: a single hop for distance, three hops in a row, three crossover hops, and a timed hop over six metres. Movement quality during landing and cutting is watched as well, and a questionnaire captures how the knee feels and how confident the athlete is.",
          "In one well-known study, athletes who passed a battery of criteria before returning had a much lower reinjury rate than those who did not. The same study found that every month of delay up to nine months lowered the risk further.",
        ],
      },
      {
        type: "checklist",
        title: "A typical return-to-sport checklist",
        cols: true,
        items: [
          "At least nine months since surgery for pivoting sport",
          "Quadriceps strength at least 90% of the other leg",
          "Hamstring strength at least 90% of the other leg",
          "Each hop test at least 90% of the other leg",
          "Good knee control in landing and cutting",
          "No swelling after full training",
          "Full training with the team completed without problems",
          "Psychological readiness, measured on a questionnaire",
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "Passing the tests is necessary but not always enough. Many teams use a stepwise return: back to training without contact, then full training, then partial match time, then full matches. Each step is a chance to spot a problem before the stakes are high.",
          "The second ACL injury, to the same knee or the other one, is a real risk, highest in young athletes returning to pivoting sport. Continuing strength and prevention work after return, not stopping when the season starts, is part of keeping both knees healthy.",
          "For professional athletes, the pressure to return is real, from contracts, selection and seasons. A clear, criteria-based plan agreed at the start helps everyone understand why the timeline is what it is. It turns a debate about dates into a discussion about results.",
        ],
      },
      {
        type: "sources",
        items: [
          "Grindem H, et al. Simple decision rules can reduce reinjury risk by 84% after ACL reconstruction: the Delaware-Oslo ACL cohort study. Br J Sports Med 2016. PubMed Central, PMC4912389.",
          "Getgood AMJ, et al. Lateral extra-articular tenodesis reduces failure of hamstring tendon autograft ACL reconstruction: two-year outcomes from the STABILITY study randomized clinical trial. Am J Sports Med 2020.",
        ],
      },
    ],
  },
];
