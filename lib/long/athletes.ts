import { athA } from "./athletes-a";
import { athB } from "./athletes-b";
import { athC } from "./athletes-c";
import { bySport, consult, exLib, myths, firstWeeks, forClubs, noSurgery, opDay, revision, travelAth } from "./athletes-d";

const [basics, tears, first48, diagnosis, timing, grafts] = athA;
const [synthetic, let_, meniscus, other, rehab, rts] = athB;
const [mind, prevention, youngFemale, fuel, longTerm, glossary] = athC;

export const athChapters = [basics, tears, first48, consult, diagnosis, noSurgery, timing, grafts, synthetic, let_, meniscus, other, opDay, firstWeeks, rehab, exLib, rts, bySport, mind, prevention, youngFemale, fuel, revision, travelAth, forClubs, longTerm, myths, glossary];
export const athNav = athChapters.map((c) => ({ id: c.id, nav: c.nav }));

// Extra questions for the FAQ section and its schema.
export const athFaqs = [
  { q: "How do I know if I have torn my ACL?", a: "A pop at the moment of injury, the knee giving way, being unable to continue playing and swelling within a few hours are typical. An examination by a knee specialist, often with an MRI, confirms it." },
  { q: "Can an ACL tear heal on its own?", a: "A complete ACL tear rarely heals back to its original strength, because it sits in joint fluid and the torn ends separate. Some people cope without it, but athletes in pivoting sports usually find the knee gives way." },
  { q: "Can I play on a torn ACL with a brace?", a: "Some athletes manage straight-line roles, but in pivoting sport the knee often gives way again, and each episode risks the meniscus and cartilage. Discuss the risks openly before deciding to play on." },
  { q: "How soon after injury should I have surgery?", a: "Usually once swelling has settled, the knee straightens fully and the thigh muscle is working, which often takes a few weeks. A locked knee or a displaced meniscus tear may need earlier surgery." },
  { q: "Is ACL surgery done by keyhole?", a: "Yes. ACL reconstruction is done arthroscopically, through small cuts, with an extra small cut for the graft harvest if an own-tendon graft is used and another on the outer side if LET is added." },
  { q: "How long does the operation take?", a: "Typically around one to two hours, depending on the graft, whether LET is added and what needs doing to the meniscus or other structures." },
  { q: "Will I stay in hospital overnight?", a: "Many patients go home the same day or the next day, once pain is controlled and they can walk safely with crutches. The plan depends on what was done and on your circumstances." },
  { q: "When can I walk after ACL surgery?", a: "Most athletes walk with crutches straight away, putting weight on the leg as comfort allows, unless a meniscus repair needs protecting. Crutches are usually dropped once walking is normal without a limp." },
  { q: "Do I need a brace after surgery?", a: "Not always. A brace may be used after some meniscus repairs or combined ligament injuries. Many isolated ACL reconstructions are rehabilitated without one." },
  { q: "When can I start running?", a: "Usually somewhere around three to five months, once strength, knee control and swelling targets are met. Running is earned by meeting criteria, not by reaching a date." },
  { q: "Which graft suits a footballer?", a: "There is no single answer. Hamstring, patellar tendon, quadriceps tendon and synthetic grafts are all used in football. The choice depends on your knee, the state of the ACL stump, your position and history, and is explained after examination and MRI." },
  { q: "Will I lose hamstring strength if a hamstring graft is used?", a: "Hamstring strength drops after harvest and takes months to rebuild, which matters in sprinting sports. Targeted strength work restores most of it. If this is a concern, other graft options can be discussed." },
  { q: "What is synovitis after a synthetic graft?", a: "Synovitis is inflammation of the joint lining, causing swelling and warmth. It has been reported in some patients with synthetic grafts. It is usually managed with rest, medicines and rehab adjustments, and is discussed before surgery." },
  { q: "Does LET make rehab slower?", a: "LET can add some early discomfort on the outer side of the knee and slightly delay thigh strength in the first weeks. In the STABILITY trial these differences mostly evened out over a few months." },
  { q: "Will my meniscus be removed?", a: "Wherever the tear pattern and blood supply allow, the meniscus is repaired rather than removed. Repair protects the knee for the long term, though it can make the early rehab more cautious." },
  { q: "Can teenagers have ACL reconstruction?", a: "Yes. When growth plates are still open, techniques that avoid or limit crossing them are used. The choice depends on how much growth remains and is discussed with the athlete and family." },
  { q: "Why are female athletes at higher risk of ACL injury?", a: "Differences in anatomy, landing and cutting mechanics, muscle activation and possibly hormones are thought to contribute. Prevention programmes appear particularly effective for female athletes." },
  { q: "What are hop tests?", a: "A set of single-leg hopping tests, such as a single hop for distance, triple hop, crossover hop and a timed six-metre hop, comparing the operated leg with the healthy one. A common target is at least 90% of the healthy side." },
  { q: "What is the risk of tearing the ACL again?", a: "It depends on age, sport, graft, timing of return and whether strength targets were met. Young athletes returning to pivoting sport have the highest risk. LET, a tested return and continued prevention training lower it." },
  { q: "Can I get my rehab done with my club physio?", a: "Yes. Many professional athletes rehab with their club. A shared plan and regular updates between the surgeon and the club's medical team keep the phases and return criteria aligned." },
  { q: "Can I have ACL surgery if I am over 35?", a: "Yes. Age alone does not decide it. Active adults who play pivoting sport, or whose knee keeps giving way, often benefit from reconstruction. The decision depends on activity, the state of the cartilage and your goals." },
  { q: "Will I need to stop playing for a whole season?", a: "For pivoting sports, return is usually from about nine months after surgery, once tests are passed. Depending on when the injury happens, that may mean missing most or all of a season." },
  { q: "Can I keep training during rehab?", a: "Yes. Upper-body work, core training, cycling and, later, swimming and running all keep fitness up. The physio adjusts what is safe for each phase." },
  { q: "Is there a scar?", a: "There are small cuts for the arthroscope, a small cut for the graft harvest if an own-tendon graft is used, and another on the outer side of the knee if LET is added. They usually fade well over months." },
  { q: "Can both ACLs be reconstructed at the same time?", a: "It is uncommon. Rehab after both knees together is much harder, so they are usually done separately. This is decided individually." },
  { q: "Does a knee brace prevent ACL tears?", a: "Braces are sometimes used during return to sport for confidence, but evidence that they prevent ACL injury is limited. Strength, landing technique and prevention training matter more." },
  { q: "I live outside Gurugram. Can I still be treated?", a: "Yes. Send your MRI and a short video of your knee on WhatsApp for a first opinion. Surgery is in Gurugram, and rehab can continue near you with video reviews." },
  { q: "Should I keep doing prevention exercises after I return?", a: "Yes. A neuromuscular warm-up and regular hamstring and hip strength work, kept up all season, lower the risk of a second ACL injury in either knee." },
];
