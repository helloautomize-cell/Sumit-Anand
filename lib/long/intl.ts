import type { Chapter } from "./types";

// International patients: five short, visual chapters that sit between the journey and the FAQ.
export const intlChapters: Chapter[] = [
  {
    id: "first-message",
    nav: "What to send",
    kicker: "From home",
    tone: "light",
    title: "Your first message and the *video call*",
    intro: "A real consultation before you buy a ticket, so you travel with a clear plan.",
    blocks: [
      {
        type: "split",
        art: "video",
        caption: "Your X-rays reviewed with you, on screen",
        head: "A consultation, *not a sales call*",
        paras: [
          "Dr. Anand goes through your X-rays with you, asks about your pain, walking and general health, and tells you plainly whether surgery is likely to help. If it is not, he says so.",
          "If you go ahead, you receive a written plan, a written estimate in US dollars and the letter you need for your medical visa.",
        ],
      },
      {
        type: "checklist",
        title: "What to send on WhatsApp",
        cols: true,
        items: [
          "**Standing X-rays** of the joint, front and side, from the last six months",
          "Any **MRI or CT** reports",
          "**Age, where it hurts, for how long** and how far you can walk",
          "A list of **all your medicines**",
          "Recent **blood tests**, especially sugar (HbA1c) and blood count",
          "Any **heart reports** or letters from your cardiologist",
        ],
      },
    ],
  },
  {
    id: "estimate",
    nav: "Your written estimate",
    kicker: "Costs in USD",
    tone: "yellow",
    title: "Read your estimate *before you fly*",
    intro: "A package price is only useful when you know exactly what it covers.",
    blocks: [
      {
        type: "split",
        art: "wallet",
        caption: "Confirmed in writing before you travel",
        flip: true,
        head: "What moves the *price*",
        paras: [
          "Three things: the **joint** (a hip costs more than a knee), **one side or both**, and **standard or robotic** surgery. Robot/navigation adds equipment, so it is priced separately, and Dr. Anand tells you whether it adds anything for your joint.",
          "Flights, visas, hotel and food are outside the package. Budget for them separately, with a small reserve in case a few extra days are needed.",
        ],
      },
      {
        type: "checklist",
        title: "Six questions to ask about your estimate",
        cols: true,
        items: [
          "Which **room type** and how many **nights** are included?",
          "Which **implant** is included?",
          "Are **tests, medicines and physiotherapy** included?",
          "How are **extra nights or treatment** charged?",
          "Which **payment methods** are accepted, and when?",
          "What happens if surgery is **postponed on medical grounds**?",
        ],
      },
    ],
  },
  {
    id: "visa",
    nav: "Visa in brief",
    kicker: "Paperwork",
    tone: "dark",
    title: "Your *medical visa*, in brief",
    intro: "India offers an e-Medical visa for patients and an e-Medical Attendant visa for family members travelling with them.",
    blocks: [
      {
        type: "split",
        art: "passport",
        caption: "e-Medical visa for you, e-Medical Attendant visa for family",
        head: "Simple, if you *start early*",
        paras: [
          "You apply online with a passport valid for at least six months and a letter from the hospital describing your treatment. The team provides this letter once you decide to go ahead. Up to two attendants are usually allowed.",
          "Rules, fees and processing times change, so always check the official Government of India e-Visa website and apply only there.",
        ],
      },
      {
        type: "steps",
        items: [
          { when: "4 to 6 weeks before", t: "Confirm your date", d: "Agree a provisional surgery date after the video call." },
          { when: "3 to 5 weeks before", t: "Get the hospital letter", d: "Send clear passport scans so every name matches exactly." },
          { when: "Then", t: "Apply online", d: "Patient and attendants apply on the official e-Visa site." },
          { when: "Travel day", t: "Carry it all", d: "Visa printout, hospital letter, reports and medicines in hand luggage." },
        ],
      },
    ],
  },
  {
    id: "recovery",
    nav: "Recovering in Gurugram",
    kicker: "Days 5 to 21",
    tone: "cream",
    title: "The *recovery weeks* near the hospital",
    intro: "Most of the result is earned here: daily physiotherapy, a steady routine, and knowing which signs need a call.",
    blocks: [
      {
        type: "split",
        art: "calendar",
        caption: "A typical 21-day plan",
        head: "Why *about three weeks*",
        paras: [
          "A day or two for tests, surgery, three or four days in hospital, then daily physiotherapy near the hospital. Around day 15 the wound and the bend are checked. A few more days of exercise, a final review, and you are ready to fly.",
          "Stay close to Sector 82, in a room with a lift, a walk-in shower and a chair with arms.",
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "alert", t: "Call the same day", d: "Fever above 38°C, a red or leaking wound, or pain that suddenly gets much worse.", size: "big", tone: "dark" },
          { icon: "blood", t: "Go to emergency", d: "A painful swollen calf, sudden breathlessness or chest pain." },
          { icon: "check", t: "Normal", d: "Warmth, bruising, swelling to the ankle, and clicking from the knee." },
          { icon: "knee", t: "Knee target", d: "Fully straight, and a bend of about 90 degrees by the end of week two." },
          { icon: "clock", t: "Rest counts", d: "Leg raised and ice for 15 to 20 minutes after each exercise session." },
        ],
      },
    ],
  },
  {
    id: "fly-home",
    nav: "Flying home",
    kicker: "Around day 21",
    tone: "dark",
    title: "Flying home *safely*, then follow-up by video",
    intro: "The main risk of a long flight after joint replacement is a blood clot. Most of what prevents it is simple.",
    blocks: [
      {
        type: "steps",
        items: [
          { when: "At booking", t: "Aisle seat and assistance", d: "Extra legroom if you can, and free wheelchair assistance at both airports." },
          { when: "On the day", t: "Medicine and stockings", d: "Take your blood thinner as prescribed, and wear stockings if advised." },
          { when: "In the air", t: "Move often", d: "Ankle pumps every half hour, a walk up the aisle every hour or two, plenty of water." },
          { when: "Back home", t: "Video reviews", d: "Typically at six weeks, three months, six months and a year, with X-rays taken near you." },
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "Do not fly earlier without a review",
        text: "If you need to change your return date, talk to the team first. Your final review checks the wound and your walking before you travel.",
      },
    ],
  },
];

export const intlNav = intlChapters.map((c) => ({ id: c.id, nav: c.nav }));

// A few extra questions for the FAQ section and its schema.
export const intlFaqs = [
  { q: "Which airport should I fly into?", a: "Indira Gandhi International Airport, New Delhi. The hospital in Sector 82, Gurugram, is usually about an hour away by road." },
  { q: "Will the implant set off airport security?", a: "It may. Tell the security officer you have a joint replacement; you may be checked with a hand scanner. Carrying your discharge summary helps." },
  { q: "Can I meet Dr. Anand before travelling?", a: "Start with a video consultation. Dr. Anand also runs a visiting OPD in Tashkent, Uzbekistan; ask the team for the next dates." },
];
