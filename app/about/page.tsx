import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import StatusChip from "@/components/StatusChip";
import Carousel, { type Slide } from "@/components/Carousel";
import Icon from "@/components/Icon";
import AboutStory, { accent } from "@/components/AboutStory";
import { Pubs, Stats, Treats } from "@/components/AboutBits";
import { aboutFaqs, doctorFacts, keyFacts, roles, ways } from "@/lib/about";
import { breadcrumbNode, faqNode, graph, jsonLd as serializeLd, physicianRef, webpageNode } from "@/lib/schema";
import { doctorImage, socialMeta } from "@/lib/seo";
import { askWa, bookWa, site, pic } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Dr. Sumit Anand, Orthopaedic Surgeon in Gurugram",
  description: "Dr. Sumit Anand, MS (Ortho), FACS, is a knee and hip replacement surgeon in Gurugram. He trained at AIIMS with fellowships in USA, Germany, Switzerland.",
  alternates: { canonical: `https://${site.domain}/about/` },
  ...socialMeta("About Dr. Sumit Anand, Orthopaedic Surgeon in Gurugram", "Dr. Sumit Anand, MS (Ortho), FACS, is a knee and hip replacement surgeon in Gurugram. He trained at AIIMS with fellowships in USA, Germany, Switzerland.", "/about/", doctorImage),
};

const photos: Slide[] = [
  { src: "aiims-arthroplasty-update-2016.webp", place: "AIIMS, New Delhi", caption: "5th AIIMS Arthroplasty Update, 2016", w: 1200, h: 900 },
  { src: "englewood-knee-replacement-theatre.webp", place: "Englewood Hospital, New Jersey, USA", caption: "Knee replacement in theatre with the arthroplasty team", w: 1200, h: 900 },
  { src: "englewood-fellowship-colleague.webp", place: "Englewood Hospital, New Jersey, USA", caption: "Between cases with a fellow surgeon", w: 1200, h: 900 },
  { src: "dresden-morning-conference.webp", place: "Carl Gustav Carus, Dresden, Germany", caption: "The daily X-ray conference that plans every case", w: 1200, h: 900 },
  { src: "dresden-fellowship-certificate.webp", place: "Carl Gustav Carus, Dresden, Germany", caption: "Receiving the fellowship certificate", w: 1200, h: 900 },
  { src: "schulthess-klinik-zurich.webp", place: "Schulthess Klinik, Zurich, Switzerland", caption: "Revision arthroplasty fellowship", w: 1200, h: 900 },
  { src: "knee-replacement-surgery-team.webp", place: "Gurugram", caption: "Operating with his surgical team", w: 1200, h: 900 },
];

const Arrow = () => <span aria-hidden="true">→</span>;

const path = "/about/";
const url = `https://${site.domain}${path}`;
const jsonLd = graph([
  webpageNode({
    path,
    name: metadata.title as string,
    description: metadata.description as string,
    type: "ProfilePage",
    dateModified: site.coreUpdated,
    mainEntity: physicianRef(),
    breadcrumbId: `${url}#breadcrumb`,
    primaryImage: site.photo.path,
  }),
  breadcrumbNode([{ name: "Home", path: "/" }, { name: "About Dr. Sumit Anand", path }], `${url}#breadcrumb`),
  faqNode(aboutFaqs, `${url}#faq`),
]);

export default function About() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="about">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeLd(jsonLd) }} />

        {/* HERO */}
        <section className="ab-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol><li><a href="/">Home</a></li><li aria-current="page">About Dr. Sumit Anand</li></ol>
            </nav>
            <div className="ab-hero-grid">
              <div className="ab-copy">
                <p className="label eyebrow"><span className="ey-dot" aria-hidden="true" />About your surgeon</p>
                <h1 className="h1 ab-h1">Dr. Sumit Anand, <em>knee and hip</em> replacement surgeon in Gurugram</h1>
                <p className="lede">
                  Dr. Sumit Anand is an orthopaedic surgeon. His main work is knee and hip replacement, redo (revision) replacement and keyhole surgery for sports injuries. He trained at AIIMS, New Delhi, and in New Jersey, Dresden and Zurich. Today he sees patients and operates at Miracle Apollo Spectra, Gurugram.
                </p>
                <div className="cta-row">
                  <a className="btn btn-primary btn-split" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp <span className="ico"><Arrow /></span></a>
                  <a className="btn btn-ghost" href="#story">Read his story</a>
                </div>
                <StatusChip />
              </div>
              <div className="ab-portrait">
                <div className="ab-arch">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img {...pic(site.photo.file)} alt={site.photo.alt} width={956} height={1200} fetchPriority="high" />
                </div>
                <p className="ab-cap"><b>{site.name}</b>, {site.degrees}<br />{site.role}</p>
                <svg className="ab-orbit" viewBox="0 0 500 500" aria-hidden="true">
                  <circle cx="250" cy="250" r="236" />
                  <circle cx="250" cy="14" r="6" className="o-dot" />
                </svg>
                <dl className="ab-facts" data-reveal>
                  {keyFacts.map((f) => (
                    <div key={f.k}>
                      <dt><Icon name={f.icon} size={18} />{f.k}</dt>
                      <dd>{f.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="sec-tight">
          <div className="wrap"><Stats /></div>
        </section>

        {/* FACTS */}
        <section className="sec-tight" id="facts">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">Quick facts</p>
              <h2 className="h2">Dr. Sumit Anand at a <em>glance</em>.</h2>
            </div>
            <ul className="roles ab-plain">
              {doctorFacts.map((f) => <li key={f}><span className="r-ico"><Icon name="check" size={20} /></span>{f}</li>)}
            </ul>
          </div>
        </section>

        {/* STORY */}
        <section className="sec" id="story">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">His path</p>
              <h2 className="h2">From Mumbai to Zurich, and back to <em>Gurugram</em>.</h2>
              <p className="lede">Six chapters, about twenty years. Scroll through them, and the drawing on the left follows along.</p>
            </div>
            <AboutStory />
          </div>
        </section>

        {/* PHOTOS */}
        <section className="sec paper-2 rounded-top" id="photos">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">In pictures</p>
                <h2 className="h2">Theatres, conferences and <em>classrooms</em>.</h2>
              </div>
              <p className="lede">Real photographs from his training and practice. Nothing here is a stock photo.</p>
            </div>
            <Carousel slides={photos} />
          </div>
        </section>

        {/* HOW HE WORKS */}
        <section className="sec" id="how">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">How he works</p>
                <h2 className="h2">Four things you can <em>expect</em>.</h2>
              </div>
              <p className="lede">Good joint surgery starts long before the operating theatre. These are the habits behind every consultation.</p>
            </div>
            <ul className="ways">
              {ways.map((w, i) => (
                <li key={w.t} className="way" data-reveal tabIndex={0}>
                  <span className="way-n">0{i + 1}</span>
                  <span className="way-ico"><Icon name={w.icon} size={30} /></span>
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* WHAT HE TREATS */}
        <section className="sec paper-2 rounded-top" id="treats">
          <div className="wrap tr-grid">
            <div className="sec-head" data-reveal>
              <p className="label">What he treats</p>
              <h2 className="h2">Knees and hips, <em>mostly</em>.</h2>
              <p className="lede">Choose an area to see the problems he sees most often. Your own plan is decided only after he examines you.</p>
              <a className="tlink" href="/#treatments">See all treatments <Arrow /></a>
            </div>
            <div data-reveal><Treats /></div>
          </div>
        </section>

        {/* RESEARCH */}
        <section className="sec" id="research">
          <div className="panel ab-res">
            <div className="res-grid">
              <div className="res-feature" data-reveal>
                <p className="label on-dark">Published research</p>
                <h2 className="h2 on-dark">Questions from the clinic, answered in <em>journals</em>.</h2>
                <figure className="res-card">
                  <svg viewBox="0 0 320 150" className="res-chart" aria-hidden="true">
                    <path d="M10 20 H310" className="g" /><path d="M10 75 H310" className="g" /><path d="M10 130 H310" className="g" />
                    <path d="M10 22 C80 26 160 34 310 44" className="l1" pathLength={1} />
                    <path d="M10 22 C80 34 160 52 310 70" className="l2" pathLength={1} />
                    <text x="312" y="32" textAnchor="end" className="t1">Cruciate-retaining</text>
                    <text x="312" y="88" textAnchor="end" className="t2">Posterior-stabilised</text>
                    <text x="10" y="146" className="t3">Implant survival over 10 years (illustrative)</text>
                  </svg>
                  <figcaption>
                    <p>His 2023 systematic review and meta-analysis compared two knee designs over ten years. Cruciate-retaining knee replacements, which keep the ligament at the back of the knee, lasted better than posterior-stabilised designs.</p>
                    <p className="fine on-dark-soft">Journal of Experimental Orthopaedics, 2023. The chart shows the direction of the finding, not the study&apos;s numbers.</p>
                  </figcaption>
                </figure>
                <p className="on-dark-soft">His other work looks at how a badly bent knee affects balance in navigated surgery, and how to rebuild the joint line in knee replacement. He has also studied a soft-tissue repair that lowers the chance of the hip slipping out after replacement.</p>
              </div>
              <div data-reveal><Pubs /></div>
            </div>
          </div>
        </section>

        {/* TEACHING + MEDIA BENTO */}
        <section className="sec" id="teaching">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">Teaching and media</p>
              <h2 className="h2">Explaining joints to surgeons, and to <em>everyone</em>.</h2>
            </div>
            <div className="tb">
              <figure className="tb-i tb-toi" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic("times-of-india-feature.webp")} alt="Times of India clipping of Dr. Anand's article on knee replacement for senior citizens" loading="lazy" width={1200} height={1132} />
                <figcaption><span className="label">The Times of India · 26 December 2024</span><b>Knee replacement and quality of life for senior citizens</b>How knee arthritis limits daily life for older people, and how a well-planned replacement helps them walk independently again.</figcaption>
              </figure>
              <figure className="tb-i tb-ircad" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic("ircad-faculty.webp")} alt="Dr. Anand as faculty at IRCAD India" loading="lazy" width={1200} height={675} />
                <figcaption><span className="label">IRCAD India</span><b>Faculty, knee arthroplasty cadaveric course</b></figcaption>
              </figure>
              <figure className="tb-i tb-fm" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic("fever-fm-show.webp")} alt="Fever FM 104 poster for the show Path to Knee Injury Prevention" loading="lazy" width={1200} height={1200} />
                <figcaption><span className="label">Fever FM 104, Delhi</span><b>Path to knee injury prevention</b></figcaption>
              </figure>
              <figure className="tb-i tb-ephs" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic("ephs-2023-egypt.webp")} alt="Dr. Anand speaking at the 7th EPHS meeting in Egypt" loading="lazy" width={900} height={1200} />
                <figcaption><span className="label">7th EPHS 2023 · Egypt</span><b>International faculty</b></figcaption>
              </figure>
              <figure className="tb-i tb-patna" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic("knee-replacement-lecture.webp")} alt="Dr. Anand lecturing on knee replacement at the Patna Knee Course" loading="lazy" width={1200} height={900} />
                <figcaption><span className="label">Patna Knee Course 2026</span><b>Faculty lecture on knee replacement</b></figcaption>
              </figure>
              <figure className="tb-i tb-oa" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic("ortho-academica-2024.webp")} alt="Dr. Anand at Ortho Academica 2024" loading="lazy" width={1200} height={900} />
                <figcaption><span className="label">Ortho Academica 2024</span><b>Invited speaker</b></figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ROLES + ABROAD */}
        <section className="sec paper-2 rounded-top" id="roles">
          <div className="wrap roles-grid">
            <div data-reveal>
              <p className="label">Memberships and roles</p>
              <h2 className="h2">Part of the <em>wider</em> field.</h2>
              <ul className="roles">
                {roles.map((r) => (
                  <li key={r.t}><span className="r-ico"><Icon name={r.icon} size={22} /></span>{r.t}</li>
                ))}
              </ul>
            </div>
            <article className="abroad" data-reveal>
              <div className="abroad-imgs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic("tashkent-opd-xray-consultation.webp")} alt="Dr. Anand explaining an X-ray to a patient in Tashkent" loading="lazy" width={1400} height={1173} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic("tashkent-opd-knee-examination.webp")} alt="Dr. Anand examining a patient's knee in Tashkent" loading="lazy" width={968} height={960} />
              </div>
              <div className="abroad-copy">
                <p className="label accent"><Icon name="plane" size={16} /> Visiting OPD, Uzbekistan</p>
                <h3 className="h3">Seeing patients in <em>Tashkent</em>, too.</h3>
                <p>Dr. Anand regularly holds an orthopaedic OPD in Tashkent, and has held OPDs at Lizavita Klinika in Xorazm. Patients there can meet him for knee, hip and sports injury consultations, and plan surgery in Gurugram if they need it.</p>
                <a className="tlink" href={askWa("the next Uzbekistan OPD dates")} target="_blank" rel="noopener">Ask for the next dates <Arrow /></a>
              </div>
            </article>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec" id="faq">
          <div className="wrap faq-grid">
            <div className="nap" data-reveal>
              <p className="label">About Dr. Anand</p>
              <h2 className="h2">What patients ask about <em>him</em>.</h2>
              <dl>
                <div><dt>Registration</dt><dd>{site.registration}</dd></div>
                <div><dt>Where</dt><dd>{site.address.line1}, {site.address.line2}</dd></div>
                <div><dt>When</dt><dd>{site.hoursText}</dd></div>
                <div><dt>Call or WhatsApp</dt><dd><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></dd></div>
              </dl>
            </div>
            <div className="faqs">
              {aboutFaqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
              <p className="reviewer">Reviewed by Dr. Sumit Anand, {site.degrees} · {site.registration} · Last reviewed 2 December 2026</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="sec cta">
          <div className="wrap cta-in" data-reveal>
            <svg className="cta-line" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 90 C200 90 260 30 420 30 S700 100 860 70 S1100 20 1200 40" />
            </svg>
            <p className="label">Meet him in person</p>
            <h2 className="h1 cta-h">Bring your X-rays and your <em>questions</em>.</h2>
            <p className="lede">A conversation, an examination and a plan you understand before you agree to anything.</p>
            <div className="cta-row center">
              <a className="btn btn-primary btn-split" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp <span className="ico"><Arrow /></span></a>
              <a className="btn btn-ghost" href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
