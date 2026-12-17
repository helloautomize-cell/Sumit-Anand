import type { Chapter } from "./types";

// Athletes, extra chapters slotted into the main order in athletes.ts.
export const opDay: Chapter = {
  id: "op-day",
  nav: "Operation day",
  kicker: "Surgery",
  tone: "light",
  title: "What happens on *operation day*",
  intro: "From arriving at the hospital to going home on crutches, here is how an ACL reconstruction day usually runs.",
  blocks: [
    {
      type: "steps",
      items: [
        { when: "Morning", t: "Check-in and checks", d: "Fasting confirmed, consent reviewed, the correct knee marked, and a final talk with the surgeon and anaesthetist." },
        { when: "Anaesthetic", t: "Spinal or general", d: "Either a spinal anaesthetic with sedation or a general anaesthetic, often with a nerve block for pain relief afterwards." },
        { when: "Examination", t: "Under anaesthetic", d: "With the muscles relaxed, the Lachman and pivot shift tests are repeated to confirm the degree of instability." },
        { when: "Arthroscopy", t: "Look inside", d: "A camera through a small cut shows the ACL stump, menisci, cartilage and other structures. The plan is confirmed." },
        { when: "Reconstruction", t: "Graft and tunnels", d: "Tunnels are drilled at the original ACL attachments, the graft is passed and fixed, and LET or meniscus repair is added if planned." },
        { when: "Recovery", t: "Wake and walk", d: "Ice, elevation and pain relief, then standing with crutches and the physiotherapist when the anaesthetic wears off." },
      ],
    },
    {
      type: "prose",
      cols: true,
      paras: [
        "The examination under anaesthetic is an important moment. Without pain or muscle guarding, the true looseness of the knee and the size of the pivot shift become clear. Combined with what is seen through the arthroscope, this confirms the final plan, including whether LET is added and whether a synthetic graft is suitable. Any decisions that might be made at this stage are discussed with you before surgery, so there are no surprises.",
        "The arthroscope is a thin camera inserted through a small cut at the front of the knee. It shows the torn ACL, the condition of the stump, both menisci, the cartilage and the inside of the joint in detail. Meniscus tears, including ramp lesions that MRI can miss, are looked for specifically.",
        "Graft tunnels are placed at the anatomical attachments of the original ACL on the thigh bone and the shin bone. The graft is passed through them, tensioned and fixed. If a tendon graft is used, it is harvested and prepared first; if a synthetic graft is used, it is passed within and alongside the remaining ACL tissue.",
        "Most athletes are up on crutches the same day. Whether you go home that evening or the next day depends on what was done, how well pain is controlled and your travel arrangements.",
      ],
    },
    {
      type: "callout",
      tone: "good",
      title: "Ask for your operation details",
      text: "Keep a copy of the operation note: the graft used, fixation, whether LET was added and what was done to the meniscus. Your physio needs it to plan rehab, and it matters if you ever need further surgery.",
    },
  ],
};

export const firstWeeks: Chapter = {
  id: "first-weeks",
  nav: "The first two weeks",
  kicker: "Home",
  tone: "cream",
  title: "The *first two weeks* at home",
  intro: "The early days set the tone for the whole rehab. The goals are simple: calm swelling, a straight knee and a thigh muscle that works.",
  blocks: [
    {
      type: "bento",
      items: [
        { icon: "knee", t: "Straighten fully", d: "Rest with a rolled towel under the heel, not under the knee, several times a day. A straight knee is the first and most important goal.", size: "big", tone: "dark" },
        { icon: "clock", t: "Ice and elevate", d: "15 to 20 minutes of ice several times a day, with the leg raised above the heart.", size: "wide" },
        { icon: "sport", t: "Wake the thigh", d: "Quadriceps squeezes and straight-leg raises, little and often." },
        { icon: "route", t: "Crutches", d: "Use them until you walk without a limp, then wean off." },
        { icon: "alert", t: "Call the same day", d: "Fever, a red or leaking wound, a painful swollen calf or breathlessness.", size: "wide", tone: "yellow" },
        { icon: "check", t: "Keep the wound dry", d: "Follow the dressing instructions until the wound has been checked.", size: "wide" },
      ],
    },
    {
      type: "prose",
      cols: true,
      paras: [
        "Swelling after ACL reconstruction can be significant for the first week or two and may spread down to the ankle as bruising. Compression, ice, elevation and gentle ankle pumps all help. A swollen knee does not want to straighten or let the thigh muscle switch on, so getting swelling down makes every other goal easier.",
        "Pain usually peaks in the first two or three days and settles steadily. Take pain relief as prescribed, especially before exercise sessions and at night, so pain does not stop you doing the work that matters.",
        "The thigh muscle may feel as if it has switched off, a normal reflex response to swelling and surgery. Thigh squeezes with the knee straight, ideally with a physio's guidance or electrical stimulation, help wake it up. Being able to lift the straight leg without the knee bending is an early milestone.",
        "Bending is regained gradually. Unless a meniscus repair limits it, most athletes aim for about 90 degrees within the first two weeks and more after. Forcing the bend aggressively too early increases swelling; steady daily gains are the goal.",
        "Your first follow-up checks the wound, the swelling, the straightening and the thigh control, and confirms the plan for the next phase with your physiotherapist.",
      ],
    },
  ],
};

export const bySport: Chapter = {
  id: "by-sport",
  nav: "Sport-by-sport notes",
  kicker: "Your sport",
  tone: "yellow",
  title: "Coming back to *your* sport",
  intro: "The final phase of rehab is built around the demands of your sport. Here is what that typically means for common sports.",
  blocks: [
    {
      type: "tabs",
      label: "Sport-specific return notes",
      items: [
        {
          t: "Football",
          sub: "Cutting, tackling, heading",
          body: [
            "Football asks the knee for sprinting, deceleration, sharp cuts, jumping to head the ball and contact in tackles. The final phase builds from straight-line running to curved runs, then planned cuts, then reactive cuts against a defender, then small-sided games, then full training with contact.",
            "Ball work is added early in a controlled way, because it shifts attention away from the knee, which is exactly what happens in a match. Footwear and surface are worth matching, especially on artificial pitches.",
          ],
          points: ["Curved runs before cuts", "Reactive drills against a defender", "Small-sided games", "Contact last"],
        },
        {
          t: "Cricket",
          sub: "Fielding and running between wickets",
          body: [
            "Cricket loads the knee through fielding dives and slides, sudden turns between wickets, and, for fast bowlers, the large forces of the front-foot landing in the delivery stride. Bowlers need a dedicated, gradual return of bowling volume, much like a return-to-throwing programme.",
            "Fielding drills move from planned to reactive, and from walking pace to match intensity, before full match practice.",
          ],
          points: ["Bowling volume built gradually", "Front-foot landing control", "Turning between wickets", "Reactive fielding drills"],
        },
        {
          t: "Kabaddi and wrestling",
          sub: "Contact and holds",
          body: [
            "Kabaddi and wrestling combine explosive pivots, low stances and twisting under load from an opponent. Return involves progressive contact drills, practising escapes and holds at controlled intensity, and specific strength work in deep positions.",
            "Because the knee is often loaded while the foot is fixed and the body twists, these sports are among the most demanding on rotational control, which is one reason LET is often considered in these athletes.",
          ],
          points: ["Low-stance strength", "Controlled contact progressions", "Rotational control emphasised", "LET often considered"],
        },
        {
          t: "Badminton and tennis",
          sub: "Lunges and recoveries",
          body: [
            "Racket sports need fast lunges, split steps and recoveries, often on one leg and in every direction. Footwork drills start slow and patterned, then speed up, then become reactive to a feeder or opponent.",
            "Court surface and shoes matter. Indoor courts can be grippy, which keeps the foot fixed during a twist.",
          ],
          points: ["Lunge control", "Multi-directional footwork", "Reactive feeding drills", "Court-appropriate shoes"],
        },
        {
          t: "Basketball and volleyball",
          sub: "Landing and jumping",
          body: [
            "Jumping sports demand repeated landings, often on one leg and in traffic. Landing mechanics are trained from double-leg to single-leg, from planned to reactive, and from fresh to fatigued. Plyometric volume is built carefully because the knee and tendons both need time to adapt.",
          ],
          points: ["Soft landings", "Single-leg plyometrics", "Landing when tired", "Volume built gradually"],
        },
        {
          t: "Running and athletics",
          sub: "Straight-line demands",
          body: [
            "Straight-line running needs less rotational control than pivoting sports, and athletes in these events may return sooner once strength and running mechanics are restored. Sprinters still need full hamstring and quadriceps strength, and hurdlers and jumpers need landing and take-off control.",
          ],
          points: ["Running progression", "Hamstring strength for sprinters", "Take-off and landing for jumpers", "Same testing principles"],
        },
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Return to performance is the real goal",
      text: "Returning to play is one milestone. Returning to your previous level, and staying there, is the real goal. That usually needs months of work after the first match back.",
    },
  ],
};

export const forClubs: Chapter = {
  id: "for-clubs",
  nav: "For clubs and coaches",
  kicker: "Team medicine",
  tone: "light",
  title: "Working with *clubs, coaches and agents*",
  intro: "Professional athletes rarely recover alone. A clear handover between surgeon, club physio and strength coach keeps everyone working to the same plan.",
  blocks: [
    {
      type: "checklist",
      title: "What the club medical team receives",
      cols: true,
      items: [
        "Operation note: graft, fixation, LET and meniscus treatment",
        "Any restrictions on bending or weight-bearing, and for how long",
        "The phase-by-phase rehab plan with criteria for progression",
        "Return-to-sport test targets and how they will be measured",
        "Follow-up dates and how to send updates or questions",
        "Warning signs that need an urgent review",
      ],
    },
    {
      type: "prose",
      cols: true,
      paras: [
        "With the athlete's permission, the club's physiotherapist and strength coach are welcome to be part of the plan from the start. Shared goals, shared test results and regular updates keep rehab consistent between clinic and club, and make return-to-sport decisions clearer when the time comes.",
        "For athletes travelling from other cities or countries, the early phase can be done near the hospital and the rest at home or with the club, with video reviews at key milestones. Tests can be done locally and the results shared.",
        "Medical information is shared only with the athlete's consent. Agents, sponsors and selectors receive what the athlete chooses to share.",
      ],
    },
  ],
};

export const noSurgery: Chapter = {
  id: "no-surgery",
  nav: "Rehab without surgery",
  kicker: "The other path",
  tone: "dark",
  title: "Rehab *without surgery*: when it is an option",
  intro: "Not every ACL tear needs reconstruction. For some people, structured rehabilitation alone gives a stable, functional knee. Here is who that path suits, and how to tell if it is working.",
  blocks: [
    {
      type: "compare",
      a: "Rehab first, surgery if needed",
      b: "Early reconstruction",
      rows: [
        { k: "Who it suits", a: "Straight-line sport, lower-demand activity, older athletes, people who can adapt their sport", b: "Pivoting and contact sport, professional and competitive athletes, young athletes" },
        { k: "Main risk", a: "Repeated giving way damaging the meniscus and cartilage", b: "Surgical risks and a long rehab" },
        { k: "Time to activity", a: "Often a few months for daily life and straight-line sport", b: "About nine months or more for pivoting sport" },
        { k: "If it fails", a: "Reconstruction later, ideally before further damage", b: "Revision surgery" },
        { k: "Key condition", a: "The knee must not keep giving way", b: "A tested, criteria-based return" },
      ],
    },
    {
      type: "prose",
      cols: true,
      paras: [
        "Some people, sometimes called copers, find that after a period of focused strength and balance training their knee feels stable enough for daily life and some sports, even without an ACL. Research has shown that a proportion of patients who start with rehab alone do well and never need surgery, while others go on to need a reconstruction later.",
        "The deciding factor is whether the knee gives way. A knee that buckles during daily activities or sport is being damaged with each episode, particularly the meniscus. In that case, waiting longer rarely helps, and reconstruction is usually the better route.",
        "For professional and competitive athletes in pivoting sports, the non-surgical path is rarely chosen, because the demands of cutting, landing and contact are exactly what an ACL-deficient knee struggles with. But for an athlete near the end of a career, in a straight-line sport, or willing to change sport, it is a reasonable option to discuss.",
        "Rehab without surgery is not doing nothing. It follows the same principles as post-operative rehab: calm the knee, restore movement, rebuild strength, train balance and landing, and test before returning to demanding activity.",
      ],
    },
    {
      type: "callout",
      tone: "warn",
      title: "If the knee keeps giving way",
      text: "Repeated episodes of giving way are a reason to review the plan promptly. Each one risks a new meniscus or cartilage injury that could have been avoided.",
    },
  ],
};

export const revision: Chapter = {
  id: "revision",
  nav: "When a graft fails",
  kicker: "Revision ACL",
  tone: "dark",
  title: "When an ACL graft *fails*: revision surgery",
  intro: "Re-tears happen, even after good surgery and good rehab. Revision reconstruction is more complex, but athletes do return to sport after it.",
  blocks: [
    {
      type: "steps",
      items: [
        { when: "Step 1", t: "Find out why", d: "A new injury, tunnel position, a missed injury elsewhere, bone shape, or an early return. Each needs a different answer." },
        { when: "Step 2", t: "Assess the tunnels", d: "A CT scan shows the old tunnels. Wide or badly placed tunnels may need bone grafting first." },
        { when: "Step 3", t: "One or two stages", d: "Many revisions are done in one operation. Some need a first stage to fill tunnels, then reconstruction months later." },
        { when: "Step 4", t: "Choose the graft", d: "A different graft from the first operation, often quadriceps or patellar tendon, or the other leg's tendons." },
        { when: "Step 5", t: "Add protection", d: "LET is very commonly added in revision surgery, and meniscus repair or other ligament work is done as needed." },
      ],
    },
    {
      type: "prose",
      cols: true,
      paras: [
        "Revision ACL surgery generally has somewhat lower success rates and slower rehab than a first reconstruction, partly because the knee has often had further meniscus or cartilage damage. Expectations are set honestly, and the plan addresses every factor that may have contributed to the failure.",
        "If your first reconstruction used a synthetic graft, all your own tendons remain available for revision. If it used your hamstrings, the quadriceps or patellar tendon is often chosen next.",
        "Rehab after revision follows the same criteria-based approach, but often more cautiously in the early phases, and return to sport is again decided by testing.",
        "Send your original operation note, MRI and any CT scans for review. The details of what was done the first time matter a great deal in planning a revision.",
      ],
    },
  ],
};

export const exLib: Chapter = {
  id: "exercises",
  nav: "Key exercises",
  kicker: "Exercise library",
  tone: "light",
  title: "The *exercises* that carry you back",
  intro: "A short library of exercises that appear in most ACL rehab programmes. Your physio adapts them to your phase, graft and any meniscus repair.",
  blocks: [
    {
      type: "carousel",
      label: "Early phase",
      items: [
        { k: "Straightening", t: "Heel prop", d: "Lie with a rolled towel under the heel and let the knee sag straight for a few minutes, several times a day.", icon: "knee" },
        { k: "Quadriceps", t: "Thigh squeezes", d: "Tighten the thigh to press the knee down, hold five seconds, relax. Little and often.", icon: "sport" },
        { k: "Quadriceps", t: "Straight-leg raise", d: "Lock the knee straight, lift the leg a hand's width, hold, lower slowly. Only when the knee stays straight.", icon: "sport" },
        { k: "Bending", t: "Heel slides", d: "Sliding the heel towards you on the bed or a wall, within the range your physio allows.", icon: "route" },
        { k: "Circulation", t: "Ankle pumps", d: "Brisk up-and-down foot movements to help swelling and circulation.", icon: "check" },
      ],
    },
    {
      type: "carousel",
      label: "Strength and control phase",
      items: [
        { k: "Strength", t: "Leg press and squats", d: "Progressive loading of both legs, then single-leg, with the knee tracking over the toes.", icon: "sport" },
        { k: "Hamstrings", t: "Bridges and curls", d: "Bridges, then single-leg bridges and hamstring curls, adjusted if a hamstring graft was used.", icon: "spark" },
        { k: "Control", t: "Step-downs", d: "Stepping down slowly from a box, keeping the knee from collapsing inward.", icon: "check" },
        { k: "Balance", t: "Single-leg stance", d: "Standing on one leg, then reaching, then on unstable surfaces, then with a ball.", icon: "users" },
        { k: "Hip", t: "Side-hip work", d: "Side-lying leg lifts, band walks and side planks to control the knee from above.", icon: "hip" },
      ],
    },
    {
      type: "carousel",
      label: "Running and sport phase",
      items: [
        { k: "Running", t: "Walk-run intervals", d: "Short running intervals on flat ground, building in time and speed as the knee tolerates.", icon: "route" },
        { k: "Plyometrics", t: "Jump and land", d: "Two-leg jumps with soft landings, then single-leg hops forward and sideways.", icon: "spark" },
        { k: "Agility", t: "Ladder and cones", d: "Footwork patterns, shuffles and backpedals, building towards planned cuts.", icon: "sport" },
        { k: "Cutting", t: "Planned to reactive", d: "Cuts to a known cone, then to a signal, then against an opponent.", icon: "ligament" },
        { k: "Sport", t: "Skill under fatigue", d: "Technique drills late in sessions, when injury risk is highest in matches.", icon: "clock" },
      ],
    },
  ],
};

export const travelAth: Chapter = {
  id: "travel",
  nav: "Coming from elsewhere",
  kicker: "Travelling athletes",
  tone: "yellow",
  title: "Travelling to Gurugram *for ACL surgery*",
  intro: "Athletes come from other cities and countries for surgery. A little planning keeps the trip short and the handover smooth.",
  blocks: [
    {
      type: "bento",
      items: [
        { icon: "chat", t: "Send the MRI first", d: "Images and report on WhatsApp, with a short video of the knee. A first opinion often comes before you travel.", size: "wide", tone: "dark" },
        { icon: "clock", t: "Plan about a week to ten days", d: "For surgery, the first wound check and the start of rehab, before travelling home." },
        { icon: "plane", t: "Flying home", d: "Clot prevention, an aisle seat and moving often on the flight, as advised at your review." },
        { icon: "users", t: "Bring someone", d: "Crutches, bags and the first days at a hotel are easier with help.", size: "wide" },
        { icon: "globe", t: "Rehab near home", d: "Your physio receives the plan; video reviews check progress at key milestones.", size: "wide" },
      ],
    },
    {
      type: "prose",
      paras: [
        "International athletes can follow the same steps as other international patients: a video consultation, a written estimate, a medical visa invitation letter if needed, and a short stay in Gurugram for surgery and early rehab. The International patients page explains visas, travel and follow-up in detail.",
        "Before travelling, ask how long you should stay, which follow-up checks need to happen in person, and how rehab will be handed over to your physio at home. Travelling home earlier than advised shortens the time your surgeon can see you in person.",
      ],
    },
  ],
};

export const myths: Chapter = {
  id: "myths",
  nav: "Myths and facts",
  kicker: "Clearing it up",
  tone: "cream",
  title: "ACL *myths*, and what is actually true",
  intro: "Locker rooms and social media are full of ACL advice. Some of it is right. Much of it is out of date or simply wrong.",
  blocks: [
    {
      type: "deep",
      title: "Myths and facts",
      items: [
        { q: "Myth: once the swelling goes down, the knee is fine to play on.", a: ["Swelling often settles within weeks of an ACL tear, and the knee can feel nearly normal walking around. But the ligament is still torn, and the first sharp cut or awkward landing often brings the knee giving way again, sometimes with a new meniscus tear. How the knee feels at rest is not a test of whether it can handle sport."] },
        { q: "Myth: surgery should be done as soon as possible after the injury.", a: ["Operating on a very swollen, stiff knee can make it harder to regain movement afterwards. Most athletes do better when surgery is done once the knee has calmed down, moves fully and the thigh muscle is working, which often takes a few weeks. Exceptions, such as a locked knee, are treated sooner."] },
        { q: "Myth: you are ready to play at six months.", a: ["Some athletes are physically strong at six months, but large studies show reinjury rates are much higher when athletes return to pivoting sport before about nine months, and when they have not passed strength and hop tests. The calendar is a minimum, not a green light."] },
        { q: "Myth: a synthetic graft means you skip rehab.", a: ["A synthetic graft avoids donor-site pain and weakness, but the knee still needs to regain strength, control and confidence. Rehab and return-to-sport testing apply to every graft."] },
        { q: "Myth: an MRI that shows a partial tear means you do not need surgery.", a: ["The MRI wording matters less than how the knee behaves. Some partial tears are stable; others give way like a full tear. The examination and your history of giving way decide."] },
        { q: "Myth: only contact causes ACL tears.", a: ["Around seven in ten ACL tears are commonly reported to happen without contact, during landing, cutting or stopping. That is why prevention training, which changes how athletes move, works."] },
        { q: "Myth: a torn meniscus should just be trimmed so you get back faster.", a: ["Trimming can shorten early recovery, but losing meniscus tissue raises the long-term risk of arthritis. For young athletes, repair is usually worth the extra weeks."] },
        { q: "Myth: after an ACL reconstruction, your career is over.", a: ["Many athletes return to their sport, including at professional level, after ACL reconstruction. Some do not, for physical or psychological reasons, and the chance of returning to the same level varies by sport and age. A good operation, a criteria-based rehab and attention to confidence give each athlete a fair chance."] },
        { q: "Myth: a brace will stop it happening again.", a: ["Braces may help confidence, but the evidence that they prevent ACL injury is limited. Strength, landing technique and regular prevention training do more to protect both knees."] },
      ],
    },
  ],
};

export const consult: Chapter = {
  id: "consultation",
  nav: "Your consultation",
  kicker: "First visit",
  tone: "yellow",
  title: "Your *first consultation*, and what to bring",
  intro: "A focused first visit, in person or by video, sets up every decision that follows. Here is how to make the most of it.",
  blocks: [
    {
      type: "checklist",
      title: "Bring or send",
      cols: true,
      items: [
        "Your MRI images and the radiologist's report",
        "Any X-rays taken since the injury",
        "A short description of how the injury happened",
        "How many times the knee has given way since",
        "Your sport, position, level and next important dates",
        "Any earlier knee injuries or operations, on either side",
        "Your club physio's notes, if you have them",
        "A list of medicines and any allergies",
      ],
    },
    {
      type: "prose",
      cols: true,
      paras: [
        "The consultation starts with your story: how the injury happened, what you felt, how the knee has behaved since and what you want to get back to. The mechanism of injury and the number of giving-way episodes often say as much as the scan.",
        "Then comes the examination, comparing both knees: swelling, range of movement, the Lachman and pivot shift tests, the collateral ligaments, the meniscus and the kneecap. The MRI is reviewed with you on screen, so you can see the torn ligament and anything else that has been injured.",
        "Finally, the options are laid out plainly: rehab alone or reconstruction, timing, which graft suits your knee and why, whether LET is advised, what will be done for the meniscus, and what the rehab and return-to-sport plan looks like. You should leave with a clear picture and time to think, not a decision forced on the day.",
        "If you are a professional athlete, it helps to bring, or connect by phone, your club physio. Hearing the plan together saves weeks of back-and-forth later.",
      ],
    },
    {
      type: "checklist",
      title: "Questions worth asking",
      cols: true,
      items: [
        "Exactly what is injured, apart from the ACL?",
        "Do I need surgery, or could rehab alone work for my sport?",
        "Which graft do you advise for my knee, and why?",
        "Do you advise LET for me, and what does it add?",
        "Will my meniscus be repaired, and how does that change rehab?",
        "When should surgery happen, given my season?",
        "Who will lead my rehab, and how will you stay in touch with them?",
        "Which tests will decide when I can play again?",
      ],
    },
  ],
};
