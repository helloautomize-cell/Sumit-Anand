import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import HIcon from "@/components/AnswerIcons";
import { AnRail, CopyAnswer } from "@/components/AnswerParts";
import { answers, answerIcon, clusters, fmtDate, readMins, type Answer, type Block } from "@/lib/answers";
import { img, site, wa } from "@/lib/site";

/* Inline Markdown used in the supplied answers: [text](href) and **bold**. */
export function Md({ s }: { s: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1]) out.push(<a key={k++} href={m[2]} className="an-link">{m[1]}</a>);
    else out.push(<strong key={k++}>{m[3]}</strong>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
}
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

function Blocks({ bl }: { bl: Block[] }) {
  return (
    <>
      {bl.map((b, i) => {
        if (b.t === "p") return <p key={i}><Md s={b.x} /></p>;
        if (b.t === "h3") return <h3 key={i} className="an-h3">{b.x}</h3>;
        if (b.t === "ul") return <ul key={i} className="an-ul">{b.items.map((x, j) => <li key={j}><Md s={x} /></li>)}</ul>;
        if (b.t === "ol") return <ol key={i} className="an-ol">{b.items.map((x, j) => <li key={j}><Md s={x} /></li>)}</ol>;
        return (
          <div key={i} className="an-table" role="region" aria-label="Table" tabIndex={0}>
            <table>
              <thead><tr>{b.head.map((h, j) => <th key={j} scope="col">{h}</th>)}</tr></thead>
              <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, l) => (l === 0 ? <th key={l} scope="row"><Md s={c} /></th> : <td key={l}><Md s={c} /></td>))}</tr>)}</tbody>
            </table>
          </div>
        );
      })}
    </>
  );
}

const urgent = (s: string) => /same-day|urgent|emergency|immediately|straight away|within hours/i.test(s);

export function anJsonLd(a: Answer) {
  const url = `https://${site.domain}/answers/${a.slug}/`;
  const doc = { "@type": "Physician", "@id": `https://${site.domain}/#physician`, name: site.name, medicalSpecialty: "Orthopedic", telephone: site.phoneTel,
    address: { "@type": "PostalAddress", streetAddress: `${site.address.line1}, ${site.address.line2}`, addressLocality: "Gurugram", addressRegion: "Haryana", postalCode: "122004", addressCountry: "IN" } };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "MedicalWebPage", "@id": `${url}#webpage`, url, name: a.title, headline: a.h1, description: a.description, inLanguage: "en-IN",
        datePublished: a.date, dateModified: a.date, lastReviewed: a.date, audience: { "@type": "MedicalAudience", audienceType: "Patient" },
        author: { "@id": doc["@id"] }, reviewedBy: { "@id": doc["@id"] }, about: { "@type": "Thing", name: a.keyword },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".an-quick-txt"] } },
      doc,
      { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `https://${site.domain}/` },
        { "@type": "ListItem", position: 2, name: "Answers", item: `https://${site.domain}/answers/` },
        { "@type": "ListItem", position: 3, name: a.h1, item: url } ] },
    ],
  };
}

export default function AnswerPage({ a }: { a: Answer }) {
  const cl = clusters.find((c) => c.name === a.cluster)!;
  const toc = [
    ...a.sections.map((s, i) => ({ id: `q${i + 1}`, t: s.h })),
    { id: "clinic", t: "From the clinic" },
    { id: "see", t: "When to see a doctor" },
    { id: "note", t: "Doctor's note" },
    { id: "faq", t: "Questions patients ask" },
  ];
  const i = answers.findIndex((x) => x.slug === a.slug);
  const prev = answers[(i + answers.length - 1) % answers.length];
  const next = answers[(i + 1) % answers.length];
  const ask = wa(`Hello Dr. Sumit Anand, I read your answer "${a.h1}" and would like to ask about my own case.\n\nSent from ${site.domain}`);
  const relAnswers = a.related.filter((r) => r.href.startsWith("/answers/"));
  const relOther = a.related.filter((r) => !r.href.startsWith("/answers/"));
  const slugOf = (href: string) => href.replace(/^\/answers\//, "").replace(/\/$/, "");

  return (
    <>
      <Header />
      <main id="main" className="an">
        <section className="an-hero">
          <div className="wrap an-hero-in">
            <div className="an-hero-txt">
              <nav className="an-crumb" aria-label="Breadcrumb">
                <a href="/">Home</a><span aria-hidden="true">/</span><a href="/answers/">Answers</a><span aria-hidden="true">/</span><span>{cl.short}</span>
              </nav>
              <p className="an-eyebrow">{cl.short}</p>
              <h1 className="an-h1">{a.h1}</h1>
              <div className="an-by">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("dr-sumit-anand-avatar-circle.webp")} alt="" width={48} height={48} />
                <p>
                  <b>Written and reviewed by Dr. Sumit Anand</b>
                  <span>MS (Ortho), FACS · {site.registration}</span>
                </p>
              </div>
              <ul className="an-meta">
                <li><HIcon name="cal" size={22} blob={false} /> Reviewed <time dateTime={a.date}>{fmtDate(a.date)}</time></li>
                <li><HIcon name="book" size={22} blob={false} /> {readMins(a)} min read</li>
              </ul>
            </div>
            <div className="an-hero-art" aria-hidden="true">
              <div className="an-sheet">
                <HIcon name={answerIcon[a.slug]} size={220} />
                <span className="an-stamp">Answered by the surgeon</span>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap an-quick-wrap" aria-labelledby="quick-h">
          <div className="an-quick" data-reveal>
            <div className="an-quick-head">
              <HIcon name="spark" size={40} />
              <p id="quick-h" className="label accent">The short answer</p>
            </div>
            <p className="an-quick-txt"><Md s={a.quick} /></p>
            <div className="an-quick-act">
              <a className="an-btn" href={ask} target="_blank" rel="noopener">Ask about your case on WhatsApp</a>
              <CopyAnswer text={plain(a.quick)} />
            </div>
          </div>
          <div className="an-keys" data-reveal>
            <p className="label"><HIcon name="pins" size={26} blob={false} /> Key points</p>
            <ol>
              {a.keyPoints.map((k, j) => <li key={j} style={{ ["--k" as string]: j }}><span>{j + 1}</span><p><Md s={k} /></p></li>)}
            </ol>
          </div>
        </section>

        <div className="wrap an-grid">
          <aside className="an-side"><AnRail items={toc} /></aside>
          <article className="an-body">
            {a.sections.map((s, j) => (
              <section key={j} id={`q${j + 1}`} className="an-sec" data-reveal>
                <h2 className="an-h2">{s.h}</h2>
                <Blocks bl={s.blocks} />
              </section>
            ))}

            <section id="clinic" className="an-case" data-reveal>
              <div className="an-case-pin" aria-hidden="true"><HIcon name="clip" size={64} /></div>
              <p className="label accent">From the clinic</p>
              <h2 className="an-h2 sm">A case example</h2>
              {a.caseStudy.map((p, j) => <p key={j}><Md s={p} /></p>)}
              <p className="an-case-note">Details changed to protect patient privacy. Every recovery is different.</p>
            </section>

            <section id="see" className="an-see" data-reveal>
              <div className="an-see-head">
                <HIcon name="bell" size={52} />
                <div>
                  <p className="label">Do not wait</p>
                  <h2 className="an-h2 sm">When to see a doctor</h2>
                </div>
              </div>
              <ul>
                {a.seeDoctor.map((s, j) => <li key={j} className={urgent(s) ? "urg" : ""}><Md s={s} /></li>)}
              </ul>
              <p className="an-see-foot">Medical emergency? Call <a href="tel:108">108</a> or <a href="tel:112">112</a>.</p>
            </section>

            <section id="note" className="an-note on-dark" data-reveal>
              <HIcon name="nib" size={56} />
              <h2 className="sr">Doctor&apos;s note</h2>
              {a.doctorNote.map((p, j) => <blockquote key={j}><p><Md s={p} /></p></blockquote>)}
              <div className="an-sign">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("dr-sumit-anand-avatar-circle.webp")} alt="" width={56} height={56} />
                <p><span className="an-sig">Dr. Sumit Anand</span><small>Joint Replacement and Sports Injury Surgeon, Gurugram</small></p>
              </div>
            </section>

            <section id="faq" className="an-faq" data-reveal>
              <div className="an-faq-head"><HIcon name="ask" size={52} /><h2 className="an-h2 sm">Questions patients ask</h2></div>
              {a.faqs.map((f, j) => (
                <details key={j} className="an-qa" open={j === 0}>
                  <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                  <p><Md s={f.a} /></p>
                </details>
              ))}
            </section>

            <section className="an-cta" data-reveal aria-labelledby="cta-h">
              <HIcon name="chat" size={72} />
              <div>
                <h2 id="cta-h" className="an-h2 sm">Talk it through with Dr. Sumit Anand</h2>
                <p><Md s={a.consult} /></p>
                <div className="an-quick-act">
                  <a className="an-btn" href={ask} target="_blank" rel="noopener">Message on WhatsApp</a>
                  <a className="an-btn ghost" href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
                </div>
              </div>
            </section>

            <section className="an-rel" aria-labelledby="rel-h">
              <p id="rel-h" className="label"><HIcon name="compass" size={26} blob={false} /> Read next</p>
              <div className="an-rel-grid">
                {relAnswers.map((r) => (
                  <a key={r.href} href={r.href} className="an-rel-card">
                    <HIcon name={answerIcon[slugOf(r.href)] ?? "ask"} size={52} />
                    <span>{r.t}</span>
                  </a>
                ))}
                {relOther.map((r) => (
                  <a key={r.href} href={r.href} className="an-rel-card alt">
                    <HIcon name="shield" size={52} />
                    <span>{r.t}</span>
                  </a>
                ))}
              </div>
            </section>

            <section className="an-refs" aria-labelledby="refs-h">
              <details>
                <summary><HIcon name="book" size={28} blob={false} /><span id="refs-h">Sources ({a.refs.length})</span></summary>
                <ol>{a.refs.map((r, j) => <li key={j}><Md s={r} /></li>)}</ol>
              </details>
              <p className="an-disc">This page is general information and does not replace a personal consultation with a qualified doctor. Written and medically reviewed by Dr. Sumit Anand ({site.registration}). Last reviewed {fmtDate(a.date)}.</p>
            </section>

            <nav className="an-pn" aria-label="More answers">
              <a href={`/answers/${prev.slug}/`}><small>Previous answer</small><span>{prev.h1}</span></a>
              <a href={`/answers/${next.slug}/`}><small>Next answer</small><span>{next.h1}</span></a>
            </nav>
          </article>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(anJsonLd(a)) }} />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
