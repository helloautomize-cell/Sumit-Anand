import { relatedTreatment } from "@/lib/related-treatment";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Ph from "@/components/Ph";
import HIcon from "@/components/AnswerIcons";
import BlogArt from "@/components/BlogArt";
import { CiteMark, Md, plainMd, type Cite } from "@/components/BlogMd";
import { VideoInline } from "@/components/VideoRow";
import SourceList from "@/components/SourceList";
import { findings, postFindings, postSources } from "@/lib/blog/evidence";
import { ChapterBar, RoomPlanner, Share, WeekPlan } from "@/components/BlogParts";
import { categories, postMins, postWords, type BBlock, type Post } from "@/lib/blog";
import { fmtDate } from "@/lib/answers";
import { breadcrumbNode, faqNode, graph, jsonLd, organizationRef, physicianRef, webpageNode } from "@/lib/schema";
import { site, wa, pic } from "@/lib/site";

const toneIcon = { why: "spark", ask: "ask", warn: "bell" } as const;
const toneLabel = { why: "Good to know", ask: "Ask this", warn: "Important" } as const;

function Block({ b, slug, cite }: { b: BBlock; slug: string; cite: Cite }) {
  switch (b.t) {
    case "p": return <p className={b.lead ? "bp-lead" : undefined}><Md s={b.x} cite={cite} /></p>;
    case "h2": return <h2 id={b.id} className="bp-h2">{b.kicker && <span className="bp-kick">{b.kicker}</span>}{b.x}</h2>;
    case "h3": return <h3 className="bp-h3">{b.x}</h3>;
    case "ul": return <ul className="an-ul">{b.items.map((x, i) => <li key={i}><Md s={x} cite={cite} /></li>)}</ul>;
    case "ol": return <ol className="bp-steps">{b.items.map((x, i) => <li key={i}><span aria-hidden="true">{i + 1}</span><p><Md s={x} cite={cite} /></p></li>)}</ol>;
    case "table":
      return (
        <figure className="bp-wide-s">
          <div className="an-table" role="region" aria-label={b.cap ?? "Table"} tabIndex={0}>
            <table>
              <thead><tr>{b.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
              <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row"><Md s={c} cite={cite} /></th> : <td key={j}><Md s={c} cite={cite} /></td>))}</tr>)}</tbody>
            </table>
          </div>
          {b.cap && <figcaption>{b.cap}</figcaption>}
        </figure>
      );
    case "quote":
      return (
        <figure className="bp-quote" data-reveal>
          <svg viewBox="0 0 60 48" width="60" height="48" aria-hidden="true"><path d="M4 44c0-18 6-32 22-40M34 44c0-18 6-32 22-40" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg>
          <blockquote><p>{b.x}</p></blockquote>
          {b.by && <figcaption>{b.by}</figcaption>}
        </figure>
      );
    case "callout":
      return (
        <aside className={`bp-call ${b.tone}`} data-reveal>
          <HIcon name={toneIcon[b.tone]} size={48} />
          <div><p className="label">{toneLabel[b.tone]}</p><h3>{b.title}</h3><p><Md s={b.x} cite={cite} /></p></div>
        </aside>
      );
    case "img":
      return (
        <figure className={`bp-img ${b.wide ? "bp-wide" : ""}`} data-reveal>
          <div className="bp-img-in"><Ph label={b.label} /></div>
          {b.cap && <figcaption>{b.cap}</figcaption>}
        </figure>
      );
    case "stats":
      return (
        <div className="bp-stats bp-wide" data-reveal>
          {b.items.map((s, i) => (
            <div key={i}>
              <b>{s.n}</b>
              <svg viewBox="0 0 120 10" aria-hidden="true"><path d="M2 6c30-5 60-5 116-2" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
              <span>{s.t}</span>
            </div>
          ))}
        </div>
      );
    case "timeline": return <div className="bp-wide" data-reveal><WeekPlan b={b} store={`bp-${slug}-weeks`} /></div>;
    case "rooms": return <div className="bp-wide" data-reveal><RoomPlanner b={b} /></div>;
    case "pack":
      return (
        <div className="bp-pack bp-wide" data-reveal>
          <p className="label accent">{b.title}</p>
          <ul>
            {b.items.map((it, i) => (
              <li key={i} className={`k${i}`}>
                {it.tag && <span className={`bp-tag ${it.tag.toLowerCase()}`}>{it.tag}</span>}
                <b>{it.t}</b>
                <span>{it.d}</span>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

export function postJsonLd(p: Post) {
  const path = `/blog/${p.slug}/`;
  const url = `https://${site.domain}${path}`;
  const articleId = `${url}#article`;
  const breadcrumbId = `${url}#breadcrumb`;
  return graph([
    webpageNode({
      path,
      name: p.metaTitle,
      description: p.metaDesc,
      type: "MedicalWebPage",
      datePublished: p.date,
      dateModified: p.updated ?? p.date,
      lastReviewed: p.reviewed ?? undefined,
      mainEntity: { "@id": articleId },
      breadcrumbId,
    }),
    {
      "@type": "BlogPosting",
      "@id": articleId,
      url,
      headline: p.title,
      description: p.metaDesc,
      inLanguage: "en-IN",
      datePublished: p.date,
      dateModified: p.updated ?? p.date,
      articleSection: p.category,
      keywords: p.tags.join(", "),
      wordCount: postWords(p),
      author: physicianRef(),
      publisher: organizationRef(),
      mainEntityOfPage: { "@id": `${url}#webpage` },
      isPartOf: { "@id": `https://${site.domain}/blog/#blog` },
    },
    breadcrumbNode([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      { name: p.title, path },
    ], breadcrumbId),
    faqNode(p.faqs.map((f) => ({ q: f.q, a: plainMd(f.a) })), `${url}#faq`),
  ]);
}

export default function BlogPost({ p }: { p: Post }) {
  const chapters = p.body.filter((b): b is Extract<BBlock, { t: "h2" }> => b.t === "h2").map((b) => ({ id: b.id, t: b.x }));
  const ask = wa(`Hello Dr. Sumit Anand, I read "${p.title}" and would like to plan my own surgery.\n\nSent from ${site.domain}`);
  const found = (postFindings[p.slug] ?? []).map((k) => findings[k]);
  const list = postSources(p);
  const cite: Cite = Object.fromEntries(list.map((k, i) => [k, i + 1]));
  // the video sits after the first chapter
  const heads = p.body.flatMap((b, i) => (b.t === "h2" ? [i] : []));
  const cut = heads[1] ?? p.body.length;
  const treatment = relatedTreatment(p.slug, p.related);
  const cat = categories.find((c) => c.name === p.category);
  return (
    <>
      <Header />
      <ChapterBar items={[...chapters, ...(found.length ? [{ id: "research", t: "What the research shows" }] : []), { id: "faq", t: "Questions people ask" }]} />
      <main id="main" className="bp">
        <header className="bp-hero">
          <div className="wrap">
            <nav className="an-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/blog/">Blog</a><span aria-hidden="true">/</span><span>{p.category}</span></nav>
            <div className="bp-hero-grid">
              <div className="bp-hero-txt">
                <p className="bp-cat">{cat && <HIcon name={cat.icon} size={26} blob={false} />}{p.category}</p>
                <h1 className="bp-h1">{p.title}</h1>
                <p className="bp-dek">{p.dek}</p>
                <div className="bp-by">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img {...pic(site.photo.file)} alt="" width={52} height={52} />
                  <div>
                    <b>{p.author}</b>
                    <span><time dateTime={p.date}>{fmtDate(p.date)}</time> · {postMins(p)} min read</span>
                  </div>
                  {p.reviewed
                    ? <span className="bp-rev ok"><HIcon name="shield" size={22} blob={false} /> Medically reviewed by {site.name}, {site.degrees}, {site.registration}, on {fmtDate(p.reviewed)}</span>
                    : <span className="bp-rev wait"><HIcon name="shield" size={22} blob={false} /> Awaiting medical review</span>}
                </div>
              </div>
              <div className="bp-hero-art">
                {p.icon
                  ? <div className="bp-hero-icon"><HIcon name={p.icon} size={180} /></div>
                  : <BlogArt name={p.art} />}
              </div>
            </div>
          </div>
          {!p.icon && p.hero && <div className="wrap bp-hero-img" data-reveal><Ph label={p.hero.label} /></div>}
        </header>

        <div className="wrap bp-grid">
          <article className="bp-body">
            <section className="bp-sum" aria-labelledby="sum-h" data-reveal>
              <div className="bp-sum-l">
                <p id="sum-h" className="label accent">In this article</p>
                <ul>{p.summary.map((s, i) => <li key={i}><Md s={s} /></li>)}</ul>
              </div>
              <nav className="bp-sum-r" aria-label="Chapters">
                <div className="bp-sum-r-in">
                  <p className="label">Chapters ({chapters.length})</p>
                  <ol>{chapters.map((c) => <li key={c.id}><a href={`#${c.id}`}>{c.t}</a></li>)}</ol>
                </div>
              </nav>
            </section>

            {p.body.slice(0, cut).map((b, i) => <Block key={i} b={b} slug={p.slug} cite={cite} />)}
            <VideoInline slug={p.slug} />
            {p.body.slice(cut).map((b, i) => <Block key={i} b={b} slug={p.slug} cite={cite} />)}

            {found.length > 0 && (
              <section id="research" className="bp-res bp-wide" aria-labelledby="res-h">
                <div className="bp-res-head">
                  <h2 id="res-h" className="bp-h2">What the research shows</h2>
                  <p>Results describe groups of people. Your own result depends on your joint, your health and your goals.</p>
                </div>
                <ol className="bp-res-list">
                  {found.map((f) => (
                    <li key={f.t} data-reveal>
                      <h3>{f.t}</h3>
                      <p>{f.x}<CiteMark keys={f.r} cite={cite} /></p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section id="faq" className="an-faq bp-faq" data-reveal>
              <div className="an-faq-head"><HIcon name="ask" size={52} /><h2 className="bp-h2 sm">Questions people ask</h2></div>
              {p.faqs.map((f, i) => (
                <details key={i} className="an-qa" open={i === 0}>
                  <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                  <p><Md s={f.a} /></p>
                </details>
              ))}
            </section>

            <section className="bp-author on-dark" data-reveal aria-label="About the author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...pic(site.photo.file)} alt={site.photo.alt} width={956} height={1200} />
              <div>
                <p className="label on-dark">About the author</p>
                <h2 className="bp-h2 sm">Dr. Sumit Anand</h2>
                <p>Joint replacement and sports injury surgeon at Miracle Apollo Spectra, Gurugram. MS (Ortho), FACS, with arthroplasty training at AIIMS, New Delhi and fellowships in Germany, Switzerland and the USA. {site.registration}.</p>
                <div className="an-quick-act">
                  <a className="an-btn" href={ask} target="_blank" rel="noopener">Plan your surgery on WhatsApp</a>
                  <a className="an-btn ghost dark" href="/about/">More about Dr. Anand</a>
                </div>
              </div>
            </section>

            <Share title={p.title} path={`/blog/${p.slug}/`} />

            <section className="bp-rel" aria-labelledby="rel-h">
              <p id="rel-h" className="label"><HIcon name="compass" size={26} blob={false} /> Keep reading</p>
              <div className="bp-rel-grid">
                {p.related.map((r) => (
                  <a key={r.href} href={r.href} className="bp-rel-card">
                    <small>{r.kind}</small>
                    <span>{r.t}</span>
                    <HIcon name="arrow" size={24} blob={false} />
                  </a>
                ))}
              </div>
            </section>

            {treatment && <p className="rel-tx">Related treatment: <a href={treatment.href}>{treatment.t}</a></p>}

            <section className="an-refs" aria-label="Sources and medical disclaimer">
              <SourceList list={list} />
              <p className="an-disc">This article is general information and does not replace a personal consultation. {p.reviewed ? `Medically reviewed by Dr. Sumit Anand on ${fmtDate(p.reviewed)}.` : "It is awaiting medical review by Dr. Sumit Anand."} {site.registration}.</p>
            </section>
          </article>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(postJsonLd(p)) }} />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
