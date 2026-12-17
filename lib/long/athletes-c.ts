import type { Chapter } from "./types";

// Athletes, chapters 13 onwards: mind, prevention, young and female athletes, fuel and recovery, long-term knee health, glossary.
export const athC: Chapter[] = [
  {
    id: "mind",
    nav: "Confidence and the mind",
    kicker: "Psychological readiness",
    tone: "cream",
    title: "The mental side: *trusting the knee* again",
    intro: "Many athletes pass the physical tests but still do not feel ready. Fear of reinjury is common, measurable and trainable.",
    blocks: [
      {
        type: "split",
        art: "mind",
        caption: "Confidence is rebuilt step by step, like strength",
        head: "Fear is *normal*, and it changes outcomes",
        paras: [
          "After an ACL injury, many athletes describe hesitation on the field: holding back in a tackle, avoiding a cut, landing cautiously. This is a natural response to a frightening injury, and it is one of the commonest reasons athletes do not return to their previous level even when the knee is physically ready.",
          "Psychological readiness can be measured. A widely used questionnaire, the ACL Return to Sport after Injury scale (ACL-RSI), asks about emotions, confidence and risk appraisal. Lower scores are linked to lower rates of return and, in some studies, to higher reinjury rates when athletes return before they feel ready.",
          "The good news is that confidence responds to training. Gradual exposure to sport-specific movements, starting simple and building towards unpredictable, game-like drills, retrains both the knee and the mind.",
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "spark", t: "Graded exposure", d: "Move from planned to reactive drills, from slow to fast, from alone to with opponents.", size: "wide", tone: "dark" },
          { icon: "chat", t: "Talk about it", d: "Tell your physio and coach when something feels wrong. Fear named is easier to work with.", size: "wide" },
          { icon: "check", t: "Small wins", d: "Mark each milestone: first run, first hop, first cut, first full session." },
          { icon: "users", t: "Team contact", d: "Staying involved with the team during rehab helps identity and motivation." },
          { icon: "book", t: "Know the plan", d: "Understanding why each phase exists makes waiting easier and progress clearer.", tone: "yellow" },
          { icon: "award", t: "Sports psychology", d: "For some athletes, a sports psychologist adds real value, especially at elite level." },
        ],
      },
      {
        type: "prose",
        paras: [
          "Rehab after ACL reconstruction is long, and motivation dips are expected, particularly in the middle months when the knee feels fine for daily life but sport is still far away. Setting short-term goals, tracking strength numbers and keeping a training log help make progress visible.",
          "Some athletes find that the injury changes their relationship with their sport. Others come back hungrier. Both are normal. What matters is making the decision about returning with full information, at a time when the knee is ready, and not because of pressure alone.",
        ],
      },
    ],
  },
  {
    id: "prevention",
    nav: "Prevention training",
    kicker: "Never again",
    tone: "light",
    title: "Prevention: protecting *both knees* for the rest of your career",
    intro: "Injury prevention programmes are some of the most thoroughly studied tools in sports medicine. They are short, need little equipment, and work well when they become routine.",
    blocks: [
      {
        type: "split",
        art: "prevent",
        caption: "Warm-up, landing, strength and balance",
        flip: true,
        head: "What prevention programmes *train*",
        paras: [
          "Programmes such as the FIFA 11+ and similar neuromuscular warm-ups take about fifteen to twenty minutes and combine running drills, strength exercises, plyometrics and balance work. They teach the body to land softly with the knee over the toes, to cut with the trunk controlled, and to build the hamstring and hip strength that protects the ACL.",
          "Studies and meta-analyses have found that teams using these programmes regularly have meaningfully fewer ACL injuries, with some analyses suggesting reductions of around half, and larger effects in female athletes. The key word is regularly: the benefit depends on doing them at least two or three times a week, all season.",
        ],
      },
      {
        type: "carousel",
        label: "Building blocks of ACL prevention",
        items: [
          { k: "Landing", t: "Soft and aligned", d: "Land on the balls of the feet with hips and knees bent, knees over toes, not collapsing inward.", icon: "sport" },
          { k: "Strength", t: "Hamstrings and hips", d: "Nordic hamstring curls, single-leg bridges and side-plank work build the muscles that protect the ACL.", icon: "spark" },
          { k: "Balance", t: "Single-leg control", d: "Single-leg stands, reaches and hops, progressing to unstable surfaces and reactive tasks.", icon: "check" },
          { k: "Cutting", t: "Technique", d: "Cut with the body leaning into the turn, the knee bent and over the foot, not with a stiff, straight leg.", icon: "route" },
          { k: "Trunk", t: "Core control", d: "A stable trunk keeps the body's weight over the knee during landing and cutting.", icon: "users" },
          { k: "Fatigue", t: "Late-game quality", d: "Practise technique when tired, since injuries cluster late in matches.", icon: "clock" },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "Prevention matters even more after an ACL reconstruction. The risk of a second ACL injury, in either knee, is higher than the risk of a first one, especially in young athletes returning to pivoting sport. Continuing a prevention programme as a lasting part of training, not just during rehab, is one of the simplest ways to lower that risk.",
          "Coaches play a big role. When the warm-up is part of every session, athletes do it without thinking. When it is optional, it fades by mid-season. Clubs that build prevention into their routine see the benefit across the whole squad, not just in injured players.",
          "Equipment matters less than consistency. Most programmes need only a few cones and a pitch. The investment is time and attention to technique.",
        ],
      },
    ],
  },
  {
    id: "young-female",
    nav: "Young and female athletes",
    kicker: "Special groups",
    tone: "dark",
    title: "Young athletes and *female athletes*",
    intro: "Two groups with specific needs: teenagers who are still growing, and female athletes, who face a higher risk of ACL injury in the same sports.",
    blocks: [
      {
        type: "tabs",
        label: "Specific groups",
        items: [
          {
            t: "Growing athletes",
            sub: "Open growth plates",
            body: [
              "In teenagers who are still growing, the growth plates near the knee are open. Standard adult tunnels can cross them, which risks disturbing growth. Techniques that avoid or minimise crossing the growth plates are used when a lot of growth remains, and the choice depends on how much growth is left, judged from age, X-rays and other signs.",
              "Delaying reconstruction until growth finishes used to be common, but repeated giving way in the meantime often damages the meniscus and cartilage. For active young athletes, reconstruction with a growth-friendly technique is now often preferred over a long wait.",
            ],
            points: ["Growth plates assessed", "Growth-sparing techniques", "Long delays risk the meniscus", "Family involved in every decision"],
          },
          {
            t: "Female athletes",
            sub: "Higher injury rate",
            body: [
              "Female athletes are reported to have a two- to eightfold higher rate of ACL injury than male athletes in the same sports. The reasons are thought to include differences in anatomy, in landing and cutting mechanics, in muscle activation patterns, and possibly hormonal influences.",
              "The treatment of an ACL tear is the same in principle, but prevention is especially valuable. Neuromuscular training programmes appear to have particularly strong effects in female athletes, and are worth building into training from a young age.",
            ],
            points: ["Higher risk in the same sports", "Landing mechanics matter", "Prevention especially effective", "Same treatment principles"],
          },
          {
            t: "Young and high-risk",
            sub: "Second-injury risk",
            body: [
              "Young athletes who return to pivoting sport after ACL reconstruction have the highest risk of a second ACL injury. Pooled data suggest that around one in four or five in this group suffer another ACL injury, in either knee. This is why LET is so often considered in this group, and why a criteria-based return and continued prevention work are emphasised so strongly.",
            ],
            points: ["Highest second-injury risk", "LET often considered", "Tested return essential", "Prevention continues after return"],
          },
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Parents and coaches",
        text: "For young athletes, parents and coaches are part of the team. Bring them to consultations, share the rehab plan with them, and agree together on what a safe return looks like before the pressure of a season or a selection trial arrives.",
      },
    ],
  },
  {
    id: "fuel",
    nav: "Nutrition and sleep",
    kicker: "Recovery basics",
    tone: "cream",
    title: "Fuel, sleep and the *unglamorous* side of recovery",
    intro: "Healing tissue and rebuilding muscle need energy, protein and rest. These basics support everything else in the plan.",
    blocks: [
      {
        type: "bento",
        items: [
          { icon: "flask", t: "Protein every meal", d: "Muscle lost after surgery comes back faster with enough protein spread across the day: eggs, dairy, lentils, fish, chicken, paneer or soy.", size: "big", tone: "yellow" },
          { icon: "clock", t: "Sleep", d: "Most tissue repair and muscle building happens during sleep. Aim for a regular routine and enough hours." },
          { icon: "blood", t: "Do not under-eat", d: "Cutting calories hard while injured slows healing. Match intake to training, not to the scale." },
          { icon: "alert", t: "Alcohol and smoking", d: "Both slow healing. Smoking in particular harms tissue and bone repair." },
          { icon: "check", t: "Vitamin D and iron", d: "If levels are low, correcting them supports bone and muscle. Ask about a blood test.", tone: "dark" },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "The weeks after surgery bring a sharp drop in training, and many athletes worry about weight gain. The answer is not to starve. Healing a reconstructed knee and rebuilding a wasted thigh both need energy and protein. Eat regular meals built around protein, vegetables and whole grains, and adjust portions as training builds back up.",
          "Supplements are rarely essential, but some athletes use protein powders for convenience, and correcting low vitamin D or iron, if tests show them, is sensible. Professional athletes should check any supplement against anti-doping rules before taking it.",
          "Sleep is the most underrated part of rehab. Pain and a brace can disturb it in the first weeks. Pain relief timed for the night, a pillow to support the leg and a regular bedtime help. Later, consistent sleep supports strength gains and mood through the long middle months of rehab.",
        ],
      },
    ],
  },
  {
    id: "long-term",
    nav: "Long-term knee health",
    kicker: "After the comeback",
    tone: "dark",
    title: "Keeping the knee healthy *long after you return*",
    intro: "Returning to sport is a milestone, not the finish line. A few habits help protect the knee for the rest of your career and beyond.",
    blocks: [
      {
        type: "steps",
        items: [
          { when: "Every session", t: "Keep the warm-up", d: "A neuromuscular warm-up before every training and match, not just during rehab." },
          { when: "Twice a week", t: "Maintain strength", d: "Keep quadriceps, hamstring and hip strength work in your weekly plan all season." },
          { when: "Each season", t: "Re-test", d: "A simple strength and hop test at the start of each season shows if a gap has crept back." },
          { when: "If it swells", t: "Get it checked", d: "New swelling, locking or giving way after return deserves prompt review." },
          { when: "Long term", t: "Stay active", d: "Healthy weight and regular activity protect cartilage well beyond your playing career." },
        ],
      },
      {
        type: "prose",
        paras: [
          "An ACL injury raises the long-term chance of knee arthritis, even after a successful reconstruction, partly because of the original injury to cartilage and meniscus. That is not a reason for fear, but it is a reason to look after the knee: protect the meniscus, keep the muscles strong, keep body weight healthy and report new symptoms early.",
          "Many athletes play for many years after reconstruction. Some move to sports that load the knee less as they get older. Whatever your path, a strong, well-controlled knee is your strongest protection.",
        ],
      },
    ],
  },
  {
    id: "ath-glossary",
    nav: "Words you will hear",
    kicker: "Glossary",
    tone: "dark",
    title: "ACL words, *in plain English*",
    intro: "The terms that come up in consultations, scans, rehab and return-to-sport testing.",
    blocks: [
      {
        type: "deep",
        title: "Glossary",
        items: [
          { q: "ACL (anterior cruciate ligament)", a: ["The ligament in the middle of the knee that stops the shin bone sliding forward and controls rotation during cutting and pivoting."] },
          { q: "Reconstruction", a: ["Replacing a torn ACL with a graft placed in bone tunnels, rather than stitching the old ligament."] },
          { q: "Autograft", a: ["A graft taken from your own body, such as hamstring, patellar or quadriceps tendon."] },
          { q: "Synthetic graft", a: ["An artificial ligament made of medical-grade fibres, used instead of a tendon from your body."] },
          { q: "Allograft", a: ["A graft from a donor. Used in some settings, but less often in young, high-demand athletes."] },
          { q: "LET (lateral extra-articular tenodesis)", a: ["A procedure on the outer side of the knee using a strip of the iliotibial band to add rotational control and protect the ACL graft."] },
          { q: "Pivot shift", a: ["An examination test that recreates the giving-way feeling of an ACL-deficient knee. A high-grade pivot shift suggests marked rotational instability."] },
          { q: "Lachman test", a: ["An examination test where the shin bone is gently drawn forward with the knee slightly bent, checking for a firm or soft stop."] },
          { q: "Meniscus", a: ["One of two C-shaped cartilage cushions in the knee that spread load and help stability."] },
          { q: "Ramp lesion", a: ["A tear at the back of the inner meniscus where it joins the joint capsule, commonly found with ACL tears and easily missed on MRI."] },
          { q: "Root tear", a: ["A tear where the meniscus anchors to bone. Without its root, the meniscus cannot hold load."] },
          { q: "Limb symmetry index (LSI)", a: ["The operated leg's test result as a percentage of the healthy leg's. A common return-to-sport target is at least 90%."] },
          { q: "ACL-RSI", a: ["A questionnaire that measures psychological readiness to return to sport after ACL injury."] },
          { q: "Synovitis", a: ["Inflammation of the joint lining, which can cause swelling and warmth."] },
          { q: "Prehabilitation", a: ["Rehab before surgery to settle swelling, restore movement and build strength."] },
        ],
      },
    ],
  },
];
