import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { acc, bold } from "@/components/Acc";
import { Count, Motion } from "@/components/Tx";
import { HeroArt, StoryScroll, Todo } from "@/components/Cx";
import VideoRow from "@/components/VideoRow";
import { pageSources } from "@/lib/sources";
import { Credit, PageTail, Shot } from "@/components/TreatmentPage";
import type { Cx, CxBlock } from "@/lib/cx/types";
import { breadcrumbNode, faqNode, graph, jsonLd, webpageNode } from "@/lib/schema";
import { abs } from "@/lib/seo";
import { askWa, bookWa, site, pic } from "@/lib/site";

const Head = ({ label, head, lede, dark }: { label?: string; head: string; lede?: string; dark?: boolean }) => (
  <div className="sec-head" data-reveal>
    {label && <p className={`label ${dark ? "on-dark" : "accent"}`}>{label}</p>}
    <h2 className={`h2 ${dark ? "on-dark" : ""}`}>{acc(head)}</h2>
    {lede && <p className={`lede ${dark ? "on-dark" : ""}`}>{lede}</p>}
  </div>
);

function Hero({ d }: { d: Cx }) {
  const h = d.hero;
  return (
    <section className="cx-hero">
      <div className="wrap cx-hero-grid">
        <div className="cx-hero-copy">
          <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href={d.parent.href}>{d.parent.t}</a></li><li aria-current="page">{d.title}</li></ol></nav>
          <p className="label"><span className="ey-dot" aria-hidden="true" />{h.eyebrow}</p>
          <h1 className="pk-h1 cx-h1">{h.lines.map((l, i) => <span key={l} className="pk-line"><span>{i > 0 && " "}{acc(l)}</span></span>)}</h1>
          <p className="lede">{h.lede}</p>
          <div className="cta-row">
            <a className="btn btn-primary btn-split" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp <span className="ico"><span aria-hidden="true">→</span></span></a>
            <a className="btn btn-ghost" href="#ladder">Treatment options</a>
          </div>
        </div>
        <div className="cx-hero-side">
          <div className="cx-panel" data-reveal="clip">
            <HeroArt joint={d.joint} s={h.stage} />
            {h.chips.map((c, i) => <span key={c} className={`cx-chip c${i}`}>{c}</span>)}
          </div>
          <figure className="cx-inset" data-reveal><Shot p={h.pic} /></figure>
          <div className="cx-quick" data-reveal>
            <p className="label accent">In short</p>
            <dl>{h.quick.map((q) => <div key={q.k}><dt>{q.k}</dt><dd>{q.v}</dd></div>)}</dl>
          </div>
        </div>
      </div>
    </section>
  );
}

const blocks: Record<CxBlock, (d: Cx) => React.ReactNode> = {
  feels: (d) => (
    <section className="sec cx-feels" id="symptoms" key="feels">
      <div className="wrap">
        <Head label={d.feels.label} head={d.feels.head} lede={d.feels.lede} />
        <div className="cx-bento">
          <article className="cx-b cx-clock tall" data-reveal>
            <p className="label">{d.feels.clock.t}</p>
            <div className="cx-bars">{["Morning", "Day", "Evening", "Night"].map((t, i) => (
              <div key={t} style={{ ["--v" as string]: d.feels.clock.vals[i] }}><span /><small>{t}</small></div>
            ))}</div>
            <p>{d.feels.clock.d}</p>
          </article>
          {d.feels.items.map((it) => (
            <article key={it.t} className={`cx-b ${it.size ?? ""} ${it.pic ? "has-pic" : ""}`} data-reveal>
              {it.pic && <figure className="cx-b-pic"><Shot p={it.pic} /></figure>}
              <div className="cx-b-in">
                <span className="cx-b-ico"><Icon name={it.icon} size={24} /></span>
                <h3 className="h3">{it.t}</h3>
                <p>{it.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  ),
  story: (d) => (
    <section className="sec cx-story-sec paper-2" id="story" key="story">
      <div className="wrap">
        <Head label={d.story.label} head={d.story.head} lede={d.story.lede} />
        <StoryScroll joint={d.joint} d={d.story} />
      </div>
    </section>
  ),
  why: (d) => (
    <section className="sec cx-why" key="why">
      <div className="wrap cx-why-grid">
        <div>
          <Head label="Why it happens" head={d.why.head} lede={d.why.lede} />
          <figure className="cx-why-pic" data-reveal="clip"><Shot p={d.why.pic} par="0.06" /></figure>
        </div>
        <div className="cx-why-cols">
          <div className="cx-why-col" data-reveal>
            <h3 className="h3">You can <em>change</em></h3>
            <ul>{d.why.can.map((t, i) => <li key={t} style={{ transitionDelay: `${i * 70}ms` }}><Icon name="check" size={16} />{t}</li>)}</ul>
          </div>
          <div className="cx-why-col muted" data-reveal>
            <h3 className="h3">You cannot change</h3>
            <ul>{d.why.cannot.map((t, i) => <li key={t} style={{ transitionDelay: `${i * 70}ms` }}><Icon name="clock" size={16} />{t}</li>)}</ul>
          </div>
          <p className="cx-why-note" data-reveal>{bold(d.why.note)}</p>
        </div>
      </div>
    </section>
  ),
  alike: (d) => (
    <section className="sec cx-alike paper-2" key="alike">
      <div className="wrap">
        <Head label="Look-alikes" head={d.alike.head} lede={d.alike.lede} />
        <ul className="cx-alike-list">
          {d.alike.items.map((a, i) => (
            <li key={a.t} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="cx-alike-n" aria-hidden="true">0{i + 1}</span>
              <h3 className="h3">{a.t}</h3>
              <p className="cx-clue"><Icon name="search" size={16} />{a.clue}</p>
              <p>{a.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  ),
  confirm: (d) => (
    <section className="sec cx-confirm" key="confirm">
      <div className="wrap">
        <Head label="Diagnosis" head={d.confirm.head} lede={d.confirm.lede} />
        <ol className="cx-conf">
          {d.confirm.steps.map((st, i) => (
            <li key={st.t} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <figure><Shot p={st.pic} /></figure>
              <span className="cx-conf-n">{i + 1}</span>
              <h3 className="h3">{st.t}</h3>
              <p>{st.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  ),
  ladder: (d) => (
    <section className="sec cx-ladder-sec" id="ladder" key="ladder">
      <div className="wrap">
        <Head label="Treatment" head={d.ladder.head} lede={d.ladder.lede} dark />
        <ol className="cx-stairs" style={{ ["--n" as string]: d.ladder.steps.length }}>
          {d.ladder.steps.map((st, i) => (
            <li key={st.t} style={{ ["--i" as string]: i }} data-reveal>
              <div className="cx-stair">
                <span className="cx-stair-tag">{st.tag}</span>
                <h3 className="h3">{st.t}</h3>
                <p>{st.d}</p>
                {st.href && <a href={st.href} className="cx-stair-go" aria-label={`Read more about ${st.t}`}>Read more <Icon name="arrow" size={16} /></a>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  ),
  myths: (d) => (
    <section className="sec cx-myths" key="myths">
      <div className="wrap">
        <Head label="Myths and facts" head={d.myths.head} />
        <ul className="cx-myth-list">
          {d.myths.items.map((m) => (
            <li key={m.m} data-reveal>
              <p className="cx-myth"><span className="label">Myth</span><s>{m.m}</s></p>
              <p className="cx-fact"><span className="label accent">Fact</span>{m.f}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  ),
  nums: (d) => (
    <section className="sec cx-nums paper-2" key="nums">
      <div className="wrap">
        <Head label="By the numbers" head={d.nums.head} lede={d.nums.lede} />
        <ul className="cx-num-grid">
          {d.nums.items.map((n) => (
            <li key={n.t} data-reveal>
              <b>{n.pre}<Count to={n.n} suffix={n.suffix} /></b>
              <p>{n.t}</p>
              <Credit src={n.src} slug={d.slug} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  ),
  todo: (d) => (
    <section className="sec cx-todo-sec" key="todo">
      <div className="wrap cx-todo-grid">
        <Head label="Start today" head={d.todo.head} lede={d.todo.lede} />
        <div data-reveal><Todo items={d.todo.items} /></div>
      </div>
    </section>
  ),
  flags: (d) => (
    <section className="sec cx-flags-sec" key="flags">
      <div className="wrap">
        <div className="cx-flags" data-reveal>
          <span className="cx-flags-ico"><Icon name="alert" size={30} /></span>
          <div>
            <h2 className="h2">{acc(d.flags.head)}</h2>
            <ul>{d.flags.items.map((f) => <li key={f}>{f}</li>)}</ul>
            <p>{d.flags.note} <a href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a> or <a href={askWa(d.cta.topic)} target="_blank" rel="noopener">WhatsApp</a>.</p>
          </div>
        </div>
      </div>
    </section>
  ),
};

export function cxJsonLd(d: Cx) {
  const path = `/conditions/${d.slug}/`;
  const url = abs(path);
  const conditionId = `${url}#condition`;
  return graph([
    webpageNode({
      path,
      name: d.metaTitle,
      description: d.metaDesc,
      type: "MedicalWebPage",
      lastReviewed: d.reviewed,
      dateModified: site.coreUpdated,
      about: { "@id": conditionId },
      breadcrumbId: `${url}#breadcrumb`,
    }),
    {
      "@type": "MedicalCondition",
      "@id": conditionId,
      name: d.title,
      alternateName: d.alt,
      url,
      signOrSymptom: d.feels.items.map((f) => ({ "@type": "MedicalSignOrSymptom", name: f.t })),
      riskFactor: [...d.why.can, ...d.why.cannot].map((r) => ({ "@type": "MedicalRiskFactor", name: r })),
      possibleTreatment: d.ladder.steps.map((x) => ({
        "@type": "MedicalTherapy",
        name: x.t.replace(/\*/g, ""),
        url: x.href ? abs(x.href) : undefined,
      })),
    },
    breadcrumbNode([
      { name: "Home", path: "/" },
      { name: d.parent.t, path: d.parent.href },
      { name: d.title, path },
    ], `${url}#breadcrumb`),
    faqNode(d.faqs, `${url}#faq`),
  ]);
}

export default function ConditionPage({ d }: { d: Cx }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className={`cx cx-${d.slug}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(cxJsonLd(d)) }} />
        <Hero d={d} />
        {d.order.map((b) => blocks[b](d))}
        <VideoRow slug={d.slug} />
        <section className="sec cx-doc">
          <div className="wrap cx-doc-grid">
            <figure data-reveal="clip">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...pic(d.doctor.src)} alt={d.doctor.alt} width={1200} height={900} loading="lazy" data-par="0.05" />
            </figure>
            <div data-reveal>
              <p className="label accent">Your doctor</p>
              <h2 className="h2">{acc(d.doctor.head)}</h2>
              <p className="lede">{d.doctor.text}</p>
              <p className="cx-reg">{site.registration}</p>
            </div>
          </div>
        </section>
        <PageTail d={d} relHead="Read *next*." sources={pageSources[d.slug]} />
      </main>
      <Footer />
      <Reveal />
      <Motion />
    </>
  );
}
