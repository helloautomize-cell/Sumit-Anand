import type { Chapter } from "./types";

// International patients, chapters 1 to 7: deciding, first contact, choosing the operation, price, visa, planning, arrival.
export const intlA: Chapter[] = [
  {
    id: "is-it-right",
    nav: "Is travelling right for you?",
    kicker: "Start here",
    tone: "cream",
    title: "Is travelling for joint surgery *right for you*?",
    intro: "An honest look at who does well coming to India for a knee or hip replacement, who should think twice, and the questions to settle before you spend money on flights.",
    blocks: [
      { type: "lead", text: "A joint replacement is not a holiday with an operation in the middle. It is *three weeks of focused recovery*, far from home, that sets up the next twenty years of how you walk." },
      {
        type: "prose",
        cols: true,
        paras: [
          "Every year, people fly to India from Africa, Central Asia, the Gulf, South Asia and beyond for knee and hip replacement. The reasons are usually the same three: long waiting lists at home, high costs where they live, or a wish to be treated by a surgeon whose training and approach they have read about. Those are good reasons. But travelling for surgery adds distance, unfamiliar food, a long flight after the operation and follow-up that happens partly over video. This page is written so you can weigh all of that properly before you decide.",
          "The people who do well after travelling share a few things. Their diagnosis is clear on X-rays. Their general health is stable, or any heart, lung, kidney or sugar problem is already being looked after by a doctor at home. They can take about three weeks away from work and family. They travel with one adult who can help them for the first fortnight. And they are ready to do their exercises every day, including after they go home, because the exercises decide much of the final result.",
          "Some people should slow down and talk first. If you have had a recent heart attack, a stroke, a blood clot in the leg or lung, or an infection anywhere in the body, surgery may need to wait. If your sugar is poorly controlled, your skin over the knee is broken, or your teeth need urgent work, those are usually treated first. None of these automatically rules you out. They simply change the order of things, and it is much better to learn that on a video call than after landing in Delhi.",
          "It also helps to be clear about what the operation is for. A knee or hip replacement is done to relieve pain from a worn joint and to help you walk, climb stairs and sleep better. It is not a treatment for back pain, nerve pain or pain that comes from somewhere else. One of the first things Dr. Anand does when he reviews your reports is to check that your pain really comes from the joint you want treated, because an operation on the wrong problem helps no one.",
          "Finally, think about follow-up. Your surgeon will be several thousand kilometres away once you go home. Video reviews work well, and X-rays can be taken near you and shared, but you will also want a local doctor or physiotherapist who knows you have had surgery. If you have someone in mind before you travel, recovery at home goes more smoothly.",
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "check", t: "Good fit", d: "Clear arthritis on X-ray, stable general health, three weeks free, one companion, and the will to exercise daily.", size: "big", tone: "dark" },
          { icon: "clock", t: "Time away", d: "Plan about 21 days in India for one or both knees, or one hip. Longer if your tests show something that needs attention first.", size: "wide" },
          { icon: "users", t: "A companion", d: "One adult who can stay with you, help at the hotel and carry bags on the way home." },
          { icon: "blood", t: "Health first", d: "Heart, lungs, kidneys and blood sugar are checked before surgery. Bring every recent report you have." },
          { icon: "alert", t: "Talk first if…", d: "You had a recent clot, heart event, stroke or infection, or your sugar is high. These change the timing, not always the answer.", size: "wide", tone: "yellow" },
          { icon: "globe", t: "Follow-up at home", d: "Video reviews with Dr. Anand, plus a local physiotherapist and doctor near you.", size: "wide" },
        ],
      },
      {
        type: "deep",
        title: "Common worries, answered plainly",
        items: [
          { q: "Is it safe to have major surgery so far from home?", a: ["Surgery carries the same kinds of risk wherever it is done: infection, blood clots, stiffness, wound problems and anaesthetic risks. Travelling adds two things: a long flight after surgery, which raises the risk of clots, and distance from your surgeon if a problem appears later.", "Both can be managed. The trip is planned so you fly home only after the wound has been checked and you are walking well, and clot prevention is built into your discharge plan. A video review schedule and a local contact cover the distance. Ask every question about risk on your first video call; you should leave that call understanding your own risks, not just the general ones."] },
          { q: "How do I know the diagnosis is right before I travel?", a: ["Recent X-rays taken standing up tell most of the story for knee and hip arthritis. Dr. Anand looks at them with you on a video call and explains what he sees. If the pictures are unclear, old or taken lying down, he may ask for new ones near you before you book anything.", "An MRI is not always needed for arthritis. It is useful when the X-rays look fairly normal but the pain is severe, or when a ligament or meniscus problem is suspected instead."] },
          { q: "What if I arrive and the tests show a problem?", a: ["Sometimes pre-operative tests find something new: a high sugar level, anaemia, a urine infection or an irregular heartbeat. Most of these can be treated within days. Occasionally surgery has to be postponed so that it is safe. This is the main reason to send all your existing reports early and to see your own doctor before you fly, so that surprises are rare."] },
          { q: "Can I bring my own doctor's notes and medicines?", a: ["Yes, and you should. Bring a typed list of every medicine with its dose, letters from any specialist who looks after you, and enough of your regular medicines for the whole trip plus a week. Keep them in your hand luggage."] },
        ],
      },
    ],
  },
  {
    id: "first-message",
    nav: "Your first message",
    kicker: "From home",
    tone: "light",
    title: "Your first message and the *video consultation*",
    intro: "Most of the planning happens before you buy a ticket. Here is exactly what to send, how to photograph your X-rays so they can be read, and what happens on the video call.",
    blocks: [
      {
        type: "split",
        art: "video",
        caption: "Your X-rays reviewed with you, on screen",
        head: "A real consultation, *not a sales call*",
        paras: [
          "The video consultation is a medical appointment. Dr. Anand looks at your X-rays with you, asks about your pain, your walking distance, your sleep and your other health problems, and tells you what he thinks is wrong. If surgery is likely to help, he explains which operation and why. If it is not, he says so, and suggests what to try first.",
          "Expect about twenty minutes. Sit somewhere quiet with good light, keep your reports next to you, and ask a family member to join if they will travel with you. Write your questions down beforehand so you do not forget them once the call starts.",
          "After the call, you receive a summary of the plan in writing and, if you want to go ahead, a written estimate in US dollars and the paperwork you need for your visa.",
        ],
      },
      {
        type: "checklist",
        title: "What to send on WhatsApp",
        cols: true,
        items: [
          "**Standing X-rays** of the painful knee or hip, taken in the last six months, front and side views",
          "For knees, a **standing view of both knees** together if you have one",
          "Any **MRI or CT** reports, with a few key images if possible",
          "A short note: **your age, where it hurts, for how long,** and how far you can walk",
          "A list of **all your medicines** and doses",
          "Recent **blood tests**, especially blood count, sugar (HbA1c) and kidney function",
          "Any **heart reports**: ECG, echo, stress test, or a letter from your cardiologist",
          "Details of **earlier operations** on the same joint, with old reports if you have them",
          "Your **passport name** exactly as printed, for the visa letter later",
          "The **city you will fly from**, so travel can be planned around flight times",
        ],
      },
      {
        type: "steps",
        items: [
          { when: "Tip 1", t: "Use daylight, not flash", d: "Hold the film up to a window or a bright white screen. Flash bounces off the film and hides detail." },
          { when: "Tip 2", t: "Fill the frame", d: "Photograph one film at a time, straight on, so the whole joint is in the picture and the edges are not cut off." },
          { when: "Tip 3", t: "Keep it sharp", d: "Rest your elbows on a table. A blurry picture of a good X-ray is as unhelpful as no X-ray at all." },
          { when: "Tip 4", t: "Send the originals too", d: "If you have digital files or a CD, ask your local centre for a download link. Those are clearer than photos." },
        ],
      },
      {
        type: "prose",
        paras: [
          "Many people worry that a phone photo is not good enough. For a first opinion on arthritis it usually is. Joint space narrowing, bone spurs, cysts and the shape of the leg all show clearly on a decent photo of a standing X-ray. What matters more is that the X-ray was taken standing, because the joint space closes when you put weight on it and that is when the damage shows. An X-ray taken lying down can make a badly worn knee look surprisingly normal.",
          "If your X-rays are more than six months old, or if your pain has changed a lot since they were taken, you may be asked to have new ones near you. It costs little and avoids planning a trip around out-of-date pictures. For hips, a view of the whole pelvis helps compare both sides. For knees, a long-leg standing film is useful when the leg is very bowed or knock-kneed, because it shows how much the alignment needs correcting.",
          "Your messages are read by the clinic team and passed to Dr. Anand. Write in English if you can; if not, send what you can and the team will work out how to talk, including with a family member who speaks English.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Keep a single thread",
        text: "Send everything in one WhatsApp conversation, and say in your first message that you are writing from abroad. It keeps your reports together and makes sure the right person sees them.",
      },
    ],
  },
  {
    id: "choose-operation",
    nav: "Choosing the operation",
    kicker: "Your options",
    tone: "dark",
    title: "Choosing the *right operation* for your joint",
    intro: "Total knee resurfacing, robot/navigation, hip replacement, one side or both. What each means, who it suits, and how the choice is made with you.",
    blocks: [
      {
        type: "tabs",
        label: "Operations offered to international patients",
        items: [
          {
            t: "Total knee resurfacing",
            sub: "The most common choice",
            body: [
              "In total knee resurfacing, the worn surfaces of the thigh bone, shin bone and often the kneecap are shaped and covered with metal and a hard-wearing plastic insert. It is often called total knee replacement, but the word resurfacing describes it more accurately: only a thin layer of damaged bone and cartilage is removed, and the ligaments that keep the knee stable are balanced and kept.",
              "Dr. Anand uses a cruciate-retaining design where it suits the knee, which keeps the posterior cruciate ligament, a strong ligament at the back of the knee. Keeping it preserves more of the thigh bone and keeps more of the knee's natural sense of position. The approach goes between or under the thigh muscle rather than cutting through it, which helps early walking and comfort.",
              "High-flexion implants are designed for deeper bending, which matters for prayer, sitting on the floor and getting in and out of low cars. How far any knee bends after surgery depends also on how far it bent before, your exercises, and your own healing.",
            ],
            points: ["Thin bone cut, ligaments balanced", "Posterior cruciate ligament kept where suitable", "Muscle-sparing approach", "High-flex implant options"],
          },
          {
            t: "Robot/navigation knee",
            sub: "For badly bent or difficult knees",
            body: [
              "Robot/navigation surgery uses a computer system in theatre to measure the alignment of your leg and the position of each cut while the operation is happening. Instead of relying only on rods and guides, the surgeon sees live numbers for angles and gaps on a screen and adjusts before the implant goes in.",
              "This adds the most value when the leg is very bowed or knock-kneed, after old fractures, or when hardware from earlier surgery is in the way. For a straightforward knee, an experienced surgeon gets excellent alignment with standard instruments too. Dr. Anand will tell you on the video call whether robot/navigation is likely to add anything for your knee, so you only pay the higher price when it helps.",
            ],
            points: ["Live alignment numbers in theatre", "Most useful in severe deformity", "Same recovery plan as standard surgery", "Priced separately in USD"],
          },
          {
            t: "Total hip replacement",
            sub: "For worn or collapsed hips",
            body: [
              "A total hip replacement replaces the ball at the top of the thigh bone and lines the socket in the pelvis. It is done for arthritis, for collapse of the ball after loss of its blood supply (avascular necrosis), and for some old fractures that healed badly.",
              "Most people walk with support the day after surgery and climb stairs before discharge. Hip precautions, the positions to avoid in the first weeks, are explained before you leave hospital and depend on the approach used.",
            ],
            points: ["Ball and socket both replaced", "Walking with support the next day", "Clear movement rules for early weeks", "Robotic option priced separately"],
          },
          {
            t: "Both knees",
            sub: "Same day or a few days apart",
            body: [
              "When both knees are badly worn, many international patients prefer to treat both in one trip. Both sides can be done under one anaesthetic, or a few days apart in the same admission. Doing both together means one hospital stay and one recovery, but the first days are harder and the demand on your heart, lungs and blood count is greater.",
              "Whether doing both is wise for you is decided after your tests, not before. Age alone does not decide it; general fitness, heart health and blood count matter more.",
            ],
            points: ["One trip, one recovery", "Harder first week", "Decided after your tests", "Separate bilateral package price"],
          },
        ],
      },
      {
        type: "compare",
        a: "One side now, other later",
        b: "Both sides in one trip",
        rows: [
          { k: "Number of trips", a: "Two trips, usually months apart", b: "One trip" },
          { k: "First week", a: "Easier, one good leg to lean on", b: "Harder, both legs sore at once" },
          { k: "Total time off", a: "Two shorter recoveries", b: "One recovery, often a little longer" },
          { k: "Who it suits", a: "Heart or lung concerns, lower blood count, older age with other illnesses", b: "Fit patients with both knees equally bad" },
          { k: "Rehab", a: "The stronger leg helps you learn", b: "Both legs learn together, needs good support at the hotel" },
          { k: "Decided", a: "On your video call and after tests", b: "Only after tests confirm it is safe" },
        ],
      },
      {
        type: "prose",
        paras: [
          "**Partial knee replacement** may also be possible if only one part of your knee is worn and the ligaments are healthy. It is a smaller operation with a quicker recovery, but only a minority of knees are suitable. The USD packages on this page cover total knee resurfacing and total hip replacement; if your X-rays suggest a partial knee might suit you, ask for an estimate for that specifically.",
          "**Revision surgery**, redoing a joint replacement that has worn, loosened or become painful, is a bigger and less predictable operation. It needs more detailed tests, sometimes special implants, and a longer stay. It is not covered by the standard packages and is priced case by case after Dr. Anand has reviewed your reports.",
        ],
      },
      {
        type: "quote",
        text: "The right operation is the one that fits your joint, your health and your life, not the one with the most technology attached to it.",
        cite: "How options are discussed on every video call",
      },
    ],
  },
  {
    id: "price",
    nav: "Understanding the price",
    kicker: "Costs in USD",
    tone: "yellow",
    title: "Understanding the *price* before you travel",
    intro: "What makes one package cost more than another, what to check in your written estimate, and how to avoid the common money surprises of treatment abroad.",
    blocks: [
      {
        type: "stats",
        items: [
          { n: "4,000", unit: "USD", t: "Total knee resurfacing, one knee" },
          { n: "6,000", unit: "USD", t: "Both knees in one admission" },
          { n: "5,200", unit: "USD", t: "Total hip replacement, one hip" },
          { n: "+500", unit: "USD", t: "About the difference for robotic surgery on one joint" },
        ],
      },
      {
        type: "split",
        art: "wallet",
        caption: "Your price, confirmed in writing before you fly",
        head: "Why the price is a *package*, and what moves it",
        paras: [
          "Package prices bundle the main costs of a planned operation into one figure: the operation, the implant, the hospital stay and the usual care around them. A package is easier to plan for than an itemised bill, but only if you know exactly what it covers.",
          "Three things change the price most. The **joint**: a hip costs more than a knee because the implants and theatre time differ. **One side or both**: doing both knees in one admission costs less than two separate trips, but more than one knee. And **robotic or standard**: robot/navigation adds equipment and disposables, which is why it is priced separately.",
          "Your own health can also change the cost. An extra night in hospital, treatment for a problem found in your tests, a blood transfusion, or a stay in intensive care if something unexpected happens are not usually part of a standard package. Ask how these are charged.",
        ],
      },
      {
        type: "checklist",
        title: "Questions to ask about your written estimate",
        cols: true,
        items: [
          "Which **room type** is included, and what does it cost to change it?",
          "How many **nights in hospital** are included?",
          "Which **implant** brand and design is included?",
          "Are **pre-operative tests** included, or charged separately?",
          "Are **medicines** during the stay included? What about medicines to take home?",
          "Are **physiotherapy sessions** after discharge included, and how many?",
          "Is a **companion's bed** or meals included?",
          "How are **extra nights** or extra treatment charged?",
          "What **payment methods** are accepted, and when is payment due?",
          "Is there a **refund policy** if surgery is postponed on medical grounds?",
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "id", t: "Inside the package", d: "Usually the operation, implant, hospital stay and standard care. Your estimate lists exactly what is in it.", size: "wide", tone: "dark" },
          { icon: "plane", t: "Outside the package", d: "Flights, visas, hotel, food and local travel. Budget for these separately." },
          { icon: "clock", t: "Unplanned extras", d: "Extra nights or treatment for problems found in tests. Ask how they are charged." },
          { icon: "spark", t: "Robotic difference", d: "About USD 500 for one knee and USD 800 for both, on the current list. Only worth it when it helps your joint.", size: "wide" },
          { icon: "check", t: "Get it in writing", d: "Do not travel on a verbal price. A written estimate in USD protects you and the hospital.", tone: "line" },
          { icon: "globe", t: "Currency", d: "Prices are quoted in US dollars. Ask which currency you pay in, and check your bank's exchange fees." },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "When you compare prices across hospitals or countries, compare like with like. A cheaper package that leaves out the implant, physiotherapy or medicines can end up costing more. A package that includes a premium room may look expensive next to one that includes a shared room. Line up the written estimates side by side and go item by item.",
          "Budget for the trip as well as the treatment. Three weeks of accommodation near the hospital, meals for two people, local taxis, a local SIM card, a walker or crutches, and a seat with more legroom on the flight home all add up. Many families find it helpful to set aside a contingency, perhaps ten to fifteen per cent of the total, in case a few extra days are needed.",
          "Some health insurers and employers outside India reimburse planned treatment abroad. If yours might, ask them before you travel which documents they need: usually an itemised final bill, a discharge summary and sometimes the original receipts. The hospital can provide these, but it is easier to ask for them at the start than months later.",
          "The prices on this page are 2026 prices, per patient, and subject to change. They are given so you can plan, not as an offer. Your final cost depends on your medical tests and is confirmed in a written estimate before you travel.",
        ],
      },
    ],
  },
  {
    id: "visa",
    nav: "Visa and paperwork",
    kicker: "Before you fly",
    tone: "light",
    title: "Your *medical visa* and the papers you need",
    intro: "India offers an electronic medical visa for patients and a matching visa for up to two attendants. Here is how it generally works, and what to keep ready.",
    blocks: [
      {
        type: "split",
        art: "passport",
        caption: "e-Medical visa for the patient, e-Medical Attendant visa for family",
        flip: true,
        head: "How the *e-Medical visa* generally works",
        paras: [
          "Most nationalities can apply online for an **e-Medical visa** for treatment in India. A family member travelling with you applies for an **e-Medical Attendant visa**, which is linked to your application. Up to two attendants are usually allowed, and they are generally expected to be blood relatives.",
          "The application asks for a passport that is valid for at least six months from your arrival, a recent photograph, a scan of your passport's photo page, and a letter from the hospital in India describing the planned treatment. The clinic team can provide this letter once you have decided to go ahead and shared your passport details.",
          "Rules, fees, allowed nationalities and processing times change. Always check the current requirements on the official Government of India e-Visa website before you apply, and apply only through that official site, not through agents who add fees.",
        ],
      },
      {
        type: "steps",
        items: [
          { when: "4 to 6 weeks before", t: "Decide and confirm dates", d: "After the video call and written estimate, agree a provisional surgery date with the team." },
          { when: "3 to 5 weeks before", t: "Request the invitation letter", d: "Send clear scans of the patient's and attendants' passport photo pages so names match exactly." },
          { when: "Soon after", t: "Apply online", d: "Apply for the e-Medical and e-Medical Attendant visas on the official e-Visa site. Pay the fee online." },
          { when: "Before booking flights", t: "Wait for approval", d: "Approval usually arrives by email. Print it and keep a copy on your phone." },
          { when: "Travel day", t: "Carry everything", d: "Passport, visa printout, hospital letter, medical reports and medicine list in your hand luggage." },
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "Names must match exactly",
        text: "The name on the hospital letter, the visa application and the passport must match letter for letter, including middle names. A small spelling difference can delay approval or cause problems at immigration.",
      },
      {
        type: "prose",
        paras: [
          "The e-Medical visa is generally valid for a limited period from arrival and allows a small number of entries, which covers the treatment trip and, if needed, a return visit. If your recovery runs longer than expected, an extension is sometimes possible through the immigration authorities in India; the hospital can provide a letter supporting it. Do not let a visa lapse; ask the team for help early if dates are slipping.",
          "Some nationalities have to register with the Foreigners Regional Registration Office after arrival when staying beyond a certain period, while others are exempt. Requirements depend on your nationality and visa type, so check the current rules for your passport when you apply.",
          "If e-Visa is not available for your nationality, a regular medical visa can be requested through the Indian embassy or consulate in your country. It takes longer, so start earlier.",
        ],
      },
      {
        type: "checklist",
        title: "Paperwork folder for the trip",
        cols: true,
        items: [
          "Passports for patient and companion, valid six months or more",
          "Printed visa approvals for everyone travelling",
          "The hospital's invitation letter",
          "Written estimate in USD",
          "All X-rays, MRI or CT scans and reports, on paper and on your phone",
          "A typed list of medicines and doses, with generic names",
          "Letters from your own doctors about heart, sugar or other conditions",
          "Travel insurance documents and emergency numbers",
          "Hotel booking and the clinic's WhatsApp number",
          "Copies of everything saved in a cloud folder you can open from any phone",
        ],
      },
    ],
  },
  {
    id: "plan-trip",
    nav: "Planning the trip",
    kicker: "Logistics",
    tone: "cream",
    title: "Planning your *three weeks* in India",
    intro: "Where to stay, how to time the flights, what to pack and how to set up a base that makes recovery easier, not harder.",
    blocks: [
      {
        type: "split",
        art: "calendar",
        caption: "A typical 21-day plan for one knee or both knees",
        head: "Why *about three weeks*",
        paras: [
          "Three weeks is not an arbitrary number. The first day or two are for tests and seeing the anaesthetist. Surgery follows. Most people leave hospital after three or four days, walking with a walker. The next ten days are for daily physiotherapy, getting the knee or hip moving, and letting the wound settle. Around day 15, the wound is checked and the stitches or clips are dealt with. A few more days of physiotherapy and a final review, and you are ready to fly.",
          "Flying earlier is possible in some cases, but it shortens the time your surgeon can see you in person and adds to the risk of clots on the flight. Staying a little longer is never a mistake, especially after both knees.",
        ],
      },
      {
        type: "tabs",
        label: "Planning areas",
        items: [
          {
            t: "Where to stay",
            sub: "Close, flat and quiet",
            body: [
              "Choose accommodation close to the hospital in Sector 82, Gurugram, so that daily physiotherapy and review visits are a short drive. A serviced apartment or a hotel with a lift, a step-free entrance and a bathroom with a walk-in shower is much easier than a place with stairs or a deep bath.",
              "Ask for a room near the lift, a firm bed at a normal height (not too low), and a chair with arms. If the bathroom has no grab rails, a portable toilet seat raiser can be bought locally. Ground-floor rooms or rooms close to the lift save tiring walks in the first week.",
            ],
            points: ["Near Sector 82", "Lift and step-free entry", "Walk-in shower", "Firm bed and armchair"],
          },
          {
            t: "Flights",
            sub: "Book with flexibility",
            body: [
              "Fly into Indira Gandhi International Airport in New Delhi. Gurugram is a drive of about an hour depending on traffic. Book the outward flight to arrive a day or two before surgery, so you are rested for your tests.",
              "For the return, book a flexible or changeable ticket, about three weeks after arrival. Ask for an aisle seat on the side of your operated leg, or pay for extra legroom; you will want to stretch the leg and walk the aisle. Request wheelchair assistance at both airports when you book; it costs nothing on most airlines and saves long walks.",
            ],
            points: ["Arrive 1 to 2 days early", "Flexible return ticket", "Aisle or extra legroom", "Wheelchair assistance booked"],
          },
          {
            t: "Money and phone",
            sub: "Small things that matter",
            body: [
              "Tell your bank you are travelling so your cards are not blocked. Carry some cash for small purchases. Buy a local SIM card at the airport or in the city with your passport and visa; it makes calls to the clinic and taxi bookings much easier. Keep WhatsApp on the same number you used to talk to the team, or tell them your new number.",
            ],
            points: ["Bank informed", "Some cash", "Local SIM", "Clinic number saved"],
          },
          {
            t: "Food and diet",
            sub: "Eat to heal",
            body: [
              "Gurugram has food for every taste, including vegetarian, halal and international options, and most apartments can arrange home-style meals. After surgery, protein helps healing: eggs, lentils, paneer, yoghurt, fish or chicken. Drink plenty of water, and go easy on very spicy or oily food in the first days if your stomach is sensitive after anaesthesia.",
              "If you have diabetes, tell the hospital so your meals in hospital are planned for it, and keep checking your sugar at the hotel.",
            ],
            points: ["Protein every meal", "Plenty of water", "Diabetic meals on request", "Gentle food for the first days"],
          },
        ],
      },
      {
        type: "split",
        art: "suitcase",
        caption: "Pack for recovery, not for sightseeing",
        head: "What to *pack*",
        paras: [
          "Loose, comfortable clothing that goes on over a bandaged knee or hip: wide shorts, loose trousers, elasticated waists. Flat, closed shoes with a back and a non-slip sole, ideally slip-on or with Velcro so you do not need to bend. A light jacket for air-conditioned rooms.",
          "Your regular medicines for the whole trip plus a week, in their original boxes, with a typed list. Your reports. A phone charger and a power bank. Something to do during the quiet hours, because recovery includes a lot of resting with the leg up.",
          "You do not need to bring a walker or crutches; these are available locally and the physiotherapist will tell you which one to use.",
        ],
      },
      {
        type: "checklist",
        title: "Set up your room on the first day",
        cols: true,
        items: [
          "Clear a straight path from bed to bathroom, no rugs or loose cables",
          "Night light between bed and bathroom",
          "Chair with arms, at a height where your hips stay above your knees",
          "Phone, water and medicines within reach of the bed",
          "Ice packs or a cold-therapy wrap in the freezer",
          "A pillow to support the leg, not under the knee for long periods",
          "Non-slip mat in the shower",
          "Clinic and hospital numbers saved and written down",
        ],
      },
    ],
  },
  {
    id: "arrival",
    nav: "Arrival and tests",
    kicker: "Days 1 to 2",
    tone: "dark",
    title: "Arriving, settling in and the *tests before surgery*",
    intro: "The day or two before surgery are for making sure the operation is safe. Here is what is checked and why, and what might change the plan.",
    blocks: [
      {
        type: "carousel",
        label: "Tests before surgery",
        items: [
          { k: "Blood", t: "Blood count", d: "Checks for anaemia. A low haemoglobin raises the chance of needing a transfusion and slows recovery, so it is treated first if needed.", icon: "blood" },
          { k: "Blood", t: "Sugar and HbA1c", d: "High sugar raises infection risk. Your three-month average decides whether surgery is safe now or after better control.", icon: "flask" },
          { k: "Blood", t: "Kidney and liver", d: "Show how your body will handle anaesthetic drugs, painkillers and blood thinners after surgery.", icon: "flask" },
          { k: "Heart", t: "ECG", d: "A simple tracing of the heartbeat. An echo or a cardiologist's review is added when needed.", icon: "spark" },
          { k: "Lungs", t: "Chest X-ray", d: "A baseline picture of the lungs, helpful for the anaesthetist and for comparison later.", icon: "scan" },
          { k: "Urine", t: "Urine test", d: "A silent urine infection is treated before surgery to protect the new joint.", icon: "check" },
          { k: "Joint", t: "Fresh X-rays", d: "New standing films and, for knees, alignment views help plan the exact sizes and angles.", icon: "bone" },
          { k: "Review", t: "Anaesthetist", d: "Talks through the anaesthetic, usually spinal with a nerve block, and your medicines.", icon: "users" },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "When you land, rest. A long flight followed by an hour's drive is tiring, and your tests are more reliable when you are not dehydrated or short of sleep. Drink water, eat a light meal and get a good night's sleep before your first hospital visit.",
          "On the day of your tests, you meet the team, give blood samples, have an ECG and a chest X-ray, and see the anaesthetist and, when needed, a physician or cardiologist. Dr. Anand examines your joint in person and confirms the plan you discussed on video. This is also the time to sign consent forms after having every question answered.",
          "Bring your medicines to this visit. Some need to be stopped or changed before surgery. Blood thinners such as warfarin, clopidogrel, apixaban or rivaroxaban usually need to be paused for a set number of days, and sometimes replaced with injections. Some diabetes tablets are stopped the day before. Never stop a medicine on your own; follow the plan you are given.",
          "Occasionally the tests show something that has to be dealt with first. A urine infection is treated with a short course of antibiotics. Very high sugar is brought under control. A heart rhythm problem may need a cardiologist's opinion. These delays are frustrating, but the aim is a safe operation, not a fast one. This is why the trip plan has a little slack built in.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Fasting before surgery",
        text: "You will be told exactly when to stop eating and drinking. Usually it is no food for about six hours before surgery and clear fluids until a couple of hours before, but follow the time the hospital gives you.",
      },
      {
        type: "bento",
        items: [
          { icon: "check", t: "Shower well", d: "A thorough wash the night before and the morning of surgery, often with an antiseptic soap the hospital gives you.", size: "wide" },
          { icon: "alert", t: "No shaving", d: "Do not shave the leg yourself. Small cuts can let germs in. Hair is removed in hospital if needed." },
          { icon: "blood", t: "Medicines", d: "Take only the morning medicines you are told to, with a sip of water." },
          { icon: "users", t: "Companion", d: "Your companion should know the plan, have the phone charged and keep your documents.", size: "wide", tone: "yellow" },
          { icon: "clock", t: "Arrive on time", d: "Arrive at the time given. Surgery lists run in order, and late arrival can push you later in the day.", size: "wide" },
        ],
      },
    ],
  },
];
