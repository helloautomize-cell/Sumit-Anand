import type { Chapter } from "./types";

// International patients, extra chapters slotted into the main order in intl.ts.
export const prehab: Chapter = {
  id: "prepare-body",
  nav: "Preparing your body",
  kicker: "Weeks before",
  tone: "dark",
  title: "Getting your body *ready before you fly*",
  intro: "The weeks before surgery are a chance to make recovery easier. Small changes at home make the operation safer and the first weeks smoother.",
  blocks: [
    {
      type: "bento",
      items: [
        { icon: "sport", t: "Strengthen the thigh", d: "Stronger thigh muscles before surgery generally mean an easier start afterwards. Simple daily exercises, done within comfort, are enough.", size: "big", tone: "yellow" },
        { icon: "flask", t: "Steady your sugar", d: "If you have diabetes, work with your doctor to bring your HbA1c down. High sugar raises the risk of wound infection.", size: "wide" },
        { icon: "alert", t: "Stop smoking", d: "Smoking slows wound and bone healing and raises infection risk. Stopping even a few weeks before helps." },
        { icon: "check", t: "Teeth and skin", d: "Treat dental problems, fungal infections between the toes and any broken skin on the leg before you travel." },
        { icon: "blood", t: "Check for anaemia", d: "A low blood count can often be corrected with iron or other treatment before surgery. Ask your doctor to check.", size: "wide" },
        { icon: "users", t: "Practise with aids", d: "Try a walker or crutches at home before you travel, and practise getting up from a chair without using your hands too much.", size: "wide" },
      ],
    },
    {
      type: "steps",
      items: [
        { when: "Exercise 1", t: "Thigh squeezes", d: "Lying on your back, tighten the thigh to push the back of the knee into the bed. Hold for five seconds. Ten times, three times a day." },
        { when: "Exercise 2", t: "Straight-leg raises", d: "Tighten the thigh, then lift the straight leg a hand's width off the bed. Hold, lower slowly. Ten times." },
        { when: "Exercise 3", t: "Sit to stand", d: "From a firm chair, stand up and sit down slowly, using your hands only as much as you need. Ten times." },
        { when: "Exercise 4", t: "Ankle pumps", d: "Point and pull your feet up and down briskly. Thirty times. You will do these a lot after surgery." },
        { when: "Exercise 5", t: "Gentle walking", d: "Short, regular walks on flat ground, within comfort. Better several short walks than one long painful one." },
      ],
    },
    {
      type: "prose",
      cols: true,
      paras: [
        "Exercising a painful joint sounds strange, but the aim is not to wear the joint further. It is to keep the muscles around it as strong as possible so they can take over quickly once the new joint is in. People who arrive with stronger thighs and better balance usually walk sooner after surgery and need less help in the first week. If any exercise sharply increases your pain, do less of it or skip it, and mention it on your video call.",
        "Weight matters too, though there is rarely time for big changes before surgery. Every kilogram less means less load on the new joint for the rest of your life. If you are planning surgery a few months ahead, steady weight loss with sensible eating and gentle exercise such as swimming or cycling is well worth the effort. Crash diets just before surgery are not, because the body needs protein and energy to heal.",
        "Think about your medicines with your own doctor. Some, like blood thinners, will be adjusted around surgery by the team in India, but it helps if your own doctor writes a short letter explaining why you take each one. If you take steroid tablets or medicines that affect immunity, such as those for rheumatoid arthritis, these may need special planning, so mention them early.",
        "Prepare your home for your return, even though it is weeks away. Move things you use often to waist height. Remove loose rugs. Fit a night light. Arrange for someone to help with shopping and cooking in the first weeks back. Coming home to a ready house takes away one source of worry while you are recovering in India.",
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Share your progress",
      text: "If your sugar results, blood count or other tests change while you prepare, send the new reports on WhatsApp. It keeps your plan current and avoids surprises on arrival.",
    },
  ],
};

export const insideOp: Chapter = {
  id: "inside-operation",
  nav: "Inside the operation",
  kicker: "Step by step",
  tone: "light",
  title: "What happens *inside the operation*",
  intro: "A plain walk-through of a total knee resurfacing, so you know what is being done to your knee and why each step matters for the result.",
  blocks: [
    {
      type: "split",
      art: "anatomy",
      caption: "The knee: thigh bone, shin bone, ligaments and menisci",
      head: "The parts of the knee *that matter*",
      paras: [
        "The knee is where the thigh bone (femur) meets the shin bone (tibia), with the kneecap (patella) sliding in a groove at the front. The ends of the bones are covered with smooth cartilage. Between them sit two C-shaped cushions, the menisci. Four main ligaments hold the knee together: two collateral ligaments on the sides and two cruciate ligaments crossing in the middle.",
        "In arthritis, the cartilage wears away, usually more on the inner side. The leg slowly bows, the ligaments on the inner side tighten and those on the outer side stretch. Part of the skill of knee replacement is restoring a straight leg and balancing these ligaments so the knee is stable through its whole range of movement.",
      ],
    },
    {
      type: "steps",
      items: [
        { when: "Step 1", t: "Approach", d: "A cut at the front of the knee, then a path into the joint that goes beside or under the thigh muscle rather than through it." },
        { when: "Step 2", t: "Measure", d: "The alignment of the leg and the size of the bones are measured, with standard guides or robot/navigation." },
        { when: "Step 3", t: "Resurface", d: "Thin layers of worn bone and cartilage are removed from the thigh and shin bones, shaped to fit the implant." },
        { when: "Step 4", t: "Balance", d: "Ligaments are checked with trial implants, so the knee is equally stable when straight and when bent." },
        { when: "Step 5", t: "Fix", d: "The final implants are fixed to the bone, and a plastic insert is placed between them." },
        { when: "Step 6", t: "Close", d: "The joint is washed out, and the layers are closed. A waterproof dressing goes on." },
      ],
    },
    {
      type: "compare",
      a: "Common standard approach",
      b: "Dr. Anand's preferred approach, where suitable",
      rows: [
        { k: "Path to the joint", a: "Through the tendon of the thigh muscle", b: "Midvastus or subvastus: beside or under the muscle" },
        { k: "Posterior cruciate ligament", a: "Often removed, with a stabilised implant", b: "Kept with a cruciate-retaining implant when the ligament is healthy" },
        { k: "Thigh bone removed", a: "Extra bone removed for a posterior-stabilised box", b: "No box cut, so more of the thigh bone is preserved" },
        { k: "Implant bend", a: "Standard designs", b: "High-flex designs for deeper bending" },
        { k: "Alignment check", a: "Standard guides", b: "Standard guides, or robot/navigation for difficult knees" },
      ],
    },
    {
      type: "prose",
      paras: [
        "None of these choices is right for every knee. A badly damaged posterior cruciate ligament, for example, is better replaced by a stabilised implant. A very stiff knee may need a different approach. What matters is that the choice is made for your knee, explained to you beforehand and recorded in your discharge papers.",
        "For a hip replacement, the steps are similar in spirit: reach the joint, remove the worn ball, prepare the socket and the thigh bone, fit trial implants to check leg length and stability, then fix the final implants. Restoring equal leg length and a stable hip are the two goals that matter most.",
      ],
    },
  ],
};

export const risks: Chapter = {
  id: "risks",
  nav: "Results and risks",
  kicker: "Honest numbers",
  tone: "cream",
  title: "Results and *risks*, explained honestly",
  intro: "Joint replacement is one of the most successful operations in medicine, and like every operation it has risks. Knowing both helps you decide well.",
  blocks: [
    {
      type: "stats",
      items: [
        { n: "Most", unit: "", t: "Patients report much less pain and better walking after knee or hip replacement", src: "National joint registry outcome reports" },
        { n: "~1", unit: "in 100", t: "Approximate chance of a deep infection around the joint, according to commonly quoted figures", src: "NHS patient information" },
        { n: "1 in 10", unit: "approx.", t: "After knee replacement, around this many people still have some troubling pain or are not fully satisfied", src: "Published patient-reported outcome studies" },
      ],
    },
    {
      type: "tabs",
      label: "Risks in detail",
      items: [
        {
          t: "Infection",
          sub: "Rare, but serious",
          body: [
            "An infection in or around the new joint is uncommon but is one of the most serious complications, because germs can stick to the implant surface. Prevention starts before surgery with treating infections elsewhere, washing well and good sugar control, and continues in theatre with antibiotics and strict sterile technique.",
            "Signs include increasing redness, warmth, fluid from the wound, fever, or pain that gets worse instead of better. Early treatment matters, so report these the same day, even after you are home.",
          ],
          points: ["Prevented before, during and after surgery", "Report signs the same day", "Good sugar control lowers risk", "Treat other infections promptly"],
        },
        {
          t: "Blood clots",
          sub: "Prevented in every patient",
          body: [
            "Clots in the leg veins are a known risk after hip and knee replacement. Every patient receives a clot prevention plan, usually combining early walking, ankle exercises, sometimes compression stockings and a blood-thinning medicine for a set number of weeks. Because you will fly, following this plan is even more important.",
          ],
          points: ["Walk early", "Ankle pumps often", "Medicine as prescribed", "Watch for calf pain and breathlessness"],
        },
        {
          t: "Stiffness",
          sub: "Mainly a knee issue",
          body: [
            "Some knees are slow to bend after surgery, often because of pain, swelling or missed exercises in the first weeks. Most respond to steady physiotherapy. A few need a procedure under anaesthetic to gently bend the knee and break up scar tissue, usually within the first few months.",
          ],
          points: ["Exercises every day", "Pain control helps you bend", "Report slow progress early", "Most respond to physiotherapy"],
        },
        {
          t: "Ongoing pain",
          sub: "Set expectations",
          body: [
            "Most people have much less pain after a joint replacement, but not every joint ends up completely pain-free. Some knees keep an ache, particularly with the weather or after a long day. Choosing surgery for the right reasons, with clear arthritis on X-ray, gives the highest chance of a good result.",
          ],
          points: ["Most improve a lot", "Some aching can persist", "Right diagnosis matters most", "Hips often feel natural sooner"],
        },
        {
          t: "Other risks",
          sub: "Less common",
          body: [
            "Other risks include bleeding needing a transfusion, wound healing problems, injury to nearby nerves or blood vessels, a difference in leg length after hip replacement, dislocation of a hip replacement, a fracture around the implant and, over many years, wear or loosening that may need revision surgery. Anaesthetic and medical risks such as heart or lung problems are assessed before surgery and are higher in people with existing heart or lung disease.",
          ],
          points: ["Bleeding", "Nerve or vessel injury", "Hip dislocation", "Wear or loosening over time"],
        },
      ],
    },
    {
      type: "prose",
      cols: true,
      paras: [
        "Statistics describe large groups, not individuals. Your own risk depends on your age, your weight, your other health conditions, the state of your joint and the operation chosen. Ask Dr. Anand on your video call what your personal risks look like and what can be done to lower them before you travel. A good consultation leaves you with fewer unknowns, not just a date.",
        "It also helps to know what is normal. Swelling for weeks, warmth around the knee for months, clicking, a numb patch beside the scar and stiffness after sitting are all common and usually harmless. Fever, a wound that leaks or opens, a hot red swollen calf, sudden breathlessness or a joint that suddenly gives way or locks are not, and need attention.",
      ],
    },
  ],
};

export const homeEx: Chapter = {
  id: "home-exercises",
  nav: "Exercises at home",
  kicker: "Weeks 3 to 12",
  tone: "dark",
  title: "Your exercise plan *after you land*",
  intro: "You leave India with a written plan. This chapter shows how it typically progresses, so you and your local physiotherapist know what comes next.",
  blocks: [
    {
      type: "carousel",
      label: "Typical knee progression",
      items: [
        { k: "Weeks 3 to 4", t: "Bend and straighten", d: "Heel slides, seated knee bends, heel prop for straightening, thigh squeezes and straight-leg raises, three or four times a day.", icon: "knee" },
        { k: "Weeks 4 to 6", t: "Strength begins", d: "Mini squats holding a counter, step-ups on a low step, standing hamstring curls and gentle stationary cycling when the bend allows.", icon: "sport" },
        { k: "Weeks 6 to 8", t: "Walk like before", d: "Walking without the stick indoors, then outdoors. Longer walks on flat ground. Balance on one leg holding a support.", icon: "route" },
        { k: "Weeks 8 to 12", t: "Everyday confidence", d: "Stairs foot over foot, longer cycling, swimming once the wound has fully healed, and building up daily walking distance.", icon: "check" },
      ],
    },
    {
      type: "carousel",
      label: "Typical hip progression",
      items: [
        { k: "Weeks 3 to 4", t: "Gentle strength", d: "Glute squeezes, heel slides within your precautions, standing hip movements to the side and back, holding a counter.", icon: "hip" },
        { k: "Weeks 4 to 6", t: "Even walking", d: "Walking with a stick in the opposite hand, focusing on an even step and no lean to the operated side.", icon: "route" },
        { k: "Weeks 6 to 8", t: "Side-hip power", d: "Side-lying leg lifts if allowed, bridging, step-ups, and balance work.", icon: "sport" },
        { k: "Weeks 8 to 12", t: "Back to normal", d: "Walking without a stick, longer distances, stationary cycling and swimming when cleared.", icon: "check" },
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Pain as a guide",
      text: "Mild aching during and after exercise is expected. Pain that is sharp, lasts into the next day or comes with more swelling means you did too much: do less the next day, then build up again.",
    },
    {
      type: "prose",
      paras: [
        "Exercise does not end at twelve weeks. Muscle strength keeps improving for a year, and people who keep active after joint replacement generally do better over the long run. Walking, cycling, swimming, golf, dancing and gym work with sensible weights are all suitable for most people. Running and jumping sports put more load on the implant; talk them through on a video review if they matter to you.",
        "Sitting cross-legged or on the floor is something many patients from South Asia, the Middle East and Central Asia want to return to. High-flex implants are designed to allow deeper bending, and many patients do sit cross-legged after surgery. But it takes time and steady work on the bend, and not every knee gets there. Build towards it gradually after the first three months, using cushions at first, and ask on your reviews how your knee is progressing.",
      ],
    },
  ],
};

export const askSurgeon: Chapter = {
  id: "questions",
  nav: "Questions to ask",
  kicker: "Before you decide",
  tone: "yellow",
  title: "Questions to ask *any surgeon* before you travel",
  intro: "Whoever you choose, these questions help you compare clearly and go into surgery with fewer unknowns.",
  blocks: [
    {
      type: "checklist",
      title: "About the diagnosis and operation",
      cols: true,
      items: [
        "What exactly is wrong with my joint, and how sure are you?",
        "What happens if I wait, or try other treatment first?",
        "Which operation do you recommend for me, and why?",
        "Which implant will you use, and why that design?",
        "Will you use robot/navigation for my joint, and what does it add?",
        "Who will actually perform the operation?",
        "Can both knees be done in one trip in my case?",
        "What are my personal risks, given my other health conditions?",
      ],
    },
    {
      type: "checklist",
      title: "About the trip and follow-up",
      cols: true,
      items: [
        "How long should I plan to stay, and when can I fly?",
        "What does the written estimate include and exclude?",
        "What happens, and what does it cost, if I need extra days?",
        "Who do I contact at night or at the weekend after discharge?",
        "How will follow-up work once I am home?",
        "What should my local physiotherapist focus on?",
        "Which documents will I receive for insurance or my own doctors?",
        "What should make me seek urgent help after I go home?",
      ],
    },
    {
      type: "quote",
      text: "A clear answer to each of these questions is worth more than any brochure.",
      cite: "A simple rule for treatment abroad",
    },
  ],
};

export const conditions: Chapter = {
  id: "conditions",
  nav: "Conditions treated",
  kicker: "Why joints wear",
  tone: "light",
  title: "The conditions that *bring patients* to joint replacement",
  intro: "Knee and hip replacement are done for several different problems. Knowing which one you have explains why surgery is offered, and what result to expect.",
  blocks: [
    {
      type: "carousel",
      label: "Common reasons for joint replacement",
      items: [
        { k: "Most common", t: "Osteoarthritis", d: "Wear of the joint cartilage with age, weight, old injury and family tendency. Pain on walking and stairs, stiffness after rest, and often a bowed leg.", icon: "knee" },
        { k: "Inflammatory", t: "Rheumatoid arthritis", d: "The body's immune system attacks the joint lining. Medicines control it, but damaged joints may still need replacement. Medicines are planned carefully around surgery.", icon: "blood" },
        { k: "Hip", t: "Avascular necrosis", d: "Loss of blood supply to the ball of the hip, sometimes linked to steroids or alcohol. The ball can collapse, and replacement is often the answer once it has.", icon: "hip" },
        { k: "After injury", t: "Post-traumatic arthritis", d: "Arthritis after an old fracture or ligament injury. These joints may have scars, metalwork or deformity, so planning takes longer.", icon: "bone" },
        { k: "Shape", t: "Severe deformity", d: "Very bowed or knock-kneed legs, often after years of arthritis. Correcting alignment is a key goal, and robot/navigation can help.", icon: "scan" },
        { k: "Second time", t: "Failed earlier surgery", d: "A previous replacement that has worn or loosened, or an earlier operation that did not help. Planned case by case.", icon: "revision" },
      ],
    },
    {
      type: "prose",
      cols: true,
      paras: [
        "**Osteoarthritis of the knee** usually starts on the inner side of the joint. At first there is pain after long walks or on stairs, then pain with shorter walks, then pain at night. The knee may swell after activity, feel stiff in the morning and slowly lose its ability to straighten fully. The leg often bows outwards. Many people try weight loss, exercise, painkillers, injections and braces first, and for some these are enough for years. Replacement is considered when pain limits daily life despite these, and X-rays show advanced wear.",
        "**Osteoarthritis of the hip** often causes groin pain, sometimes felt in the thigh or the knee. Putting on socks and shoes, getting out of a car and crossing the legs become hard. A limp develops. Like the knee, early arthritis is managed without surgery; replacement is considered once pain and stiffness take over daily life.",
        "**Rheumatoid and other inflammatory arthritis** can damage several joints. The medicines that control it, including some that affect the immune system, need careful planning around surgery to balance infection risk against a flare. Bring a letter from your rheumatologist listing your medicines and how well the disease is controlled.",
        "**Avascular necrosis of the hip** affects younger people more often than arthritis does. In the early stages, before the ball collapses, other treatments may be possible. Once the ball has flattened and arthritis has set in, hip replacement usually gives reliable pain relief. MRI is helpful to stage it, so bring any scans you have.",
        "**Arthritis after old injuries** may come with metal plates or screws, scars from earlier operations and a twisted or shortened leg. These need more detailed planning, sometimes special implants, and occasionally a two-stage approach. Send every old report and X-ray you can find, even very old ones.",
        "**Pain that is not from the joint** is important to rule out. Back problems can cause leg pain that feels like a hip or knee problem. Nerve pain, circulation problems and pain from tendons around the joint can mimic arthritis too. Replacing a joint will not help any of these, which is why the diagnosis is confirmed carefully before travel is planned.",
      ],
    },
    {
      type: "bento",
      items: [
        { icon: "check", t: "Tried first", d: "Weight loss, strengthening exercise, walking aids, painkillers and sometimes injections. Many people manage well with these for years.", size: "wide", tone: "line" },
        { icon: "knee", t: "When replacement fits", d: "Daily pain, poor sleep and limited walking despite these steps, with clear advanced wear on X-ray.", size: "wide", tone: "dark" },
      ],
    },
  ],
};
