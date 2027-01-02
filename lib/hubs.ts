// Content for the four overview (hub) pages. One template, four data objects.
// Facts: general, true orthopaedic information; practice details from the doctor's own material.

export type HubTreatment = {
  slug: string | null; // null = no page yet
  icon: string;
  group: string;
  title: string;
  line: string;
  forWho: string;
  stay: string;
  tags: string[]; // symptom ids
  size?: "wide" | "tall" | "big";
};
export type Step = { art: string; k: string; title: string; text: string };
export type Condition = { icon: string; t: string; d: string; slug?: string };
export type Row = { k: string; vals: string[] };
export type Hub = {
  id: "all" | "knee" | "hip" | "sports";
  path: string;
  crumb: string;
  metaTitle: string;
  metaDesc: string;
  eyebrow: string;
  h1: string; // *accent*
  intro: string;
  heroArt: "body" | "knee" | "hip" | "sport";
  chips: { b: string; s: string }[];
  symptoms: { id: string; t: string }[];
  treatHead: string;
  treatLede: string;
  treatments: HubTreatment[];
  ladderHead: string;
  ladderLede: string;
  ladder: Step[];
  compareHead: string;
  compareCols: string[];
  compare: Row[];
  condHead: string;
  condLede: string;
  conditions: Condition[];
  faqs: { q: string; a: string }[];
  ctaTopic: string;
};

const T = {
  tkr: { slug: "total-knee-replacement", icon: "knee", group: "Knee", title: "Total knee resurfacing", line: "The worn surfaces of the whole knee are capped with metal and a smooth plastic insert, and the leg is straightened.", forWho: "Arthritis across the knee that limits walking, stairs or sleep", stay: "3 to 4 days in hospital", tags: ["stairs", "night", "bowed", "stiff"] },
  pkr: { slug: "partial-knee-replacement", icon: "knee", group: "Knee", title: "Partial knee replacement", line: "Only the worn side of the knee is resurfaced, keeping healthy bone, cartilage and both cruciate ligaments.", forWho: "Wear limited to the inner or outer side of the knee", stay: "3 to 4 days in hospital", tags: ["stairs", "inner"] },
  nav: { slug: "navigation-knee-replacement", icon: "scan", group: "Knee", title: "Robot/navigation knee replacement", line: "A computer measures the leg's alignment during surgery, to within a degree, to help balance a difficult knee.", forWho: "Badly bowed or knock knees, or a deformity after an old injury", stay: "3 to 4 days in hospital", tags: ["bowed"] },
  rkr: { slug: "revision-knee-replacement", icon: "revision", group: "Redo surgery", title: "Revision knee replacement", line: "An earlier knee replacement that has loosened, worn, become infected or broken around the implant is replaced.", forWho: "Pain, swelling or instability years after a knee replacement", stay: "3 to 4 days in hospital", tags: ["old"] },
  thr: { slug: "total-hip-replacement", icon: "hip", group: "Hip", title: "Total hip replacement", line: "The worn ball and socket of the hip are replaced with a new ball, liner and cup, sized to your anatomy.", forWho: "Hip arthritis or avascular necrosis that limits walking and sleep", stay: "3 to 4 days in hospital", tags: ["groin", "limp", "socks", "night"] },
  phr: { slug: "partial-hip-replacement", icon: "hip", group: "Hip", title: "Partial hip replacement", line: "Only the broken ball of the thigh bone is replaced, usually after a fall in an older adult.", forWho: "A displaced fracture of the neck of the thigh bone", stay: "3 to 4 days in hospital", tags: ["fall"] },
  rhr: { slug: "revision-hip-replacement", icon: "revision", group: "Redo surgery", title: "Revision hip replacement", line: "Loose, worn, dislocating or infected hip implants are replaced, often with special parts that rebuild lost bone.", forWho: "Pain, a new limp or dislocation after a hip replacement", stay: "3 to 4 days in hospital", tags: ["old", "limp"] },
  acl: { slug: "acl-reconstruction", icon: "ligament", group: "Sports", title: "ACL reconstruction", line: "A torn anterior cruciate ligament is rebuilt with a graft through keyhole surgery, so the knee stops giving way.", forWho: "A twisting injury with a pop, swelling and a knee that gives way", stay: "Day care or 1 night", tags: ["pop", "giveway", "twist"] },
  men: { slug: "meniscus-repair", icon: "scope", group: "Sports", title: "Meniscus repair", line: "A torn meniscus, the knee's shock absorber, is stitched where it can heal, or the torn edge is trimmed.", forWho: "Catching, locking or pain on the joint line after a twist", stay: "Day care or 1 night", tags: ["lock", "twist"] },
  art: { slug: "arthroscopy", icon: "scope", group: "Sports", title: "Knee arthroscopy (keyhole surgery)", line: "A camera the width of a pencil looks inside the knee through small cuts, to diagnose and treat many problems.", forWho: "Problems such as loose pieces, locking or cartilage flaps", stay: "Day care", tags: ["lock", "swell"] },
  spm: { slug: "sports-medicine", icon: "sport", group: "Sports", title: "Sports injury care", line: "Diagnosis, rehab planning and return-to-sport advice for runners, gym-goers and weekend players, often without surgery.", forWho: "Sprains, strains, overuse pain and early injuries", stay: "Clinic visits", tags: ["swell", "run", "twist"] },
  sho: { slug: null, icon: "shoulder", group: "Sports", title: "Shoulder injuries", line: "Check-up and care for shoulder dislocation and rotator cuff tears, with keyhole surgery where rehab alone is not enough.", forWho: "A shoulder that slips out, or pain lifting the arm", stay: "Clinic, then day care if needed", tags: ["shoulder"] },
} satisfies Record<string, HubTreatment>;

const faqBook = { q: "How do I book a consultation with Dr. Anand?", a: "Send a message on WhatsApp or call +91 93303 93301. He sees patients at Miracle Apollo Spectra, Gurugram (H Block, Sector 82). Timings are Monday to Saturday, 10 am to 8 pm, and Sunday, 10:30 am to 12 pm. Bring any X-rays, MRI reports and a list of your medicines." };

export const hubs: Record<Hub["id"], Hub> = {
  all: {
    id: "all",
    path: "/treatments/",
    crumb: "Treatments",
    metaTitle: "Knee, Hip and Sports Injury Treatments | Dr. Sumit Anand",
    metaDesc: "All treatments by Dr. Sumit Anand in Gurugram: exercises and medicines first, then knee and hip replacement, redo surgery and keyhole surgery.",
    eyebrow: "Dr. Sumit Anand, Miracle Apollo Spectra",
    h1: "Knee, hip and sports injury *treatments* in Gurugram",
    intro: "Dr. Sumit Anand treats knee, hip and sports injuries, from the first twinge to a redo of an old joint replacement. Most people start with exercises and medicines, and many never need more. When surgery helps, it is planned on your own X-rays and done at Miracle Apollo Spectra, Gurugram.",
    heroArt: "body",
    chips: [{ b: "11", s: "treatments explained" }, { b: "4", s: "areas: knee, hip, redo, sports" }, { b: "1", s: "surgeon from first visit to follow-up" }],
    symptoms: [
      { id: "stairs", t: "Knee pain on stairs" }, { id: "night", t: "Pain at night" }, { id: "bowed", t: "Bowed knees" },
      { id: "groin", t: "Groin or hip pain" }, { id: "limp", t: "A new limp" }, { id: "fall", t: "A fall in an older adult" },
      { id: "pop", t: "Felt a pop" }, { id: "lock", t: "Knee locks or catches" }, { id: "old", t: "Old replacement hurts" }, { id: "shoulder", t: "Shoulder slips out" },
    ],
    treatHead: "Find the *treatment*.",
    treatLede: "Tap what you feel, and the treatments that most often help it light up. Each card leads to a full page written in plain words.",
    treatments: [{ ...T.tkr, size: "big" }, T.pkr, T.nav, T.thr, T.phr, { ...T.rkr }, T.rhr, { ...T.acl, size: "tall" }, T.men, T.art, T.spm, T.sho],
    ladderHead: "How every plan is *built*.",
    ladderLede: "Whatever the joint, the order is the same. You move to the next step only when the one before stops keeping you active.",
    ladder: [
      { art: "talk", k: "Step 1", title: "Listen and look", text: "Every plan starts with your story: where it hurts, since when, and what you can no longer do. Then a careful examination and the right X-ray, usually a standing one, because joints carry weight. An MRI is asked for only when its answer would change the plan." },
      { art: "move", k: "Step 2", title: "Move and strengthen", text: "Strong thigh, hip and core muscles take load off a painful joint. A physiotherapy plan, a weight goal where it helps, and small changes at home and work come first. This is the first treatment for most knee and hip pain, and for many sports injuries." },
      { art: "meds", k: "Step 3", title: "Settle the pain", text: "Short courses of pain relievers, and sometimes an injection into the joint, calm a flare so you can keep exercising. They ease symptoms. They do not regrow cartilage or heal a torn ligament, so they support the plan rather than replace it." },
      { art: "scope", k: "Step 4", title: "Keyhole surgery", text: "Something inside the joint may be torn or loose, such as a meniscus, a ligament or a flap of cartilage. Arthroscopy (keyhole surgery) can repair or rebuild it through small cuts. Most of these are day care or one-night procedures." },
      { art: "implant", k: "Step 5", title: "Joint replacement", text: "When cartilage is worn through and daily life stays limited despite everything above, a partial or total replacement resurfaces the joint. Most people walk with support within a few hours to a day. They manage stairs from about day two and go home in three to four days." },
    ],
    compareHead: "The options, *side by side*.",
    compareCols: ["Exercises and medicines", "Keyhole surgery", "Partial replacement", "Total replacement"],
    compare: [
      { k: "Usually for", vals: ["Early arthritis, sprains, overuse pain", "Torn ligament or meniscus, locking", "Wear on one side of the knee", "Wear across the knee or hip"] },
      { k: "Hospital stay", vals: ["None", "Day care or 1 night", "3 to 4 days", "3 to 4 days"] },
      { k: "Walking", vals: ["Straight away", "Same or next day, with support", "Next day, with support", "Next day, with support"] },
      { k: "Back to daily life", vals: ["Weeks to months of steady work", "2 to 6 weeks for most", "About 4 to 6 weeks", "About 6 weeks to 3 months"] },
    ],
    condHead: "The problems he sees *most*.",
    condLede: "These five account for most visits. Each has a clear set of signs, and a clear first step.",
    conditions: [
      { icon: "knee", t: "Knee osteoarthritis", d: "Cartilage wears thin, usually on the inner side first. Pain on stairs and after sitting, stiffness in the morning, and slowly bowing legs are the usual signs." },
      { icon: "hip", t: "Hip arthritis and avascular necrosis", d: "Pain in the groin or front of the thigh, difficulty putting on socks, and a limp. In avascular necrosis, the blood supply to the ball of the hip fails, often in younger adults." },
      { icon: "ligament", t: "Ligament tears", d: "A twist with a pop, quick swelling, and a knee that gives way on turning usually point to an ACL tear. Many happen in football, badminton and on stairs." },
      { icon: "scope", t: "Meniscus tears", d: "Pain on the inner or outer joint line, catching, and sometimes a knee that locks and will not straighten. Some tears heal with rest. Some need stitching or trimming." },
      { icon: "revision", t: "A replacement that hurts", d: "Pain, swelling, a new limp or a feeling of looseness years after a knee or hip replacement needs checking. Infection, wear and loosening are all treatable." },
    ],
    faqs: [
      { q: "Which doctor should I see for knee or hip pain?", a: "See an orthopaedic surgeon who specialises in joints. This is the right first stop for lasting knee or hip pain, a sports injury, or a problem with an old joint replacement. Dr. Anand will examine you, review your X-rays, and start with the simplest step that is likely to help." },
      { q: "Will I be advised surgery at the first visit?", a: "Not as a rule. Most people start with exercises, weight care and medicines. Surgery is discussed when these stop helping and daily life stays limited. An injury, such as a locked knee, may need it sooner. You are welcome to go home and think it over." },
      { q: "Do I need an MRI before my visit?", a: "Usually not. A standing X-ray answers most questions about arthritis. An MRI helps with ligament, meniscus and early hip problems, and he will tell you if it is needed. If you already have one, bring the scan and the report." },
      { q: "Does health insurance cover these treatments?", a: "Most insurance plans cover joint replacement and arthroscopy when they are medically advised, subject to your policy's waiting periods and limits. The hospital's insurance desk helps with cashless approval. Bring your policy details to your visit." },
      { q: "Can I get a second opinion on surgery advised elsewhere?", a: "Yes. Bring your X-rays, MRI, any surgery advice and a list of your medicines. He will examine you, go through the images with you, and explain whether he agrees with the plan and why." },
      faqBook,
    ],
    ctaTopic: "my knee or hip",
  },

  knee: {
    id: "knee",
    path: "/knee/",
    crumb: "Knee care",
    metaTitle: "Knee Pain and Knee Replacement, Gurugram | Dr. Sumit Anand",
    metaDesc: "Knee pain treatment in Gurugram by Dr. Sumit Anand: exercises first, keyhole surgery for ligament and meniscus tears, and knee replacement when needed.",
    eyebrow: "Dr. Sumit Anand, Miracle Apollo Spectra",
    h1: "Knee pain treatment and knee *replacement* in Gurugram",
    intro: "The knee is the joint Dr. Sumit Anand treats most. Your knee may hurt on stairs, give way or lock, or your legs may have slowly bowed. Each of these has a clear cause and a clear first step. Most people start with exercises and medicines. Some need keyhole surgery or a partial or total knee replacement.",
    heroArt: "knee",
    chips: [{ b: "7", s: "knee treatments" }, { b: "Day 1", s: "walking after replacement" }, { b: "3 to 4", s: "days in hospital" }],
    symptoms: [
      { id: "stairs", t: "Pain on stairs" }, { id: "night", t: "Pain at night" }, { id: "bowed", t: "Knees bowing" }, { id: "stiff", t: "Stiff knee" },
      { id: "inner", t: "Pain on the inner side" }, { id: "pop", t: "Felt a pop" }, { id: "giveway", t: "Gives way" }, { id: "lock", t: "Locks or catches" }, { id: "old", t: "Old replacement hurts" },
    ],
    treatHead: "Seven ways to treat a *knee*.",
    treatLede: "Tap what you feel. The treatments that most often help it light up, and each card opens a full page.",
    treatments: [{ ...T.tkr, size: "big" }, T.pkr, { ...T.nav, size: "wide" }, T.acl, T.men, T.art, { ...T.rkr, size: "wide" }],
    ladderHead: "The knee ladder, *one step* at a time.",
    ladderLede: "You climb only as high as your knee needs. Scroll through the steps. The drawing follows you.",
    ladder: [
      { art: "talk", k: "Step 1", title: "Find the real cause", text: "Knee pain can come from worn cartilage, a torn meniscus, a stretched ligament, the kneecap, or even the hip or back. He checks how you walk, how far the knee bends and straightens, and how firm the ligaments are. He then reads a standing X-ray with you." },
      { art: "move", k: "Step 2", title: "Strengthen the thigh", text: "The quadriceps, the big muscle at the front of the thigh, is the knee's main support. Straight-leg raises, mini squats and cycling, done most days, reduce pain for many people with early arthritis. Losing a few kilograms, where needed, lowers the load on the knee with every step." },
      { art: "meds", k: "Step 3", title: "Calm the flare", text: "Some things help you keep moving: pain relievers for short periods, a knee brace for some, and an injection when the knee flares. They are tools to support exercise, not a fix for worn cartilage." },
      { art: "scope", k: "Step 4", title: "Keyhole repair", text: "Arthroscopy (keyhole surgery) repairs or rebuilds the damage through small cuts. It is for a torn meniscus that catches or locks, a torn ACL in an active person, or a loose piece of cartilage. Keyhole surgery does not help ordinary arthritis, so it is used only for these problems." },
      { art: "implant", k: "Step 5", title: "Partial or total replacement", text: "When the cartilage is worn through, a partial replacement resurfaces one side and a total replacement resurfaces the whole knee. Standing X-rays decide which. Muscle-sparing access and early walking help most people home in three to four days." },
    ],
    compareHead: "Knee options, *side by side*.",
    compareCols: ["Exercises and injections", "Arthroscopy", "Partial replacement", "Total replacement"],
    compare: [
      { k: "Usually for", vals: ["Early to moderate arthritis", "Meniscus or ACL tears, locking", "Wear on one side only", "Wear across the knee"] },
      { k: "Hospital stay", vals: ["None", "Day care or 1 night", "3 to 4 days", "3 to 4 days"] },
      { k: "Walking", vals: ["Straight away", "Same day, with support", "Next day, with support", "Next day, with support"] },
      { k: "Back to daily life", vals: ["Gradual, over months", "2 to 6 weeks", "About 4 to 6 weeks", "About 6 weeks to 3 months"] },
    ],
    condHead: "What goes wrong in a *knee*.",
    condLede: "Most knee pain comes from one of these. Knowing which one guides every step that follows.",
    conditions: [
      { icon: "knee", t: "Osteoarthritis", d: "The smooth cartilage wears thin, usually on the inner side first. Pain on stairs, stiffness after sitting, swelling after a long day and slowly bowing legs are typical. It is the most common reason for a knee replacement." },
      { icon: "ligament", t: "ACL tear", d: "A twist on a planted foot, a pop, swelling within hours, and later a knee that gives way when you turn. Active people who play pivoting sports usually do better with reconstruction." },
      { icon: "scope", t: "Meniscus tear", d: "Pain on the joint line, clicking or catching, and sometimes a knee that locks bent. In younger knees, many tears can be stitched. In older knees, a tear is often part of arthritis." },
      { icon: "route", t: "Kneecap pain", d: "Aching around or behind the kneecap, worse on stairs, squatting and long sitting. It is common in runners and teenagers, and usually improves with hip and thigh strengthening." },
      { icon: "revision", t: "A painful knee replacement", d: "A replaced knee that becomes painful, swollen, stiff or unstable, months or years later, needs checking for infection, loosening or wear. Revision surgery replaces the failed parts." },
    ],
    faqs: [
      { q: "When is knee pain serious enough to see a doctor?", a: "See a doctor if the knee swells after an injury, gives way, locks, or cannot take weight. Also see a doctor if pain lasts more than a few weeks, wakes you at night, or keeps you from walking, stairs or work. A red, hot, swollen knee with fever needs to be seen the same day." },
      { q: "Can knee arthritis be treated without surgery?", a: "Often, yes, especially in the early stages. Thigh strengthening, weight care, activity changes, pain relievers and sometimes injections help many people for years. Surgery is considered when the knee keeps limiting daily life despite these steps." },
      { q: "What is the difference between partial and total knee replacement?", a: "A partial knee replacement resurfaces only the worn side of the knee. It keeps both cruciate ligaments, so recovery is often quicker. A total replacement resurfaces the whole joint. Standing X-rays and the examination decide which suits your knee." },
      { q: "Does every ACL tear need surgery?", a: "No. Reconstruction is usually advised if you play sports with sudden turns, if your knee keeps giving way, or if you have a meniscus tear as well. Less active people with a stable knee may do well with structured rehabilitation alone." },
      { q: "How long does a knee replacement last?", a: "Many modern knee replacements are still working well 15 to 20 years after surgery. How long one lasts depends on weight, activity, bone quality and alignment. If a part wears or loosens, it can usually be replaced." },
      faqBook,
    ],
    ctaTopic: "my knee",
  },

  hip: {
    id: "hip",
    path: "/hip/",
    crumb: "Hip care",
    metaTitle: "Hip Pain and Hip Replacement, Gurugram | Dr. Sumit Anand",
    metaDesc: "Hip pain treatment in Gurugram by Dr. Sumit Anand: exercises first, then total hip replacement with the direct anterior approach, partial or redo surgery.",
    eyebrow: "Dr. Sumit Anand, Miracle Apollo Spectra",
    h1: "Hip pain treatment and hip *replacement* in Gurugram",
    intro: "Hip pain often shows up in the groin, the front of the thigh, or even the knee, so it is easy to miss. Dr. Sumit Anand treats hip arthritis, avascular necrosis, hip fractures and problems with earlier hip replacements. Many people start with exercises and medicines. When the joint is worn or broken, a hip replacement restores walking.",
    heroArt: "hip",
    chips: [{ b: "From the front", s: "direct anterior approach" }, { b: "Day 1", s: "walking after replacement" }, { b: "1 to 1.5", s: "hours in theatre for most" }],
    symptoms: [
      { id: "groin", t: "Groin pain" }, { id: "limp", t: "A limp" }, { id: "socks", t: "Hard to put on socks" }, { id: "night", t: "Pain at night" },
      { id: "fall", t: "A fall, cannot stand" }, { id: "old", t: "Old replacement hurts" },
    ],
    treatHead: "Three ways to fix a *hip*.",
    treatLede: "Tap what you feel. The operation that most often helps lights up. Non-surgical care comes first, and is explained just below.",
    treatments: [{ ...T.thr, size: "big" }, { ...T.phr, size: "wide" }, { ...T.rhr, size: "wide" }],
    ladderHead: "The hip ladder, *one step* at a time.",
    ladderLede: "Hips follow the same order as knees, with one difference: a broken hip in an older adult goes straight to surgery.",
    ladder: [
      { art: "talk", k: "Step 1", title: "Be sure it is the hip", text: "Pain in the buttock is often from the back. Pain in the groin or front of the thigh is usually from the hip. He checks how the hip moves, how you walk and whether the legs are the same length. He also reads an X-ray of the pelvis. An MRI helps find avascular necrosis early." },
      { art: "move", k: "Step 2", title: "Strengthen and protect", text: "Strong buttock and thigh muscles steady the hip and ease pain in early arthritis. Swimming, cycling and walking on level ground help. A walking stick in the opposite hand takes real load off a painful hip." },
      { art: "meds", k: "Step 3", title: "Calm the pain", text: "Short courses of pain relievers, and sometimes an injection guided into the joint, help you stay active during a flare. In early avascular necrosis, medicines and a joint-saving procedure may be discussed." },
      { art: "implant", k: "Step 4", title: "Hip replacement", text: "When the ball and socket are worn or collapsed, a total hip replacement gives a new ball, liner and cup. Where it suits the hip, Dr. Anand uses the direct anterior approach, from the front and between the muscles. Most people walk with a walker within a few hours to a day and try stairs from about day two. They go home in three to four days and walk without support by about six weeks." },
      { art: "revision", k: "Step 5", title: "When an old hip fails", text: "A hip replacement that loosens, wears, dislocates or becomes infected can be redone. Revision surgery removes the failed parts and rebuilds lost bone, using the training he did at Schulthess Klinik in Zurich." },
    ],
    compareHead: "Hip operations, *side by side*.",
    compareCols: ["Exercises and medicines", "Total hip replacement", "Partial hip replacement", "Revision hip replacement"],
    compare: [
      { k: "Usually for", vals: ["Early arthritis, muscle strain", "Arthritis or avascular necrosis", "A broken hip in an older adult", "A failed earlier hip replacement"] },
      { k: "What is replaced", vals: ["Nothing", "Ball and socket", "Ball only", "The failed parts, and lost bone"] },
      { k: "Hospital stay", vals: ["None", "3 to 4 days", "3 to 4 days", "3 to 4 days"] },
      { k: "Walking without support", vals: ["Straight away", "About 6 weeks", "Varies with fitness before the fall", "About 6 to 12 weeks"] },
    ],
    condHead: "What goes wrong in a *hip*.",
    condLede: "Five problems account for most hip visits. The signs overlap, which is why the X-ray matters.",
    conditions: [
      { icon: "hip", t: "Hip osteoarthritis", d: "The cartilage of the ball and socket wears away. Groin pain on walking, stiffness, difficulty with socks and shoes, and a limp are typical. It often starts after 50, or earlier after a childhood hip problem." },
      { icon: "blood", t: "Avascular necrosis", d: "The blood supply to the ball of the hip fails and the bone slowly collapses. It is linked to steroid medicines and heavy alcohol use, and often affects people in their 30s and 40s. Early MRI diagnosis matters." },
      { icon: "bone", t: "Hip fracture", d: "A fall onto the side in an older adult can break the neck of the thigh bone. The leg looks shorter and turned out, and standing is not possible. Surgery within a day or two gives the strongest chance of walking again." },
      { icon: "revision", t: "Problems after hip replacement", d: "Years after surgery, you may notice new pain, a clunk, a limp, or the hip slipping out of place. This can mean loosening, wear, infection or an unstable hip. Each can be treated, often with revision surgery." },
      { icon: "route", t: "Pain on the outer hip", d: "This is an ache over the bony point on the side of the hip. It is worse when you lie on that side or climb stairs. It often comes from irritated tendons rather than the joint itself. Stretching, strengthening and a short course of medicines settle most cases without surgery." },
    ],
    faqs: [
      { q: "How do I know if my pain is coming from the hip or the back?", a: "Hip pain is usually felt in the groin or front of the thigh, and gets worse with walking and putting on socks. Back pain more often spreads to the buttock and down the back of the leg, sometimes with tingling. An examination and an X-ray usually tell them apart." },
      { q: "How long does a hip replacement last?", a: "Many modern hip replacements are still working well 15 to 20 years or more after surgery. Wear of the liner and loosening are the main reasons for a redo. Both can usually be treated with revision surgery." },
      { q: "Does Dr. Anand offer hip replacement from the front?", a: "Yes. He performs the direct anterior approach himself. The cut is at the front of the thigh, and the hip is reached between two muscles. This often makes the first weeks easier. It takes longer and can leave a numb patch on the outer thigh. Whether it suits you depends on your bone, body shape and any earlier hip surgery." },
      { q: "Are there restrictions after a hip replacement?", a: "For the first six weeks, avoid deep bending, crossing your legs and low seats. This protects the healing hip, and the team teaches you how. Most of these ease as the muscles strengthen. Your physiotherapist shows you safe ways to sit, dress and use the toilet." },
      { q: "Is avascular necrosis always treated with replacement?", a: "No. In the early stage, before the ball collapses, medicines and a joint-saving procedure may slow the damage. Once the ball has collapsed and the hip is painful, a total hip replacement gives reliable relief. An early MRI helps decide." },
      { q: "My elderly parent has fallen and cannot stand. What should we do?", a: "Keep them still and comfortable and get them to hospital the same day, or call 108 or 112. A hip fracture is likely if the leg looks shorter and turned out. Surgery within a day or two lowers the risk of complications." },
      { q: "When can I drive and travel after a hip replacement?", a: "Most people drive an automatic car again at around four to six weeks. First you must sit comfortably and move the leg quickly and safely. Short car trips as a passenger are fine sooner, with breaks to walk. For flights, ask about the timing at your day-15 review." },
      faqBook,
    ],
    ctaTopic: "my hip",
  },

  sports: {
    id: "sports",
    path: "/sports-injuries/",
    crumb: "Sports injuries",
    metaTitle: "Sports Injury and Keyhole Surgery | Dr. Sumit Anand",
    metaDesc: "Sports injury care in Gurugram by Dr. Sumit Anand: ACL and meniscus tears, twisting injuries, rehab first and keyhole surgery when it is needed.",
    eyebrow: "Dr. Sumit Anand, Miracle Apollo Spectra",
    h1: "Sports injury care and *keyhole surgery* in Gurugram",
    intro: "Twisting a knee in football, landing badly in badminton, or a knee that keeps swelling after runs are among the most common reasons active people see Dr. Sumit Anand. Many injuries settle with the right rehab. When a ligament or meniscus is torn, keyhole surgery repairs it, and a staged plan gets you back to sport safely.",
    heroArt: "sport",
    chips: [{ b: "4", s: "sports treatments explained" }, { b: "Day care", s: "for most keyhole surgery" }, { b: "9 to 12", s: "months to sport after ACL surgery" }],
    symptoms: [
      { id: "pop", t: "Felt a pop" }, { id: "giveway", t: "Knee gives way" }, { id: "twist", t: "Twisted the knee" }, { id: "lock", t: "Locks or catches" },
      { id: "swell", t: "Swells after sport" }, { id: "run", t: "Pain when running" }, { id: "shoulder", t: "Shoulder slips out" },
    ],
    treatHead: "Treatments for active *people*.",
    treatLede: "Tap what happened. The treatments that most often help light up, and each card opens a full page.",
    treatments: [{ ...T.acl, size: "big" }, T.men, T.art, T.spm, T.sho],
    ladderHead: "From injury to the *field*.",
    ladderLede: "Return to sport is a series of checkpoints, not a date on a calendar. Scroll through them.",
    ladder: [
      { art: "talk", k: "First days", title: "Protect and assess", text: "Rest, ice, a compression bandage and keeping the leg raised calm the first swelling. He examines the ligaments and meniscus once the swelling allows, and an MRI shows exactly what is torn. A knee that is locked and will not straighten needs to be seen early." },
      { art: "move", k: "Weeks 1 to 6", title: "Prehab", text: "Before any surgery, getting the knee straight, the swelling down and the thigh muscle working leads to a better result. Many partial tears and sprains recover fully with this phase alone." },
      { art: "scope", k: "If needed", title: "Keyhole surgery", text: "An ACL is rebuilt with a graft, usually from your own hamstring tendons. A torn meniscus is stitched where it can heal. Both are done through small cuts, often as day care or with one night in hospital." },
      { art: "rehab", k: "Months 1 to 6", title: "Rehab in stages", text: "Walking without crutches, then cycling and strength work, then straight-line running at around three to four months. Each stage starts only when the knee passes the checks for the one before." },
      { art: "return", k: "Months 9 to 12", title: "Back to sport", text: "Cutting, jumping and contact sport return after ACL surgery once strength and hop tests are close to the other leg. This is usually at 9 to 12 months. Going back too early is the biggest risk for a second injury." },
    ],
    compareHead: "Sports options, *side by side*.",
    compareCols: ["Rehab only", "Meniscus repair", "Arthroscopy (trim or clean)", "ACL reconstruction"],
    compare: [
      { k: "Usually for", vals: ["Sprains, partial tears, overuse", "Tears in the healing zone", "Flaps, loose bodies, locking", "Complete ACL tear, unstable knee"] },
      { k: "Hospital stay", vals: ["None", "Day care or 1 night", "Day care", "Day care or 1 night"] },
      { k: "Crutches", vals: ["Rarely", "About 4 to 6 weeks", "A few days", "About 2 to 4 weeks"] },
      { k: "Back to sport", vals: ["Weeks to a few months", "About 4 to 6 months", "About 4 to 8 weeks", "About 9 to 12 months"] },
    ],
    condHead: "Common injuries he *treats*.",
    condLede: "Each has a typical story. Recognising it early shortens the road back.",
    conditions: [
      { icon: "ligament", t: "ACL tear", d: "A twist on a planted foot, a pop, swelling within hours and a knee that later gives way on turning. It is common in football, basketball, badminton and skiing." },
      { icon: "scope", t: "Meniscus tear", d: "A twist while squatting or turning, followed by joint-line pain, clicking, catching or locking. Tears near the outer edge, which has a blood supply, can often be stitched." },
      { icon: "hand", t: "Collateral ligament sprain", d: "A blow to the side of the knee stretches the ligament on the inner or outer side. Most heal with a brace and rehab in six to eight weeks, without surgery." },
      { icon: "sport", t: "Runner's knee and overuse pain", d: "Aching around the kneecap or the outer knee that builds with mileage. Training changes, hip and thigh strengthening and footwear advice usually fix it." },
      { icon: "shoulder", t: "Shoulder dislocation", d: "A fall or a block in contact sport pushes the ball out of the socket. A first dislocation in a young athlete often comes back, so a plan to keep the shoulder in place is discussed." },
    ],
    faqs: [
      { q: "I twisted my knee and heard a pop. What should I do?", a: "Stop playing, rest the knee, apply ice wrapped in cloth, use a compression bandage and keep the leg raised. A pop with swelling within a few hours often means a ligament tear. Get the knee examined within a week or two, sooner if it is locked." },
      { q: "Can I play sport without an ACL?", a: "Some people do well in straight-line activities after rehab alone. In sports with sudden turns or jumps, a knee without an ACL tends to give way. Each time, it can damage the meniscus and cartilage. That is why reconstruction is usually advised for active people." },
      { q: "How long after ACL surgery can I return to sport?", a: "Most people jog at around three to four months. They return to cutting and contact sport at 9 to 12 months, once strength and hop tests are close to the other leg. Returning earlier raises the risk of tearing the graft or the other knee." },
      { q: "Is keyhole surgery painful?", a: "Pain after arthroscopy is usually modest, because the cuts are small. A nerve block and tablets keep it under control. Most people walk the same or next day, with crutches for a time depending on what was repaired." },
      { q: "Do I need an MRI for a sports injury?", a: "An MRI is very good at showing ligament and meniscus tears. It is usually advised when the examination suggests one, or when the knee is not settling. It works well once the first swelling has eased." },
      { q: "Should I wear a knee brace while I play?", a: "A brace can help in the short term after a collateral ligament sprain, and some athletes like a sleeve for comfort. A brace does not replace a torn ACL or strong muscles, though. Rehab that builds the thigh, hip and balance does more to protect the knee than any brace." },
      faqBook,
    ],
    ctaTopic: "a sports injury",
  },
};

export const hubLinks = [
  { id: "knee", path: "/knee/", t: "Knee care", d: "Arthritis, ligaments, meniscus and knee replacement.", icon: "knee" },
  { id: "hip", path: "/hip/", t: "Hip care", d: "Hip arthritis, avascular necrosis, fractures and replacement.", icon: "hip" },
  { id: "sports", path: "/sports-injuries/", t: "Sports injuries", d: "ACL, meniscus and keyhole surgery, and getting back to sport.", icon: "sport" },
  { id: "all", path: "/treatments/", t: "All treatments", d: "Every treatment, side by side, in the order they are tried.", icon: "route" },
];
