import type { Chapter } from "./types";

// Athletes, chapters 1 to 6: the ligament, how it tears, the first 48 hours, diagnosis, timing, graft choice.
export const athA: Chapter[] = [
  {
    id: "acl-basics",
    nav: "What the ACL does",
    kicker: "The ligament",
    tone: "light",
    title: "What the ACL does, and why athletes *feel its loss*",
    intro: "A ligament the size of your little finger controls the movements that sport depends on: cutting, landing, pivoting and decelerating. Here is how it works.",
    blocks: [
      {
        type: "split",
        art: "anatomy",
        caption: "The ACL runs from the thigh bone to the front of the shin bone",
        head: "A small ligament with *a big job*",
        paras: [
          "The anterior cruciate ligament (ACL) runs diagonally through the middle of the knee, from the back of the thigh bone to the front of the shin bone. It is roughly three to four centimetres long and is made of two bundles that tighten at different angles of bend, so that part of it is always working.",
          "Its main jobs are to stop the shin bone sliding forward under the thigh bone and to control rotation, the twisting of the shin bone when you plant a foot and turn. Straight-line running and walking need very little ACL. Cutting, pivoting, landing from a jump and sudden stopping need a lot.",
          "The ACL is also full of nerve endings that tell your brain where the knee is in space. That sense of position, called proprioception, is part of why an ACL-deficient knee can feel untrustworthy even when it is not visibly giving way.",
        ],
      },
      {
        type: "stats",
        items: [
          { n: "~70", unit: "%", t: "Share of ACL tears commonly reported to happen without contact from another player", src: "Sports medicine reviews" },
          { n: "2–8", unit: "×", t: "How much higher the ACL injury rate is often reported in female athletes than male athletes in the same sports", src: "Epidemiology reviews" },
          { n: "9+", unit: "months", t: "When reinjury risk falls markedly for return to pivoting sport after reconstruction", src: "Grindem et al., 2016" },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "When the ACL tears, it rarely heals back to its original strength on its own, because it sits inside the joint fluid and its torn ends drift apart. Some people cope well without it, particularly if their sport and work are mostly straight-line. For athletes in football, basketball, kabaddi, badminton, tennis, hockey, cricket, rugby and martial arts, the knee typically gives way when they try to cut or land, and each episode of giving way risks further damage to the meniscus and cartilage.",
          "That is the core reason reconstruction is so often recommended for athletes. It is not only about getting back on the field. A knee that repeatedly gives way slowly loses the shock absorbers and smooth surfaces it needs for a lifetime of activity. Restoring stability protects those structures.",
          "Reconstruction does not repair the old ligament. It replaces it with a graft, either a tendon from your own body or a synthetic ligament, placed in tunnels in the bones that recreate the original ligament's position. The graft is held while the body grows around and into it. How the graft is chosen, positioned and protected, and how the knee is rehabilitated afterwards, together decide how well the knee performs.",
          "The ACL does not work alone. The medial collateral ligament on the inner side, the structures at the outer back corner of the knee, the menisci and the muscles around the knee all share the load. A good ACL operation looks at all of them, because a missed injury elsewhere can overload the new graft.",
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "ligament", t: "Front-to-back control", d: "Stops the shin bone sliding forward under the thigh bone, especially when the knee is slightly bent.", size: "wide" },
          { icon: "route", t: "Rotation control", d: "Resists the twist of the shin bone when you plant and turn. This is what LET is designed to back up.", size: "wide", tone: "dark" },
          { icon: "spark", t: "Position sense", d: "Nerve endings in the ligament feed the brain information about knee position." },
          { icon: "knee", t: "Protecting the knee", d: "A stable knee protects the menisci and cartilage from repeated damage." },
          { icon: "sport", t: "Sport needs it", d: "Cutting, pivoting, landing and stopping all rely on the ACL. Straight running relies on it far less.", size: "wide", tone: "yellow" },
        ],
      },
    ],
  },
  {
    id: "how-tears",
    nav: "How tears happen",
    kicker: "Mechanism",
    tone: "dark",
    title: "How ACL tears *happen on the field*",
    intro: "Most ACL injuries happen in a split second during a movement the athlete has done thousands of times before. Understanding the mechanism is the first step to preventing the next one.",
    blocks: [
      {
        type: "split",
        art: "mechanism",
        caption: "Planted foot, knee collapsing inward, body turning",
        head: "The *non-contact* injury",
        paras: [
          "The classic ACL injury happens with no one touching you. The foot is planted, the knee is nearly straight, and the body twists or decelerates over it. The knee drops inward (valgus), the shin bone rotates, and the ligament fails. Players often describe a pop, the knee giving way, and being unable to carry on.",
          "Landing from a jump with stiff, straight knees, landing on one leg, sudden stopping and sharp changes of direction when tired are the commonest situations. Fatigue matters: injuries cluster late in matches and late in seasons, when muscles that normally protect the knee react a fraction too slowly.",
          "Contact injuries also happen, typically a blow to the outer side of the knee that forces it inward, as in a tackle. These often damage the medial collateral ligament as well.",
        ],
      },
      {
        type: "carousel",
        label: "Typical moments of injury by sport",
        items: [
          { k: "Football", t: "Cutting and tackles", d: "Plant-and-cut to beat a defender, landing from a header, or a side-on tackle forcing the knee inward.", icon: "sport" },
          { k: "Basketball", t: "Landing and pivoting", d: "Landing from a rebound on one leg, or pivoting sharply under the basket.", icon: "sport" },
          { k: "Kabaddi", t: "Holds and escapes", d: "A raider twisting free of a hold with the foot fixed, or a defender planting to block.", icon: "users" },
          { k: "Badminton", t: "Lunges and recoveries", d: "Over-reaching on a lunge to the net or a sudden backward recovery step on one leg.", icon: "spark" },
          { k: "Cricket", t: "Fielding and running", d: "Diving stops, sudden turns between wickets and fielders sliding with a planted foot.", icon: "route" },
          { k: "Skiing", t: "Twisting falls", d: "A fall where the ski twists the leg while the body goes the other way.", icon: "alert" },
          { k: "Martial arts", t: "Throws and kicks", d: "Pivoting on the standing leg during a kick, or being thrown with the foot fixed.", icon: "hand" },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "Several factors raise the chance of injury. Some cannot be changed: female athletes have higher rates in the same sports, partly because of anatomy, hormonal influences and differences in how they land and cut. A narrow notch in the thigh bone where the ACL sits, a steep slope at the top of the shin bone and a family history of ACL injury are also linked to higher risk.",
          "Others can be trained. Landing with the knees collapsing inward, landing stiff-legged, weak hip and hamstring muscles relative to the quadriceps, poor trunk control and poor balance on one leg all raise the load on the ACL. These are the targets of injury prevention programmes, which have good evidence behind them and are covered later on this page.",
          "Footwear and surface play a part too. High grip between boot and pitch, particularly on some artificial surfaces or with long studs on firm ground, keeps the foot fixed while the body turns. Matching footwear to surface is a small but real step.",
          "A previous ACL injury is one of the strongest risk factors for another, in the same knee or the other one. Young athletes who return to pivoting sport early are at the highest risk, which is why the return-to-sport chapter on this page matters as much as the operation itself.",
        ],
      },
      {
        type: "quote",
        text: "Most ACL tears are not bad luck. They are a movement pattern meeting a moment of fatigue.",
        cite: "The idea behind prevention training",
      },
    ],
  },
  {
    id: "first-48",
    nav: "The first 48 hours",
    kicker: "Right after injury",
    tone: "cream",
    title: "The first *48 hours* after a knee injury",
    intro: "What you do in the first two days does not decide whether you need surgery, but it shapes how quickly you can start rehab and how accurate the diagnosis will be.",
    blocks: [
      {
        type: "steps",
        items: [
          { when: "On the field", t: "Stop playing", d: "If you felt a pop, the knee gave way or it swells within hours, stop. Playing on a torn ACL risks the meniscus and cartilage." },
          { when: "First hours", t: "Protect and cool", d: "Ice for 15 to 20 minutes at a time, a compression bandage and the leg raised. Crutches if walking is painful." },
          { when: "Day 1", t: "Keep it moving gently", d: "Gentle bending and straightening within comfort and thigh squeezes prevent stiffness. Do not force it." },
          { when: "Day 1 to 2", t: "Get examined", d: "See a sports or knee specialist who can examine the knee before swelling hides the findings." },
          { when: "Within days", t: "MRI if needed", d: "An MRI confirms the ACL tear and shows the meniscus, cartilage and other ligaments." },
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "alert", t: "Signs of an ACL tear", d: "A pop, the knee giving way, being unable to continue and swelling within the first few hours, often to a tight, tense knee.", size: "big", tone: "dark" },
          { icon: "clock", t: "Fast swelling", d: "Swelling within hours usually means bleeding inside the joint, and in sport the ACL is the commonest cause.", size: "wide" },
          { icon: "check", t: "Locked knee", d: "If the knee cannot straighten fully, a torn meniscus may be stuck in the joint. This needs prompt review." },
          { icon: "scan", t: "X-ray first?", d: "An X-ray rules out fractures, especially after a fall or a direct blow." },
        ],
      },
      {
        type: "prose",
        paras: [
          "Many athletes are told on the day that it is a sprain and to rest for a week. Some are, but a knee that swelled quickly after a twisting injury deserves a proper examination by someone who sees ACL injuries often. The examination is easiest in the first hours or after the first swelling settles; in between, pain and a tight swollen joint make it hard to judge.",
          "Avoid heat, alcohol and heavy massage in the first two days, as they can increase swelling. Painkillers are fine for comfort, but do not let them mask pain so you can carry on training.",
          "If the knee is locked, meaning it cannot straighten fully and feels blocked rather than just stiff, a torn piece of meniscus may be caught in the joint. That changes the urgency: a displaced meniscus tear is often better repaired early, before the torn piece is damaged further.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Send the MRI and a short video",
        text: "If you are not near Gurugram, send your MRI images and report on WhatsApp, along with a short video of you walking and bending the knee. It is often enough for a first opinion on what has been injured and what the options are.",
      },
    ],
  },
  {
    id: "diagnosis",
    nav: "Getting the diagnosis",
    kicker: "Examination and MRI",
    tone: "light",
    title: "Getting the *diagnosis* right",
    intro: "An ACL tear is diagnosed by examination and confirmed on MRI. The full picture, including what else is injured, shapes the plan.",
    blocks: [
      {
        type: "split",
        art: "mri",
        caption: "MRI shows the ligament, the menisci and bone bruising",
        flip: true,
        head: "What the *MRI* shows",
        paras: [
          "MRI shows the torn ACL as a ligament that is wavy, discontinuous or missing. It also shows the bone bruises that a pivoting injury leaves on the outer side of the thigh bone and the back of the shin bone, which are a fingerprint of the injury mechanism.",
          "Most importantly, MRI shows what else is hurt. Meniscus tears are common alongside ACL tears, including ramp lesions at the back of the inner meniscus, which can be hard to see and are sometimes found only during surgery. Cartilage injuries, a torn medial collateral ligament and injury to the structures at the outer back corner of the knee all change the plan.",
          "MRI is a picture, not a decision. The decision comes from putting the MRI together with the examination, your sport, your level and your goals.",
        ],
      },
      {
        type: "tabs",
        label: "Examination tests",
        items: [
          {
            t: "Lachman test",
            sub: "The most sensitive",
            body: [
              "With the knee bent slightly, the examiner holds the thigh and gently pulls the shin bone forward. An intact ACL gives a firm stop; a torn one gives a soft, longer movement. It is usually comfortable enough to do even when the knee is sore, and is one of the most reliable tests for an ACL tear.",
            ],
            points: ["Knee slightly bent", "Firm vs soft endpoint", "Compared with the other knee", "Comfortable even when sore"],
          },
          {
            t: "Pivot shift",
            sub: "Shows rotational instability",
            body: [
              "The examiner moves the knee from straight to bent while turning the shin bone inward and pushing the knee inward. In an ACL-deficient knee, the shin bone slips and then clunks back into place. This is the movement athletes feel as giving way. It is hard to perform when the knee is painful, so it is often clearest under anaesthetic.",
              "A large, explosive pivot shift is one of the reasons to consider adding LET to the reconstruction.",
            ],
            points: ["Recreates giving way", "Graded by size", "Clearest under anaesthetic", "High grade favours LET"],
          },
          {
            t: "Anterior drawer",
            sub: "Front-to-back looseness",
            body: [
              "With the knee bent to a right angle and the foot steadied, the shin bone is drawn forward. Increased movement compared with the other knee suggests an ACL tear, though it is less sensitive than the Lachman test in fresh injuries.",
            ],
            points: ["Knee at 90 degrees", "Less sensitive early", "Useful in older injuries", "Compared side to side"],
          },
          {
            t: "Other checks",
            sub: "The whole knee",
            body: [
              "The examiner also checks the collateral ligaments by stressing the knee from each side, tests for meniscus tears by feeling the joint line and gently rotating the knee, checks the kneecap, and compares the range of movement and swelling with the other knee. Hip strength, foot posture and general flexibility are noted too, because they matter for rehab.",
            ],
            points: ["Collateral ligaments", "Meniscus tests", "Kneecap", "Hip and foot"],
          },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "Partial ACL tears exist, and they are a common source of confusion. Some partial tears leave a knee that is stable in sport, others behave like full tears. The examination, and especially whether the knee gives way or has a pivot shift, matters more than the MRI wording.",
          "In older injuries, the MRI may show an ACL that has scarred down onto the PCL. It can look intact but not function. Again, examination and the athlete's story of giving way are what count.",
          "For athletes with open growth plates, usually teenagers who are still growing, X-rays help judge how much growth remains. That affects which reconstruction technique is safe, which is discussed later on this page.",
          "When the diagnosis is clear, the next question is not whether the ACL is torn, but what this athlete needs: when, which graft, whether LET is needed, and what to do about the meniscus and anything else found.",
        ],
      },
    ],
  },
  {
    id: "timing",
    nav: "Timing and the season",
    kicker: "When to operate",
    tone: "yellow",
    title: "When to operate, and how to *plan around the season*",
    intro: "Rushing into surgery on a swollen, stiff knee can slow recovery. Waiting too long can risk the meniscus. The right moment is usually somewhere in between.",
    blocks: [
      {
        type: "compare",
        a: "Operate after a short prehab",
        b: "Operate very early or very late",
        rows: [
          { k: "Knee before surgery", a: "Swelling down, straightens fully, good thigh control", b: "Early: swollen and stiff. Late: risk of further damage" },
          { k: "Stiffness after surgery", a: "Lower risk", b: "Higher risk when operated on a stiff, inflamed knee" },
          { k: "Meniscus", a: "Protected if the athlete avoids pivoting while waiting", b: "Late surgery after repeated giving way raises the chance of new meniscus tears" },
          { k: "Typical timing", a: "Often a few weeks after injury", b: "Varies, decided case by case" },
          { k: "Exceptions", a: "Locked knee or displaced meniscus tears may need earlier surgery", b: "Multi-ligament injuries follow their own timeline" },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "The aim before surgery is a calm knee: swelling settled, the knee straightening fully, walking without a limp and good control of the thigh muscle. This prehabilitation phase usually takes a few weeks. Athletes who go into surgery with a calm, strong knee tend to regain movement faster afterwards.",
          "Exceptions exist. A bucket-handle meniscus tear that locks the knee, a repairable meniscus tear in a young athlete, or a combined injury to several ligaments may all push surgery earlier. These are decided individually.",
          "Some athletes ask whether they can finish the season with a braced, ACL-deficient knee. A few manage to play in straight-line roles, but in pivoting sport the knee often gives way again, and every episode risks the meniscus and cartilage. If you are considering this, discuss it openly; the risks are real and worth weighing against the value of the season.",
          "Planning around a calendar helps. Working back from the start of a target season, with at least nine months for a return to pivoting sport, shows when surgery needs to happen. For professional athletes, coordinating with the club's medical team and strength coach from the start makes the handover smoother.",
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "clock", t: "Calm knee first", d: "Full straightening, minimal swelling, normal walking and a thigh muscle that switches on.", size: "wide", tone: "dark" },
          { icon: "alert", t: "Do not pivot while waiting", d: "Training is fine, but avoid cutting and contact until the knee is reconstructed.", size: "wide", tone: "dark" },
          { icon: "users", t: "Bring your team", d: "Club physio, strength coach and family all help. Plans work better when everyone hears the same thing." },
          { icon: "route", t: "Work back from the season", d: "Count back at least nine months from your target return to pivoting sport." },
          { icon: "check", t: "Prehab counts", d: "The work before surgery shortens the hardest part of rehab after it.", size: "wide" },
        ],
      },
      {
        type: "steps",
        items: [
          { when: "Month 0", t: "Injury and prehab", d: "Calm the knee, restore full straightening, switch the thigh back on and plan surgery." },
          { when: "Month 1", t: "Reconstruction", d: "Surgery once the knee is calm, with graft, LET and meniscus decisions made in advance." },
          { when: "Months 1 to 4", t: "Rebuild", d: "Movement, walking, strength and control, then running once criteria are met." },
          { when: "Months 4 to 8", t: "Sport-specific", d: "Change of direction, agility, plyometrics and non-contact team drills." },
          { when: "Month 9 onwards", t: "Return, tested", d: "Full training, then contact, then matches, once return-to-sport tests are passed." },
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "Not everyone needs surgery",
        text: "Some people, especially those who do not play pivoting sport, do well with structured rehabilitation alone and only consider surgery if the knee keeps giving way. For professional and competitive athletes in pivoting sports, reconstruction is usually advised, but the choice is always discussed, not assumed.",
      },
    ],
  },
  {
    id: "grafts",
    nav: "Choosing a graft",
    kicker: "Graft options",
    tone: "dark",
    title: "Choosing a *graft*: own tendon or synthetic",
    intro: "The graft replaces the torn ligament. Each option has strengths and trade-offs, and the right choice depends on the athlete, the sport, the knee and the timeline.",
    blocks: [
      {
        type: "split",
        art: "grafts",
        caption: "Three own-tendon options and a synthetic ligament",
        head: "Four ways to *rebuild* the ACL",
        paras: [
          "No single graft suits everyone. Each has trade-offs in strength, donor-site effects, healing time and how much evidence supports it at different ages and levels of sport. The choice is made after examining you and looking at your MRI, and is explained in plain terms before surgery.",
          "Own-tendon grafts (autografts) are taken from your leg: the hamstring tendons at the back of the thigh, the middle third of the patellar tendon at the front of the knee, or a strip of the quadriceps tendon above the kneecap. A synthetic graft is an artificial ligament made of strong medical-grade fibres, and needs no tendon to be taken.",
        ],
      },
      {
        type: "tabs",
        label: "Graft options",
        items: [
          {
            t: "Hamstring tendon",
            sub: "Widely used",
            body: [
              "Two tendons from the inner back of the thigh are taken through a small cut below the knee, folded into a thick, strong graft and passed through tunnels in the bones. It is one of the most widely used grafts worldwide.",
              "The donor site is generally comfortable, though hamstring strength takes time to return, which matters in sprinting sports. In very young, high-risk athletes, a hamstring graft on its own has a higher re-tear rate than some alternatives, which is one reason LET is often added.",
            ],
            points: ["Small cut, comfortable donor site", "Hamstring strength takes time", "Often combined with LET in high-risk athletes", "Graft size varies by person"],
          },
          {
            t: "Patellar tendon",
            sub: "Bone to bone",
            body: [
              "The middle third of the patellar tendon is taken with a small block of bone at each end. The bone blocks heal into the tunnels, which gives strong early fixation. It has a long track record in high-level pivoting sport.",
              "The trade-off is pain at the front of the knee, particularly with kneeling, in some athletes. Kneeling-heavy sports and jobs make this more relevant.",
            ],
            points: ["Bone-to-bone healing", "Long track record in sport", "Front-of-knee and kneeling pain in some", "Not ideal for kneeling-heavy roles"],
          },
          {
            t: "Quadriceps tendon",
            sub: "Thick and versatile",
            body: [
              "A strip of the thick tendon above the kneecap is taken, with or without a bone block. It gives a large, strong graft and has become popular for both first-time and repeat reconstructions.",
              "Quadriceps strength needs careful rebuilding afterwards, since the graft comes from the muscle group that matters most for return to sport.",
            ],
            points: ["Large, consistent graft", "Useful in revisions", "Quadriceps rehab is key", "Growing evidence base"],
          },
          {
            t: "Synthetic graft",
            sub: "No tendon taken",
            body: [
              "A synthetic graft is an artificial ligament placed through the same tunnels. Because no tendon is taken, there is no donor-site pain or weakness, and the athlete's own tendons stay available if surgery is ever needed again.",
              "It suits a fresh tear where the remaining ACL tissue is healthy, so the graft can be placed within and alongside it. It is not suited to every knee. The evidence and the caveats are covered in detail in the next chapter.",
            ],
            points: ["No donor-site pain", "Own tendons kept for later", "Suits fresh tears with healthy stump", "Not for every knee"],
          },
        ],
      },
      {
        type: "compare",
        a: "Own-tendon graft",
        b: "Synthetic graft",
        rows: [
          { k: "Tendon taken", a: "Yes, from hamstring, patellar or quadriceps", b: "No" },
          { k: "Donor-site pain", a: "Possible, varies by graft", b: "None" },
          { k: "Biology", a: "Living tissue that remodels over many months", b: "Artificial fibres; the body's own tissue grows around them" },
          { k: "Suits", a: "Most knees, including older tears and revisions", b: "Fresh tears with a healthy ACL stump" },
          { k: "Evidence", a: "Large, long-term evidence base", b: "Smaller studies, mostly retrospective" },
          { k: "Specific risks", a: "Donor-site weakness or pain", b: "Synovitis (joint lining inflammation) reported in some patients" },
          { k: "Return to sport", a: "Tested, usually from about nine months", b: "Tested; some athletes reach criteria sooner, but tests still decide" },
        ],
      },
      {
        type: "prose",
        paras: [
          "Donor grafts from another person (allografts) are used in some countries, especially for older or less active patients and for multi-ligament surgery. In young, high-demand athletes, several studies have found higher failure rates with allografts, so they are rarely the first choice for this group.",
          "Whatever graft is chosen, its position matters as much as its type. Tunnels placed where the original ligament attached give the graft a better chance of controlling the knee without stretching or failing. Fixation, tensioning and a rehab plan matched to the graft complete the picture.",
        ],
      },
    ],
  },
];
