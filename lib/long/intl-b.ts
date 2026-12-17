import type { Chapter } from "./types";

// International patients, chapters 8 to 14: surgery, recovery nearby, flying home, follow-up, companions, daily life, glossary.
export const intlB: Chapter[] = [
  {
    id: "surgery-stay",
    nav: "Surgery and hospital stay",
    kicker: "Days 2 to 6",
    tone: "light",
    title: "Surgery day and your *days in hospital*",
    intro: "What happens from the moment you arrive for surgery to the day you walk out with a walker, explained hour by hour and day by day.",
    blocks: [
      {
        type: "split",
        art: "hospital",
        caption: "Apollo Spectra, Sector 82, Gurugram",
        head: "On the *morning of surgery*",
        paras: [
          "You arrive at the time you were given, change into a hospital gown and meet the nurses who will look after you. Your operated leg is marked with a pen; this is a routine safety check, and you will be asked several times which side is being operated on. That repetition is deliberate.",
          "In the anaesthetic room, most knee and hip replacements are done under a spinal anaesthetic, an injection in the lower back that numbs you from the waist down, often with a nerve block for the knee and light sedation so that you doze through the operation. Some people have a general anaesthetic instead; the anaesthetist explains which suits you.",
          "The operation itself usually takes one and a half to two hours for one joint, longer for both knees. Your companion waits in the waiting area and is updated when you are in recovery.",
        ],
      },
      {
        type: "steps",
        items: [
          { when: "Day 0", t: "Surgery and recovery room", d: "You wake in the recovery area, then move to your room. Ankle pumps start as soon as the feeling returns to your feet." },
          { when: "Day 1", t: "Standing and first steps", d: "The physiotherapist helps you stand and walk a few steps with a walker. Knee patients start bending exercises." },
          { when: "Day 2", t: "Walking further", d: "Walking to the bathroom and in the corridor. The drain, if one was used, usually comes out." },
          { when: "Day 3", t: "Stairs and independence", d: "Practising steps, getting in and out of bed and a chair, and dressing with less help." },
          { when: "Day 3 to 4", t: "Going to your hotel", d: "Once you walk safely, manage the toilet and your pain is controlled with tablets, you are discharged." },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "**Pain** after a joint replacement is real but manageable. The aim is not zero pain, which would need so much medicine that you would be drowsy and sick, but pain low enough to let you walk and bend. Several painkillers are combined, each in a small dose, along with ice and elevation. Tell the nurses if your pain stops you exercising; the plan can be adjusted.",
          "**Swelling and bruising** are normal and can spread down to the ankle or up the thigh. They peak in the first week and settle slowly over weeks. Ice, elevation and walking all help. Some warmth around the joint is also normal for several weeks.",
          "**Blood clot prevention** starts in hospital. You will move your ankles often, walk early, wear compression stockings if advised, and take a blood-thinning medicine as an injection or tablet for a set period. This continues after discharge and is especially important because you will fly home.",
          "**Your wound** is covered with a waterproof dressing. Do not remove it unless you are told to. If it becomes wet underneath, soaked with fluid, or begins to smell, tell the team the same day.",
          "**Eating and drinking** usually start within hours. Nausea is common on the first day and passes. Constipation is very common because of the painkillers and lying still; drink water, eat fruit and fibre, and ask for a gentle laxative early rather than late.",
          "**Sleep** can be broken for the first nights. Hospitals are busy, the joint aches, and the position is unfamiliar. It gets easier once you are back in a quiet room.",
        ],
      },
      {
        type: "checklist",
        title: "You are ready for discharge when you can",
        cols: true,
        items: [
          "Walk safely with a walker or crutches",
          "Get in and out of bed and a chair on your own",
          "Use the toilet independently",
          "Manage a few steps if your hotel has any",
          "Control your pain with tablets",
          "Do your exercises without the physiotherapist prompting you",
          "Bend the knee to an agreed angle (knee patients)",
          "Understand your medicines, wound care and warning signs",
        ],
      },
      {
        type: "callout",
        tone: "good",
        title: "Your discharge papers matter",
        text: "Keep the discharge summary, the implant details and the list of medicines safe. You will need them at home, for your local doctor, for any future surgery, and sometimes for insurance claims.",
      },
    ],
  },
  {
    id: "recover-nearby",
    nav: "Recovering in Gurugram",
    kicker: "Days 5 to 21",
    tone: "yellow",
    title: "The *recovery weeks* near the hospital",
    intro: "This is where most of the result is earned. Daily physiotherapy, a steady routine, and knowing which signs need a call today.",
    blocks: [
      { type: "lead", text: "The operation puts in a new joint. The next two weeks *teach your muscles to use it*." },
      {
        type: "tabs",
        label: "Recovery routine",
        items: [
          {
            t: "Daily physiotherapy",
            sub: "Every single day",
            body: [
              "After discharge, physiotherapy continues daily, either at the clinic or with a physiotherapist who visits you. Each session checks how far the joint bends and straightens, works on walking pattern and balance, and moves you on to the next exercises when you are ready.",
              "Between sessions you exercise on your own, usually three or four times a day. Short, frequent sessions work better than one long one. The exercises are simple, but they need to be done every time, because a knee that stiffens in the first weeks is much harder to loosen later.",
            ],
            points: ["Bend and straighten measured", "Walking pattern corrected", "Exercises 3 to 4 times daily", "Progression when ready"],
          },
          {
            t: "Knee targets",
            sub: "Bend and straighten",
            body: [
              "For knees, two numbers matter: how straight the knee goes and how far it bends. A knee that does not straighten fully makes you limp and tires the thigh. A knee that does not bend enough makes stairs, chairs and cars difficult.",
              "Most people aim to bend to about 90 degrees by the end of the second week and keep gaining over the next months. Straightening is worked on just as hard: lie with the heel resting on a rolled towel and let gravity help the knee straighten, several times a day.",
            ],
            points: ["Fully straight is the first goal", "About 90 degrees bend by week 2", "Keep gaining for months", "Heel prop for straightening"],
          },
          {
            t: "Hip routine",
            sub: "Strength and safe positions",
            body: [
              "For hips, the focus is walking evenly, strengthening the muscles on the side of the hip, and following the movement precautions you were given. Depending on the approach used, these may include not bending the hip past a right angle, not crossing the legs and not twisting on the operated leg in the first weeks.",
              "A raised toilet seat, a long-handled shoe horn and a grabber make these rules easy to follow at the hotel.",
            ],
            points: ["Even walking", "Side-hip strength", "Precautions as advised", "Simple aids at home"],
          },
          {
            t: "Rest and swelling",
            sub: "The other half of recovery",
            body: [
              "Rest is part of recovery, not a break from it. After each exercise session, lie with the leg raised above the level of the heart and use ice for fifteen to twenty minutes. This keeps swelling down, which in turn makes bending easier.",
              "Expect to feel tired. Healing a large wound and a new joint takes energy. Short naps, regular meals and an early night help more than pushing through.",
            ],
            points: ["Elevate above the heart", "Ice 15 to 20 minutes", "Short naps", "Regular meals"],
          },
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "alert", t: "Call the same day", d: "Fever above 38°C, increasing redness or warmth, fluid leaking from the wound, or pain that suddenly gets much worse.", size: "big", tone: "dark" },
          { icon: "blood", t: "Calf or chest", d: "A painful, swollen calf, sudden breathlessness or chest pain needs urgent attention. Go to the hospital emergency.", size: "wide", tone: "dark" },
          { icon: "check", t: "Normal", d: "Warmth, bruising, swelling to the ankle, clicking and numbness beside the scar." },
          { icon: "clock", t: "Day 15 review", d: "The wound is checked, the bend measured and the plan for flying home confirmed." },
        ],
      },
      {
        type: "prose",
        paras: [
          "Numbness on the outer side of the scar is common after knee replacement because small skin nerves are cut. It shrinks over months but a small patch may stay. Clicking from the knee is also common and harmless; it is the sound of the implant surfaces meeting.",
          "Many people have a low mood around the end of the first week. The excitement of the operation has passed, the knee is sore and stiff, and home is far away. This is common and it passes. Keep to the routine, get outside for short walks when it is cool, talk to family at home, and tell the team if it does not lift.",
          "Your review around day 15 is the key checkpoint. Dr. Anand checks the wound, measures how far you bend and straighten, watches you walk, and confirms that you are ready to fly. If something needs more time, this is when you will hear about it, with enough notice to change your flight.",
        ],
      },
    ],
  },
  {
    id: "fly-home",
    nav: "Flying home safely",
    kicker: "Around day 21",
    tone: "dark",
    title: "Flying home *safely* after surgery",
    intro: "A long flight after joint replacement is safe when it is planned. The main risk is a blood clot, and most of what prevents it is simple.",
    blocks: [
      {
        type: "split",
        art: "flight",
        caption: "Move, drink, and follow your clot prevention plan",
        head: "Why flights need *a plan*",
        paras: [
          "After a hip or knee replacement, the risk of a blood clot in the leg veins is raised for several weeks, and is highest in the first month or so. Sitting still for hours in a cramped seat, with less fluid than usual, adds to that risk. A clot in the leg (deep vein thrombosis) can travel to the lungs (pulmonary embolism), which is serious.",
          "That is why your return flight is planned around your recovery, and why the clot prevention you start in hospital continues until after you are home. Your surgeon decides how long you take the blood-thinning medicine; follow that plan exactly and do not stop early because you feel well.",
        ],
      },
      {
        type: "steps",
        items: [
          { when: "Before you go", t: "Confirm you are fit to fly", d: "Get the go-ahead at your final review and a letter if your airline asks for one." },
          { when: "At booking", t: "Aisle seat and assistance", d: "An aisle seat or extra legroom, and wheelchair assistance at both ends." },
          { when: "On the day", t: "Stockings and medicine", d: "Wear compression stockings if advised, and take your blood thinner at the usual time." },
          { when: "In the air", t: "Move every hour", d: "Ankle pumps every half hour, a walk up the aisle every hour or two, and plenty of water." },
          { when: "After landing", t: "Keep walking", d: "Short walks at home in the first days after the flight, and continue your medicine." },
        ],
      },
      {
        type: "stats",
        items: [
          { n: "4–6", unit: "weeks", t: "When clot risk after joint replacement is generally highest" },
          { n: "30", unit: "min", t: "How often to do ankle pumps while seated on the flight" },
          { n: "1–2", unit: "hours", t: "How often to stand and walk the aisle on a long flight" },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "**Metal detectors** at airports may pick up your implant. You do not need a special card, though some people carry their discharge summary or the implant sticker from their notes. Tell the security officer you have a joint replacement; you may be checked with a hand scanner.",
          "**Wheelchair assistance** is not a sign of weakness. Airports are long, queues are tiring and standing still in a queue is exactly what you want to avoid. Accept the help and save your energy for walking the aisle.",
          "**Luggage** should be handled by your companion or a porter. Do not lift heavy bags from the belt or into the overhead locker in the first weeks after surgery.",
          "**Travel insurance** for the return flight is worth checking. Some policies exclude recent surgery unless declared. Read the policy or ask the insurer before you travel.",
          "**Swelling** of the ankle and foot after a long flight is common and usually settles over a day or two with walking and raising the leg. A swollen, painful calf on one side, especially with redness or warmth, is different; get it checked the same day.",
          "**Shortness of breath or chest pain** during or after the flight needs urgent medical attention. Tell the cabin crew if it happens in the air, and go to an emergency department if it happens after landing.",
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "Do not fly earlier without a review",
        text: "If you need to change your return date for any reason, talk to the team first. Flying before your final review means no one has checked the wound and your walking, and it shortens the time your surgeon can see you in person.",
      },
    ],
  },
  {
    id: "follow-up",
    nav: "Follow-up from home",
    kicker: "Weeks 3 to 52",
    tone: "cream",
    title: "Follow-up *from home*, by video",
    intro: "Your recovery continues for months after you land. Here is how the reviews work at a distance, what your local physiotherapist should focus on, and the milestones to expect.",
    blocks: [
      {
        type: "split",
        art: "home",
        caption: "The same surgeon, reviewing you from Gurugram",
        flip: true,
        head: "How *video reviews* work",
        paras: [
          "Follow-up reviews continue over video at planned intervals, commonly around six weeks, three months, six months and a year after surgery, and then less often. Before each call, you may be asked to have an X-ray taken near you and to send a photo of the film or the digital file.",
          "On the call, Dr. Anand asks about pain, walking, sleep and work, watches you move the joint on camera, looks at your X-rays, and tells you what to work on next. If something looks wrong, he will tell you what tests to have locally and whether you need to be seen in person.",
          "Between calls, the WhatsApp line remains open for questions about wound care, exercises or worries. In an emergency, go to your nearest hospital first and then let the team know.",
        ],
      },
      {
        type: "carousel",
        label: "Milestones after you go home",
        items: [
          { k: "Weeks 3 to 6", t: "Walker to stick", d: "Most people move from a walker to a single stick, used in the hand opposite the operated leg, and walk further each day.", icon: "route" },
          { k: "Around 6 weeks", t: "Driving and daily life", d: "Driving is often possible once you can brake hard without pain and have stopped strong painkillers, but check with your surgeon and your local rules.", icon: "clock" },
          { k: "6 to 12 weeks", t: "Swelling settles", d: "Night pain and swelling ease noticeably. Many people return to desk work in this period.", icon: "check" },
          { k: "3 months", t: "Most daily activity", d: "Walking without a stick, climbing stairs normally, and returning to light exercise such as cycling and swimming.", icon: "sport" },
          { k: "6 months", t: "Strength rebuilt", d: "Muscle strength continues to improve. The joint feels more and more like part of you.", icon: "spark" },
          { k: "1 year", t: "Final result", d: "Most of the improvement has happened by now, though some people keep improving into the second year.", icon: "award" },
        ],
      },
      {
        type: "prose",
        paras: [
          "**Your local physiotherapist** is an important partner. Bring them a copy of your discharge summary and exercise plan. For knees, the priorities are full straightening, steady gains in bend, thigh strength and a normal walking pattern. For hips, the priorities are side-hip strength, walking without a lean and the precautions you were given. If your physiotherapist has questions, they are welcome to share them through you.",
          "**Your local doctor** should know you have had a joint replacement, which medicines you are on and for how long. They can check your wound if needed, help with blood tests while you are on blood thinners, and look after your other health problems.",
          "**Infection protection** matters for life. Germs in the blood can occasionally settle on an artificial joint. Treat skin infections, urine infections and chest infections promptly. Tell any dentist or doctor who is planning a procedure that you have a joint replacement, and follow their advice and your surgeon's on whether antibiotics are needed beforehand.",
          "**How long a joint replacement lasts** depends on many things: the implant, the alignment, your weight, your activity level and how well the bone holds the implant over time. Modern knee and hip replacements commonly last many years, and large registries report that most are still working well after fifteen to twenty years. No one can promise a lifetime for any single implant, but careful surgery, a healthy weight and staying active help it last as long as possible.",
        ],
      },
      {
        type: "checklist",
        title: "Have these near you before each video review",
        cols: true,
        items: [
          "A recent X-ray, if one was requested",
          "Your current medicine list",
          "Notes on pain, sleep and walking since the last call",
          "Your knee bend measured by your physiotherapist, if you have it",
          "A space where you can move the leg on camera",
          "A family member if you want them to hear the advice",
        ],
      },
    ],
  },
  {
    id: "companion",
    nav: "For your companion",
    kicker: "Family",
    tone: "light",
    title: "A page for the *person travelling with you*",
    intro: "Companions make a real difference to recovery. Here is what the role involves, so they can prepare too.",
    blocks: [
      {
        type: "bento",
        items: [
          { icon: "users", t: "Be there, not do everything", d: "Help with what is hard, like shoes, bags and the shower in the first days, but let the patient walk, dress and fetch things as soon as they can. Doing too much for them slows recovery.", size: "big", tone: "yellow" },
          { icon: "id", t: "Keep the papers", d: "Passports, visas, reports, medicine lists and the discharge summary, in one folder." },
          { icon: "clock", t: "Keep the routine", d: "Medicine times, exercise sessions, ice and meals. A simple daily chart helps." },
          { icon: "alert", t: "Watch for warning signs", d: "Fever, a spreading red wound, a painful calf, breathlessness or confusion need a call the same day.", tone: "dark" },
          { icon: "chat", t: "Be the link", d: "Message the team with updates and questions, and keep family at home informed." },
        ],
      },
      {
        type: "prose",
        cols: true,
        paras: [
          "Looking after someone after a major operation is tiring, especially in a new city. Take breaks. Eat properly. Sleep when the patient sleeps. If you have your own health problems, bring your medicines and reports too.",
          "In hospital, ask about the arrangements for companions: whether you can stay overnight in the room, what meals are available and the visiting rules. These vary, so ask the team before you travel.",
          "At the hotel, your main jobs in the first week are safety and routine. Keep floors clear, help with the shower until the patient is steady, make sure medicines are taken on time and remind them, kindly and often, to do their exercises. Celebrate small wins: the first walk to the lift, the first stairs, the first night of good sleep.",
          "On the way home, you are the one who handles bags, keeps documents ready at check-in and immigration, and makes sure the patient walks the aisle. Ask for help from airline staff whenever you need it.",
        ],
      },
    ],
  },
  {
    id: "gurugram",
    nav: "Life in Gurugram",
    kicker: "Practical tips",
    tone: "cream",
    title: "Daily life in *Gurugram* for a few weeks",
    intro: "Weather, getting around, language and the little things that make three weeks in a new city easier.",
    blocks: [
      {
        type: "tabs",
        label: "Living in Gurugram",
        items: [
          {
            t: "Weather by season",
            sub: "Plan the timing",
            body: [
              "Gurugram, part of the Delhi region, has hot summers, a monsoon season and cool winters. April to June is very hot, often well above 40°C in the afternoons, so outdoor walking is easier early in the morning or in air-conditioned malls and corridors. July to September brings monsoon rain and humidity. October, November, February and March are usually pleasant.",
              "December and January are cool, with cold mornings and sometimes dense fog that can delay early flights in and out of Delhi. Air quality in the region can be poor at times, especially in late autumn and winter; if you have asthma or a lung condition, bring your inhalers and check the local air quality each day.",
            ],
            points: ["Avoid midday heat in summer", "Rain and humidity July to September", "Pleasant in autumn and spring", "Winter fog can delay flights"],
          },
          {
            t: "Getting around",
            sub: "Short, comfortable trips",
            body: [
              "App-based taxis are widely available and the easiest way to get between your accommodation and the hospital. For the first weeks, choose a car with enough room to get in sideways: sit on the seat first, then swing both legs in together. A cushion on the seat raises it and makes getting out easier, especially after a hip replacement.",
            ],
            points: ["App taxis are easy", "Sit first, then swing legs in", "Cushion on low seats", "Avoid long trips in week one"],
          },
          {
            t: "Language",
            sub: "English widely spoken",
            body: [
              "English is widely used in hospitals, hotels and shops in Gurugram, and Hindi is the main local language. If English is difficult for you, tell the team early so communication can be planned, for example with a family member who interprets, or a translation app for everyday tasks.",
            ],
            points: ["English in hospitals and hotels", "Hindi is the local language", "Say early if you need help", "Translation apps help day to day"],
          },
          {
            t: "Food and faith",
            sub: "Something for everyone",
            body: [
              "Gurugram has a wide choice of food, including vegetarian, halal, Jain and international meals, and delivery apps bring them to your door. Places of worship for many faiths are in and around the city. If you need prayer space or a particular diet in hospital, mention it when you plan your stay.",
            ],
            points: ["Vegetarian, halal and more", "Delivery apps", "Places of worship nearby", "Tell the hospital your needs"],
          },
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Keep outings gentle",
        text: "It is tempting to see the sights once you feel better. Keep it short and flat in the first three weeks, avoid crowds and stairs, and never miss physiotherapy for a day out. There will be time to visit properly on a later trip.",
      },
    ],
  },
  {
    id: "glossary",
    nav: "Words you will hear",
    kicker: "Glossary",
    tone: "light",
    title: "Words you will hear, *in plain English*",
    intro: "Medical words make simple ideas sound complicated. Here are the ones that come up most often in planning and recovery.",
    blocks: [
      {
        type: "deep",
        title: "Glossary",
        items: [
          { q: "Osteoarthritis", a: ["Wear of the smooth cartilage covering the ends of the bones. As it thins, bone rubs on bone, causing pain, stiffness, swelling and sometimes a change in the shape of the leg. It is the most common reason for knee and hip replacement."] },
          { q: "Total knee resurfacing (total knee replacement)", a: ["An operation that removes a thin layer of worn bone and cartilage from the ends of the thigh and shin bones and covers them with metal and a plastic insert, often with a button on the kneecap. Ligaments are balanced so the knee is stable."] },
          { q: "Cruciate-retaining implant", a: ["A knee implant design that keeps the posterior cruciate ligament, a strong band at the back of the knee. It needs less bone to be removed from the thigh bone and preserves more of the knee's natural feel. Whether it suits your knee depends on the ligament's condition."] },
          { q: "High-flex implant", a: ["A knee implant shaped to allow deeper bending than standard designs, useful for floor sitting, kneeling for prayer and getting into low cars. Final bend still depends on your knee before surgery and your rehabilitation."] },
          { q: "Robot/navigation", a: ["Computer-assisted surgery that measures your leg alignment and the position of the cuts live in theatre, helping the surgeon fine-tune the implant position, particularly useful in badly deformed knees."] },
          { q: "Spinal anaesthesia", a: ["An injection in the lower back that numbs the body from the waist down for a few hours. It is commonly used for knee and hip replacement, often with light sedation so you are drowsy and comfortable."] },
          { q: "Nerve block", a: ["An injection of local anaesthetic near a nerve that supplies the operated area, giving extra pain relief for some hours after surgery."] },
          { q: "Deep vein thrombosis (DVT)", a: ["A blood clot in a deep vein, usually in the calf or thigh. It is a known risk after joint replacement and long flights, which is why clot prevention is part of your plan."] },
          { q: "Pulmonary embolism (PE)", a: ["A clot that has travelled to the lungs. It can cause sudden breathlessness or chest pain and needs urgent treatment."] },
          { q: "Range of motion", a: ["How far a joint moves. For knees, measured as how straight it goes and how far it bends, in degrees."] },
          { q: "Discharge summary", a: ["The document you receive when you leave hospital, listing your operation, implant, medicines and instructions. Keep it for life."] },
          { q: "e-Medical visa and e-Medical Attendant visa", a: ["Indian electronic visas for people travelling for treatment, and for the family members accompanying them. Apply only on the official Government of India e-Visa website."] },
          { q: "Revision surgery", a: ["An operation to replace part or all of an existing joint replacement, for example because it has worn, loosened or become infected."] },
        ],
      },
    ],
  },
];
