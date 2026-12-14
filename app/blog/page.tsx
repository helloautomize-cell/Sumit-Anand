import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Ph from "@/components/Ph";
import HIcon from "@/components/AnswerIcons";
import BlogArt from "@/components/BlogArt";
import { Md } from "@/components/BlogMd";
import { categories, postMins, posts, upcoming } from "@/lib/blog";
import { glossary, stages } from "@/lib/blog/hub";
import { answers, answerIcon, fmtDate } from "@/lib/answers";
import { socialMeta } from "@/lib/seo";
import { site, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog: knee, hip and sports injury guides | Dr. Sumit Anand",
  description: "Longer guides from Dr. Sumit Anand, joint replacement and sports injury surgeon in Gurugram: preparing for surgery, recovery at home, knee and hip arthritis, sport and living well with a new joint.",
  alternates: { canonical: `https://${site.domain}/blog/` },
  ...socialMeta('Blog: knee, hip and sports injury guides | Dr. Sumit Anand', 'Longer guides from Dr. Sumit Anand, joint replacement and sports injury surgeon in Gurugram: preparing for surgery, recovery at home, knee and hip arthritis, sport and living well with a new joint.', "/blog/"),
};

export default function BlogHub() {
  const [lead, ...rest] = posts;
  const quick = ["do-i-need-total-knee-replacement", "knee-replacement-recovery-time", "do-i-need-hip-replacement", "knee-pop-giving-way-acl-tear"]
    .map((s) => answers.find((a) => a.slug === s)!).filter(Boolean);
  const ask = wa(`Hello Dr. Sumit Anand, I would like you to write about a topic on your blog.\n\nSent from ${site.domain}`);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Blog", "@id": `https://${site.domain}/blog/#blog`, name: "Dr. Sumit Anand: guides for patients", url: `https://${site.domain}/blog/`, inLanguage: "en-IN",
        blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `https://${site.domain}/blog/${p.slug}/`, datePublished: p.date })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `https://${site.domain}/` }, { "@type": "ListItem", position: 2, name: "Blog", item: `https://${site.domain}/blog/` }] },
    ],
  };
  return (
    <>
      <Header />
      <main id="main" className="bh">
        <section className="bh-mast">
          <div className="wrap">
            <div className="bh-mast-top">
              <p className="label accent">The blog</p>
              <p className="bh-issue">Updated {fmtDate(posts[0].date)} · {posts.length} {posts.length === 1 ? "guide" : "guides"} · {categories.length} topics</p>
            </div>
            <h1 className="bh-h1">Notes from the <em>clinic.</em></h1>
            <div className="bh-mast-sub">
              <p>Longer, practical guides for patients and families: how to get ready for surgery, what the weeks at home really look like, and how to keep knees and hips working for years. Written for the questions that need more than a short answer, and for the family members who will be helping at home.</p>
              <a className="bh-to-ans" href="/answers/">Looking for a quick answer? <span>Browse 30 short answers</span> <HIcon name="arrow" size={22} blob={false} /></a>
            </div>
          </div>
        </section>

        {lead && (
          <section className="wrap bh-feat-wrap" aria-label="Featured guide">
            <a href={`/blog/${lead.slug}/`} className="bh-feat" data-reveal>
              <div className="bh-feat-img">
                {lead.icon
                  ? <div className="bh-icon-stage bh-icon-feat"><HIcon name={lead.icon} size={140} /></div>
                  : <><Ph label={lead.hero?.label ?? lead.title} /><BlogArt name={lead.art} className="bh-feat-art" /></>}
              </div>
              <div className="bh-feat-txt">
                <p className="bh-feat-k"><span>Featured guide</span>{lead.category}</p>
                <h2>{lead.title}</h2>
                <p className="bh-feat-dek">{lead.dek}</p>
                <ul>{lead.summary.slice(0, 3).map((s, i) => <li key={i}><Md s={s} /></li>)}</ul>
                <p className="bh-meta"><time dateTime={lead.date}>{fmtDate(lead.date)}</time> · {postMins(lead)} min read{!lead.reviewed && " · Awaiting medical review"}</p>
                <span className="bh-go">Read the guide <HIcon name="arrow" size={22} blob={false} /></span>
              </div>
            </a>
          </section>
        )}

        {rest.length > 0 && (
          <section className="wrap bh-latest" aria-labelledby="latest-h">
            <h2 id="latest-h" className="h3">Latest <em>guides.</em></h2>
            <div className="bh-cards">
              {rest.map((p) => (
                <a key={p.slug} href={`/blog/${p.slug}/`} className="bh-card" data-reveal>
                  <div className="bh-card-img">
                    {p.icon
                      ? <div className="bh-icon-stage"><HIcon name={p.icon} size={96} /></div>
                      : <Ph label={p.hero?.label ?? p.title} />}
                  </div>
                  <small>{p.category}</small><b>{p.title}</b>
                  <span className="bh-meta">{fmtDate(p.date)} · {postMins(p)} min read</span>
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="wrap bh-topics" aria-labelledby="topics-h">
          <div className="bh-sechead">
            <h2 id="topics-h" className="h3">Browse by <em>topic.</em></h2>
            <p>Six subjects that cover most of what patients ask about after the first consultation.</p>
          </div>
          <div className="bh-topic-grid">
            {categories.map((c, i) => {
              const n = posts.filter((p) => p.category === c.name).length;
              return (
                <div key={c.name} className={`bh-topic t${i}`} data-reveal>
                  <HIcon name={c.icon} size={i === 0 ? 96 : 64} />
                  <b>{c.name}</b>
                  <span>{c.line}</span>
                  <small>{n ? `${n} ${n === 1 ? "guide" : "guides"}` : "Guides coming soon"}</small>
                </div>
              );
            })}
          </div>
        </section>

        <section className="wrap bh-path" aria-labelledby="path-h">
          <div className="bh-sechead">
            <h2 id="path-h" className="h3">Read by <em>where you are.</em></h2>
            <p>Joint surgery happens in stages, and each stage brings its own questions. Start with the stage you are in now, then read ahead so the next stage holds no surprises.</p>
          </div>
          <ol className="bh-path-list">
            {stages.map((s) => (
              <li key={s.t} data-reveal>
                <div className="bh-path-mark"><HIcon name={s.icon} size={64} /></div>
                <div>
                  <small>{s.k}</small>
                  <h3>{s.t}</h3>
                  {s.p.map((x, i) => <p key={i}>{x}</p>)}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap bh-next" aria-labelledby="next-h">
          <div className="bh-next-in" data-reveal>
            <div>
              <p className="label on-dark">On Dr. Anand&apos;s desk</p>
              <h2 id="next-h" className="h3 on-dark">Guides in <em>preparation.</em></h2>
              <p className="on-dark-soft">These are being written and checked now. Ask for a topic and it may join the list.</p>
              <a className="an-btn" href={ask} target="_blank" rel="noopener">Suggest a topic on WhatsApp</a>
            </div>
            <ol>
              {upcoming.map((u, i) => (
                <li key={u.t} style={{ ["--k" as string]: i }}>
                  <small>{u.category}</small>
                  <span>{u.t}</span>
                  <p>{u.d}</p>
                  <i>Coming soon</i>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap bh-quick" aria-labelledby="quick-h">
          <div className="bh-sechead">
            <h2 id="quick-h" className="h3">Short on time? <em>Start here.</em></h2>
            <p>Four of the questions asked most often in clinic, each answered on one page.</p>
          </div>
          <div className="bh-quick-grid">
            {quick.map((a) => (
              <a key={a.slug} href={`/answers/${a.slug}/`} className="bh-q" data-reveal>
                <HIcon name={answerIcon[a.slug]} size={56} />
                <b>{a.h1}</b>
                <span>Quick answer <HIcon name="arrow" size={20} blob={false} /></span>
              </a>
            ))}
          </div>
        </section>

        <section className="wrap bh-gloss" aria-labelledby="gloss-h">
          <div className="bh-sechead">
            <h2 id="gloss-h" className="h3">Words you will <em>hear.</em></h2>
            <p>Twelve terms that come up in almost every consultation and guide, explained in one or two lines each.</p>
          </div>
          <dl className="bh-gloss-list" data-reveal>
            {glossary.map((g) => <div key={g.w}><dt>{g.w}</dt><dd>{g.d}</dd></div>)}
          </dl>
        </section>

        <section className="wrap bh-how" aria-labelledby="how-h">
          <div className="an-ix-how-card" data-reveal>
            <HIcon name="shield" size={64} />
            <div>
              <h2 id="how-h" className="h3">How these guides are <em>made.</em></h2>
              <ul>
                <li>Each guide starts from the questions families ask most often in clinic, and is written in plain English.</li>
                <li>Medical facts are checked against published guidance and trials, and the sources are listed at the end of each guide.</li>
                <li>Dr. Sumit Anand reviews every guide before it is published, and the review date is shown at the top. Guides waiting for his review are marked and kept out of search results.</li>
                <li>Numbers such as recovery times are typical ranges from published studies and clinic experience. Your own recovery may be quicker or slower, and that is normal.</li>
                <li>Guides are updated when guidance changes, and the date of the last update is shown on each one.</li>
                <li>Guides explain; they do not diagnose. For advice about your own joint, book a consultation.</li>
              </ul>
            </div>
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
