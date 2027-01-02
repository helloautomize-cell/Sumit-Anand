import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import Ph from "@/components/Ph";
import StatusChip from "@/components/StatusChip";
import SourceList from "@/components/SourceList";
import { pageSources, sourceUrl } from "@/lib/sources";
import ApproachMap from "@/components/ApproachMap";
import Versus from "@/components/Versus";
import VideoRow from "@/components/VideoRow";
import BeforeAfter from "@/components/BeforeAfter";
import { acc } from "@/components/Acc";
import { Count, Explore, FaqFilter, FitCards, Motion, OpTrack } from "@/components/Tx";
import type { Block, Pic, Tx } from "@/lib/tx/types";
import { breadcrumbNode, conditionRefs, faqNode, graph, jsonLd, webpageNode } from "@/lib/schema";
import { abs } from "@/lib/seo";
import { askWa, bookWa, site, pic } from "@/lib/site";

const Arrow = () => <span aria-hidden="true">→</span>;

/** Study credit, linked to the paper when it is in the page's source list */
export function Credit({ src, slug }: { src: string; slug: string }) {
  const href = sourceUrl(src, pageSources[slug]);
  return <cite>{href ? <a href={href} target="_blank" rel="noopener">{src}</a> : src}</cite>;
}

// A photo if we have one, a labelled placeholder if not
export function Shot({ p, par, tone }: { p: Pic; par?: string; tone?: "light" | "dark" }) {
  if (p.src)
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...pic(p.src)} alt={p.alt ?? ""} width={1200} height={900} data-par={par} />
        {p.cap && <figcaption>{p.cap}</figcaption>}
      </>
    );
  return <Ph label={p.ph ?? ""} tone={tone} />;
}

function Hero({ d }: { d: Tx }) {
  const h = d.hero;
  const kept = h.kept && (
    <div className="pkm pkm-d" data-reveal>
      <p className="label accent">{h.kept.t}</p>
      <ul>{h.kept.items.map((k, i) => <li key={k} style={{ transitionDelay: `${300 + i * 140}ms` }}><span><Icon name="check" size={16} /></span>{k}</li>)}</ul>
    </div>
  );
  const stat = h.stat && (
    <div className="pkm pkm-e" data-reveal>
      <b><Count to={h.stat.n} suffix={h.stat.suffix} /></b>
      <span>{h.stat.t}</span>
    </div>
  );
  const head = (
    <>
      <h1 className="pk-h1">{h.lines.map((l, i) => <span key={l} className="pk-line"><span>{i > 0 && " "}{acc(l)}</span></span>)}</h1>
    </>
  );
  const intro = (
    <div className="pk-intro">
      <p className="label"><span className="ey-dot" aria-hidden="true" />{h.eyebrow}</p>
      <p className="lede">{h.lede}</p>
      <div className="cta-row">
        <a className="btn btn-primary btn-split" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp <span className="ico"><Arrow /></span></a>
        <a className={`btn ${h.variant === "dark" ? "btn-glass" : "btn-ghost"}`} href="#suited">Am I suited?</a>
      </div>
    </div>
  );
  const crumbs = (
    <nav className={`crumbs ${h.variant === "dark" ? "on-dark" : ""}`} aria-label="Breadcrumb">
      <ol><li><a href="/">Home</a></li><li><a href={d.parent.href}>{d.parent.t}</a></li><li aria-current="page">{d.title}</li></ol>
    </nav>
  );
  const ribbon = (
    <>
      <div className="pk-ribbon" aria-hidden="true"><div>{[...d.ribbon, ...d.ribbon].map((r, i) => <span key={i}><i />{r}</span>)}</div></div>
      <ul className="sr">{d.ribbon.map((r) => <li key={r}>{r}</li>)}</ul>
    </>
  );
  if (h.variant === "split")
    return (
      <section className="pk-hero v-split">
        <div className="wrap">
          {crumbs}
          <div className="vsp">
            <div className="vsp-copy">{head}{intro}</div>
            <div className="vsp-art">
              <figure className="pkm vsp-a"><Shot p={h.pics[0]} par="-0.05" /></figure>
              <figure className="pkm vsp-b"><Shot p={h.pics[1]} par="0.04" /></figure>
              {kept}{stat}
            </div>
          </div>
        </div>
        {ribbon}
      </section>
    );
  if (h.variant === "dark")
    return (
      <section className="pk-hero v-dark">
        <div className="vdk-bg"><Shot p={h.pics[0]} par="0.08" tone="dark" /></div>
        <div className="wrap">
          {crumbs}
          <div className="vdk">
            <div className="vdk-copy">{head}{intro}</div>
            <div className="vdk-side">{kept}{stat}<figure className="pkm vdk-c"><Shot p={h.pics[1]} tone="dark" /></figure></div>
          </div>
        </div>
        {ribbon}
      </section>
    );
  return (
    <section className="pk-hero">
      <div className="wrap">
        {crumbs}
        <div className="pk-top">{head}{intro}</div>
        <div className="pk-mosaic">
          <figure className="pkm pkm-a"><Shot p={h.pics[0]} par="-0.06" /></figure>
          <figure className="pkm pkm-b"><Shot p={h.pics[1]} /></figure>
          <figure className="pkm pkm-c"><Shot p={h.pics[2] ?? h.pics[1]} par="0.05" /></figure>
          {kept}{stat}
        </div>
      </div>
      {ribbon}
    </section>
  );
}

const blocks: Record<Block, (d: Tx) => React.ReactNode> = {
  what: (d) => (
    <section className="sec pk-what" key="what">
      <div className="wrap pk-what-grid">
        <div className="pk-what-l" data-reveal><p className="label">What it is</p><h2 className="h2">{acc(d.what.head)}</h2></div>
        <div className="pk-what-r" data-reveal>{d.what.paras.map((p, i) => <p key={i} className={i ? "" : "pk-drop"}>{p}</p>)}</div>
      </div>
    </section>
  ),
  front: (d) => d.front && (
    <section className="sec daa paper-2 rounded-top" id="anterior-approach" key="front">
      <div className="wrap">
        <div className="daa-grid">
          <div>
            <div data-reveal><p className="label">{d.front.label}</p><h2 className="h2">{acc(d.front.head)}</h2></div>
            <div className="daa-txt" data-reveal>{d.front.paras.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="cta-row" data-reveal>
              <a className="btn btn-primary" href={askWa("the direct anterior approach for hip replacement")} target="_blank" rel="noopener">Ask if it suits your hip</a>
              <a className="btn btn-ghost" href="/blog/hip-replacement-approaches-anterior-posterior-lateral/">Compare the approaches</a>
            </div>
          </div>
          <ApproachMap />
        </div>
        <ul className="daa-pts">
          {d.front.points.map((x, i) => (
            <li key={x.t} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <Icon name={x.icon} size={28} />
              <h3>{x.t}</h3>
              <ul>{x.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  ),
  explore: (d) => d.explore && (
    <section className="sec pk-parts" id="parts" key="explore">
      <div className="wrap">
        <div className="sec-head split" data-reveal>
          <div><p className="label">{d.explore.label}</p><h2 className="h2">{acc(d.explore.head)}</h2></div>
          <p className="lede">{d.explore.lede}</p>
        </div>
        <div data-reveal><Explore d={d.explore} /></div>
      </div>
    </section>
  ),
  vs: (d) => d.vs && (
    <section className="sec pk-vs paper-2 rounded-top" id="compare" key="vs">
      <div className="wrap">
        <div className="sec-head" data-reveal><p className="label">{d.vs.label}</p><h2 className="h2">{acc(d.vs.head)}</h2><p className="lede">{d.vs.lede}</p></div>
        <Versus d={d.vs} />
      </div>
    </section>
  ),
  case: (d) => d.case && (
    <section className="sec" id="case" key="case">
      <div className="panel">
        <div className="case">
          <div data-reveal>
            <p className="label on-dark">{d.case.label}</p>
            <h2 className="h2 on-dark">{acc(d.case.head)}</h2>
            <p className="on-dark-soft lede">{d.case.lede}</p>
            <ul className="case-list">
              {d.case.points.map((p) => <li key={p.t}><span><Icon name={p.icon} size={22} /></span><div className="on-dark-soft"><b>{p.t}</b>{p.d}</div></li>)}
            </ul>
            <p className="fine on-dark-soft" style={{ marginTop: 20 }}>{d.case.note}</p>
          </div>
          <div data-reveal="clip">
            <BeforeAfter before={d.case.before} after={d.case.after} beforeAlt={d.case.beforeAlt} afterAlt={d.case.afterAlt} />
          </div>
        </div>
      </div>
    </section>
  ),
  fit: (d) => (
    <section className="sec pk-fit" id="suited" key="fit">
      <div className="wrap">
        <div className="sec-head split" data-reveal>
          <div><p className="label">{d.fit.label}</p><h2 className="h2">{acc(d.fit.head)}</h2></div>
          <p className="lede">{d.fit.lede}</p>
        </div>
        <FitCards items={d.fit.items} />
        <div className="pk-tests">
          {d.fit.tests.map((t, i) => (
            <figure key={t.t} data-reveal="clip" style={{ transitionDelay: `${i * 120}ms` }}>
              {t.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img {...pic(t.src)} alt={t.alt ?? ""} width={900} height={700} loading="lazy" />
              ) : <Ph label={t.ph ?? ""} />}
              <figcaption><b>{t.t}</b>{t.d}</figcaption>
            </figure>
          ))}
        </div>
        <p className="pk-wa" data-reveal>Not sure? <a href={askWa(d.fit.wa)} target="_blank" rel="noopener">Send your X-rays or scans on WhatsApp</a> and ask whether this is worth discussing.</p>
      </div>
    </section>
  ),
  op: (d) => (
    <section className="pk-op" id="operation" aria-label="Inside the operation" key="op"><OpTrack d={d.op} /></section>
  ),
  recovery: (d) => (
    <section className="sec pk-rec" id="recovery" key="recovery">
      <div className="wrap">
        <div className="sec-head" data-reveal><p className="label">Recovery</p><h2 className="h2">{acc(d.recovery.head)}</h2><p className="lede">{d.recovery.lede}</p></div>
        <ol className="rz" data-prog>
          <span className="rz-line" aria-hidden="true"><i /></span>
          {d.recovery.items.map((r, i) => (
            <li key={r.when} className={`rz-i ${i % 2 ? "r" : "l"}`}>
              <span className="rz-dot" aria-hidden="true" />
              <div className="rz-card" data-reveal><span className="rz-when">{r.when}</span><h3>{r.t}</h3><p>{r.d}</p></div>
              <div className="rz-img" data-reveal="clip"><Ph label={r.img} /></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  ),
  evidence: (d) => (
    <section className="sec pk-ev" id="evidence" key="evidence">
      <div className="wrap">
        <div className="sec-head split" data-reveal>
          <div><p className="label on-dark">What the research says</p><h2 className="h2 on-dark">{acc(d.evidence.head)}</h2></div>
          <p className="lede on-dark">{d.evidence.lede}</p>
        </div>
        <ul className={`ev ev-n${d.evidence.items.length + (d.evidence.ring ? 1 : 0)}`}>
          {d.evidence.items.map((e, i) => (
            <li key={e.t} className={`ev-i ${e.big.length > 6 ? "ev-long" : ""}`} data-reveal style={{ transitionDelay: `${i * 110}ms` }}>
              <b className="ev-big">{e.count ? <Count to={e.count} suffix={e.big.replace(/[\d,]/g, "")} /> : e.big}</b>
              <span className="ev-unit">{e.unit}</span><h3>{e.t}</h3><p>{e.d}</p><Credit src={e.src} slug={d.slug} />
            </li>
          ))}
          {d.evidence.ring && (
            <li className="ev-i ev-ring" data-reveal style={{ transitionDelay: "330ms", ["--ra" as string]: 100 - d.evidence.ring.a, ["--rb" as string]: 100 - d.evidence.ring.b }}>
              <div className="rings" aria-hidden="true">
                <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" className="rg-bg" /><circle cx="60" cy="60" r="50" className="rg rg-p" pathLength={100} /></svg>
                <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" className="rg-bg" /><circle cx="60" cy="60" r="50" className="rg rg-t" pathLength={100} /></svg>
              </div>
              <h3>{d.evidence.ring.t}</h3><p>{d.evidence.ring.d}</p><Credit src={d.evidence.ring.src} slug={d.slug} />
            </li>
          )}
        </ul>
      </div>
    </section>
  ),
  risks: (d) => (
    <section className="sec pk-risk" id="risks" key="risks">
      <div className="wrap pk-risk-grid">
        <div className="pk-risk-l" data-reveal>
          <p className="label">Risks</p><h2 className="h2">{acc(d.risks.head)}</h2><p className="lede">{d.risks.lede}</p>
          <div className="pk-risk-ph" data-reveal="clip"><Ph label={d.risks.ph} /></div>
        </div>
        <ul className="rk">
          {d.risks.items.map((r, i) => (
            <li key={r.t} data-reveal style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
              <span className="rk-ico"><Icon name="alert" size={20} /></span>
              <div><h3>{r.t} <span className="rk-how">{r.how}</span></h3><p>{r.d}</p></div>
            </li>
          ))}
          <li className="rk-urgent" data-reveal><b>Call straight away</b> {d.risks.urgent} For chest pain or breathlessness call <a href="tel:108">108</a> or <a href="tel:112">112</a>.</li>
        </ul>
      </div>
    </section>
  ),
  doctor: (d) => (
    <section className="pk-doc" key="doctor">
      <div className="pk-doc-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...pic(d.doctor.src)} alt={d.doctor.alt} width={1600} height={1000} loading="lazy" data-par="0.08" />
      </div>
      <div className="wrap pk-doc-in">
        <div className="pk-doc-card" data-reveal>
          <p className="label on-dark">Your surgeon</p>
          <h2 className="h2 on-dark">{acc(d.doctor.head)}</h2>
          <p>{d.doctor.text}</p>
          <p className="pk-doc-meta">{site.name}, {site.degrees} · {site.registration}</p>
          <a className="btn btn-glass" href="/about/">Read his story <Arrow /></a>
        </div>
      </div>
    </section>
  ),
};

export function txJsonLd(d: Tx) {
  const path = `/treatments/${d.slug}/`;
  const url = abs(path);
  const procedureId = `${url}#procedure`;
  return graph([
    webpageNode({
      path,
      name: d.metaTitle,
      description: d.metaDesc,
      type: "MedicalWebPage",
      lastReviewed: d.reviewed,
      dateModified: site.coreUpdated,
      about: [{ "@id": procedureId }, ...conditionRefs(d.slug)],
      breadcrumbId: `${url}#breadcrumb`,
    }),
    {
      "@type": d.proc === "Noninvasive" ? "MedicalProcedure" : "SurgicalProcedure",
      "@id": procedureId,
      name: d.title,
      alternateName: d.alt,
      url,
      bodyLocation: d.body,
      ...(d.proc === "Noninvasive" ? { procedureType: "NoninvasiveProcedure" } : {}),
    },
    breadcrumbNode([
      { name: "Home", path: "/" },
      { name: d.parent.t, path: d.parent.href },
      { name: d.title, path },
    ], `${url}#breadcrumb`),
    faqNode(d.faqs, `${url}#faq`),
  ]);
}

type TailData = { reviewed: string; faqs: { q: string; a: string }[]; related: { href: string; t: string; d: string; icon: string }[]; cta: { head: string; lede: string; topic: string } };
// FAQ + related + CTA, shared by treatment and condition pages
export function PageTail({ d, relHead = "Other *options* to know.", sources = [] }: { d: TailData; relHead?: string; sources?: string[] }) {
  const reviewed = new Date(d.reviewed).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
        <section className="sec pk-faq" id="faq">
          <div className="wrap pk-faq-grid">
            <div className="nap" data-reveal>
              <p className="label">Questions</p>
              <h2 className="h2">Ask <em>anything</em>.</h2>
              <dl>
                <div><dt>Where</dt><dd>{site.address.line1}, {site.address.line2}</dd></div>
                <div><dt>When</dt><dd>{site.hoursText}</dd></div>
                <div><dt>Call or WhatsApp</dt><dd><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></dd></div>
              </dl>
              <StatusChip />
            </div>
            <div>
              <FaqFilter faqs={d.faqs} />
              <div className="rev-box">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic(site.photo.file)} alt="" width={64} height={64} loading="lazy" />
                <p>Medically reviewed by <a href="/about/">Dr. Sumit Anand</a>, {site.degrees}, joint replacement and sports injury surgeon · {site.registration} · Last reviewed {reviewed}</p>
              </div>
              <SourceList list={sources} />
            </div>
          </div>
        </section>

        <section className="sec pk-rel paper-2">
          <div className="wrap">
            <div className="sec-head" data-reveal><p className="label">Related</p><h2 className="h2">{acc(relHead)}</h2></div>
            <ul className="hm">
              {d.related.map((h, i) => (
                <li key={h.href} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <a href={h.href}>
                    <span className="hm-ico"><Icon name={h.icon} size={30} /></span>
                    <b>{h.t}</b><span className="hm-d">{h.d}</span>
                    <span className="hm-go" aria-hidden="true"><Icon name="arrow" size={18} /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pk-cta">
          <svg className="pk-cta-line" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 150 C200 150 260 60 420 60 S700 170 860 120 S1100 40 1200 70" pathLength={1} /></svg>
          <div className="wrap pk-cta-in" data-reveal>
            <p className="label on-dark">Next step</p>
            <h2 className="h1 on-dark">{acc(d.cta.head)}</h2>
            <p className="lede on-dark">{d.cta.lede}</p>
            <div className="cta-row center">
              <a className="btn btn-primary btn-split" href={askWa(d.cta.topic)} target="_blank" rel="noopener">Ask on WhatsApp <span className="ico"><Arrow /></span></a>
              <a className="btn btn-glass" href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
            </div>
          </div>
        </section>
    </>
  );
}

export default function TreatmentPage({ d }: { d: Tx }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className={`pk pk-${d.slug}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(txJsonLd(d)) }} />
        <Hero d={d} />
        {d.order.map((b) => blocks[b](d))}
        <VideoRow slug={d.slug} />

        <PageTail d={d} sources={pageSources[d.slug]} />
      </main>
      <Footer />
      <Reveal />
      <Motion />
    </>
  );
}
