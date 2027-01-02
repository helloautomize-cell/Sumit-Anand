import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialLinks from "@/components/SocialLinks";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import StatusChip from "@/components/StatusChip";
import WeekChart from "@/components/WeekChart";
import LazyMap from "@/components/LazyMap";
import { MsgBuilder } from "@/components/Core";
import { Motion } from "@/components/Tx";
import { PageTail, Shot } from "@/components/TreatmentPage";
import { acc } from "@/components/Acc";
import { socialMeta } from "@/lib/seo";
import { askWa, bookWa, site } from "@/lib/site";
import { breadcrumbNode, clinicRef, faqNode, graph, jsonLd, physicianRef, webpageNode } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Dr. Sumit Anand, Orthopaedic Surgeon, Gurugram",
  description: "Book a visit with Dr. Sumit Anand on WhatsApp or phone +91 93303 93301. Clinic timings, address and directions to Miracle Apollo Spectra, Gurugram.",
  alternates: { canonical: `https://${site.domain}/contact/` },
  ...socialMeta('Contact Dr. Sumit Anand | Orthopaedic Surgeon, Miracle Apollo Spectra, Gurugram', 'Book a consultation with Dr. Sumit Anand on WhatsApp or by phone. Clinic hours, address at Miracle Apollo Spectra, Gurugram, second opinions and help for patients travelling from other cities.', "/contact/"),
};

const email = `${site.emailUser}@${site.emailDomain}`;

const ways = [
  { icon: "chat", t: "WhatsApp", h: "Quickest for booking", d: "Send your name, problem and reports. The clinic team replies during clinic hours with available slots and what to bring. You can attach X-ray and MRI photos in the same chat.", go: { href: bookWa, t: "Open WhatsApp" }, big: true },
  { icon: "id", t: "Phone", h: "Handy for quick questions", d: "Call during clinic hours to check timings, confirm an appointment or ask about the hospital.", go: { href: `tel:${site.phoneTel}`, t: `Call ${site.phoneDisplay}` } },
  { icon: "book", t: "Email", h: "Good for long reports", d: "Useful for detailed records, discharge summaries or letters from other doctors. Replies can take longer than WhatsApp.", go: { href: `mailto:${email}`, t: "Write an email" } },
  { icon: "pin", t: "In person", h: "For your consultation", d: "Consultations take place at Miracle Apollo Spectra, Gurugram. Please book first, so your slot and reports are ready.", go: { href: site.mapLink, t: "Get directions" } },
];

const away = [
  { t: "Share your reports", d: "Send recent X-rays, MRI images and a short note about your symptoms on WhatsApp. Photos of the films or the report pages are fine to begin with." },
  { t: "Get a first view", d: "Dr. Anand's team will tell you whether a visit is likely to help and which tests to bring. This way you do not travel for nothing." },
  { t: "Plan the dates", d: "If surgery may be needed, you can plan the consultation, any tests and a possible admission close together. This saves extra trips." },
  { t: "Arrive prepared", d: "Bring the original films, CDs and reports. See Plan your visit for the full checklist and directions." },
];

const after = [
  { t: "The team reads it", d: "Messages are read during clinic hours by Dr. Anand's clinic team. Messages sent late at night are answered the next working morning." },
  { t: "You get a slot", d: "The team offers the nearest suitable time, tells you the consultation fee and confirms the hospital address." },
  { t: "Reports are reviewed", d: "If you attached X-rays or MRI images, the team checks whether anything else is needed before the visit. This way you do not have to come twice." },
  { t: "A reminder before you come", d: "You receive a short reminder with the time, what to bring and how to reach Miracle Apollo Spectra, Gurugram." },
];

const faqs = [
  { q: "How do I book an appointment?", a: "The quickest way is WhatsApp. Send your name, the problem and your preferred day, and the clinic team will confirm a slot. You can also call during clinic hours." },
  { q: "What are the clinic hours?", a: "Monday to Saturday, 10 am to 8 pm, and Sunday, 10:30 am to 12 pm. Hours can change on public holidays, so please confirm when you book." },
  { q: "Can I send my X-ray or MRI before the visit?", a: "Yes. Photos of the X-ray films, MRI images or report pages on WhatsApp help the team prepare. Please also bring the originals and any CDs to your visit." },
  { q: "Can I get a second opinion?", a: "Yes. Many patients come for a second opinion before knee or hip replacement, revision surgery or sports injury surgery. Bring all reports and the advice you were given, so the options can be compared clearly." },
  { q: "Is the consultation fee shared in advance?", a: "Yes. The clinic team will tell you the consultation fee when you book, so there are no surprises on the day." },
  { q: "I live outside Gurugram. Can I still consult?", a: "Yes. Start by sharing your reports on WhatsApp. The team can then help you plan the visit so that tests and the consultation happen on the same day where possible." },
  { q: "What should I do in an emergency?", a: "Do not wait for a WhatsApp reply. Call 108 or 112, or go to the nearest emergency department. Severe injury, a deformed limb, a hot swollen joint with fever, or a sudden inability to walk need urgent care." },
  { q: "Will my reports be kept private?", a: "Your messages and reports are used only to plan your care. They are not shared for marketing. Please avoid sending details you do not want stored on your phone's WhatsApp." },
  { q: "Can a family member contact on my behalf?", a: "Yes. Many bookings are made by children for their parents. Please share the patient's name, age and the main problem." },
  { q: "Which language can I speak in?", a: "Consultations are held in English or Hindi. If a family member speaks another language, they are welcome to come and help explain your symptoms." },
  { q: "Can I change or cancel my appointment?", a: "Yes. Send a WhatsApp message or call as early as you can. The team can give the slot to another patient and find a new time for you." },
  { q: "Is Dr. Anand available for online consultations?", a: "Please ask the clinic team on WhatsApp. A first look at your reports can often guide whether an in-person visit is needed." },
];

function contactJsonLd() {
  const path = "/contact/";
  const breadcrumbId = `https://${site.domain}${path}#breadcrumb`;
  return graph([
    webpageNode({
      path,
      name: "Contact Dr. Sumit Anand",
      description: "WhatsApp and phone booking, clinic hours, address, directions and visit planning for Dr. Sumit Anand at Miracle Apollo Spectra, Gurugram.",
      type: "ContactPage",
      dateModified: site.coreUpdated,
      about: [physicianRef(), clinicRef()],
      breadcrumbId,
    }),
    breadcrumbNode([{ name: "Home", path: "/" }, { name: "Contact", path }], breadcrumbId),
    faqNode(faqs, `https://${site.domain}${path}#faq`),
  ]);
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="cv ct">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(contactJsonLd()) }} />
        <section className="ct-hero">
          <div className="wrap ct-hero-grid">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Contact</li></ol></nav>
              <p className="label"><span className="ey-dot" aria-hidden="true" />Contact</p>
              <h1 className="pk-h1 ct-h1"><span className="pk-line"><span>Contact</span></span>{" "}<span className="pk-line"><span><em>Dr. Sumit Anand</em></span></span>{" "}<span className="pk-line"><span>in Gurugram</span></span></h1>
              <p className="lede">Book your visit with Dr. Sumit Anand on WhatsApp. Tell us who it is for, what hurts and which reports you have. The clinic team will reply with a slot and what to bring. Prefer to talk? Call during clinic hours.</p>
              <div className="ct-live"><StatusChip /></div>
            </div>
            <ul className="ct-ways">
              {ways.map((w, i) => (
                <li key={w.t} className={w.big ? "big" : ""} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="ct-ico"><Icon name={w.icon} size={24} /></span>
                  <p className="label">{w.h}</p>
                  <h2 className="h3">{w.t}</h2>
                  <p>{w.d}</p>
                  <a href={w.go.href} target={w.go.href.startsWith("http") ? "_blank" : undefined} rel="noopener">{w.go.t} <Icon name="arrow" size={16} /></a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec ct-build-sec" id="message">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label on-dark">Message builder</p>
              <h2 className="h2 on-dark">Tap five answers, <em>send</em> one message.</h2>
              <p className="lede on-dark">A clear first message saves a round of questions. Pick your answers and watch the message write itself. Nothing is sent until you press Send in WhatsApp, and you can edit the text there before it goes.</p>
            </div>
            <MsgBuilder />
            <ol className="ct-after">
              {after.map((a, i) => (
                <li key={a.t} data-reveal style={{ transitionDelay: `${i * 80}ms` }}><span>{i + 1}</span><b>{a.t}</b><p>{a.d}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec ct-hours">
          <div className="wrap ct-hours-grid">
            <div data-reveal>
              <p className="label accent">Clinic hours</p>
              <h2 className="h2">When the clinic is <em>open</em>.</h2>
              <p className="lede">Consultations run through the day from Monday to Saturday, with a short clinic on Sunday mornings. Surgery days can shift clinic times, so please book ahead rather than walking in.</p>
              <p className="ct-note">Sunday clinics are short and fill quickly, so book early if a weekday is hard for you. If you are coming for a follow-up after surgery, write the date of your operation in your message. The team can then plan the right time for your wound check or review.</p>
              <p className="ct-em"><Icon name="alert" size={18} /><span>In an emergency, call <a href="tel:108">108</a> or <a href="tel:112">112</a>, or go to the nearest emergency department.</span></p>
            </div>
            <div data-reveal><WeekChart /></div>
          </div>
        </section>

        <section className="sec ct-find paper-2">
          <div className="wrap ct-find-grid">
            <div className="ct-addr" data-reveal>
              <p className="label accent">Find us</p>
              <h2 className="h2">{acc("Miracle Apollo Spectra, *Gurugram*.")}</h2>
              <address>{site.address.line1}<br />{site.address.line2}<br />{site.address.line3}</address>
              <p>The hospital is in the Vatika India Next area of Sector 82. Search for &quot;Miracle Apollo Spectra, Gurugram&quot; in your maps app and ask at the reception for Dr. Sumit Anand's orthopaedic clinic. The reception team can guide you to the right floor. Wheelchairs are available at the entrance for anyone who finds walking difficult.</p>
              <div className="cta-row">
                <a className="btn btn-primary" href={site.mapLink} target="_blank" rel="noopener">Open in Google Maps</a>
                <a className="btn btn-ghost" href="/plan-your-visit/">Plan your visit</a>
              </div>
              <div className="ct-soc"><p>Follow Dr. Anand</p><SocialLinks /></div>
            </div>
            <div className="ct-map" data-reveal="clip"><LazyMap /></div>
          </div>
        </section>

        <section className="sec ct-away">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label accent">Coming from another city</p>
              <h2 className="h2">Travelling for <em>treatment</em>?</h2>
              <p className="lede">Many patients come from across Delhi NCR, other states and abroad. A little planning before you travel makes the visit count.</p>
            </div>
            <ol className="ct-steps">
              {away.map((s, i) => (
                <li key={s.t} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h3">{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
            <div className="ct-away-pics">
              <figure data-reveal="clip"><Shot p={{ ph: "Patient sharing X-ray photos on a phone" }} /></figure>
              <figure data-reveal="clip"><Shot p={{ ph: "Family arriving at Miracle Apollo Spectra reception" }} /></figure>
            </div>
          </div>
        </section>

        <section className="sec ct-second paper-2">
          <div className="wrap ct-second-grid">
            <figure data-reveal="clip"><Shot p={{ src: "tashkent-opd-xray-consultation.webp", alt: "Dr. Sumit Anand reviewing X-rays with a patient" }} /></figure>
            <div data-reveal>
              <p className="label accent">Second opinions</p>
              <h2 className="h2">Told you need surgery? <em>Ask</em> again.</h2>
              <p className="lede">A second opinion is a normal, sensible step before a joint replacement, a revision or a sports injury operation. Dr. Anand will look at your scans and history and explain what he sees in plain words. He will tell you honestly if surgery can wait or is not needed at all.</p>
              <ul className="ct-list">
                <li>Bring every report, X-ray and MRI you have</li>
                <li>Bring the advice or estimate you were given</li>
                <li>Write down your questions before you come</li>
              </ul>
              <a className="btn btn-primary btn-split" href={askWa("a second opinion")} target="_blank" rel="noopener">Ask for a second opinion <span className="ico" aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>

        <PageTail d={{ reviewed: "2026-12-03", faqs,
          related: [
            { href: "/plan-your-visit/", t: "Plan your visit", d: "What to bring and what happens on the day.", icon: "route" },
            { href: "/treatments/", t: "Treatments", d: "Every treatment Dr. Anand offers.", icon: "knee" },
            { href: "/about/", t: "About Dr. Anand", d: "Training, fellowships and approach.", icon: "award" },
          ],
          cta: { head: "Ready when *you* are.", lede: "Send one message on WhatsApp and the clinic team will take it from there.", topic: "an appointment" } }} relHead="Before you *come*." />
      </main>
      <Footer />
      <Reveal />
      <Motion />
    </>
  );
}
