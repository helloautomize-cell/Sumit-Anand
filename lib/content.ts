export type Service = {
  slug: string;
  group: "Knee" | "Hip" | "Revision" | "Sports";
  title: string;
  line: string;
  often: string[];
  path: [string, string, string];
};

export const services: Service[] = [
  {
    slug: "total-knee-replacement",
    group: "Knee",
    title: "Total knee resurfacing",
    line: "Dr. Anand's minimally invasive knee replacement. Only thin layers of worn surface are replaced. The posterior cruciate ligament is kept, and a high-flex implant lets the knee bend deeply.",
    often: ["Knee arthritis", "Bow legs", "Pain on stairs", "Night pain"],
    path: ["Standing X-rays, fitness check", "1.5 to 2 hours, spinal anaesthesia", "Walking within a few hours to a day"],
  },
  {
    slug: "partial-knee-replacement",
    group: "Knee",
    title: "Partial knee replacement",
    line: "When arthritis is limited to one side of the knee, only that part is resurfaced. Healthy bone and the cruciate ligaments stay your own.",
    often: ["Inner knee pain", "One-sided arthritis", "Active older adults"],
    path: ["X-rays to confirm one compartment", "A smaller cut, less bone removed", "Often a quicker early recovery"],
  },
  {
    slug: "navigation-knee-replacement",
    group: "Knee",
    title: "Robot/navigation knee replacement",
    line: "A navigation system measures the leg's alignment during surgery. The surgeon can check and adjust each cut and the ligament balance as he goes.",
    often: ["Marked deformity", "Previous fracture near the knee", "Alignment planning"],
    path: ["Long-leg alignment planning", "Live measurements in theatre", "Same recovery path as a total knee"],
  },
  {
    slug: "total-hip-replacement",
    group: "Hip",
    title: "Total hip replacement",
    line: "The worn ball and socket are replaced with a new ball, liner and cup. The parts are sized and angled to fit your own hip and leg length.",
    often: ["Hip arthritis", "Avascular necrosis", "Groin pain on walking"],
    path: ["X-rays and leg length check", "About 1 to 1.5 hours", "Walking within a few hours to a day"],
  },
  {
    slug: "partial-hip-replacement",
    group: "Hip",
    title: "Partial hip replacement",
    line: "Only the ball of the hip is replaced, most often after a fracture of the femoral neck in older adults.",
    often: ["Hip fracture after a fall", "Older adults"],
    path: ["Urgent check-up after a fall", "Surgery planned with the physician", "Early standing to prevent complications"],
  },
  {
    slug: "revision-joint-replacement",
    group: "Revision",
    title: "Revision knee and hip replacement",
    line: "Redo surgery when an earlier replacement has loosened, worn out, become infected or broken around the implant. It needs careful planning and specialised training.",
    often: ["Pain years after a replacement", "Loosening", "Instability", "Infection"],
    path: ["Tests to find the cause", "Planned with special implants", "A longer, guided rehab"],
  },
  {
    slug: "acl-reconstruction",
    group: "Sports",
    title: "ACL reconstruction",
    line: "The torn anterior cruciate ligament (ACL) is rebuilt with a graft through keyhole surgery. It is for a knee that keeps giving way, or for return to sports with sudden turns.",
    often: ["Knee gave way in sport", "Swelling after a twist", "Instability"],
    path: ["Examination and MRI", "Arthroscopic graft reconstruction", "Staged rehab back to sport"],
  },
  {
    slug: "meniscus-repair",
    group: "Sports",
    title: "Meniscus repair",
    line: "Torn pieces of the knee's shock absorber are stitched back where the tear and its blood supply allow. The cushion can then heal and protect the joint.",
    often: ["Locking or catching", "Pain on twisting", "Swelling after squatting"],
    path: ["MRI to map the tear", "Keyhole stitching or trimming", "Protected bending for a few weeks"],
  },
  {
    slug: "arthroscopy",
    group: "Sports",
    title: "Arthroscopy (keyhole surgery)",
    line: "A thin camera and fine instruments through small cuts to look inside a knee or shoulder and treat what is found.",
    often: ["Ligament tears", "Cartilage injuries", "Shoulder dislocation"],
    path: ["Clear reason found first", "Small cuts, day care or one night", "Physiotherapy from the next day"],
  },
  {
    slug: "sports-medicine",
    group: "Sports",
    title: "Sports injury care",
    line: "Diagnosis, rehab planning and return-to-sport advice for runners, gym-goers and weekend players, with surgery only when the injury needs it.",
    often: ["Running knee pain", "Sprains", "Gym injuries"],
    path: ["Find the exact injury", "Rehab plan with goals", "Back to sport in stages"],
  },
];

export type Concern = { id: string; part: "knee" | "hip" | "shoulder" | "any"; short: string; label: string; area: string; title: string; text: string; checks: string[]; services: string[] };
export const concerns: Concern[] = [
  {
    id: "stairs",
    part: "knee",
    short: "Pain on stairs",
    checks: ["Standing X-rays of both knees", "How far the knee bends and straightens", "Your walking pattern"],
    label: "my knee hurts on the stairs and when I stand up",
    area: "Knee arthritis",
    title: "This pattern is often linked to wear in the knee.",
    text: "Dr. Anand examines the knee and reads standing X-rays to see how much cartilage is left and where. Many people start with exercises, weight care and medicines. Replacement is discussed only when these stop helping.",
    services: ["total-knee-replacement", "partial-knee-replacement"],
  },
  {
    id: "gaveway",
    part: "knee",
    short: "Knee gave way",
    checks: ["Ligament tests by hand (Lachman test)", "MRI if a tear is likely", "Swelling and range of movement"],
    label: "my knee gave way while playing sport",
    area: "Ligament injury",
    title: "A knee that gives way often points to a ligament, such as the ACL.",
    text: "He tests the knee's stability by hand and confirms the injury on MRI. Not every ACL tear needs surgery. Your age, your sport and whether the knee keeps giving way decide the plan.",
    services: ["acl-reconstruction", "arthroscopy"],
  },
  {
    id: "locks",
    part: "knee",
    short: "Locks or catches",
    checks: ["Joint-line tenderness", "McMurray test for the meniscus", "MRI to map the tear"],
    label: "my knee locks or catches when I bend it",
    area: "Meniscus",
    title: "Locking and catching are typical of a meniscus tear.",
    text: "An examination and an MRI show the type and place of the tear. Some tears settle with physiotherapy. Others are stitched or trimmed through keyhole surgery.",
    services: ["meniscus-repair", "arthroscopy"],
  },
  {
    id: "hip",
    part: "hip",
    short: "Hip pain walking",
    checks: ["Hip rotation and groin pain", "X-ray of the pelvis", "Leg length"],
    label: "my hip hurts when I walk or put on my socks",
    area: "Hip",
    title: "Groin or hip pain with stiffness can come from the hip joint itself.",
    text: "He checks how the hip moves and reads an X-ray of the pelvis. Arthritis and avascular necrosis are common causes. Treatment ranges from exercises and medicines to hip replacement.",
    services: ["total-hip-replacement", "partial-hip-replacement"],
  },
  {
    id: "shoulder",
    part: "shoulder",
    short: "Shoulder slips or aches",
    checks: ["Shoulder stability tests", "Strength of the rotator cuff", "MRI if a tear is likely"],
    label: "my shoulder slips out or hurts when I lift my arm",
    area: "Shoulder",
    title: "A shoulder that slips or aches overhead often points to the labrum or the rotator cuff.",
    text: "He examines the shoulder's movement, strength and stability, and orders an MRI when a tear is likely. Many shoulders improve with physiotherapy. Repeated dislocation or a large tear may need keyhole surgery.",
    services: ["arthroscopy", "sports-medicine"],
  },
  {
    id: "revision",
    part: "any",
    short: "Old replacement hurts",
    checks: ["Old operation notes and X-rays", "Blood tests for infection", "Implant position and wear"],
    label: "my old knee or hip replacement hurts again",
    area: "Revision",
    title: "Pain years after a replacement needs a careful search for the cause.",
    text: "Loosening, wear, infection and instability each need a different answer. Bring your old operation notes and X-rays. The plan starts with finding out exactly what has changed.",
    services: ["revision-joint-replacement"],
  },
  {
    id: "sport",
    part: "knee",
    short: "Swollen after a twist",
    checks: ["When and how it happened", "Swelling and stability", "Whether imaging is needed"],
    label: "I twisted something at the gym and it's swollen",
    area: "Sports injury",
    title: "Swelling after a twist deserves a proper look.",
    text: "Rest, ice and support help in the first days. If the swelling, pain or wobbliness stays, he examines the joint and decides whether imaging is needed.",
    services: ["sports-medicine", "acl-reconstruction"],
  },
  {
    id: "second",
    part: "any",
    short: "Second opinion",
    checks: ["Your reports and the advice given", "A fresh examination", "What happens if you wait"],
    label: "I've been advised surgery and want a second opinion",
    area: "Second opinion",
    title: "A second opinion is a normal part of a big decision.",
    text: "Bring your reports, X-rays and the advice you were given. He will tell you what he sees, what the options are, and what happens if you wait.",
    services: ["total-knee-replacement", "total-hip-replacement"],
  },
];

export type Chapter = {
  id: string;
  tab: string;
  word: string;
  eyebrow: string;
  h: [string, string, string];
  text: string;
  chips: string[];
  view: "knee" | "leg" | "hip";
  pills: { t: string; x: number; y: number }[];
};

export const chapters: Chapter[] = [
  {
    id: "cartilage",
    tab: "Cartilage",
    word: "cushion",
    eyebrow: "Inside your knee · Cartilage",
    h: ["When the ", "cushion", " wears thin."],
    text: "The ends of your thigh bone and shin bone are covered with smooth cartilage, a few millimetres thick. In osteoarthritis it slowly wears away, the bones begin to rub, and the knee becomes painful and stiff. This is the most common reason for a knee replacement.",
    chips: ["total-knee-replacement", "partial-knee-replacement"],
    view: "knee",
    pills: [
      { t: "Thigh bone (femur)", x: 70, y: 14 },
      { t: "Cartilage, worn on the inner side", x: 6, y: 57 },
      { t: "Shin bone (tibia)", x: 66, y: 86 },
    ],
  },
  {
    id: "compartment",
    tab: "One side",
    word: "partial",
    eyebrow: "Inside your knee · Compartments",
    h: ["Sometimes only ", "one side", " is worn."],
    text: "The knee has three parts, or compartments. Sometimes arthritis stays in one of them, usually the inner side. A partial knee replacement then resurfaces only that part. The rest of your own knee stays, including both cruciate ligaments.",
    chips: ["partial-knee-replacement"],
    view: "knee",
    pills: [
      { t: "Inner compartment", x: 4, y: 64 },
      { t: "Outer compartment, healthy", x: 62, y: 64 },
    ],
  },
  {
    id: "acl",
    tab: "Ligaments",
    word: "stable",
    eyebrow: "Inside your knee · The ACL",
    h: ["When the knee ", "gives way", "."],
    text: "The anterior cruciate ligament (ACL) runs through the middle of the knee and stops the shin bone sliding forward. It often tears in a sudden twist or an awkward landing. A knee that keeps giving way can be rebuilt with a graft through keyhole surgery.",
    chips: ["acl-reconstruction", "arthroscopy"],
    view: "knee",
    pills: [
      { t: "Anterior cruciate ligament", x: 58, y: 44 },
      { t: "Collateral ligament", x: 2, y: 40 },
    ],
  },
  {
    id: "meniscus",
    tab: "Meniscus",
    word: "absorb",
    eyebrow: "Inside your knee · The meniscus",
    h: ["A torn ", "shock absorber", "."],
    text: "Two C-shaped discs of tough cartilage, the menisci, sit between the bones and spread your weight. A tear can make the knee lock, catch or swell. Where the tear and its blood supply allow, it is stitched rather than removed.",
    chips: ["meniscus-repair", "arthroscopy"],
    view: "knee",
    pills: [
      { t: "Medial meniscus", x: 4, y: 72 },
      { t: "Lateral meniscus", x: 64, y: 72 },
    ],
  },
  {
    id: "alignment",
    tab: "Alignment",
    word: "line",
    eyebrow: "Inside your leg · Alignment",
    h: ["The line from hip to ", "ankle", "."],
    text: "In a healthy leg, a straight line from the centre of the hip to the centre of the ankle passes through the knee. Bow legs shift that line inwards and overload the inner knee. Surgeons plan a knee replacement on long-leg X-rays, and navigation measures the line during surgery.",
    chips: ["navigation-knee-replacement", "total-knee-replacement"],
    view: "leg",
    pills: [
      { t: "Centre of the hip", x: 60, y: 8 },
      { t: "Load line", x: 62, y: 46 },
      { t: "Centre of the ankle", x: 58, y: 90 },
    ],
  },
  {
    id: "hip",
    tab: "The hip",
    word: "turn",
    eyebrow: "Inside your hip · Ball and socket",
    h: ["A ball, a socket and a ", "smooth", " turn."],
    text: "The hip is a ball and socket joint. Its cartilage can wear out, or the ball can lose its blood supply (avascular necrosis). Walking, sitting cross-legged and putting on socks then become hard. A hip replacement gives you a new ball, liner and cup.",
    chips: ["total-hip-replacement", "partial-hip-replacement", "revision-joint-replacement"],
    view: "hip",
    pills: [
      { t: "Socket (acetabulum)", x: 6, y: 20 },
      { t: "Ball (femoral head)", x: 60, y: 30 },
      { t: "Thigh bone", x: 58, y: 80 },
    ],
  },
];

export const journey = [
  { when: "Before", big: "01", title: "Counselling and fitness check", text: "Your X-rays are explained, every question answered. Blood tests, ECG and a physician check confirm you are fit. You learn the exercises early." },
  { when: "Day 0", big: "0", title: "Admission and anaesthesia", text: "Usually the morning of surgery. Most replacements are done under spinal anaesthesia, with a nerve block that keeps pain low for the first day." },
  { when: "Day 0", big: "2h", title: "Surgery", text: "About 1.5 to 2 hours for a knee and 1 to 1.5 for a hip. Medicine to reduce bleeding means a transfusion is rarely needed." },
  { when: "Day 0 to 1", big: "1", title: "Standing and walking", text: "Within a few hours to a day of surgery the physiotherapist helps you stand and walk with a walker. Stair practice starts around day 2. Walking early prevents clots and builds confidence." },
  { when: "Day 3 to 4", big: "3", title: "Going home", text: "Once you walk safely with a walker, manage a few stairs and the wound is dry. You leave with an exercise sheet and a review date." },
  { when: "Day 15", big: "15", title: "Review visit", text: "Stitches come out and exercises move on. Many patients change from a walker to a stick around this time." },
  { when: "6 weeks to 3 months", big: "12w", title: "Back to daily life", text: "Most people walk without support by about 6 weeks. Light work, travel and daily routines follow by about 3 months." },
];

export const faqs = [
  {
    q: "When is knee replacement surgery needed?",
    a: "Knee replacement is usually advised when arthritis causes daily pain, stiffness or a bent knee. The problem keeps limiting walking, stairs or sleep even after medicines, weight care, physiotherapy and injections. An examination and standing X-rays decide whether a total or partial knee replacement suits you.",
  },
  {
    q: "How long is recovery after knee or hip replacement?",
    a: "Most patients stand and walk with support within a day of surgery. Many walk on their own within a few weeks. Most daily activities return in about six weeks to three months. This depends on age, fitness and how closely you follow the exercises.",
  },
  {
    q: "What is the difference between partial and total knee replacement?",
    a: "A partial knee replacement resurfaces only the worn part of the knee and keeps healthy bone and ligaments. A total knee replacement resurfaces the whole joint. Partial replacement suits arthritis limited to one compartment and is decided after examination and imaging.",
  },
  {
    q: "Does every ACL tear need surgery?",
    a: "No. ACL reconstruction is generally advised if you play sports with sudden turns, if your knee keeps giving way, or if you have a meniscus tear as well. Less active people with a stable knee may do well with structured rehabilitation alone.",
  },
  {
    q: "What should I bring to my first visit?",
    a: "Bring any old X-rays, MRI scans and reports, and a list of the medicines you take. If you have had an operation before, bring those notes too. Wear loose clothing so the knee or hip can be examined easily.",
  },
  {
    q: "Where and when does Dr. Sumit Anand see patients?",
    a: "He sees patients at Miracle Apollo Spectra, Gurugram (H Block, Sector 82). Timings are Monday to Saturday, 10 am to 8 pm, and Sunday, 10:30 am to 12 pm. To book, call or WhatsApp +91 93303 93301.",
  },
];

export const reads = [
  { tag: "Knee", title: "When does a meniscus tear need surgery", mins: 6, art: "meniscus", href: "/conditions/meniscus-tear/" },
  { tag: "Knee replacement", title: "Robot/navigation knee replacement: when it helps most", mins: 7, art: "robot", href: "/treatments/navigation-knee-replacement/" },
  { tag: "Joint pain", title: "When does joint pain need medical attention", mins: 5, art: "pain", href: "/conditions/knee-osteoarthritis/" },
];

export const serviceBySlug = (s: string) => services.find((x) => x.slug === s)!;
