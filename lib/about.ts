// Content for /about/. Facts come from the doctor's old site, his CV material and the earlier build. CONFIRM items need his sign-off.

import { site } from "./site";

export const chapters = [
  {
    id: "mumbai",
    year: "2004",
    place: "Mumbai",
    title: "Where it *began*.",
    art: "college",
    body: [
      "Dr. Sumit Anand earned his MBBS at Grant Medical College and the Sir J.J. Group of Hospitals in Mumbai, one of the oldest medical colleges in India. In a public teaching hospital of that size, a young doctor sees a great many patients, from every background, very early.",
      "It is where he learned the habits that still shape his clinic: examine properly, listen before ordering a test, and explain the findings in words the patient can repeat at home.",
    ],
  },
  {
    id: "delhi",
    year: "2011",
    place: "New Delhi",
    title: "Choosing *bones and joints*.",
    art: "book",
    body: [
      "He completed his MS in Orthopaedics at Lady Hardinge Medical College, University of Delhi. Orthopaedic residency covers the whole field: fractures and trauma, children's bone problems, the spine, sports injuries and arthritis.",
      "His interest settled on joints, and on one kind of patient in particular: the person whose knee or hip has slowly taken away walking, sleep and independence. That is the work he went on to train for.",
    ],
  },
  {
    id: "aiims",
    year: "2014 to 2017",
    place: "AIIMS, New Delhi",
    title: "Three years of *joints only*.",
    art: "implant",
    body: [
      "He then trained in hip and knee replacement at the All India Institute of Medical Sciences (AIIMS), New Delhi. He worked on first-time replacements, badly bent joints and redo surgery.",
      "At AIIMS he was co-organising secretary of the AIIMS Arthroplasty Update and the AIIMS Arthroplasty Cadaver Course, which train surgeons from across the country. He was part of the surgical team nominated for Surgical Team of the Year at the BMJ South Asia Awards 2016. He also published his first papers on knee alignment and hip stability.",
    ],
  },
  {
    id: "abroad",
    year: "Fellowships",
    place: "USA · Germany · Switzerland",
    title: "Learning where joints are the *whole job*.",
    art: "globe",
    body: [
      "Three fellowships followed at hospitals where joint replacement is a speciality of its own: Englewood Hospital in New Jersey, USA; University Hospital Carl Gustav Carus in Dresden, Germany; and Schulthess Klinik in Zurich, Switzerland, for revision surgery.",
      "Each taught something he uses every week. In Dresden, every case was planned at a daily X-ray conference. In Zurich, long-leg X-rays measured alignment from hip to ankle before any knee surgery. In New Jersey, he operated alongside a team that does nothing but joint replacement. He is also a Fellow of the American College of Surgeons (FACS).",
    ],
  },
  {
    id: "gurugram",
    year: "2017 to today",
    place: "Gurugram",
    title: "Bringing it *home*.",
    art: "hospital",
    body: [
      "From 2017 to 2023, back in India, he worked at Paras Hospital, Gurugram, and Primus Hospital, New Delhi. He was Consultant and then Senior Consultant in joint replacement and sports injury.",
      "Today he consults and operates at Miracle Apollo Spectra, Gurugram (H Block, Sector 82). Most of his surgical work is total and partial knee replacement, hip replacement and revision surgery. He also does keyhole surgery for ligament and meniscus injuries.",
    ],
  },
  {
    id: "beyond",
    year: "Every year",
    place: "Classrooms, stages, radio",
    title: "Teaching what he *learned*.",
    art: "stage",
    body: [
      "He teaches other surgeons as faculty at IRCAD India's knee arthroplasty cadaveric course and the Patna Knee Course. In 2023 he was international faculty at the 7th Egyptian Pelvis and Hip Society meeting.",
      "For patients, he has written in The Times of India on knee replacement for senior citizens. He has also spoken on Fever FM 104 about preventing knee injuries. He also holds a visiting orthopaedic OPD in Tashkent, Uzbekistan.",
    ],
  },
] as const;

export const stats = [
  { n: 15, suffix: "+", label: "Years in orthopaedics", note: "Since his MS in 2011", still: true },
  { n: 3, suffix: "", label: "International fellowships", note: "USA, Germany, Switzerland" },
  { n: 13, suffix: "", label: "Papers and abstracts", note: "Knee, hip and trauma" },
  { n: 6, suffix: "", label: "Countries trained or taught in", note: "India, USA, Germany, Switzerland, Egypt, Uzbekistan" },
];

export const keyFacts = [
  { icon: "cap", k: "Qualifications", v: "MBBS, MS (Orthopaedics), FACS" },
  { icon: "award", k: "Fellowships", v: "Englewood, USA · Dresden, Germany · Schulthess, Zurich" },
  { icon: "id", k: "Registration", v: site.registration },
  { icon: "pin", k: "Consults at", v: site.hospital },
  { icon: "lang", k: "Languages", v: site.languages.join(" and ") },
];

/** One plain sentence per fact. llms.txt uses the same list. */
export const doctorFacts = [
  `${site.name} is an orthopaedic surgeon in Gurugram. He does knee and hip replacement and treats sports injuries.`,
  "He earned his MBBS at Grant Medical College, Mumbai, in 2004.",
  "He completed his MS (Orthopaedics) at Lady Hardinge Medical College, University of Delhi, in 2011.",
  "He trained in hip and knee replacement at AIIMS, New Delhi, from 2014 to 2017.",
  "He did fellowships at Englewood Hospital, USA, Carl Gustav Carus, Dresden, Germany, and Schulthess Klinik, Zurich, Switzerland.",
  `He is registered with the ${site.registration}.`,
  `He has ${site.experience} of experience in orthopaedics.`,
  `He sees patients and operates at ${site.hospital} (H Block, Sector 82).`,
  "He is a Fellow of the American College of Surgeons (FACS).",
  `He speaks ${site.languages.join(" and ")}.`,
];

export const ways = [
  { icon: "chat", t: "Time to talk", d: "The first part of every visit is yours. Where it hurts, what you can no longer do, and what you want to get back to. The plan starts from those answers, not from the X-ray alone." },
  { icon: "scan", t: "Tests that change the plan", d: "He asks for a test only when its result could change what happens next. Bring old X-rays and MRI reports, because they often save you a repeat." },
  { icon: "route", t: "Surgery as the last step", d: "Exercises, weight care, medicines and injections come first wherever they can still help. Surgery is discussed when they no longer do." },
  { icon: "hand", t: "One surgeon, start to finish", d: "The surgeon who examines you also does your operation. He sees you on the ward, at day 15 and after." },
];

export const treats = [
  {
    id: "knee", icon: "knee", label: "Knee",
    lead: "Knee arthritis is the most common reason people see him. Most start with exercises and medicines. Some go on to replacement.",
    items: ["Knee osteoarthritis", "Total knee replacement", "Partial (unicondylar) knee replacement", "Robot/navigation knee replacement", "Bow legs and knock knees from arthritis", "Knee pain that has not settled with medicines"],
  },
  {
    id: "hip", icon: "hip", label: "Hip",
    lead: "Hip arthritis and avascular necrosis cause groin pain and stiffness that often gets mistaken for back trouble.",
    items: ["Hip arthritis", "Avascular necrosis of the hip", "Total hip replacement", "Partial hip replacement for hip fracture"],
  },
  {
    id: "revision", icon: "revision", label: "Redo surgery",
    lead: "Revision surgery replaces an earlier knee or hip replacement that has loosened, worn out, become infected or broken around the implant.",
    items: ["Loose or painful knee replacement", "Loose or painful hip replacement", "Dislocating hip replacement", "Infection after joint replacement", "Fracture around an implant", "Second opinion on a failed replacement"],
  },
  {
    id: "sport", icon: "sport", label: "Sports injuries",
    lead: "Twisting injuries, a knee that gives way, or a knee that locks. Many settle with rehab. Some need keyhole surgery.",
    items: ["ACL tear and reconstruction", "PCL and collateral ligament injuries", "Meniscus tear, repair or trimming", "Twisting injury with a swollen knee", "Shoulder dislocation and rotator cuff tears"],
  },
];

export type Pub = { y: string; t: string; j: string; tag: "Knee" | "Hip" | "Trauma" | "Case report" };
export const pubs: Pub[] = [
  { y: "2024", t: "Influence of preoperative deformity on flexion gap asymmetry in measured resection technique: a theoretical study in navigated gap balancing total knee arthroplasties, done for varus knee osteoarthritis", j: "J Am Acad Orthop Surg Glob Res Rev", tag: "Knee" },
  { y: "2023", t: "Cruciate-retaining total knee arthroplasty has a better 10-year survival than posterior-stabilized total knee arthroplasty: a systematic review and meta-analysis", j: "Journal of Experimental Orthopaedics, 10:19", tag: "Knee" },
  { y: "2020", t: "Letter to the Editor: Age and prosthetic design as risk factors for secondary patella resurfacing", j: "Journal of Arthroplasty, 35(10)", tag: "Knee" },
  { y: "2019", t: "A novel single myocapsular sleeve (SMS) repair technique to reduce dislocation in posterior approach to the hip: a clinico-radiographic study", j: "Journal of Clinical Orthopaedics and Trauma", tag: "Hip" },
  { y: "2017", t: "Total joint replacements in hip and knee ankylosed in gross flexion: case report", j: "MOJ Clinical and Medical Case Reports", tag: "Hip" },
  { y: "2017", t: "Joint line restoration in total knee arthroplasty", j: "Journal of Orthopaedics and Allied Sciences", tag: "Knee" },
  { y: "2017", t: "Closed reduction and percutaneous pinning of supracondylar humerus fractures in children using a semi-sterile technique in a low-resource South Asian setting", j: "Tropical Doctor", tag: "Trauma" },
  { y: "2016", t: "How to manage tibial defects in TKA (abstract)", j: "Asia Pacific Orthopaedic Association Congress", tag: "Knee" },
  { y: "", t: "How to interpret the postoperative X-ray of total knee arthroplasty: a systematic review", j: "Orthopaedic Surgery", tag: "Knee" },
  { y: "", t: "Management of patellar tendon rupture after total knee arthroplasty using hamstring graft", j: "Case report", tag: "Case report" },
  { y: "", t: "Evaluation of percutaneous pinning in unstable proximal humeral fractures: a novel technique", j: "Journal of Orthopaedics and Allied Sciences", tag: "Trauma" },
  { y: "", t: "Fibrodysplasia ossificans progressiva: a rare case report and review of literature", j: "International Journal of Orthopaedics Sciences", tag: "Case report" },
  { y: "", t: "Xanthomatosis and orthopaedics: review of literature", j: "IRJBCS", tag: "Case report" },
];

export const roles = [
  { icon: "award", t: "Fellow, American College of Surgeons (FACS)" },
  { icon: "users", t: "Life Member, Delhi Orthopaedic Association" },
  { icon: "users", t: "Life Member, Indian Society for Knee Surgeons, Arthroscopy and Arthroplasty (ISKSAA)" },
  { icon: "cap", t: "Co-organising Secretary, AIIMS Arthroplasty Update and AIIMS Arthroplasty Cadaver Course" },
  { icon: "flask", t: "Advisory Board, Virtual Surgery Intelligence (apoQlar)" },
  { icon: "award", t: "Surgical team nominated for Surgical Team of the Year, BMJ South Asia Awards 2016" },
];

export const aboutFaqs = [
  { q: "What does Dr. Sumit Anand specialise in?", a: "He is an orthopaedic surgeon. His main work is knee and hip replacement, including partial knee replacement and redo (revision) surgery for replacements that have failed. He also treats sports injuries such as ACL and meniscus tears, often through keyhole surgery. Many of his patients never need an operation and are treated with exercises and medicines." },
  { q: "Where did Dr. Anand train?", a: "He studied medicine at Grant Medical College, Mumbai, and orthopaedics at Lady Hardinge Medical College, University of Delhi. He trained in hip and knee replacement at AIIMS, New Delhi, from 2014 to 2017. He then completed fellowships at Englewood Hospital in the USA, Carl Gustav Carus in Dresden, Germany, and Schulthess Klinik in Zurich, Switzerland." },
  { q: "Where does he see patients and operate?", a: "He consults and operates at Miracle Apollo Spectra, Gurugram (H Block, Sector 82). The OPD runs Monday to Saturday from 10 am to 8 pm, and on Sunday from 10:30 am to 12 pm. Appointments are booked on WhatsApp or by phone at +91 93303 93301." },
  { q: "Is Dr. Anand a registered medical practitioner?", a: "Yes. He is registered with the Delhi Medical Council, registration number 55866. You can check any doctor's registration on the National Medical Commission's Indian Medical Register. His qualifications are MBBS, MS (Orthopaedics) and FACS." },
  { q: "Will he recommend surgery at the first visit?", a: "Not as a rule. Most people with knee or hip pain start with exercises, weight care and medicines, and many stay there. Surgery is discussed when these stop helping and daily life stays limited. You are encouraged to go home, think it over and ask more questions before you decide anything." },
  { q: "Can I see him for a second opinion?", a: "Yes. Bring your X-rays, MRI reports, any surgery advice you have been given and a list of your medicines. He will examine you, go through the images with you and explain whether he agrees with the plan, and why. A second opinion is welcome before any major surgery." },
  { q: "Can patients from outside Gurugram or from abroad consult him?", a: "Yes. Many patients travel from other cities, and he holds a visiting OPD in Tashkent, Uzbekistan. Send your reports on WhatsApp first, so the visit can be planned. If surgery is needed, it takes place at Miracle Apollo Spectra, Gurugram." },
];
