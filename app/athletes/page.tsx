import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import AthleteKnee from "@/components/AthleteKnee";
import SportPick from "@/components/SportPick";
import { Chapters } from "@/components/Long";
import { ChapterNav } from "@/components/LongClient";
import { athChapters, athFaqs, athNav } from "@/lib/long/athletes";
import { breadcrumbNode, faqNode, graph, jsonLd, physicianRef, webpageNode } from "@/lib/schema";
import { abs, socialMeta } from "@/lib/seo";
import { askWa, img, site } from "@/lib/site";

const path = "/athletes/";
const title = "ACL Surgery for Professional Athletes | Synthetic Graft and LET | Dr. Sumit Anand, Gurugram";
const desc = "ACL reconstruction for professional and competitive athletes: synthetic (artificial) graft, lateral extra-articular tenodesis (LET), meniscus repair and a tested return to sport. Dr. Sumit Anand, Miracle Apollo Spectra, Gurugram.";

export const metadata: Metadata = {
  title, description: desc,
  alternates: { canonical: abs(path) },
  ...socialMeta(title, desc, path),
};

const Arrow = () => <span aria-hidden="true">→</span>;
const wa = askWa("ACL surgery for a professional athlete");

const compare = [
  { k: "Tendon taken from your leg", a: "Yes: hamstring, patellar or quadriceps", b: "No", av: 80, bv: 10 },
  { k: "Donor-site pain or weakness", a: "Possible for some months", b: "None", av: 60, bv: 5 },
  { k: "Early rehab", a: "Protected while the graft heals", b: "Often faster in suitable knees", av: 45, bv: 80 },
  { k: "Suits", a: "Most tears, including old ones", b: "Fresh tears with a healthy ACL stump", av: 85, bv: 55 },
  { k: "Long-term research", a: "Decades of data", b: "Fewer long-term studies", av: 90, bv: 50 },
];

const rts = [
  { w: "Week 0 to 2", t: "Calm the knee", d: "Full straightening, swelling control and walking with crutches. Quadriceps switched back on from day one." },
  { w: "Week 2 to 6", t: "Walk normally", d: "Crutches off, a normal walk, full bend returning, and closed-chain strength work on the bike and leg press." },
  { w: "Month 2 to 4", t: "Run and jump", d: "Straight-line running, then hopping and landing drills, once strength and control tests are met." },
  { w: "Month 4 to 6", t: "Train for your sport", d: "Cutting, pivoting and sport-specific drills with your coach and physio, building speed and load." },
  { w: "When tests are passed", t: "Back to competition", d: "Strength, hop and movement tests close to the other leg, and the confidence to play. The tests decide the date, not the calendar." },
];

const faqs = [
  { q: "What is a synthetic ACL graft?", a: "It is an artificial ligament made of strong medical-grade fibres. It replaces the torn ACL without taking a tendon from your own leg, so there is no donor-site pain or weakness." },
  { q: "Who is suited to a synthetic graft?", a: "It suits a fresh tear where the remaining ACL tissue is healthy, often in athletes who want to avoid a tendon harvest. It is not right for every knee. Dr. Anand explains whether your knee suits a synthetic or an own-tendon graft after examining you and reviewing your MRI." },
  { q: "What is LET?", a: "LET (lateral extra-articular tenodesis) uses a narrow strip of the iliotibial band on the outer side of the knee, re-anchored to the thigh bone. It controls the twisting movement that strains a new ACL." },
  { q: "Does LET lower the risk of a re-tear?", a: "In a large randomised trial of young, high-risk patients (the STABILITY study, 2020), adding LET to ACL reconstruction lowered the graft rupture rate from about 11 in 100 to about 4 in 100. It is most often advised for pivoting sport, a very loose knee or a repeat tear." },
  { q: "When can I play again?", a: "When you pass the return-to-sport tests: strength, hop and movement tests close to the other leg, plus confidence on the field. Some athletes with a synthetic graft get there sooner; others need longer. Dr. Anand and your physio decide together, never by the calendar alone." },
  { q: "Will my meniscus be treated at the same time?", a: "Yes. Meniscus tears often happen with an ACL tear. Wherever the tear and its blood supply allow, it is stitched rather than removed, in the same keyhole operation." },
];

const allFaqs = [...faqs, ...athFaqs];

const ld = graph([
  webpageNode({ path, name: title, description: desc, type: "MedicalWebPage", about: [physicianRef()], breadcrumbId: `${abs(path)}#breadcrumb` }),
  breadcrumbNode([{ name: "Home", path: "/" }, { name: "Sports injuries", path: "/sports-injuries/" }, { name: "Professional athletes", path }], `${abs(path)}#breadcrumb`),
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
          <div className="panel at-hero">
            <nav className="crumbs on-dark" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/sports-injuries/">Sports injuries</a></li><li aria-current="page">Professional athletes</li></ol></nav>
            <div className="at-grid">
              <div>
                <p className="label on-dark"><span className="ey-dot" aria-hidden="true" />For professional and competitive athletes</p>
                <h1 className="h1 on-dark ix-h1">
                  <span className="ix-line"><span>Back to your</span></span>
                  <span className="ix-line"><span>sport, on a knee</span></span>
                  <span className="ix-line"><span>built to <em>turn</em>.</span></span>
                </h1>
                <p className="on-dark-soft ix-lede">ACL reconstruction with a synthetic graft and LET, meniscus repair in the same operation, and a return-to-sport plan driven by tests. For athletes whose season, contract or team depends on the knee.</p>
                <div className="cta-row">
                  <a className="btn btn-primary btn-split" href={wa} target="_blank" rel="noopener">Talk to Dr. Anand <span className="ico"><Arrow /></span></a>
                  <a className="btn btn-glass" href="#how">How it works</a>
                </div>
              </div>
              <figure className="at-photo" data-reveal="clip">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("athlete-pivot-floodlight.webp")} alt="Footballer cutting sharply on a floodlit pitch, the twisting movement a reconstructed ACL has to control" width={1373} height={1145} fetchPriority="high" />
                <figcaption><span className="label">Built for pivoting sport</span>Cut, land and turn again</figcaption>
              </figure>
            </div>
            <ul className="at-ticker" aria-label="Key facts">
              {["Synthetic graft: no tendon taken", "LET for rotational control", "Meniscus stitched where possible", "Keyhole surgery", "Return decided by tests", "One surgeon, start to finish"].map((t) => <li key={t}>{t}</li>)}
              {["Synthetic graft: no tendon taken", "LET for rotational control", "Meniscus stitched where possible", "Keyhole surgery", "Return decided by tests", "One surgeon, start to finish"].map((t) => <li key={`${t}-2`} aria-hidden="true">{t}</li>)}
            </ul>
          </div>
        </section>

        {/* HOW: interactive knee */}
        <section className="sec" id="how">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Inside the operation</p>
                <h2 className="h2">Two repairs, one <em>stable</em> knee.</h2>
              </div>
              <p className="lede">The synthetic graft replaces the ACL in the centre of the knee. LET adds control on the outer side. Tap through, or let it play.</p>
            </div>
            <div data-reveal><AthleteKnee /></div>
          </div>
        </section>

        {/* SYNTHETIC vs OWN TENDON */}
        <section className="sec paper-2 rounded-top" id="graft">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Synthetic or own tendon</p>
                <h2 className="h2">The graft that suits <em>your</em> knee.</h2>
              </div>
              <p className="lede">Both rebuild the ACL. A synthetic graft spares your tendons and can speed early rehab; an own-tendon graft has the longest track record. The right choice depends on your tear and your sport.</p>
            </div>
            <div className="at-cmp" data-reveal>
              <div className="at-cmp-h"><span /><b>Own-tendon graft</b><b className="on">Synthetic graft</b></div>
              {compare.map((r, i) => (
                <div key={r.k} className="at-cmp-r" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="at-k">{r.k}</span>
                  <span className="at-c"><i style={{ ["--w" as string]: `${r.av}%` }} />{r.a}</span>
                  <span className="at-c on"><i style={{ ["--w" as string]: `${r.bv}%` }} />{r.b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LET evidence */}
        <section className="sec" id="let">
          <div className="panel at-let">
            <div className="at-let-grid">
              <div data-reveal>
                <p className="label on-dark">Why add LET</p>
                <h2 className="h2 on-dark">A seatbelt for the <em>new ligament</em>.</h2>
                <p className="on-dark-soft lede">Pivoting sport twists the knee. LET (lateral extra-articular tenodesis) controls that twist from the outer side, so less strain reaches the new ACL while it matures.</p>
                <ul className="case-list">
                  <li><span><Icon name="sport" size={22} /></span><div className="on-dark-soft"><b>Pivoting and cutting sport</b>Football, kabaddi, basketball, badminton.</div></li>
                  <li><span><Icon name="route" size={22} /></span><div className="on-dark-soft"><b>A very loose knee</b>A large pivot shift on examination.</div></li>
                  <li><span><Icon name="revision" size={22} /></span><div className="on-dark-soft"><b>A repeat tear</b>Revision ACL surgery.</div></li>
                </ul>
              </div>
              <div className="at-stat" data-reveal>
                <p className="label on-dark">Graft rupture within 2 years</p>
                <div className="at-bars">
                  <div><span className="at-b a" style={{ ["--h" as string]: "200px" }}><b>11%</b></span><small>ACL graft alone</small></div>
                  <div><span className="at-b b" style={{ ["--h" as string]: "73px" }}><b>4%</b></span><small>ACL graft + LET</small></div>
                </div>
                <p className="fine on-dark-soft">Young patients at high risk of re-injury. STABILITY randomised trial, Getgood A. et al., Am J Sports Med, 2020.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SPORT PICKER */}
        <section className="sec" id="sport">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Your sport</p>
                <h2 className="h2">Where your sport <em>tests</em> the ACL.</h2>
              </div>
              <p className="lede">Rehab is built around the movements your sport demands. Choose yours.</p>
            </div>
            <div data-reveal><SportPick /></div>
          </div>
        </section>

        {/* RETURN TO SPORT */}
        <section className="sec paper-2 rounded-top" id="return">
          <div className="wrap ix-j-grid">
            <div className="ix-j-head" data-reveal>
              <p className="label">Return to sport</p>
              <h2 className="h2">Tests decide the date, not the <em>calendar</em>.</h2>
              <p className="lede">A typical path. Timings move with your graft, your knee and your sport, and are agreed with your physio and coach.</p>
            </div>
            <ol className="ix-j">
              {rts.map((s, i) => (
                <li key={s.t} data-reveal>
                  <span className="ix-j-ico n">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="label accent">{s.w}</p>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* LONG-FORM GUIDE */}
        <ChapterNav items={athNav} />
        <div className="lg-wrap" id="guide">
          <Chapters chapters={athChapters} />
        </div>

        {/* FAQ */}
        <section className="sec" id="faq">
          <div className="wrap faq-grid">
            <div className="nap" data-reveal>
              <p className="label">Athletes ask</p>
              <h2 className="h2">Straight <em>answers</em>.</h2>
              <p className="lede">Related: <a className="tlink" href="/treatments/acl-reconstruction/">ACL reconstruction guide</a> · <a className="tlink" href="/treatments/meniscus-repair/">Meniscus repair</a></p>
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
            <p className="label">Injured this season?</p>
            <h2 className="h1 cta-h">Get a plan before you <em>decide</em>.</h2>
            <p className="lede">Send your MRI and a line about your sport and level. Dr. Anand will tell you your options and a realistic timeline.</p>
            <div className="cta-row center">
              <a className="btn btn-primary btn-split" href={wa} target="_blank" rel="noopener">WhatsApp {site.phoneDisplay} <span className="ico"><Arrow /></span></a>
              <a className="btn btn-ghost" href={`tel:${site.phoneTel}`}>Call</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
