import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import type { LegalPageData, LegalSection } from "@/lib/legal";
import { legalPages } from "@/lib/legal";
import { askWa, site } from "@/lib/site";

const Arrow = () => <span aria-hidden="true">→</span>;

function dateText(iso: string) {
  return new Date(`${iso}T12:00:00+05:30`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function ext(href: string) {
  return href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {};
}

function Section({ s, i }: { s: LegalSection; i: number }) {
  return (
    <section className="lg-sec" id={s.id} data-reveal style={{ transitionDelay: `${Math.min(i, 3) * 50}ms` }}>
      <div className="lg-sec-head">
        <span>{String(i + 1).padStart(2, "0")}</span>
        <h2>{s.title}</h2>
      </div>
      {s.paras?.map((p) => <p key={p}>{p}</p>)}
      {s.bullets && (
        <ul className="lg-list">
          {s.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      )}
      {s.groups && (
        <div className="lg-groups">
          {s.groups.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul>{g.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
      {s.note && <p className="lg-note">{s.note}</p>}
      {s.links && (
        <div className="lg-links">
          {s.links.map((l) => <a key={l.href} href={l.href} {...ext(l.href)}>{l.label} <Arrow /></a>)}
        </div>
      )}
    </section>
  );
}

export default function LegalPage({ d }: { d: LegalPageData }) {
  const url = `https://${site.domain}/${d.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: d.title,
        url,
        description: d.metaDesc,
        dateModified: d.lastUpdated,
        inLanguage: "en-IN",
        about: { "@type": "Physician", name: site.name, medicalSpecialty: "Orthopedic", telephone: site.phoneTel },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `https://${site.domain}/` },
          { "@type": "ListItem", position: 2, name: d.title, item: url },
        ],
      },
    ],
  };
  const others = legalPages.filter((p) => p.slug !== d.slug);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className={`lg lg-${d.slug}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <section className="lg-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol><li><a href="/">Home</a></li><li aria-current="page">{d.shortTitle}</li></ol>
            </nav>
            <div className="lg-hero-grid">
              <div className="lg-hero-copy">
                <p className="label"><span className="ey-dot" aria-hidden="true" />Trust and policies</p>
                <h1>{d.title}</h1>
                <p className="lede">{d.intro}</p>
              </div>
              <aside className="lg-fact" aria-label="Page facts">
                <div>
                  <span>Last updated</span>
                  <b>{dateText(d.lastUpdated)}</b>
                </div>
                <div>
                  <span>Medical identity</span>
                  <b>{site.name}</b>
                  <small>{site.registration}</small>
                </div>
                <a href={askWa(`a question about ${d.title.toLowerCase()}`)} target="_blank" rel="noopener">Ask a question <Arrow /></a>
              </aside>
            </div>
          </div>
        </section>

        <section className="lg-body" aria-label={d.title}>
          <div className="wrap lg-grid">
            <aside className="lg-toc" aria-label="On this page">
              <p className="label">On this page</p>
              <ol>
                {d.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}
              </ol>
            </aside>
            <div className="lg-sections">
              {d.sections.map((s, i) => <Section key={s.id} s={s} i={i} />)}
            </div>
          </div>
        </section>

        <section className="lg-more-wrap">
          <div className="wrap">
            <div className="lg-more" data-reveal>
              <div>
                <p className="label on-dark">Keep reading</p>
                <h2>Other trust and <em>policy</em> pages.</h2>
              </div>
              <ul>
                {others.map((p) => <li key={p.slug}><a href={`/${p.slug}/`}>{p.title}<span aria-hidden="true">→</span></a></li>)}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
