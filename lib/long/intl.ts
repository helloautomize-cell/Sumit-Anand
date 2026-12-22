import type { Chapter } from "./types";

// International patients: four short chapters in plain words, between the journey and the hospital section.
export const intlChapters: Chapter[] = [
  {
    id: "first-message",
    nav: "What to send",
    kicker: "From home",
    tone: "light",
    title: "What to send, and the *video call*",
    intro: "You speak with Dr. Anand before you book a flight, so you travel with a clear plan.",
    blocks: [
      {
        type: "split",
        art: "video",
        caption: "Your X-rays reviewed with you, on screen",
        head: "What happens on the *video call*",
        paras: [
          "Dr. Anand goes through your X-rays with you, asks about your pain, walking and general health, and tells you plainly whether surgery is likely to help. If it is not, he says so.",
          "If you go ahead, you receive a written plan, a written estimate in US dollars and the letter you need for your medical visa.",
        ],
      },
      {
        type: "checklist",
        title: "What to send us",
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
    id: "visa",
    nav: "Visa in brief",
    kicker: "Paperwork",
    tone: "cream",
    title: "Your *medical visa*",
    intro: "India gives an e-Medical visa to patients and an e-Medical Attendant visa to up to two family members travelling with them.",
    blocks: [
      {
        type: "split",
        art: "passport",
        caption: "e-Medical visa for you, e-Medical Attendant visa for family",
        head: "How to *apply*",
        paras: [
          "You apply online with a passport valid for at least six months and a letter from the hospital describing your treatment. The team gives you this letter once you decide to go ahead. Up to two family members can usually come with you on an e-Medical Attendant visa.",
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
    tone: "light",
    title: "Your *recovery weeks* in Gurugram",
    intro: "After you leave hospital, you stay near it for daily physiotherapy and a check-up around day 15. These weeks matter as much as the operation.",
    blocks: [
      {
        type: "split",
        art: "calendar",
        caption: "A typical 21-day plan",
        head: "Why you stay *about three weeks*",
        paras: [
          "A day or two for tests, surgery, three or four days in hospital, then daily physiotherapy near the hospital. Around day 15 the wound and the bend are checked. A few more days of exercise, a final review, and you are ready to fly.",
          "Stay close to Sector 82, in a room with a lift, a walk-in shower and a chair with arms.",
        ],
      },
      {
        type: "bento",
        items: [
          { icon: "alert", t: "Call the same day", d: "Fever above 38°C (100.4°F), a red or leaking wound, or pain that suddenly gets much worse.", size: "big", tone: "yellow" },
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
    tone: "cream",
    title: "Flying home *safely*, then follow-up by video",
    intro: "The main risk of a long flight after joint replacement is a blood clot. A few simple steps lower that risk.",
    blocks: [
      {
        type: "steps",
        items: [
          { when: "When you book", t: "Aisle seat and assistance", d: "Extra legroom if you can, and free wheelchair assistance at both airports." },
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
  { q: "Can I meet Dr. Anand before travelling?", a: "Start with a video consultation. Dr. Anand also holds a visiting clinic in Tashkent, Uzbekistan; ask the team for the next dates." },
];
