import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import IntlPrices from "@/components/IntlPrices";
import { Chapters } from "@/components/Long";
import { ChapterNav } from "@/components/LongClient";
import { intlChapters, intlFaqs, intlNav } from "@/lib/long/intl";
import { prices } from "@/lib/intl";
import { breadcrumbNode, faqNode, graph, jsonLd, physicianRef, webpageNode } from "@/lib/schema";
import { abs, socialMeta } from "@/lib/seo";
import { askWa, img, site } from "@/lib/site";

const path = "/international-patients/";
const title = "International Patients | Knee and Hip Replacement Prices in USD | Dr. Sumit Anand, Gurugram";
const desc = "Knee and hip replacement in Gurugram for international patients, with package prices in US dollars, a step-by-step travel plan and video follow-up. Dr. Sumit Anand, Apollo Spectra, Sector 82.";

export const metadata: Metadata = {
  title, description: desc,
  alternates: { canonical: abs(path) },
  ...socialMeta(title, desc, path),
};

const Arrow = () => <span aria-hidden="true">→</span>;
const intlWa = askWa("treatment as an international patient");

const journey = [
  { icon: "chat", when: "From home", t: "Send your reports", d: "Share your X-rays, MRI and a short note about your pain on WhatsApp. Photos of the films are enough to start." },
  { icon: "camera", when: "Within days", t: "Video consultation", d: "Dr. Anand reviews your reports with you on a video call, explains your options and whether surgery is likely to help." },
  { icon: "id", when: "Before you book", t: "Written estimate and visa letter", d: "You receive a written estimate in dollars. Ask the team for a medical visa invitation letter for you and one companion." },
  { icon: "plane", when: "Day 1 to 2", t: "Arrive and get checked", d: "Fly into Delhi and reach the hospital by road. Blood tests, an ECG and a physician check confirm you are fit for surgery." },
  { icon: "knee", when: "Day 2 to 7", t: "Surgery and hospital stay", d: "Most people stand on the day after surgery and go home from hospital in 3 to 4 days, walking with a walker." },
  { icon: "clock", when: "Until about day 15", t: "Recover nearby", d: "Daily physiotherapy and a review visit around day 15 to check the wound and the bend. Plan to stay in Gurugram about 3 weeks." },
  { icon: "globe", when: "Back home", t: "Video follow-up", d: "You fly home with a written exercise plan. Follow-up reviews continue over video, with X-rays taken near you." },
];

const why = [
  { icon: "cap", t: "Fellowship-trained abroad", d: "Joint replacement fellowships in Englewood (USA), Dresden (Germany) and Schulthess Klinik, Zurich, after training at AIIMS, New Delhi.", k: "w1" },
  { icon: "knee", t: "Total knee resurfacing", d: "Less bone cut, the posterior cruciate ligament kept, no muscle cut, and high-flex implants for deep bending.", k: "w2" },
  { icon: "scan", t: "Robot/navigation for difficult knees", d: "Alignment measured live in theatre, which matters most in badly bent knees.", k: "w3" },
  { icon: "users", t: "One surgeon, start to finish", d: "The surgeon who sees you on video is the surgeon who operates and reviews you.", k: "w4" },
  { icon: "pin", t: "Seeing patients in Tashkent", d: "Dr. Anand runs a visiting OPD in Uzbekistan. Ask about the next dates to meet him before you travel.", k: "w5" },
];

const faqs = [
  { q: "What does the package price include?", a: "The package covers the planned operation and hospital stay. What exactly is included (room type, implant, medicines, physiotherapy, tests) is confirmed in your written estimate before you travel, so there are no surprises." },
  { q: "Why is robotic surgery priced higher?", a: "Robotic and robot/navigation surgery uses extra equipment and disposables in theatre. Dr. Anand explains whether it adds anything for your joint, so you only pay for it when it helps." },
  { q: "How long should I plan to stay in India?", a: "For a knee or hip replacement, plan for about 3 weeks: a few days of tests, 3 to 4 days in hospital, then physiotherapy and a review visit around day 15 before you fly home." },
  { q: "Can both knees be done in one trip?", a: "Often, yes. Both knees can be replaced on the same day or a few days apart, depending on your heart and lung health and your blood count. This is decided after your tests." },
  { q: "Can a family member stay with me?", a: "Yes. One companion usually travels with the patient. Ask the team about a visa invitation letter for your companion and about staying with you in hospital." },
  { q: "How do I pay?", a: "Payment details are shared with your written estimate. Prices are in US dollars, and the hospital confirms the accepted payment methods before you travel." },
  { q: "What if I need help after I go home?", a: "Follow-up continues over video at the planned intervals. You can share X-rays taken near you, and message the team on WhatsApp if anything worries you." },
];

const allFaqs = [...faqs, ...intlFaqs];

const ld = graph([
  webpageNode({ path, name: title, description: desc, type: "MedicalWebPage", about: [physicianRef()], breadcrumbId: `${abs(path)}#breadcrumb` }),
  breadcrumbNode([{ name: "Home", path: "/" }, { name: "International patients", path }], `${abs(path)}#breadcrumb`),
  faqNode(allFaqs, `${abs(path)}#faq`),
]);

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />

        {/* HERO */}
        <section className="sec ix-hero-sec">
          <div className="panel ix-hero">
            <nav className="crumbs on-dark" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">International patients</li></ol></nav>
            <div className="ix-hero-grid">
              <div className="ix-copy">
                <p className="label on-dark"><span className="ey-dot" aria-hidden="true" />International patients</p>
                <h1 className="h1 on-dark ix-h1">
                  <span className="ix-line"><span>Knee and hip</span></span>
                  <span className="ix-line"><span>surgery, priced</span></span>
                  <span className="ix-line"><span>in <em>dollars</em>.</span></span>
                </h1>
                <p className="on-dark-soft ix-lede">Clear package prices, a video consultation before you travel and one surgeon from your first message to your last review. Dr. Sumit Anand operates at {site.hospital}, Sector 82, Gurugram, near New Delhi.</p>
                <div className="cta-row">
                  <a className="btn btn-primary btn-split" href={intlWa} target="_blank" rel="noopener">Send your reports <span className="ico"><Arrow /></span></a>
                  <a className="btn btn-glass" href="#prices">See prices</a>
                </div>
              </div>
              <div className="ix-globe" aria-hidden="true">
                <svg viewBox="0 0 420 420">
                  <defs>
                    <radialGradient id="ixG" cx="40%" cy="35%"><stop offset="0" stopColor="#2A2B2E" /><stop offset="1" stopColor="#0E0F10" /></radialGradient>
                    <radialGradient id="ixHi" cx="34%" cy="26%" r="55%"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
                    <linearGradient id="ixRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E7C121" stopOpacity=".1" /><stop offset="1" stopColor="#E7C121" stopOpacity=".8" /></linearGradient>
                    <pattern id="ixDots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.3" fill="#E7C121" fillOpacity=".22" /></pattern>
                    <clipPath id="ixClip"><circle cx="210" cy="210" r="170" /></clipPath>
                    <filter id="ixSh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#000" floodOpacity=".5" /></filter>
                    <path id="ixA1" d="M60 150 C120 40 250 60 262 196" />
                    <path id="ixA2" d="M330 90 C350 140 320 180 262 196" />
                    <path id="ixA3" d="M90 320 C140 260 210 240 262 196" />
                  </defs>
                  <circle cx="210" cy="210" r="170" fill="url(#ixG)" className="ix-earth" />
                  <g clipPath="url(#ixClip)">
                    <path d="M70 120 C100 90 150 84 170 110 C186 132 160 150 172 176 C186 206 150 220 120 206 C92 194 96 160 78 150 C66 142 62 130 70 120 Z M230 70 C270 60 320 80 336 120 C346 146 320 150 300 140 C280 130 262 150 250 132 C240 116 214 86 230 70 Z M240 210 C270 196 310 210 330 240 C350 270 330 320 290 330 C262 336 250 300 256 270 C260 248 226 226 240 210 Z M120 260 C150 250 180 270 176 300 C172 330 140 346 116 330 C96 316 100 270 120 260 Z" fill="url(#ixDots)" />
                  </g>
                  <circle cx="210" cy="210" r="170" fill="url(#ixHi)" />
                  <circle cx="210" cy="210" r="170" fill="none" stroke="url(#ixRim)" strokeWidth="2" />
                  <g className="ix-grid">
                    <ellipse cx="210" cy="210" rx="170" ry="60" /><ellipse cx="210" cy="210" rx="170" ry="120" />
                    <ellipse cx="210" cy="210" rx="60" ry="170" /><ellipse cx="210" cy="210" rx="120" ry="170" />
                    <path d="M40 210 H380 M210 40 V380" />
                  </g>
                  <use href="#ixA1" className="ix-arc" /><use href="#ixA2" className="ix-arc a2" /><use href="#ixA3" className="ix-arc a3" />
                  <circle cx="60" cy="150" r="5" className="ix-from" /><circle cx="330" cy="90" r="5" className="ix-from" /><circle cx="90" cy="320" r="5" className="ix-from" />
                  <g className="ix-plane"><path d="M-9 0 L9 0 M0 0 L-5 -7 M0 0 L-5 7 M-8 0 L-11 -4 M-8 0 L-11 4" /></g>
                  <g className="ix-plane p2"><path d="M-9 0 L9 0 M0 0 L-5 -7 M0 0 L-5 7 M-8 0 L-11 -4 M-8 0 L-11 4" /></g>
                  <g className="ix-plane p3"><path d="M-9 0 L9 0 M0 0 L-5 -7 M0 0 L-5 7 M-8 0 L-11 -4 M-8 0 L-11 4" /></g>
                  <circle cx="262" cy="196" r="22" className="ix-pulse" />
                  <circle cx="262" cy="196" r="8" className="ix-pin" />
                  <text x="280" y="226" className="ix-city">Gurugram</text>
                  <g className="ix-pass" filter="url(#ixSh)">
                    <g transform="translate(-6 312) rotate(-5)">
                      <rect width="236" height="84" rx="14" fill="#F4F4F2" />
                      <rect x="184" width="52" height="84" rx="14" fill="#E7C121" />
                      <rect x="184" width="16" height="84" fill="#E7C121" />
                      <path d="M184 8 V76" stroke="#111" strokeOpacity=".3" strokeDasharray="3 4" />
                      <text x="16" y="22" className="ix-pass-k">E-MEDICAL VISA</text>
                      <text x="16" y="56" className="ix-pass-c">DEL</text>
                      <path d="M78 48 h34 m-7 -6 7 6 -7 6" stroke="#111" strokeWidth="2" fill="none" strokeLinecap="round" />
                      <text x="120" y="56" className="ix-pass-c">GGN</text>
                      <text x="16" y="74" className="ix-pass-s">Patient + 1 companion</text>
                      <path d="M210 31 v22 M199 42 h22" stroke="#111" strokeWidth="3" strokeLinecap="round" />
                    </g>
                  </g>
                </svg>
              </div>
            </div>
            <ul className="ix-stats">
              <li data-reveal><b>USD 4,000</b><span>knee replacement, from</span></li>
              <li data-reveal><b>~3 weeks</b><span>typical stay in India</span></li>
              <li data-reveal><b>Video</b><span>consultation before you fly</span></li>
              <li data-reveal><b>1 surgeon</b><span>from first call to follow-up</span></li>
            </ul>
          </div>
        </section>

        {/* PRICES */}
        <section className="sec" id="prices">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Package prices</p>
                <h2 className="h2">Pick your joint. See the <em>price</em>.</h2>
              </div>
              <p className="lede">Prices in US dollars for international patients. Choose the joint, one or both sides, and standard or robotic surgery.</p>
            </div>
            <div data-reveal><IntlPrices /></div>
            <div className="ix-table" data-reveal>
              <h3 className="h3">All packages</h3>
              <ul>
                {prices.map((p, i) => (
                  <li key={p.t} style={{ ["--w" as string]: `${(p.usd / 9500) * 100}%`, transitionDelay: `${i * 60}ms` }}>
                    <span className="ix-t">{p.t}{p.robotic && <i>Robotic</i>}</span>
                    <span className="ix-bar" aria-hidden="true"><i /></span>
                    <b>USD {p.usd.toLocaleString("en-US")}</b>
                  </li>
                ))}
              </ul>
              <p className="fine">Prices for 2026, per patient, and subject to change. Your final cost depends on your medical tests and is confirmed in a written estimate before you travel.</p>
            </div>
          </div>
        </section>

        {/* JOURNEY */}
        <section className="sec paper-2 rounded-top" id="journey">
          <div className="wrap ix-j-grid">
            <div className="ix-j-head" data-reveal>
              <p className="label">Your trip, step by step</p>
              <h2 className="h2">From your first message to the <em>flight home</em>.</h2>
              <p className="lede">Most of the planning happens before you travel, so your time in India is spent on surgery and recovery.</p>
              <a className="btn btn-primary" href={intlWa} target="_blank" rel="noopener">Start on WhatsApp</a>
            </div>
            <ol className="ix-j">
              {journey.map((s, i) => (
                <li key={s.t} data-reveal>
                  <span className="ix-j-ico"><Icon name={s.icon} size={22} /></span>
                  <div>
                    <p className="label accent">{String(i + 1).padStart(2, "0")} · {s.when}</p>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* LONG-FORM GUIDE */}
        <ChapterNav items={intlNav} />
        <div className="lg-wrap" id="guide">
          <Chapters chapters={intlChapters} />
        </div>

        {/* WHY */}
        <section className="sec" id="why">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">Why patients travel to him</p>
              <h2 className="h2">Trained in three countries. Operating <em>in one</em>.</h2>
            </div>
            <div className="ix-why">
              <figure className="ix-photo" data-reveal="clip">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("tashkent-opd-xray-consultation.webp")} alt="Dr. Sumit Anand explaining an X-ray to a patient at his visiting OPD in Tashkent" width={1400} height={1173} loading="lazy" />
                <figcaption><span className="label">Visiting OPD · Tashkent, Uzbekistan</span>Explaining an X-ray to a patient</figcaption>
              </figure>
              {why.map((w) => (
                <article key={w.t} className={`ix-card ${w.k}`} data-reveal>
                  <span className="ix-ico"><Icon name={w.icon} size={26} /></span>
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec paper-2 rounded-top" id="faq">
          <div className="wrap faq-grid">
            <div className="nap" data-reveal>
              <p className="label">Before you travel</p>
              <h2 className="h2">Questions from <em>abroad</em>.</h2>
              <dl>
                <div><dt>Where</dt><dd>{site.address.line1}, {site.address.line2}, {site.address.line3}</dd></div>
                <div><dt>WhatsApp</dt><dd><a href={intlWa} target="_blank" rel="noopener">{site.phoneDisplay}</a></dd></div>
                <div><dt>Nearest airport</dt><dd>Indira Gandhi International Airport, New Delhi</dd></div>
              </dl>
            </div>
            <div className="faqs">
              {allFaqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="sec cta">
          <div className="wrap cta-in" data-reveal>
            <p className="label">Start from home</p>
            <h2 className="h1 cta-h">Send your X-rays. Get a <em>plan</em>.</h2>
            <p className="lede">A photo of your X-ray and a few lines about your pain are enough for the first step.</p>
            <div className="cta-row center">
              <a className="btn btn-primary btn-split" href={intlWa} target="_blank" rel="noopener">WhatsApp {site.phoneDisplay} <span className="ico"><Arrow /></span></a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
