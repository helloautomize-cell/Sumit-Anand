import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import LazyMap from "@/components/LazyMap";
import { Motion, OpTrack } from "@/components/Tx";
import { Todo } from "@/components/Cx";
import { PageTail, Shot } from "@/components/TreatmentPage";
import { breadcrumbNode, clinicRef, faqNode, graph, jsonLd, webpageNode } from "@/lib/schema";
import { socialMeta } from "@/lib/seo";
import { bookWa, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plan Your Visit to Dr. Sumit Anand | Orthopaedics, Gurugram",
  description: "Your first visit to Dr. Sumit Anand in Gurugram: how to book, which reports to bring, what happens on the day, directions, insurance and surgery planning.",
  alternates: { canonical: `https://${site.domain}/plan-your-visit/` },
  ...socialMeta("Plan Your Visit to Dr. Sumit Anand | Orthopaedics, Gurugram", "Your first visit to Dr. Sumit Anand in Gurugram: how to book, which reports to bring, what happens on the day, directions, insurance and surgery planning.", "/plan-your-visit/"),
};

const before = [
  { when: "A few days before", t: "Book on WhatsApp", d: "Share the patient's name, age, the problem and your preferred day. The team confirms the slot and the consultation fee." },
  { when: "The day before", t: "Gather your reports", d: "Put every X-ray, MRI, blood test, prescription and discharge summary in one folder, oldest first. Bring CDs and films along with the written reports." },
  { when: "The morning of", t: "Dress for an examination", d: "Wear loose trousers or shorts that roll above the knee, or clothes that make the hip easy to examine. Eat as usual unless told otherwise." },
  { when: "Leave early", t: "Allow time to arrive", d: "Gurugram traffic varies a lot. Plan to reach the hospital 15 to 20 minutes before your slot for registration." },
];

const day = {
  head: "What happens *on the day*.",
  steps: [
    { t: "Registration", d: "At the hospital reception, share your name and appointment time. New patients fill a short form with contact and insurance details.", img: "Reception desk at Miracle Apollo Spectra" },
    { t: "Vitals", d: "A nurse checks your blood pressure, pulse and weight, which matter if surgery is ever considered.", img: "Nurse checking blood pressure" },
    { t: "Your story", d: "Dr. Anand asks what hurts, since when, what you have tried and what you want to get back to. This is the most important part of the visit.", img: "Doctor listening to a patient and family" },
    { t: "Examination", d: "He examines how the joint moves, how firm it is and how strong it is. He also checks the nearby joints and spine.", img: "Doctor examining a patient's knee" },
    { t: "Scans, if needed", d: "If your X-rays are missing or old, a standing X-ray may be done the same day. MRI is advised only when it will change the plan.", img: "Patient having a standing knee X-ray" },
    { t: "Your plan", d: "You leave with a clear diagnosis, your options from exercise to surgery, and a written plan. Ask every question you have.", img: "Doctor explaining the plan with a knee model" },
  ],
  end: "A first consultation usually takes **20 to 40 minutes**, plus time for any X-ray.",
};

const bring = [
  "All X-rays, MRI films and CDs",
  "Reports of blood tests from the last 3 months",
  "A list of every medicine you take, with doses",
  "Discharge summaries from any past operations",
  "Photo ID and your health insurance card",
  "A family member, if you would like support",
  "Your questions, written down",
];

const getThere = [
  { icon: "pin", t: "Address", d: `${site.address.line1}, ${site.address.line2}, ${site.address.line3}. The hospital is in the Vatika India Next area of Sector 82.` },
  { icon: "route", t: "By car or cab", d: "Search 'Miracle Apollo Spectra, Gurugram' in Google Maps or your cab app. Drop-off is at the main entrance." },
  { icon: "plane", t: "From the airport", d: "From Delhi airport, the hospital is reached by road. Allow extra time at peak hours and for traffic on the highway." },
  { icon: "hand", t: "Help on arrival", d: "Wheelchairs are available at the entrance for patients who find walking difficult. Ask the reception team." },
];

const surgery = [
  { n: "01", t: "Pre-operative tests", d: "Blood tests, an ECG and other checks make sure you are fit for anaesthesia. Many can be done on the day of the decision." },
  { n: "02", t: "Physician review", d: "Diabetes, blood pressure, heart and lung conditions are checked and brought under control before surgery. This lowers risks." },
  { n: "03", t: "Insurance approval", d: "For cashless insurance, the hospital's insurance desk sends a pre-authorisation request to your insurer or TPA." },
  { n: "04", t: "Admission day", d: "You are admitted on the day of surgery or the evening before, with clear fasting instructions." },
  { n: "05", t: "Going home", d: "Most people go home in 3 to 4 days after a knee or hip replacement. After many keyhole procedures, they go home the same day." },
];

const money = [
  { t: "Consultation fee", d: "Shared when you book on WhatsApp or by phone, so you know before you come." },
  { t: "Written estimate", d: "If surgery is advised, the hospital gives a written estimate covering the stay, implant and procedure." },
  { t: "Cashless insurance", d: "Most major health insurance policies and TPAs are accepted. The insurance desk handles pre-authorisation." },
  { t: "Reimbursement", d: "If your policy is reimbursement-based, the hospital provides the bills and documents your insurer asks for." },
];

const faqs = [
  { q: "Do I need an appointment, or can I walk in?", a: "Please book first on WhatsApp or by phone. Clinic times can shift around surgery days, and booking makes sure your slot and reports are ready." },
  { q: "How long will the first visit take?", a: "Plan for about an hour at the hospital, including registration and any X-ray. The consultation itself usually takes 20 to 40 minutes." },
  { q: "Should I get an MRI before coming?", a: "Not necessarily. Many knee and hip problems are diagnosed with an examination and a standing X-ray. Dr. Anand will advise an MRI only when it will change your treatment." },
  { q: "Can family members come in with me?", a: "Yes. A family member is welcome in the consultation and often helps remember the advice and plan." },
  { q: "Is insurance accepted?", a: "Most major health insurance policies and TPAs are accepted for surgery at Miracle Apollo Spectra, Gurugram. Check your policy details with the insurance desk before admission." },
  { q: "What if I need surgery?", a: "You will get a written plan, an estimate and the tests needed before surgery. You do not have to decide on the day. Take time to think and ask questions." },
  { q: "What should I wear?", a: "Loose clothing that lets the knee or hip be examined easily. Shorts or loose trousers that roll up above the knee work well." },
  { q: "Are there facilities for elderly patients?", a: "Yes. Wheelchairs are available at the entrance, and the clinic team can help patients who find walking difficult." },
  { q: "Can I get follow-up advice on WhatsApp?", a: "For simple follow-up questions, the clinic WhatsApp is the easiest route. New or worsening symptoms may need a visit." },
  { q: "Should I stop my medicines before the visit?", a: "No. Keep taking your usual medicines, including blood thinners, unless a doctor has told you otherwise. Bring the full list so Dr. Anand can review them." },
  { q: "Where can family stay if we travel from another city?", a: "There are hotels and serviced apartments in the area around Sector 82 and along the highway. The clinic team can suggest options if you ask." },
];

function planJsonLd() {
  const path = "/plan-your-visit/";
  const breadcrumbId = `https://${site.domain}${path}#breadcrumb`;
  return graph([
    webpageNode({
      path,
      name: "Plan Your Visit to Dr. Sumit Anand | Orthopaedics, Gurugram",
      description: "How to book, what to bring, what happens on the day, directions, insurance, costs and surgery planning for a visit to Dr. Sumit Anand.",
      type: "MedicalWebPage",
      lastReviewed: "2026-12-03",
      about: clinicRef(),
      breadcrumbId,
    }),
    breadcrumbNode([{ name: "Home", path: "/" }, { name: "Plan your visit", path }], breadcrumbId),
    faqNode(faqs, `https://${site.domain}${path}#faq`),
  ]);
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="cv pv">
        <section className="pv-hero">
          <div className="wrap pv-hero-grid">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Plan your visit</li></ol></nav>
              <p className="label"><span className="ey-dot" aria-hidden="true" />Plan your visit</p>
              <h1 className="pk-h1 ct-h1"><span className="pk-line"><span>Plan your</span></span>{" "}<span className="pk-line"><span><em>first visit</em> to</span></span>{" "}<span className="pk-line"><span>Dr. Sumit Anand</span></span></h1>
              <p className="lede">Knowing what to expect makes a hospital visit calmer. This page covers every step, from the WhatsApp message that books your slot to the plan you take home. It also tells you what to bring, how to get there and how insurance works.</p>
              <div className="cta-row">
                <a className="btn btn-primary btn-split" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp <span className="ico" aria-hidden="true">→</span></a>
                <a className="btn btn-ghost" href="#bring">What to bring</a>
              </div>
            </div>
            <div className="pv-pass" data-reveal>
              <div className="pv-pass-top">
                <p className="label on-dark">Visit pass</p>
                <b>Orthopaedic consultation</b>
                <span>{site.name} · {site.degrees}</span>
              </div>
              <dl className="pv-pass-grid">
                <div><dt>Where</dt><dd>Miracle Apollo Spectra, Gurugram</dd></div>
                <div><dt>When</dt><dd>Mon to Sat 10 am to 8 pm, Sun 10:30 am to 12 pm</dd></div>
                <div><dt>Arrive</dt><dd>15 to 20 minutes early</dd></div>
                <div><dt>Time needed</dt><dd>About 1 hour</dd></div>
              </dl>
              <div className="pv-pass-cut" aria-hidden="true" />
              <div className="pv-pass-foot">
                <span><Icon name="book" size={16} />Bring all reports and films</span>
                <span className="pv-code" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ width: `${[2, 1, 3, 1, 2, 4, 1][i % 7]}px` }} />)}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="sec pv-before">
          <div className="wrap pv-before-grid">
            <div className="sec-head" data-reveal>
              <p className="label accent">Before you come</p>
              <h2 className="h2">Four small steps <em>before</em> the day.</h2>
              <p className="lede">A few minutes of preparation means a more useful consultation and fewer repeat visits.</p>
              <figure className="pv-before-pic" data-reveal="clip"><Shot p={{ ph: "Folder of X-rays and reports ready for a hospital visit" }} par="0.05" /></figure>
            </div>
            <ol className="pv-line" data-prog>
              {before.map((s) => (
                <li key={s.t} data-reveal>
                  <span className="pv-when">{s.when}</span>
                  <h3 className="h3">{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pk-op" aria-label="On the day"><OpTrack d={day} label="On the day" /></section>

        <section className="sec pv-bring" id="bring">
          <div className="wrap cx-todo-grid">
            <div className="sec-head" data-reveal>
              <p className="label accent">Checklist</p>
              <h2 className="h2">What to <em>bring</em>.</h2>
              <p className="lede">Tick items off as you pack. Old reports matter as much as new ones, because they show how the joint has changed.</p>
            </div>
            <div data-reveal><Todo items={bring} unit="packed" /></div>
          </div>
        </section>

        <section className="sec pv-go paper-2">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label accent">Getting there</p>
              <h2 className="h2">Finding <em>Miracle Apollo Spectra</em>, Gurugram.</h2>
            </div>
            <div className="pv-go-grid">
              <div className="pv-go-map" data-reveal="clip"><LazyMap /></div>
              {getThere.map((g, i) => (
                <article key={g.t} className="pv-go-card" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="cx-b-ico"><Icon name={g.icon} size={22} /></span>
                  <h3 className="h3">{g.t}</h3>
                  <p>{g.d}</p>
                </article>
              ))}
              <figure className="pv-go-pic" data-reveal="clip"><Shot p={{ ph: "Front entrance of Miracle Apollo Spectra" }} /></figure>
            </div>
          </div>
        </section>

        <section className="sec pv-surg">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label accent">If surgery is advised</p>
              <h2 className="h2">From decision to <em>discharge</em>.</h2>
              <p className="lede">Surgery is never decided in a rush. If it is the right step, this is how the weeks before it usually go.</p>
            </div>
            <ol className="pv-surg-list">
              {surgery.map((s, i) => (
                <li key={s.t} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <b aria-hidden="true">{s.n}</b><h3 className="h3">{s.t}</h3><p>{s.d}</p>
                </li>
              ))}
            </ol>
            <p className="pv-surg-more" data-reveal>Read about recovery for each operation on its treatment page, such as <a href="/treatments/total-knee-replacement/">total knee replacement</a> or <a href="/treatments/total-hip-replacement/">total hip replacement</a>.</p>
          </div>
        </section>

        <section className="sec pv-money panel-sec">
          <div className="wrap pv-money-grid">
            <div className="sec-head" data-reveal>
              <p className="label on-dark">Costs and insurance</p>
              <h2 className="h2 on-dark">No <em>surprises</em> on the bill.</h2>
              <p className="lede on-dark">Costs depend on the treatment, the implant and the length of stay. You will always know the numbers before you decide.</p>
            </div>
            <ul className="pv-money-list">
              {money.map((m, i) => (
                <li key={m.t} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <Icon name="check" size={18} />
                  <div><h3>{m.t}</h3><p>{m.d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec pv-family">
          <div className="wrap ct-second-grid">
            <figure data-reveal="clip"><Shot p={{ ph: "Daughter accompanying her father at a consultation" }} /></figure>
            <div data-reveal>
              <p className="label accent">Coming with family</p>
              <h2 className="h2">Bring the people who <em>help</em> you.</h2>
              <p className="lede">Joint problems affect the whole family, especially for older parents. A family member in the room helps remember the advice, ask questions and plan the recovery at home. If you are travelling from another city, the clinic team can suggest places to stay nearby. They can also help you plan tests and consultation on the same day.</p>
              <p className="lede">After the visit, keep your written plan and reports together. Follow-up questions can go on the clinic WhatsApp, and the team will tell you when a review visit is due. Clinic hours are {site.hoursText}. To change your slot, call {site.phoneDisplay} or send the team a message on WhatsApp.</p>
            </div>
          </div>
        </section>

        <PageTail d={{ reviewed: "2026-12-03", faqs,
          related: [
            { href: "/contact/", t: "Contact", d: "WhatsApp, phone, email and hours.", icon: "chat" },
            { href: "/treatments/", t: "Treatments", d: "Every treatment Dr. Anand offers.", icon: "knee" },
            { href: "/about/", t: "About Dr. Anand", d: "Training, fellowships and approach.", icon: "award" },
          ],
          cta: { head: "See you at *Sector 82*.", lede: "Book your slot on WhatsApp. The team will confirm the time and send a reminder of what to bring.", topic: "an appointment" } }} relHead="Useful *links*." />
      </main>
      <Footer />
      <Reveal />
      <Motion />
    </>
  );
}
