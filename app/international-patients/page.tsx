import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import HeroCreds from "@/components/HeroCreds";
import IntlPrices from "@/components/IntlPrices";
import IntlEnquiry from "@/components/IntlEnquiry";
import IntlGlobe from "@/components/IntlGlobe";
import { Chapters } from "@/components/Long";
import { Motion } from "@/components/Tx";
import { intlChapters, intlFaqs } from "@/lib/long/intl";
import { inclusions, intlRoutes } from "@/lib/intl";
import { breadcrumbNode, faqNode, graph, jsonLd, physicianRef, webpageNode } from "@/lib/schema";
import { abs, socialMeta } from "@/lib/seo";
import { img, site } from "@/lib/site";

const path = "/international-patients/";
const title = "International Patients | Knee and Hip Replacement Prices in USD | Dr. Sumit Anand, Gurugram";
const desc = "Knee and hip replacement in India for international patients: package prices in US dollars, a video consultation with Dr. Sumit Anand before you travel, and video follow-up after you go home. Apollo Spectra Hospital, Gurugram.";

export const metadata: Metadata = {
  title, description: desc,
  alternates: { canonical: abs(path) },
  ...socialMeta(title, desc, path),
};

const Arrow = () => <span aria-hidden="true">→</span>;

const facts = [
  { icon: "id", n: "USD 4,000", t: "starting package price, for one knee replacement" },
  { icon: "clock", n: "About 3 weeks", t: "typical stay in India, from tests to your final review" },
  { icon: "camera", n: "Video call", t: "with Dr. Anand before you book any travel" },
  { icon: "users", n: "Up to 2", t: "family members can travel with you on a medical attendant visa" },
];

const ribbon = ["Package prices in US dollars", "Video call before you travel", "Written estimate before you book", "Medical visa letter from the hospital", "About 3 weeks in India", "Video follow-up after you go home"];

const journey = [
  { icon: "chat", when: "From home", t: "Send your reports", d: "Send your X-rays, any MRI and a short note about your pain, on WhatsApp or by email. Phone photos of the X-ray films are enough to start." },
  { icon: "camera", when: "Within days", t: "Video consultation", d: "Dr. Anand goes through your reports with you on a video call, explains your options and tells you whether surgery is likely to help." },
  { icon: "id", when: "Before you book travel", t: "Written estimate and visa letter", d: "You receive a written estimate in US dollars and, if you go ahead, the hospital letter you need for your medical visa." },
  { icon: "plane", when: "Days 1 to 2", t: "Arrive and get checked", d: "Fly into Delhi and travel to the hospital by road. Blood tests, an ECG (heart tracing) and a physician check confirm you are fit for surgery." },
  { icon: "knee", when: "Days 2 to 7", t: "Surgery and hospital stay", d: "Most people stand with help the day after surgery and leave hospital after 3 to 4 days, walking with a walker." },
  { icon: "clock", when: "Until about day 21", t: "Recover nearby", d: "Daily physiotherapy near the hospital, a check of the wound and the bend around day 15, and a final review before you fly." },
  { icon: "globe", when: "Back home", t: "Video follow-up", d: "You fly home with a written exercise plan. Reviews continue over video, with X-rays taken near where you live." },
];

const same = ["Video call", "Surgery", "Day 15 review", "Video follow-up"];

const creds = [
  { k: "Qualifications", v: site.degrees },
  { k: "Training", v: "All India Institute of Medical Sciences (AIIMS), New Delhi" },
  { k: "Fellowships", v: "Joint replacement fellowships in Englewood (USA), Dresden (Germany) and at Schulthess Klinik, Zurich (Switzerland)" },
  { k: "Experience", v: `${site.experienceYears}+ years in orthopaedics` },
  { k: "Registration", v: site.registration },
  { k: "Research", v: "Co-author of published studies on knee and hip replacement (2019, 2023 and 2024)" },
];

const approach = [
  { icon: "knee", t: "Total knee resurfacing", d: "Less bone removed, the posterior cruciate ligament (a key knee ligament) kept, no muscle cut, and implants designed for deep bending." },
  { icon: "scan", t: "Robotic-assisted surgery for difficult knees", d: "The leg's alignment is measured during the operation, which helps most when a knee is badly bent." },
  { icon: "pin", t: "A visiting clinic in Tashkent", d: "Dr. Anand also sees patients in Tashkent, Uzbekistan. Ask the team for the next dates if you would like to meet him in person first." },
];

const faqs = [
  { q: "What does the package price include?", a: "The package covers your planned operation and your hospital stay. The details (room type, implant, tests, medicines and physiotherapy) are listed in your written estimate before you book travel. Flights, visa fees, your hotel after discharge and food are not included." },
  { q: "Why does robotic-assisted surgery cost more?", a: "It uses extra equipment and single-use parts in the operating room. Dr. Anand tells you on the video call whether it adds anything for your joint, so you only pay for it when it helps." },
  { q: "How long should I plan to stay in India?", a: "For a knee or hip replacement, plan for about 3 weeks: a day or two of tests, 3 to 4 days in hospital, then daily physiotherapy and a check-up around day 15 before you fly home." },
  { q: "Can both knees be done in one trip?", a: "Often, yes. Both knees can be replaced on the same day or a few days apart, depending on your heart and lung health and your blood count. This is decided after your tests." },
  { q: "Can a family member come with me?", a: "Yes. Up to two family members can usually travel with you on an e-Medical Attendant visa. Ask the team for their visa letters and about a family member staying with you in hospital." },
  { q: "How do I pay?", a: "Payment details come with your written estimate. Prices are in US dollars, and the hospital confirms which payment methods it accepts before you travel." },
  { q: "What if I need help after I go home?", a: "Follow-up continues over video at about six weeks, three months, six months and a year. You can share X-rays taken near you and message the team on WhatsApp or by email if anything worries you." },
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

        {/* HERO: same light layout as the home page */}
        <section className="hero ixp-hero" id="top">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">International patients</li></ol></nav>
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="label eyebrow"><span className="ey-dot" aria-hidden="true" />International patients · Knee and hip replacement</p>
                <h1 className="h1 ixp-h1">
                  <span className="ix-line"><span>Knee and hip replacement</span></span>{" "}
                  <span className="ix-line"><span>in India for <em>international</em></span></span>{" "}
                  <span className="ix-line"><span>patients</span></span>
                </h1>
                <p className="lede">Package prices in US dollars, a video consultation with Dr. Sumit Anand before you travel, and the same surgeon from your first message to your last follow-up. Surgery is at {site.hospital}, Gurugram, about an hour by road from Delhi airport.</p>
                <div className="cta-row">
                  <a className="btn btn-primary btn-split" href="#contact">Send your reports <span className="ico"><Arrow /></span></a>
                  <a className="btn btn-ghost" href="#prices">See package prices</a>
                </div>
                <ul className="ixp-ticks">
                  <li><Icon name="check" size={16} />Prices in US dollars</li>
                  <li><Icon name="check" size={16} />Video call before you fly</li>
                  <li><Icon name="check" size={16} />Follow-up by video at home</li>
                </ul>
              </div>
              <div className="hero-art">
                <div className="ixp-flip">
                  <div className="ixp-flipper">
                    <figure className="ixp-face front">
                      <picture>
                        <source media="(max-width: 899px)" srcSet={img("dr-sumit-anand-square.webp")} width={1000} height={1000} />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img("dr-sumit-anand.webp")} alt="Dr. Sumit Anand, joint replacement surgeon, in a white coat" width={956} height={1200} fetchPriority="high" />
                      </picture>
                      <figcaption><span className="label">Your surgeon</span>Dr. Sumit Anand</figcaption>
                    </figure>
                    <figure className="ixp-face back">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img("miracles-apollo-spectra-exterior-day.webp")} alt="Apollo Spectra Hospital, Sector 82, Gurugram" width={1400} height={933} loading="lazy" />
                      <figcaption><span className="label">Your hospital</span>Apollo Spectra, Gurugram</figcaption>
                    </figure>
                  </div>
                </div>
                <div className="ixp-pcard" aria-label="Package prices from">
                  <p className="label accent">Packages from</p>
                  <p><span>Knee</span><b>USD 4,000</b></p>
                  <p><span>Hip</span><b>USD 5,200</b></p>
                </div>
                <svg className="hero-ring" viewBox="0 0 200 200" aria-hidden="true">
                  <defs><path id="ixring" d="M100 100 m-80 0 a80 80 0 1 1 160 0 a80 80 0 1 1 -160 0" /></defs>
                  <text><textPath href="#ixring" textLength="495">INTERNATIONAL PATIENTS · KNEE · HIP · USD PACKAGES ·</textPath></text>
                </svg>
                <HeroCreds />
              </div>
            </div>
          </div>
          <div className="pk-ribbon ixp-ribbon" aria-hidden="true"><div>{[...ribbon, ...ribbon].map((r, i) => <span key={i}><i />{r}</span>)}</div></div>
          <ul className="sr">{ribbon.map((r) => <li key={r}>{r}</li>)}</ul>
        </section>

        {/* AT A GLANCE: real globe in a deep card, flights landing in Gurugram */}
        <section className="sec ixw" aria-labelledby="ixw-h">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">At a glance</p>
                <h2 className="h2" id="ixw-h">Planned from home, treated in <em>Gurugram</em></h2>
              </div>
              <p className="lede">You send your reports, speak with Dr. Anand on video and receive a written estimate, all before you travel. You book flights only once you have a clear plan.</p>
            </div>
            <div className="ixw-card" data-reveal>
              <IntlGlobe />
              <div className="ixw-legend">
                <p className="ixw-chip">International patients</p>
                <p className="ixw-k">Flights shown from</p>
                <ul>{intlRoutes.map((r) => <li key={r.label}><i />{r.label}</li>)}</ul>
                <p className="ixw-k">Surgery in</p>
                <ul><li className="in"><i />Gurugram, India</li></ul>
              </div>
              <ul className="ixw-facts">
                {facts.map((f) => (
                  <li key={f.n}><span className="ixp-fi"><Icon name={f.icon} size={18} /></span><span><b>{f.n}</b>{f.t}</span></li>
                ))}
              </ul>
              <p className="ixw-hint"><Icon name="hand" size={16} />Drag to turn the globe</p>
            </div>
          </div>
        </section>

        {/* PRICES */}
        <section className="sec ixp-dots" id="prices">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Package prices</p>
                <h2 className="h2">Package prices in US <em>dollars</em></h2>
              </div>
              <p className="lede">Choose your joint and technique to see the price, or compare all eight packages in the table below.</p>
            </div>
            <div data-reveal><IntlPrices /></div>
          </div>
        </section>

        {/* WHAT THE PRICE COVERS */}
        <section className="sec ixp-inc-sec" id="included">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">What the price covers</p>
              <h2 className="h2">What is included, and what is <em>not</em></h2>
              <p className="lede">Before you book any travel, you receive a written estimate that lists exactly what you are paying for.</p>
            </div>
            <div className="ixp-inc">
              <article className="ixp-inc-c yes" data-reveal>
                <span className="ixp-inc-ico"><Icon name="check" size={22} /></span>
                <h3>Included in the package</h3>
                <ul>{inclusions.included.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
              <article className="ixp-inc-c doc" data-reveal style={{ transitionDelay: "80ms" }}>
                <span className="ixp-inc-ico"><Icon name="book" size={22} /></span>
                <h3>Listed in your written estimate</h3>
                <ul>{inclusions.confirmed.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
              <article className="ixp-inc-c no" data-reveal style={{ transitionDelay: "160ms" }}>
                <span className="ixp-inc-ico"><Icon name="plane" size={22} /></span>
                <h3>Not included</h3>
                <ul>{inclusions.excluded.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            </div>
            <p className="ixp-inc-note" data-reveal><b>What changes the price:</b> the joint (a hip costs more than a knee), one side or both, and standard or robotic-assisted surgery. Plan your own budget for about 3 weeks of travel and stay, with a little extra in case you need a few more days.</p>
          </div>
        </section>

        {/* YOUR SURGEON */}
        <section className="sec paper-2 rounded-top" id="surgeon">
          <div className="wrap">
            <div className="ixp-doc">
              <div className="ixp-doc-art" data-reveal>
              <figure className="ixp-doc-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("dr-sumit-anand-white-coat.webp")} alt="Dr. Sumit Anand, joint replacement and sports injury surgeon" width={1254} height={1254} loading="lazy" />
              </figure>
                <div className="anno ixp-ch c1"><span className="label">Trained at</span><b>AIIMS, New Delhi</b></div>
                <div className="anno ixp-ch c2"><span className="label">Fellowships</span><b>USA · Germany · Switzerland</b></div>
                <div className="anno ixp-ch c3"><span className="label">Registered</span><b>Delhi Medical Council</b></div>
              </div>
              <div className="ixp-doc-t" data-reveal>
                <p className="label">Your surgeon</p>
                <h2 className="h2">Dr. Sumit <em>Anand</em></h2>
                <p className="lede">Joint replacement and sports injury surgeon at {site.hospital}, Gurugram. He sees you on the video call, does your operation and reviews you afterwards.</p>
                <dl className="ixp-creds">
                  {creds.map((c) => <div key={c.k}><dt>{c.k}</dt><dd>{c.v}</dd></div>)}
                </dl>
                <a className="tlink" href="/about/">Read Dr. Anand&apos;s full profile <Arrow /></a>
              </div>
            </div>

            <div className="ixp-same" data-reveal>
              <p className="label">One surgeon, start to finish</p>
              <ol>{same.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, "0")}</span>{s}</li>)}</ol>
              <p className="fine">The surgeon who speaks with you on video is the surgeon who operates and reviews you.</p>
            </div>

            <div className="ixp-how">
              <figure className="ixp-how-photo" data-reveal="clip">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("tashkent-opd-xray-consultation.webp")} alt="Dr. Sumit Anand explaining an X-ray to a patient at his visiting clinic in Tashkent" width={1400} height={1173} loading="lazy" />
                <figcaption>Explaining an X-ray to a patient at his visiting clinic in Tashkent, Uzbekistan</figcaption>
              </figure>
              {approach.map((a, i) => (
                <article key={a.t} className="ixp-how-c" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="ixp-how-ico"><Icon name={a.icon} size={24} /></span>
                  <h3>{a.t}</h3>
                  <p>{a.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="sec ixp-dots" id="how-it-works">
          <div className="wrap ix-j-grid">
            <div className="ix-j-head" data-reveal>
              <p className="label">Step by step</p>
              <h2 className="h2">How it <em>works</em></h2>
              <p className="lede">Most of the planning happens from home, so your time in India goes to surgery and recovery.</p>
              <a className="btn btn-primary" href="#contact">Send your reports</a>
              <div className="ixp-stack" data-par="-0.04">
                <figure className="ixp-st a">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img("tashkent-opd-knee-examination.webp")} alt="Dr. Sumit Anand examining a patient's knee" width={968} height={960} loading="lazy" />
                  <figcaption>Examining a knee</figcaption>
                </figure>
                <figure className="ixp-st b">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img("knee-replacement-surgery-team.webp")} alt="Dr. Sumit Anand and the team during a knee replacement" width={1050} height={1400} loading="lazy" />
                  <figcaption>In the operating room with his team</figcaption>
                </figure>
              </div>
            </div>
            <ol className="ix-j ixp-j">
              {journey.map((s, i) => (
                <li key={s.t} data-reveal>
                  <span className="ix-j-ico"><Icon name={s.icon} size={22} /></span>
                  <div>
                    <p className="label accent">Step {i + 1} · {s.when}</p>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* GUIDE: plain chapters in the site's light and cream tones */}
        <div className="lg-wrap ixp-guide" id="guide">
          <Chapters chapters={intlChapters} />
        </div>

        {/* HOSPITAL */}
        <section className="sec" id="hospital">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Where you have surgery</p>
                <h2 className="h2">{site.hospital}, <em>Gurugram</em></h2>
              </div>
              <p className="lede">Your operation, hospital stay and check-ups all take place here, in Sector 82, Gurugram, near New Delhi.</p>
            </div>
            <div className="ixp-hosp">
              <figure className="ixp-hosp-a" data-reveal="clip">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("miracles-apollo-spectra-exterior-day.webp")} alt="Apollo Spectra Hospital, Sector 82, Gurugram, from the outside" width={1400} height={933} loading="lazy" data-par="0.06" />
              </figure>
              <figure className="ixp-hosp-b" data-reveal="clip">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("hospital-reception-lounge.webp")} alt="Reception and waiting lounge at Apollo Spectra Hospital, Sector 82" width={1400} height={788} loading="lazy" data-par="0.05" />
              </figure>
              <dl className="ixp-hosp-d" data-reveal>
                <div><dt>Address</dt><dd>{site.address.line1}, {site.address.line2}, {site.address.line3}</dd></div>
                <div><dt>Nearest airport</dt><dd>Indira Gandhi International Airport, New Delhi, usually about an hour by road</dd></div>
                <div><dt>Clinic hours</dt><dd>Mon to Sat, 10 am to 8 pm, and Sun, 10:30 am to 12 pm (India time)</dd></div>
                <div><dd><a className="tlink" href={site.mapLink} target="_blank" rel="noopener">Open in Google Maps <Arrow /></a></dd></div>
              </dl>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec paper-2 rounded-top" id="faq">
          <div className="wrap faq-grid">
            <div className="nap" data-reveal>
              <p className="label">Questions</p>
              <h2 className="h2">Questions from international <em>patients</em></h2>
              <p className="lede ixp-faq-lede">Can&apos;t find your answer? Ask in your message and Dr. Anand&apos;s team will reply.</p>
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

        {/* CONTACT */}
        <section className="sec ixp-contact ixp-dots" id="contact">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Start from home</p>
                <h2 className="h2">Send your reports to get <em>started</em></h2>
              </div>
              <p className="lede">A photo of your X-ray and a few lines about your pain are enough for the first step.</p>
            </div>
            <div data-reveal><IntlEnquiry /></div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
      <Motion />
    </>
  );
}
