/* Extra hub content: a reading path by stage, and a short glossary. Keeps /blog/ above 1,500 words. */
export const stages = [
  {
    k: "Stage 1", t: "Deciding", icon: "crossroads",
    p: [
      "Most people arrive with a painful knee or hip and one big question: is it time for surgery, or is there more to try first? This stage is about understanding what is wrong and what the choices are. An X-ray, an examination and an honest talk about how the joint limits your day usually settle it.",
      "Guides here explain arthritis in plain words, how exercise, weight, medicines and injections can help, and the signs that a joint has reached the point where a replacement makes more sense than waiting. Read them with the person who will help you through recovery, because the decision is easier when you both understand it.",
    ],
  },
  {
    k: "Stage 2", t: "Getting ready", icon: "cal",
    p: [
      "Once a date is fixed, the six weeks before surgery matter more than most people expect. Stronger thigh and hip muscles, well controlled sugar and blood pressure, healthy teeth and skin, and a safer home all make the first days after the operation easier.",
      "This stage has the most practical guides: what to buy, which rooms to change, who to ask for help, which papers to collect for insurance and what to pack for the hospital. The sample guide on this page belongs here.",
    ],
  },
  {
    k: "Stage 3", t: "The first weeks home", icon: "night",
    p: [
      "Coming home is when questions pile up. How much pain is normal at night? When can I climb stairs, shower, sit on a low sofa or sleep on my side? What does a healthy wound look like, and which changes mean I should call the clinic today?",
      "Guides for this stage go week by week and focus on the exercises that bring back bend and strength, simple ways to manage swelling and sleep, and clear warning signs. They are meant to be read again and again, so they are written to be skimmed.",
    ],
  },
  {
    k: "Stage 4", t: "Living with your new joint", icon: "run",
    p: [
      "After three months most people stop thinking about the operation and start thinking about life: travel, walking holidays, yoga, cycling, golf, a return to work, kneeling at a temple or sitting cross legged at a family function.",
      "These guides cover what activity suits a replaced joint, how to look after it for decades, when to come back for a check up, and what to tell another doctor or dentist about your implant. They also cover sports injuries, for younger readers who want to stay active and keep their own joints for as long as possible.",
    ],
  },
] as const;

export const glossary = [
  { w: "Arthritis", d: "Wear or damage of the smooth cartilage that lines a joint, which leads to pain, stiffness and sometimes a change in the shape of the leg." },
  { w: "Total knee replacement", d: "An operation that resurfaces the worn ends of the thigh bone, shin bone and often the kneecap with metal and a medical grade plastic." },
  { w: "Partial knee replacement", d: "Replacing only the worn part of the knee, usually the inner side, while keeping the healthy parts and ligaments. It suits a smaller group of patients." },
  { w: "Total hip replacement", d: "Replacing the worn ball and socket of the hip with an artificial ball and a new lined socket." },
  { w: "Prehabilitation", d: "Exercise and health checks in the weeks before surgery, done to make recovery after the operation easier." },
  { w: "Physiotherapy", d: "Guided exercise that brings back movement, strength and balance. It starts on the day of surgery or the day after." },
  { w: "Range of motion", d: "How far a joint bends and straightens, measured in degrees. After knee replacement, bend is the number most people track." },
  { w: "DVT", d: "Deep vein thrombosis, a blood clot in a leg vein. Early walking, ankle pumps and the medicines you are given help prevent it." },
  { w: "Walker", d: "A frame with four legs used for the first days or weeks after surgery. Most people move on to a stick as balance improves." },
  { w: "Arthroscopy", d: "Keyhole surgery through small cuts using a camera, used to repair a torn meniscus, rebuild a torn ACL or clean up loose fragments inside a joint." },
  { w: "Revision surgery", d: "A second operation to replace or adjust parts of an earlier joint replacement, for example after loosening, infection or wear many years later." },
  { w: "Cashless approval", d: "Pre authorisation from your insurer so the hospital bills the insurer directly. The hospital insurance desk helps you request it before admission." },
];
