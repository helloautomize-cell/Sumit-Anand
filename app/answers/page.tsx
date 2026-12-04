import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import HIcon from "@/components/AnswerIcons";
import { AnFilter } from "@/components/AnswerParts";
import { answers, answerIcon, clusters, fmtDate, readMins } from "@/lib/answers";
import { socialMeta } from "@/lib/seo";
import { site, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Answers: knee, hip and sports injury questions | Dr. Sumit Anand",
  description: "Thirty plain answers from Dr. Sumit Anand, joint replacement and sports injury surgeon in Gurugram, on knee and hip replacement, ACL and meniscus injuries, costs and recovery.",
  alternates: { canonical: `https://${site.domain}/answers/` },
  ...socialMeta('Answers: knee, hip and sports injury questions | Dr. Sumit Anand', 'Thirty plain answers from Dr. Sumit Anand, joint replacement and sports injury surgeon in Gurugram, on knee and hip replacement, ACL and meniscus injuries, costs and recovery.', "/answers/"),
};

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
const cut = (s: string, n = 150) => { const p = plain(s); return p.length > n ? p.slice(0, p.lastIndexOf(" ", n)).replace(/[,;:.]$/, "") + "…" : p; };

export default function AnswersIndex() {
  const leads = answers.filter((a) => a.level === "L2");
  const ask = wa(`Hello Dr. Sumit Anand, I have a question about my knee or hip that is not on your answers page.\n\nSent from ${site.domain}`);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: "Answers from Dr. Sumit Anand", url: `https://${site.domain}/answers/`, inLanguage: "en-IN",
        mainEntity: { "@type": "ItemList", itemListElement: answers.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `https://${site.domain}/answers/${a.slug}/`, name: a.h1 })) } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `https://${site.domain}/` }, { "@type": "ListItem", position: 2, name: "Answers", item: `https://${site.domain}/answers/` }] },
    ],
  };
  const floaters = ["kneeQ", "hipQ", "cricket", "recovery", "target", "lock", "floor", "scope", "kneeCost"];
  return (
    <>
      <Header />
      <main id="main" className="an an-ix">
        <section className="an-ix-hero">
          <div className="wrap an-ix-hero-in">
            <div>
              <p className="label accent">Answers</p>
              <h1 className="h1">Straight <em>answers</em> from your surgeon.</h1>
              <p className="an-ix-lead">
                These are the questions patients and families ask Dr. Sumit Anand most often in his Gurugram clinic, answered the way he answers them across the desk: plainly, with the evidence, and with the point at which you should come in. Each one is written and checked by him.
              </p>
              <ul className="an-ix-stats">
                <li><b>{answers.length}</b><span>answers</span></li>
                <li><b>{clusters.length}</b><span>topics</span></li>
                <li><b>Nov 2026</b><span>last reviewed</span></li>
              </ul>
            </div>
            <div className="an-ix-board" aria-hidden="true">
              {floaters.map((f, i) => <span key={f} style={{ ["--i" as string]: i }}><HIcon name={f} size={84} /></span>)}
            </div>
          </div>
        </section>

        <section className="wrap an-ix-tools" aria-label="Find an answer">
          <AnFilter topics={clusters.map((c) => c.short)} />
        </section>

        <section className="wrap an-ix-lead-sec" aria-labelledby="start-h">
          <div className="an-ix-sechead">
            <h2 id="start-h" className="h3">Start <em>here.</em></h2>
            <p>One opening answer for each topic. They lead on to the more specific questions.</p>
          </div>
          <div className="an-ix-bento">
            {leads.map((a, i) => {
              const c = clusters.find((x) => x.name === a.cluster)!;
              return (
                <a key={a.slug} href={`/answers/${a.slug}/`} className={`an-ix-tile t${i}`} data-reveal data-an-card data-topic={c.short} data-text={`${a.h1} ${a.keyword} ${plain(a.quick)}`.toLowerCase()}>
                  <span className="an-ix-tile-top"><span className="an-ix-topic">{c.short}</span></span>
                  <HIcon name={answerIcon[a.slug]} size={i === 0 ? 120 : 76} />
                  <b>{a.h1}</b>
                  {i === 0 && <span className="an-ix-ex">{cut(a.quick, 220)}</span>}
                  <span className="an-ix-go">Read the answer <span aria-hidden="true">→</span></span>
                </a>
              );
            })}
          </div>
        </section>

        {clusters.map((c) => {
          const list = answers.filter((a) => a.cluster === c.name && a.level !== "L2");
          if (!list.length) return null;
          return (
            <section key={c.name} className="wrap an-ix-group" data-an-group aria-labelledby={`g-${c.short}`}>
              <div className="an-ix-gh">
                <h2 id={`g-${c.short}`} className="h3">{c.short}</h2>
                <p>{c.line}</p>
              </div>
              <ul className="an-ix-list">
                {list.map((a) => (
                  <li key={a.slug} data-an-card data-topic={c.short} data-text={`${a.h1} ${a.keyword} ${plain(a.quick)}`.toLowerCase()} data-reveal>
                    <a href={`/answers/${a.slug}/`} className="an-ix-row">
                      <HIcon name={answerIcon[a.slug]} size={64} />
                      <span className="an-ix-row-txt">
                        <b>{a.h1}</b>
                        <span>{cut(a.quick)}</span>
                        <small><time dateTime={a.date}>{fmtDate(a.date)}</time> · {readMins(a)} min read</small>
                      </span>
                      <span className="an-ix-arrow" aria-hidden="true"><HIcon name="arrow" size={30} blob={false} /></span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <section className="wrap an-ix-how" aria-labelledby="how-h">
          <div className="an-ix-how-card" data-reveal>
            <HIcon name="shield" size={64} />
            <div>
              <h2 id="how-h" className="h3">How these answers are <em>written.</em></h2>
              <ul>
                <li>Every answer is written in Dr. Sumit Anand&apos;s words and reviewed by him before it goes live. The date on each page is the date he last checked it.</li>
                <li>Medical facts come from published guidance and trials, such as NICE guidelines, national joint registries and peer-reviewed journals. The sources sit at the end of each page.</li>
                <li>Costs are approximate ranges for private hospitals in Gurugram. Your own estimate comes after an examination and your reports.</li>
                <li>Patient examples have their details changed to protect privacy. No answer replaces a consultation.</li>
              </ul>
            </div>
          </div>
          <div className="an-ix-ask" data-reveal>
            <HIcon name="chat" size={72} />
            <h2 className="h3">Your question is <em>not here?</em></h2>
            <p>Send it on WhatsApp with a photo of your X-ray or MRI report if you have one. The clinic will reply with the next step.</p>
            <a className="an-btn" href={ask} target="_blank" rel="noopener">Ask on WhatsApp</a>
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
