import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VideoRow from "@/components/VideoRow";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import StatusChip from "@/components/StatusChip";
import { HeroArt } from "@/components/HubArt";
import { Compare, Ladder, TreatFinder } from "@/components/HubParts";
import { hubLinks, type Hub } from "@/lib/hubs";
import { breadcrumbNode, faqNode, graph, jsonLd as serializeLd, webpageNode } from "@/lib/schema";
import { askWa, bookWa, site, pic } from "@/lib/site";

const acc = (s: string) => s.split("*").map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p));
const Arrow = () => <span aria-hidden="true">→</span>;

export default function HubPage({ hub }: { hub: Hub }) {
  const breadcrumbId = `https://${site.domain}${hub.path}#breadcrumb`;
  const jsonLd = graph([
    webpageNode({
      path: hub.path,
      name: hub.metaTitle,
      description: hub.metaDesc,
      type: ["CollectionPage", "MedicalWebPage"],
      lastReviewed: "2026-12-03",
      dateModified: site.coreUpdated,
      breadcrumbId,
    }),
    breadcrumbNode([{ name: "Home", path: "/" }, { name: hub.crumb, path: hub.path }], breadcrumbId),
    faqNode(hub.faqs, `https://${site.domain}${hub.path}#faq`),
  ]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className={`hub hub-${hub.id}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeLd(jsonLd) }} />

        {/* HERO */}
        <section className="hh">
          <div className="hh-mesh" aria-hidden="true"><span /><span /><span /></div>
          <div className="wrap">
            <nav className="crumbs on-dark" aria-label="Breadcrumb">
              <ol><li><a href="/">Home</a></li><li aria-current="page">{hub.crumb}</li></ol>
            </nav>
            <div className="hh-grid">
              <div className="hh-copy">
                <p className="label on-dark hh-eyebrow"><span className="ey-dot" aria-hidden="true" />{hub.eyebrow}</p>
                <h1 className="h1 on-dark hh-h1">{acc(hub.h1)}</h1>
                <p className="hh-lede">{hub.intro}</p>
                <div className="cta-row">
                  <a className="btn btn-primary btn-split" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp <span className="ico"><Arrow /></span></a>
                  <a className="btn btn-glass" href="#find">Find your treatment</a>
                </div>
                <ul className="hh-chips">
                  {hub.chips.map((c) => <li key={c.s}><b>{c.b}</b><span>{c.s}</span></li>)}
                </ul>
              </div>
              <div className="hh-art"><HeroArt kind={hub.heroArt} /></div>
            </div>
          </div>
        </section>

        {/* AREA SWITCHER */}
        <nav className="hub-nav" aria-label="Treatment areas">
          <div className="wrap">
            <ul>
              {hubLinks.map((h) => (
                <li key={h.id}><a href={h.path} aria-current={h.id === hub.id ? "page" : undefined}><Icon name={h.icon} size={20} />{h.t}</a></li>
              ))}
            </ul>
          </div>
        </nav>

        {/* FINDER + BENTO */}
        <section className="sec hub-find" id="find">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Treatments</p>
                <h2 className="h2">{acc(hub.treatHead)}</h2>
              </div>
              <p className="lede">{hub.treatLede}</p>
            </div>
            <TreatFinder hub={hub} />
          </div>
        </section>

        {/* LADDER */}
        <section className="sec hub-ladder" id="ladder">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">The order of care</p>
              <h2 className="h2">{acc(hub.ladderHead)}</h2>
              <p className="lede">{hub.ladderLede}</p>
            </div>
            <Ladder hub={hub} />
          </div>
        </section>

        {/* CONDITIONS BENTO */}
        <section className="sec hub-cond" id="conditions">
          <div className="wrap">
            <div className="sec-head split" data-reveal>
              <div>
                <p className="label">Conditions</p>
                <h2 className="h2">{acc(hub.condHead)}</h2>
              </div>
              <p className="lede">{hub.condLede}</p>
            </div>
            <ul className={`cb cb-${hub.conditions.length}`}>
              {hub.conditions.map((c, i) => (
                <li key={c.t} className={`cb-i cb-${i}`} data-reveal="clip" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="cb-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cb-ico"><Icon name={c.icon} size={30} /></span>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* COMPARE */}
        <section className="sec hub-cmp" id="compare">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">Compare</p>
              <h2 className="h2">{acc(hub.compareHead)}</h2>
              <p className="lede">Choose an option to bring it forward. Times are typical, not promises.</p>
            </div>
            <div data-reveal><Compare hub={hub} /></div>
          </div>
        </section>

        {/* WHY DR ANAND BENTO */}
        <section className="sec hub-why">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">Your surgeon</p>
              <h2 className="h2">One surgeon, from first visit to <em>follow-up</em>.</h2>
            </div>
            <div className="wy">
              <figure className="wy-photo" data-reveal="clip">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic("knee-replacement-surgery-team.webp")} alt="Dr. Sumit Anand operating with his surgical team" loading="lazy" width={1200} height={900} />
                <figcaption><b>Dr. Sumit Anand</b>{site.degrees} · {site.registration}</figcaption>
              </figure>
              <div className="wy-t wy-a" data-reveal>
                <Icon name="cap" size={28} />
                <b>AIIMS</b>
                <p>Three years of hip and knee replacement training at AIIMS, New Delhi, from 2014 to 2017.</p>
              </div>
              <div className="wy-t wy-b" data-reveal>
                <Icon name="globe" size={28} />
                <b>3 fellowships</b>
                <p>Englewood, USA; Carl Gustav Carus, Dresden; and Schulthess Klinik, Zurich, for revision surgery.</p>
              </div>
              <div className="wy-t wy-c" data-reveal>
                <Icon name="hand" size={28} />
                <b>The same hands</b>
                <p>He examines you, operates, sees you on the ward and reviews you at day 15 and after.</p>
              </div>
              <a className="wy-t wy-d" href="/about/" data-reveal>
                <span>Read his story</span>
                <Icon name="arrow" size={22} />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <VideoRow slug={hub.id} />
        <section className="sec paper-2 rounded-top" id="faq">
          <div className="wrap faq-grid">
            <div className="nap" data-reveal>
              <p className="label">Questions</p>
              <h2 className="h2">What patients <em>ask</em>.</h2>
              <dl>
                <div><dt>Where</dt><dd>{site.address.line1}, {site.address.line2}</dd></div>
                <div><dt>When</dt><dd>{site.hoursText}</dd></div>
                <div><dt>Call or WhatsApp</dt><dd><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></dd></div>
                <div><dt>Emergency</dt><dd>Call <a href="tel:108">108</a> or <a href="tel:112">112</a></dd></div>
              </dl>
              <StatusChip />
            </div>
            <div className="faqs">
              {hub.faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
              <div className="rev-box">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic(site.photo.file)} alt="" width={64} height={64} loading="lazy" />
                <p>Medically reviewed by <a href="/about/">Dr. Sumit Anand</a>, {site.degrees}, joint replacement surgeon · {site.registration} · Last reviewed 3 December 2026</p>
              </div>
            </div>
          </div>
        </section>

        {/* OTHER AREAS */}
        <section className="sec hub-more paper-2">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="label">Explore</p>
              <h2 className="h2">Other <em>areas</em>.</h2>
            </div>
            <ul className="hm">
              {hubLinks.filter((h) => h.id !== hub.id).map((h, i) => (
                <li key={h.id} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <a href={h.path}>
                    <span className="hm-ico"><Icon name={h.icon} size={30} /></span>
                    <b>{h.t}</b>
                    <span className="hm-d">{h.d}</span>
                    <span className="hm-go" aria-hidden="true"><Icon name="arrow" size={18} /></span>
                  </a>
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
            <p className="label">Not sure where to start?</p>
            <h2 className="h1 cta-h">Start with a <em>conversation</em>.</h2>
            <p className="lede">Bring your X-rays and your questions. You leave with a plan you understand, and time to think it over.</p>
            <div className="cta-row center">
              <a className="btn btn-primary btn-split" href={askWa(hub.ctaTopic)} target="_blank" rel="noopener">Ask on WhatsApp <span className="ico"><Arrow /></span></a>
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
