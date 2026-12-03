import type { Tx } from "./types";

const d: Tx = {
  slug: "arthroscopy", title: "Knee arthroscopy", body: "Knee",
  alt: ["Keyhole knee surgery", "Arthroscopic knee surgery"],
  metaTitle: "Knee Arthroscopy (Keyhole Surgery) in Gurugram | Dr. Sumit Anand",
  metaDesc: "Knee arthroscopy explained: what keyhole surgery can fix, when it helps and when it does not, the operation, recovery, risks and research. Dr. Sumit Anand, Apollo Spectra, Sector 82, Gurugram.",
  parent: { href: "/sports-injuries/", t: "Sports injuries" }, reviewed: "2026-12-03",
  hero: {
    variant: "dark", lines: ["A camera,", "two small cuts,", "a *clear* answer."], eyebrow: "Knee arthroscopy",
    lede: "Arthroscopy lets a surgeon look inside the knee through cuts of about 1 cm and treat what is found with fine instruments. It works well for the right problems, such as a torn ligament, a repairable meniscus or a loose body. It does not help knee arthritis, and we will tell you so.",
    pics: [
      { src: "knee-arthroscopy-acl-surgery.webp", alt: "Dr. Sumit Anand performing arthroscopic knee surgery", cap: "Keyhole surgery in theatre" },
      { ph: "Monitor showing the inside of the knee during arthroscopy" },
    ],
    kept: { t: "What keyhole means for you", items: ["Cuts of about 1 cm", "Usually home the same day", "Less pain than open surgery", "Faster return to daily life"] },
    stat: { n: 1, suffix: " cm", t: "typical size of each keyhole cut" },
  },
  ribbon: ["Day care surgery", "Not a treatment for arthritis", "Used for ligament and meniscus surgery", "MRI and examination come first", "Walking within a day or two for simple procedures", "Honest advice when surgery will not help"],
  order: ["what", "fit", "explore", "vs", "op", "recovery", "evidence", "risks", "doctor"],
  what: {
    head: "Seeing inside the knee, *without* opening it.",
    paras: [
      "An arthroscope is a thin camera about the width of a pencil. It is passed into the knee through a small cut at the front, and the joint is filled with sterile fluid so every surface can be seen on a screen. A second small cut lets the surgeon pass in probes, shavers, stitching devices and other fine tools.",
      "Today, arthroscopy is mostly used to treat problems that have already been found on examination and MRI, rather than to look around. MRI has become very accurate, so the camera is rarely needed just to make a diagnosis. The aim is a clear plan before surgery, not a search for something to fix.",
      "Keyhole surgery causes less damage to the muscles and skin than open surgery, so pain is usually lower and recovery quicker. But the size of the cut is not what decides the recovery. What is done inside the knee matters more. A simple trim may need a few days, while an ACL reconstruction done through the same small cuts needs months of rehab.",
    ],
  },
  fit: {
    label: "Is it right for me?", head: "When keyhole surgery is *worth* it.", lede: "Arthroscopy helps most when there is a clear mechanical problem that matches what the scan shows.",
    wa: "knee arthroscopy",
    items: [
      { icon: "spark", t: "Locking or catching", f: "Mechanical symptoms", b: "A knee that truly locks or catches often has a loose body or a torn flap caught in the joint. Removing or repairing it can relieve the problem quickly." },
      { icon: "ligament", t: "Torn ligament", f: "ACL or PCL injury", b: "Ligament reconstruction is done through keyhole cuts. If your knee gives way during sport or daily life, this may be the reason to operate." },
      { icon: "users", t: "Repairable meniscus", f: "Young, sports tear", b: "A meniscus tear in the outer zone of a younger knee can often be stitched and saved through the arthroscope." },
      { icon: "bone", t: "Cartilage injury", f: "A defined patch", b: "A loose or damaged patch of cartilage after injury can sometimes be fixed or treated to encourage repair tissue." },
      { icon: "alert", t: "Not for arthritis", f: "Wear and tear", b: "Washing out or trimming an arthritic knee does not improve pain or function in the long run. Rehab, weight care and, later, joint replacement are better options." },
      { icon: "scan", t: "Scan matches story", f: "MRI and examination agree", b: "Many MRI findings are common in people with no pain. Surgery is only advised when the finding explains your symptoms." },
    ],
    tests: [
      { src: "tashkent-opd-knee-examination.webp", alt: "Dr. Sumit Anand examining a patient's knee", t: "Examination", d: "Tests for ligament laxity, meniscus tenderness and swelling." },
      { ph: "MRI of the knee showing a meniscus tear", t: "MRI scan", d: "Shows ligaments, meniscus, cartilage and bone bruising." },
      { src: "tashkent-opd-xray-consultation.webp", alt: "Dr. Sumit Anand reviewing a knee X-ray with a patient", t: "Standing X-ray", d: "Shows arthritis, which changes the advice completely." },
    ],
  },
  explore: {
    label: "What it can fix", head: "Four problems keyhole surgery *treats* well.", lede: "Tap each one to see what it is and what is done through the arthroscope.",
    caption: "Common arthroscopic procedures",
    items: [
      { id: "loose", t: "Loose bodies", tech: "Removal of loose fragments", share: "Quick relief", d: "Small pieces of bone or cartilage can break off and float in the joint, jamming the knee without warning. They are found with the camera and lifted out, often with fast relief of locking.", img: "Arthroscopic grasper removing a loose body" },
      { id: "men", t: "Meniscus tears", tech: "Repair or partial meniscectomy", share: "Repair when possible", d: "Repairable tears are stitched to save the cushion. Unstable flaps that cannot heal are trimmed back carefully, keeping as much healthy meniscus as possible.", img: "Stitches placed across a meniscus tear" },
      { id: "cart", t: "Cartilage damage", tech: "Chondral procedures", share: "Selected cases", d: "Loose cartilage flaps can be smoothed, and small full-thickness defects in younger knees can be treated with techniques that encourage repair tissue to form.", img: "Arthroscopic view of a cartilage defect" },
      { id: "syn", t: "Inflamed lining", tech: "Synovectomy", share: "Specific conditions", d: "In some conditions the joint lining becomes thick and inflamed, causing swelling that does not settle. Removing the inflamed lining through the arthroscope can help.", img: "Shaver removing inflamed synovium" },
    ],
  },
  vs: {
    label: "When it helps", head: "Clear help, or *little* help?", lede: "The same operation can be very useful in one knee and pointless in another. This is how the two compare.",
    a: "Works well", b: "Rarely helps", pics: ["Torn ligament seen through the arthroscope", "Worn, arthritic cartilage seen through the arthroscope"],
    rows: [
      { k: "Typical problem", a: "Ligament tear, repairable meniscus, loose body", b: "Arthritis, worn meniscus without locking", av: 85, bv: 20 },
      { k: "Symptoms", a: "Locking, catching, giving way", b: "Ache, stiffness, pain on stairs", av: 80, bv: 25 },
      { k: "Expected benefit", a: "Clear and lasting", b: "Similar to physio or placebo", av: 85, bv: 15 },
      { k: "Better first step", a: "Surgery, when the knee is unstable", b: "Exercise, weight care, pain relief", av: 75, bv: 30 },
    ],
  },
  op: {
    head: "Inside the knee, *step* by step.",
    steps: [
      { t: "Anaesthesia", d: "A spinal or general anaesthetic. Local anaesthetic is added for comfort afterwards.", img: "Anaesthetist preparing the patient" },
      { t: "Small cuts", d: "Two or three cuts of about 1 cm are made at the front of the knee.", img: "Keyhole cuts marked on the knee" },
      { t: "Look", d: "The camera checks every part of the joint: both menisci, the ligaments, the cartilage and the lining.", img: "Surgeon watching the arthroscopy screen" },
      { t: "Treat", d: "Fine tools repair, trim, remove or reconstruct, depending on the plan agreed before surgery.", img: "Instruments working inside the knee" },
      { t: "Rinse", d: "The joint is washed out to remove fluid and small debris.", img: "Fluid rinsing the joint" },
      { t: "Close", d: "The small cuts are closed with stitches or strips and a soft dressing is applied.", img: "Small dressed wounds on the knee" },
    ],
    end: "A simple arthroscopy takes about **30 to 45 minutes**. Most people go home **the same day**.",
  },
  recovery: {
    head: "Recovery follows what was *done*.", lede: "For a simple arthroscopy, such as removing a loose body or trimming a flap, recovery usually looks like this. Repairs and reconstructions take longer.",
    items: [
      { when: "Day 0 to 1", t: "Home", d: "Walking the same day, often with crutches for comfort. Ice and elevation help the swelling.", img: "Patient walking out on the day of surgery" },
      { when: "Week 1", t: "Move", d: "Straightening and bending exercises, with thigh muscle work. Wounds are kept dry.", img: "Patient doing knee bends at home" },
      { when: "Week 2", t: "Check", d: "Wound review and stitch removal if needed. Desk work is usually possible.", img: "Wound check at the clinic" },
      { when: "Week 2 to 4", t: "Strengthen", d: "Cycling and gym work. Driving once you can brake firmly and safely.", img: "Patient on an exercise bike" },
      { when: "Week 4 to 6", t: "Return", d: "Most return to light sport after a simple procedure.", img: "Patient returning to light sport" },
      { when: "After repair", t: "Longer plan", d: "Meniscus repair or ACL reconstruction follows its own longer rehab plan, from 4 months to a year.", img: "Physiotherapist guiding rehab after a repair" },
    ],
  },
  evidence: {
    head: "What the research *shows*.", lede: "Strong trials have changed when arthroscopy is offered, especially for older, arthritic knees.",
    items: [
      { big: "No", unit: "added benefit", t: "Arthritis trial", d: "In people with knee arthritis, arthroscopic washout and trimming added to physio and medicines gave no extra benefit at two years compared with physio and medicines alone.", src: "Kirkley A et al. N Engl J Med, 2008" },
      { big: "Strong", unit: "recommendation against", t: "BMJ guideline", d: "An international panel made a strong recommendation against arthroscopy for nearly all people with degenerative knee disease, including those with meniscus tears.", src: "Siemieniuk RAC et al. BMJ, 2017" },
      { big: "Useful", unit: "for the right knee", t: "Where it helps", d: "For ligament reconstruction, repairable meniscus tears in younger knees and true mechanical locking, arthroscopy remains the standard approach.", src: "Clinical guidelines and orthopaedic consensus" },
    ],
  },
  risks: {
    head: "Low risk, not *no* risk.", lede: "Serious problems after knee arthroscopy are uncommon. These are the main ones.",
    ph: "Dr. Anand explaining the arthroscopy plan using MRI images",
    items: [
      { t: "Swelling", how: "Common", d: "Some swelling for a few weeks is normal. Ice, elevation and exercise help it settle." },
      { t: "Stiffness", how: "Occasional", d: "Early movement and physiotherapy keep the knee moving well." },
      { t: "Infection", how: "Rare", d: "Under 1 in 100. It needs urgent treatment, sometimes a second washout." },
      { t: "Blood clots", how: "Uncommon", d: "Walking early, ankle exercises and, for some people, blood thinners reduce the risk." },
      { t: "Numb patch", how: "Occasional", d: "A small numb area near a cut from a skin nerve. Usually harmless and often fades." },
      { t: "No improvement", how: "Depends on cause", d: "If pain comes from arthritis rather than a mechanical problem, surgery may not help. This is why careful selection matters." },
    ],
    urgent: "if the knee becomes hot, red and very painful, a wound leaks pus, you have a fever, the calf swells and hurts, or you feel short of breath.",
  },
  doctor: {
    head: "Taught by a *teacher* of keyhole surgery.", src: "ircad-faculty.webp", alt: "Dr. Sumit Anand as IRCAD faculty teaching arthroscopy",
    text: "Dr. Sumit Anand is IRCAD faculty for arthroscopy, trained at AIIMS, New Delhi, and completed fellowships in the USA, Germany and Switzerland. He uses arthroscopy where it helps and advises against it where the evidence says it will not, such as for knee arthritis.",
  },
  faqs: [
    { q: "Can arthroscopy clean out my arthritic knee?", a: "No. Strong trials show that washing out or trimming an arthritic knee does not help pain or function more than physiotherapy and medicines. For arthritis, exercise, weight care and, when needed, joint replacement are better options." },
    { q: "Is arthroscopy a big operation?", a: "The cuts are small and most people go home the same day. But what is done inside the knee decides the recovery. A trim may take a couple of weeks, while a ligament reconstruction takes many months." },
    { q: "Do I need an MRI first?", a: "Usually yes. An MRI and a careful examination let us plan the operation and avoid surgery that will not help. Arthroscopy is rarely needed just to make a diagnosis today." },
    { q: "How long until I can walk?", a: "After a simple arthroscopy most people walk the same day, sometimes with crutches for a few days. After a repair or reconstruction, crutches may be needed for longer." },
    { q: "When can I drive?", a: "Usually in 1 to 2 weeks after a simple procedure, once you can brake firmly. It is longer after a repair or reconstruction, especially on the right leg." },
    { q: "Will I have scars?", a: "Two or three small scars of about 1 cm each, which fade well over months." },
    { q: "When can I go back to work?", a: "Desk work is often possible within a week. Physical work may need 3 to 6 weeks after a simple procedure, and longer after reconstruction." },
    { q: "Is it covered by insurance?", a: "Most health insurance policies cover medically needed knee arthroscopy. The hospital gives a written estimate after your consultation." },
  ],
  related: [
    { href: "/treatments/acl-reconstruction/", t: "ACL reconstruction", d: "Rebuilding a torn ligament through keyhole cuts.", icon: "ligament" },
    { href: "/treatments/meniscus-repair/", t: "Meniscus repair", d: "Saving the knee's shock absorber.", icon: "knee" },
    { href: "/knee/", t: "Knee pain", d: "Causes and treatments for knee problems.", icon: "knee" },
  ],
  cta: { head: "Not sure if you need a *scope*?", lede: "Send your MRI and a line about your knee. You will get a plain answer on whether keyhole surgery will help.", topic: "knee arthroscopy" },
};
export default d;
