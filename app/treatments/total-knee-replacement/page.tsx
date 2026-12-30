import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VideoRow from "@/components/VideoRow";
import SourceList from "@/components/SourceList";
import { pageSources } from "@/lib/sources";
import Reveal from "@/components/Reveal";
import Journey from "@/components/Journey";
import Icon from "@/components/Icon";
import { Implant, KneeCompare, SelfCheck, Toc } from "@/components/Tkr";
import { how, options, prepare, related, risks, tkrFaqs, urgent } from "@/lib/tkr";
import { breadcrumbNode, faqNode, graph, jsonLd as serializeLd, webpageNode } from "@/lib/schema";
import { abs, socialMeta } from "@/lib/seo";
import { askWa, bookWa, img, site } from "@/lib/site";

const path = "/treatments/total-knee-replacement/";
const url = abs(path);
export const metadata: Metadata = {
  title: "Total Knee Resurfacing (Knee Replacement) in Gurugram | Dr. Sumit Anand",
  description: "Total knee replacement explained: who it is for, the surgery, recovery week by week and risks. Dr. Sumit Anand, MS (Ortho), FACS, Miracle Apollo Spectra, Gurugram.",
  alternates: { canonical: url },
  ...socialMeta("Total Knee Resurfacing (Knee Replacement) in Gurugram | Dr. Sumit Anand", "Total knee replacement explained: who it is for, the surgery, recovery week by week and risks. Dr. Sumit Anand, MS (Ortho), FACS, Miracle Apollo Spectra, Gurugram.", path),
};

const jsonLd = graph([
  webpageNode({
    path,
    name: "Total Knee Resurfacing (Knee Replacement) in Gurugram | Dr. Sumit Anand",
    description: "Total knee replacement explained: who it is for, the surgery, recovery week by week and risks.",
    type: "MedicalWebPage",
    lastReviewed: "2026-12-02",
    about: { "@id": `${url}#procedure` },
    breadcrumbId: `${url}#breadcrumb`,
  }),
  {
    "@type": "SurgicalProcedure",
    "@id": `${url}#procedure`,
    name: "Total knee resurfacing",
    alternateName: ["Total knee replacement", "Total knee arthroplasty"],
    url,
    bodyLocation: "Knee",
  },
  breadcrumbNode([
    { name: "Home", path: "/" },
    { name: "Treatments", path: "/treatments/" },
    { name: "Total knee resurfacing", path },
  ], `${url}#breadcrumb`),
  faqNode(tkrFaqs, `${url}#faq`),
]);

const facts = [
  { b: "1.5 to 2", s: "hours in theatre" },
  { b: "Day 1", s: "standing and walking with support" },
  { b: "3 to 4", s: "days in hospital" },
  { b: "6 weeks", s: "most walk without support" },
];

const Arrow = () => <span aria-hidden="true">→</span>;

export default function TotalKnee() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="tx">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeLd(jsonLd) }} />

        {/* HERO */}
        <section className="svc-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol><li><a href="/">Home</a></li><li><a href="/treatments/">Treatments</a></li><li aria-current="page">Total knee resurfacing</li></ol>
            </nav>
            <div className="svc-hero-grid">
              <div>
                <p className="label eyebrow"><span className="ey-dot" aria-hidden="true" />Knee · Joint replacement</p>
                <h1 className="h1 svc-h1">Total knee <em>resurfacing</em>.</h1>
                <p className="lede">
                  Total knee resurfacing is Dr. Anand's minimally invasive way of doing a total knee replacement. Only thin layers of worn surface are replaced with metal and a smooth plastic insert, using a cruciate-retaining, high-flex implant and a muscle-sparing approach. It is for people whose knee pain keeps limiting walking, stairs or sleep after medicines, exercises and other steps have stopped helping. Dr. Sumit Anand plans each knee on standing X-rays and operates at Miracle Apollo Spectra, Gurugram.
                </p>
                <div className="cta-row">
                  <a className="btn btn-primary btn-split" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp <span className="ico"><Arrow /></span></a>
                  <a className="btn btn-ghost" href="#who">Is it time? Check</a>
                </div>
              </div>
              <KneeCompare />
            </div>
            <ul className="svc-facts">
              {facts.map((f, i) => <li key={f.s} data-reveal style={{ transitionDelay: `${i * 70}ms` }}><b>{f.b}</b><span>{f.s}</span></li>)}
            </ul>
            <p className="fine svc-facts-note">Typical times. Your own plan depends on your knee, your health and how recovery goes.</p>
          </div>
        </section>

        <div className="wrap svc-body">
          <Toc />
          <div className="svc-main">
            {/* WHAT */}
            <section id="what" className="svc-sec">
              <p className="label">What it is</p>
              <h2 className="h2">A new surface, not a new <em>knee</em>.</h2>
              <p>The knee is where the thigh bone (femur) meets the shin bone (tibia). Both ends are covered by smooth cartilage that lets them glide. In osteoarthritis this cartilage wears thin, usually on the inner side first. Bone starts to rub on bone, small bony spurs grow at the edges, and the leg can slowly bow.</p>
              <p>In a total knee replacement, also called total knee arthroplasty, only the worn surfaces are removed, a few millimetres of bone and cartilage from each end. They are replaced with precisely sized metal parts and a smooth plastic insert between them. Your own muscles, tendons and, where they are healthy, ligaments stay. So the knee still bends and straightens by your own muscle power; it simply stops grinding.</p>
              <p>The operation also corrects alignment. A bowed or knock-kneed leg is straightened as the parts are placed, which spreads the load evenly and is part of why a well-done replacement lasts.</p>
            </section>

            {/* INSIDE */}
            <section id="inside" className="svc-sec">
              <p className="label">Inside the new knee</p>
              <h2 className="h2">Four parts, each with one <em>job</em>.</h2>
              <p>Tap a part, or put the knee together, to see how they fit.</p>
              <Implant />
            </section>

            {/* WHO */}
            <section id="who" className="svc-sec">
              <p className="label">Is it time?</p>
              <h2 className="h2">Signs your knee may need <em>more</em> than medicines.</h2>
              <p>There is no single score that decides surgery. Dr. Anand looks at how much the knee limits your life, what the X-rays show and your general health, and decides with you. These are the signs people most often describe before a replacement helps them.</p>
              <SelfCheck />
              <p>Knee replacement may not be the right step if there is an active infection anywhere in the body, if the leg&apos;s circulation is poor, or if the pain comes from the hip or spine rather than the knee. That is why the examination comes first.</p>
            </section>

            {/* OPTIONS */}
            <section id="options" className="svc-sec">
              <p className="label">Other options first</p>
              <h2 className="h2">Surgery is the <em>last</em> step on the ladder.</h2>
              <p>Most people with knee arthritis start at the bottom of this ladder, and many never need to climb further. You move up only when the step you are on stops keeping you active.</p>
              <ol className="ladder">
                {options.map((o, i) => (
                  <li key={o.k} data-reveal>
                    <span className="ld-n">{i + 1}</span>
                    <div>
                      <h3>{o.k}</h3>
                      <p className="ld-when">{o.when} · {o.time}</p>
                      <p>{o.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="fine">Read more: <a href="/treatments/partial-knee-replacement/">Partial knee replacement</a>.</p>
            </section>

            {/* HOW */}
            <section id="how" className="svc-sec">
              <p className="label">How Dr. Anand does it</p>
              <h2 className="h2">Planned on paper, careful in <em>theatre</em>.</h2>
              <p>The operation takes about 1.5 to 2 hours, usually under spinal anaesthesia, so you breathe on your own and wake comfortably. These are the steps behind it.</p>
              <ul className="how">
                {how.map((h) => (
                  <li key={h.t} data-reveal>
                    <span className="how-ico"><Icon name={h.icon} size={26} /></span>
                    <h3>{h.t}</h3>
                    <p>{h.d}</p>
                  </li>
                ))}
              </ul>
              <figure className="svc-photo" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("knee-replacement-surgery-team.webp")} alt="Dr. Sumit Anand performing a knee replacement with his surgical team" loading="lazy" width={1200} height={900} />
                <figcaption>Dr. Anand with his surgical team in theatre.</figcaption>
              </figure>
            </section>

            {/* RECOVERY */}
            <section id="recovery" className="svc-sec">
              <p className="label">Recovery</p>
              <h2 className="h2">Small steps, most of them in the first <em>six weeks</em>.</h2>
              <p>Recovery is where the result is made. The new joint is in place on day one; the muscles around it need weeks of steady exercise to work well again. Here is what most people can expect. The full day-by-day view sits just below this article.</p>
              <ol className="rec">
                <li><b>Day 1</b><span>Stand and walk a few steps with a walker and the physiotherapist. Start ankle pumps and thigh tightening.</span></li>
                <li><b>Day 3 to 4</b><span>Home, walking with a walker and managing a few stairs. Some swelling and warmth are normal.</span></li>
                <li><b>Day 15</b><span>Review visit: stitches out, the bend of the knee checked, and exercises moved on. Many change to a stick.</span></li>
                <li><b>6 weeks</b><span>Most people walk without support. Driving and desk work usually resume after advice.</span></li>
                <li><b>3 months</b><span>Daily life, light work and travel. The knee keeps improving for up to a year.</span></li>
              </ol>
              <p>The exercises matter more than anything else you do. Aim to bend the knee to about 90 degrees by two weeks, and keep it fully straight when resting. Ice and keeping the leg raised help the swelling, which can take three to six months to settle completely.</p>
            </section>

            {/* PREPARE */}
            <section id="prepare" className="svc-sec">
              <p className="label">Preparing</p>
              <h2 className="h2">What to do <em>before</em> the day.</h2>
              <div className="prep">
                {prepare.map((g) => (
                  <div key={g.t} className="prep-col" data-reveal>
                    <h3>{g.t}</h3>
                    <ul className="ticks">{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                ))}
              </div>
            </section>

            {/* RISKS */}
            <section id="risks" className="svc-sec">
              <p className="label">Risks</p>
              <h2 className="h2">What can go wrong, said <em>plainly</em>.</h2>
              <p>Knee replacement is one of the most common joint operations in the world, and most people are glad they had it. Every operation has risks, and you should know them before you decide. He goes through how each applies to you.</p>
              <div className="faqs risks">
                {risks.map((r) => (
                  <details key={r.t}>
                    <summary><span>{r.t}</span><i aria-hidden="true" /></summary>
                    <p>{r.d}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* URGENT */}
            <section id="urgent" className="svc-sec">
              <div className="urgent">
                <p className="label">When to call urgently</p>
                <h2 className="h3">After surgery, call straight away if you notice:</h2>
                <ul>{urgent.map((u) => <li key={u}>{u}</li>)}</ul>
                <div className="cta-row">
                  <a className="btn btn-sm urgent-btn" href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
                  <a className="btn btn-sm btn-ghost" href="tel:112">Emergency: 112</a>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="svc-sec">
              <p className="label">Questions</p>
              <h2 className="h2">What patients ask about knee <em>replacement</em>.</h2>
              <div className="faqs">
                {tkrFaqs.map((f, i) => (
                  <details key={f.q} open={i === 0}>
                    <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <div className="rev-box">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("dr-sumit-anand.webp")} alt="" width={64} height={64} loading="lazy" />
                <p>Medically reviewed by <a href="/about/">Dr. Sumit Anand</a>, {site.degrees}, joint replacement surgeon · {site.registration} · Last reviewed 2 December 2026</p>
              </div>
              <SourceList list={pageSources["total-knee-replacement"]} />
            </section>
          </div>
        </div>

        {/* JOURNEY full width */}
        <section className="sec sec-journey" id="day-by-day">
          <Journey />
        </section>

        <VideoRow slug="total-knee-replacement" />

        {/* RELATED */}
        <section className="sec paper-2 rounded-top">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">Related</p>
              <h2 className="h2">Other knee <em>options</em>.</h2>
            </div>
            <ul className="rel">
              {related.map((r) => (
                <li key={r.slug} data-reveal>
                  <span className="rel-ico"><Icon name="knee" size={26} /></span>
                  <h3><a className="stretch" href={`/treatments/${r.slug}/`}>{r.t}</a></h3>
                  <p>{r.d}</p>
                  <span className="rel-go" aria-hidden="true">→</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="sec cta">
          <div className="wrap cta-in" data-reveal>
            <svg className="cta-line" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 90 C200 90 260 30 420 30 S700 100 860 70 S1100 20 1200 40" />
            </svg>
            <p className="label">Not sure yet?</p>
            <h2 className="h1 cta-h">Start with an <em>examination</em>.</h2>
            <p className="lede">Bring your X-rays and your questions. You leave with a plan you understand, and time to think it over.</p>
            <div className="cta-row center">
              <a className="btn btn-primary btn-split" href={askWa("knee replacement")} target="_blank" rel="noopener">Ask on WhatsApp <span className="ico"><Arrow /></span></a>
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
