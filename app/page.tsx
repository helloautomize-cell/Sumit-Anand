import Header from "@/components/Header";
import StatusChip from "@/components/StatusChip";
import Finder from "@/components/Finder";
import Story from "@/components/Story";
import Explainer from "@/components/Explainer";
import Journey from "@/components/Journey";
import Services from "@/components/Services";
import WeekChart from "@/components/WeekChart";
import Carousel, { type Slide } from "@/components/Carousel";
import LazyMap from "@/components/LazyMap";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";
import HeroCreds from "@/components/HeroCreds";
import Doctor from "@/components/Doctor";
import MainProcedures from "@/components/MainProcedures";
import WhyChoose from "@/components/WhyChoose";
import FlexGallery from "@/components/FlexGallery";
import VideoStage from "@/components/VideoStage";
import { faqs, reads } from "@/lib/content";
import { faqNode, graph, jsonLd, clinicRef, physicianRef, webpageNode } from "@/lib/schema";
import { SITE_URL } from "@/lib/seo";
import { askWa, bookWa, img, site, wa } from "@/lib/site";

const training: Slide[] = [
  { src: "englewood-knee-replacement-theatre.webp", place: "Englewood Hospital, New Jersey, USA", caption: "Knee replacement in theatre with the arthroplasty team", w: 1200, h: 900 },
  { src: "dresden-fellowship-certificate.webp", place: "Carl Gustav Carus, Dresden, Germany", caption: "Receiving the fellowship certificate", w: 1200, h: 900 },
  { src: "schulthess-klinik-zurich.webp", place: "Schulthess Klinik, Zurich, Switzerland", caption: "Revision arthroplasty fellowship", w: 1200, h: 900 },
  { src: "dresden-morning-conference.webp", place: "Carl Gustav Carus, Dresden, Germany", caption: "Daily X-ray conference with the arthroplasty team", w: 1200, h: 900 },
  { src: "englewood-fellowship-colleague.webp", place: "Englewood Hospital, New Jersey, USA", caption: "Between cases with a fellow surgeon", w: 1200, h: 900 },
  { src: "tashkent-opd-xray-consultation.webp", place: "Tashkent, Uzbekistan", caption: "Explaining an X-ray at a visiting OPD in Uzbekistan", w: 1400, h: 1173 },
];


const homeTitle = "Dr. Sumit Anand | Knee and Hip Replacement Surgeon, Gurugram";
const homeDescription = "Knee and hip replacement, revision surgery and sports injury care by Dr. Sumit Anand, MS (Ortho), FACS, at Miracle Apollo Spectra, Gurugram.";

export const metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: "/" },
};

function homeJsonLd() {
  return graph([
    webpageNode({
      path: "/",
      name: homeTitle,
      description: homeDescription,
      type: ["WebPage", "MedicalWebPage"],
      dateModified: "2026-12-02",
      about: [physicianRef(), clinicRef()],
      primaryImage: "/images/dr-sumit-anand.webp",
    }),
    faqNode(faqs, `${SITE_URL}/#faq`),
  ]);
}

const Arrow = () => <span aria-hidden="true">→</span>;

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homeJsonLd()) }} />
        {/* HERO */}
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="label eyebrow">
                <span className="ey-dot" aria-hidden="true" />
                Knee and hip replacement · Sports injury · Gurugram
              </p>
              <h1 className="h1">
                Every step,{" "}
                <span className="accent-wrap">
                  <em>yours</em>
                </span>{" "}
                again.
              </h1>
              <p className="lede">
                Dr. Sumit Anand is a joint replacement and sports injury surgeon at Miracle Apollo Spectra, Gurugram. MS (Ortho), FACS, trained at AIIMS New Delhi with fellowships in the USA, Germany and Switzerland.
              </p>
              <div className="cta-row">
                <a className="btn btn-primary btn-split" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp <span className="ico"><Arrow /></span></a>
                <a className="btn btn-ghost" href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
              </div>
              <StatusChip />
            </div>
            <div className="hero-art">
              <div className="arch">
                <picture>
                  <source media="(max-width: 899px)" srcSet={img("dr-sumit-anand-square.webp")} width={1000} height={1000} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img("dr-sumit-anand.webp")} alt="Dr. Sumit Anand, orthopaedic surgeon, in a white coat" width={956} height={1200} fetchPriority="high" />
                </picture>
              </div>
              <svg className="hero-ring" viewBox="0 0 200 200" aria-hidden="true">
                <defs><path id="hring" d="M100 100 m-80 0 a80 80 0 1 1 160 0 a80 80 0 1 1 -160 0" /></defs>
                <text><textPath href="#hring" textLength="495">KNEE · HIP · REVISION · ACL · MENISCUS · SPORTS INJURY ·</textPath></text>
              </svg>
              <HeroCreds />
            </div>
          </div>
        </section>

        {/* MAIN PROCEDURES */}
        <section className="sec mp-sec" id="main-procedures">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Three main procedures</p>
                <h2 className="h2">The work he is <em>known</em> for.</h2>
              </div>
              <p className="lede">Most of Dr. Anand&apos;s operating time goes to three procedures. Start here if your problem is a worn knee, a worn hip or a torn ligament.</p>
            </div>
            <MainProcedures />
          </div>
        </section>

        {/* FINDER */}
        <section className="sec finder-sec" id="start">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">Start with what bothers you</p>
              <h2 className="h2">Point to where it <em>hurts</em>.</h2>
              <p className="lede">Tap the joint, then the problem you notice most. You will see what it often means, what Dr. Anand checks, and where to read more.</p>
            </div>
            <div data-reveal><Finder /></div>
          </div>
        </section>

        {/* WHY CHOOSE */}
        <section className="sec paper-2 rounded-top" id="why">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">Why patients choose Dr. Anand</p>
              <h2 className="h2">A knee replacement that keeps more of <em>you</em>.</h2>
              <p className="lede">Total knee resurfacing is his minimally invasive way of doing a knee replacement. Scroll through what that means inside your knee.</p>
            </div>
            <WhyChoose />
          </div>
        </section>

        {/* CROSS-LEGGED GALLERY */}
        <section className="sec fg-sec" id="cross-legged">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">After total knee resurfacing</p>
                <h2 className="h2">Back to sitting <em>cross-legged</em>.</h2>
              </div>
              <p className="lede">Sitting on the floor matters in Indian homes, at prayer and at meals. These are Dr. Anand&apos;s own patients, after surgery.</p>
            </div>
            <FlexGallery />
          </div>
        </section>

        {/* CONSULTATION STORY */}
        <section className="sec sec-story paper-2" id="first-visit">
          <Story />
        </section>

        {/* INSIDE YOUR KNEE (dark panel 1 of 2) */}
        <section className="sec" id="inside">
          <div className="panel">
            <div className="panel-head" data-reveal>
              <p className="label on-dark">Inside your knee and hip</p>
              <h2 className="h2 on-dark">Understand the joint, then the <em>choice</em>.</h2>
              <p className="on-dark-soft">Six short chapters on what wears, tears and goes out of line. Tap through at your own pace.</p>
            </div>
            <Explainer />
          </div>
        </section>

        {/* JOURNEY */}
        <section className="sec sec-journey" id="journey">
          <Journey />
        </section>

        {/* SERVICES */}
        <section className="sec paper-2 rounded-top" id="treatments">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Treatments</p>
                <h2 className="h2">Mostly knees and hips. <em>Always</em> explained.</h2>
              </div>
              <p className="lede">Most of Dr. Anand&apos;s surgical work is knee and hip replacement, including redo surgery. He also treats ligament, meniscus and shoulder injuries through keyhole surgery.</p>
            </div>
            <Services />
          </div>
        </section>

        {/* BENTO */}
        <section className="sec" id="approach">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">How he works</p>
              <h2 className="h2">Precise in theatre. <em>Plain</em> in the clinic.</h2>
            </div>
            <div className="bento">
              <article className="tile t-muscle" data-reveal>
                <p className="label">Muscle-sparing approach</p>
                <h3>Under the muscle, not through the tendon.</h3>
                <p>Where the knee allows, Dr. Anand reaches the joint through a subvastus or midvastus route, which leaves the quadriceps tendon, the tendon that straightens your knee, intact.</p>
                <svg viewBox="0 0 320 180" className="muscle" aria-hidden="true">
                  <path className="m-tendon" d="M160 0 V120" />
                  <path className="m-muscle" d="M150 10 C110 40 90 90 96 140 C112 150 140 150 150 128 Z" />
                  <path className="m-muscle soft" d="M170 10 C210 40 230 90 224 140 C208 150 180 150 170 128 Z" />
                  <ellipse className="m-cap" cx="160" cy="146" rx="24" ry="20" />
                  <path className="m-std" d="M160 20 V170" />
                  <path className="m-route" d="M96 150 C110 120 120 100 140 60" />
                  <text x="96" y="176" className="m-t">Subvastus route</text>
                  <text x="190" y="176" className="m-t dim">Standard cut</text>
                </svg>
              </article>

              <article className="tile t-hours" data-reveal>
                <p className="label">Consulting hours</p>
                <h3>Six days a week, plus Sunday mornings.</h3>
                <WeekChart />
                <StatusChip />
              </article>

              <article className="tile t-xray" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("schulthess-long-leg-xray.webp")} alt="Long-leg X-ray with alignment measurements before knee surgery" loading="lazy" width={704} height={1200} />
                <p className="glass">Alignment planned from hip to ankle · Schulthess Klinik, Zurich</p>
              </article>

              <article className="tile t-norush" data-reveal>
                <p className="label">No rush</p>
                <h3>Think it over at home.</h3>
                <ul className="ticks">
                  <li>Every question answered before any decision</li>
                  <li>Exercises and medicines tried first where they can help</li>
                  <li>A second opinion is always welcome</li>
                  <li>The plan explained in plain words</li>
                </ul>
              </article>

              <article className="tile t-research" data-reveal>
                <p className="label">Published research</p>
                <p className="t-quote">Cruciate-retaining knee replacement showed better 10-year survival than posterior-stabilised designs.</p>
                <p className="t-src">Systematic review and meta-analysis, Journal of Experimental Orthopaedics, 2023. Co-authored by Dr. Anand.</p>
                <ul className="pubs">
                  <li><span>2024</span>Flexion gap asymmetry in navigated knee replacement, JAAOS Global Research and Reviews</li>
                  <li><span>2019</span>A soft-tissue repair to reduce dislocation after hip replacement, J Clin Orthop Trauma</li>
                </ul>
              </article>

              <article className="tile t-same" data-reveal>
                <p className="label">One surgeon, start to finish</p>
                <ol className="same">
                  <li>First visit</li>
                  <li>Surgery</li>
                  <li>Day 15 review</li>
                  <li>Follow-up</li>
                </ol>
                <p className="fine">The surgeon who examines you is the surgeon who operates and reviews you.</p>
              </article>

              <article className="tile t-abroad" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("tashkent-opd-knee-examination.webp")} alt="Dr. Anand examining a patient's knee at a visiting OPD in Tashkent" loading="lazy" width={968} height={960} />
                <div>
                  <p className="label">Visiting OPD, Uzbekistan</p>
                  <h3>Seeing patients in Tashkent, too.</h3>
                  <a className="tlink" href={askWa("the next Uzbekistan OPD dates")} target="_blank" rel="noopener">Ask for the next dates <Arrow /></a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* DOCTOR (dark panel 2 of 2) */}
        <section className="sec" id="doctor">
          <Doctor />
        </section>

        {/* TRAINING CAROUSEL */}
        <section className="sec" id="training">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Fellowship training</p>
                <h2 className="h2">Trained where joints are the <em>whole</em> job.</h2>
              </div>
              <p className="lede">Real photographs from his fellowships and visiting clinics. Nothing here is a stock photo.</p>
            </div>
            <Carousel slides={training} />
          </div>
        </section>

        {/* VIDEOS */}
        <section className="sec vst-sec" id="videos">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Watch</p>
                <h2 className="h2">Ask him. He answers <em>on camera</em>.</h2>
              </div>
              <p className="lede">The questions patients bring to clinic, answered by Dr. Anand himself. Pick one and press play.</p>
            </div>
          </div>
          <VideoStage />
        </section>

        {/* MEDIA BENTO */}
        <section className="sec paper-2 rounded-top" id="media">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">Teaching and media</p>
              <h2 className="h2">On stage, in the lab and <em>on air</em>.</h2>
            </div>
            <div className="media">
              <figure className="m m-toi" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("times-of-india-feature.webp")} alt="Times of India clipping with Dr. Anand's article on knee replacement for senior citizens" loading="lazy" width={1200} height={1132} />
                <figcaption><span className="label">The Times of India · 26 December 2024</span>Knee replacement and quality of life for senior citizens</figcaption>
              </figure>
              <figure className="m m-fm" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("fever-fm-show.webp")} alt="Fever FM 104 show poster, Path to Knee Injury Prevention" loading="lazy" width={1200} height={1200} />
                <figcaption><span className="label">Fever FM 104, Delhi</span>Path to knee injury prevention</figcaption>
              </figure>
              <figure className="m m-ephs" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("ephs-2023-egypt.webp")} alt="Dr. Anand speaking at the 7th EPHS conference in Egypt" loading="lazy" width={900} height={1200} />
                <figcaption><span className="label">7th EPHS 2023 · Egypt</span>International faculty</figcaption>
              </figure>
              <figure className="m m-ircad" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("ircad-faculty.webp")} alt="Faculty at IRCAD India" loading="lazy" width={1200} height={675} />
                <figcaption><span className="label">IRCAD India</span>Knee arthroplasty cadaveric course</figcaption>
              </figure>
              <figure className="m m-patna" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("knee-replacement-lecture.webp")} alt="Lecture on knee replacement at the Patna Knee Course" loading="lazy" width={1200} height={900} />
                <figcaption><span className="label">Patna Knee Course 2026</span>Faculty lecture</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* LIBRARY */}
        <section className="sec" id="read">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Read before you decide</p>
                <h2 className="h2">Plain explanations, <em>reviewed</em> by your surgeon.</h2>
              </div>
              <a className="tlink" href="/treatments/">All treatment guides <Arrow /></a>
            </div>
            <ul className="reads">
              {reads.map((r, i) => (
                <li key={r.title} className="read" data-reveal>
                  <div className={`read-art ra-${i}`} aria-hidden="true">
                    <svg viewBox="0 0 200 120">
                      {i === 0 && <><path d="M40 80 C30 50 60 30 90 36" className="ra-a" /><path d="M160 80 C170 50 140 30 110 36" className="ra-b" /><path d="M64 40 l8 10" className="ra-c" /></>}
                      {i === 1 && <><rect x="70" y="20" width="60" height="44" rx="10" className="ra-b" /><path d="M100 64 V96 M70 96 H130" className="ra-a" /><circle cx="100" cy="42" r="8" className="ra-c" /></>}
                      {i === 2 && <><path d="M20 90 L60 90 L74 50 L90 104 L106 30 L120 90 L180 90" className="ra-a" /></>}
                    </svg>
                  </div>
                  <p className="label">{r.tag}</p>
                  <h3><a href={r.href} className="stretch">{r.title}</a></h3>
                  <p className="meta">Dr. Sumit Anand · {r.mins} min read</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec paper-2 rounded-top" id="faq">
          <div className="wrap faq-grid">
            <div className="nap" data-reveal>
              <p className="label">Before you book</p>
              <h2 className="h2">Questions patients <em>ask</em>.</h2>
              <dl>
                <div><dt>Where</dt><dd>{site.address.line1}, {site.address.line2}, {site.address.line3}</dd></div>
                <div><dt>When</dt><dd>{site.hoursText}</dd></div>
                <div><dt>Call or WhatsApp</dt><dd><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></dd></div>
                <div><dt>Emergency</dt><dd>Call <a href="tel:108">108</a> or <a href="tel:112">112</a>, or go to the nearest hospital</dd></div>
              </dl>
            </div>
            <div className="faqs">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
              <p className="reviewer">Medically reviewed by Dr. Sumit Anand, {site.degrees} · {site.registration} · Last reviewed 2 December 2026</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="sec cta">
          <div className="wrap cta-in" data-reveal>
            <svg className="cta-line" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 90 C200 90 260 30 420 30 S700 100 860 70 S1100 20 1200 40" />
            </svg>
            <p className="label">Ready when you are</p>
            <h2 className="h1 cta-h">Your next step can be a <em>small</em> one.</h2>
            <p className="lede">A conversation, an examination and a plan you understand. Bring your X-rays and your questions.</p>
            <div className="cta-row center">
              <a className="btn btn-primary btn-split" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp <span className="ico"><Arrow /></span></a>
              <a className="btn btn-ghost" href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
            </div>
          </div>
        </section>

        {/* VISIT + MAP */}
        <section className="sec visit" id="visit">
          <div className="wrap visit-grid">
            <LazyMap />
            <div className="visit-copy">
              <p className="label">Find us</p>
              <h2 className="h2">{site.hospitalShort}, <em>Gurugram</em>.</h2>
              <address>{site.address.line1}<br />{site.address.line2}<br />{site.address.line3}</address>
              <StatusChip />
              <p className="fine">Bring previous X-rays, MRI reports and a list of your medicines.</p>
              <div className="cta-row">
                <a className="btn btn-primary" href={site.mapLink} target="_blank" rel="noopener">Get directions</a>
                <a className="btn btn-ghost" href={`tel:${site.phoneTel}`}>Call</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Reveal />
    </>
  );
}
