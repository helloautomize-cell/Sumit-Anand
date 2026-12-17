import Icon from "@/components/Icon";
import LongArt from "@/components/LongArt";
import { LongCarousel, LongTabs } from "@/components/LongClient";
import type { Chapter, LBlock } from "@/lib/long/types";

// Renders long-form chapters as alternating coloured bands, each mixing prose with
// bentos, tabs, carousels, timelines, stat bands and illustrations.

export function rich(s: string): React.ReactNode {
  return s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) =>
    p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b> : p.startsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : p,
  );
}

function Block({ b }: { b: LBlock }) {
  switch (b.type) {
    case "lead":
      return <p className="lg-lead" data-reveal>{rich(b.text)}</p>;
    case "prose":
      return <div className={`lg-prose ${b.cols ? "cols" : ""}`} data-reveal>{b.paras.map((p, i) => <p key={i}>{rich(p)}</p>)}</div>;
    case "bento":
      return (
        <div className="lg-bento">
          {b.items.map((it, i) => (
            <article key={it.t} className={`lg-tile ${it.size ?? ""} ${it.tone ?? ""}`} data-reveal style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
              <span className="lg-ico"><Icon name={it.icon} size={24} /></span>
              <h4>{it.t}</h4>
              <p>{rich(it.d)}</p>
            </article>
          ))}
        </div>
      );
    case "tabs":
      return <div data-reveal><LongTabs label={b.label} items={b.items} /></div>;
    case "carousel":
      return <div data-reveal><LongCarousel label={b.label} items={b.items} /></div>;
    case "steps":
      return (
        <ol className="lg-steps">
          {b.items.map((s, i) => (
            <li key={s.t} data-reveal>
              <span className="lg-n">{String(i + 1).padStart(2, "0")}</span>
              <div>{s.when && <p className="lg-when">{s.when}</p>}<h4>{s.t}</h4><p>{rich(s.d)}</p></div>
            </li>
          ))}
        </ol>
      );
    case "stats":
      return (
        <ul className="lg-stats">
          {b.items.map((s, i) => (
            <li key={s.t} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <b>{s.n}</b><span className="u">{s.unit}</span><p>{s.t}</p>{s.src && <small>{s.src}</small>}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return <figure className="lg-quote" data-reveal><blockquote>{rich(b.text)}</blockquote><figcaption>{b.cite}</figcaption></figure>;
    case "compare":
      return (
        <div className="lg-cmp" data-reveal>
          <div className="lg-cmp-r h"><span /><b>{b.a}</b><b className="on">{b.b}</b></div>
          {b.rows.map((r) => (
            <div className="lg-cmp-r" key={r.k}><span className="k">{r.k}</span><span data-l={b.a}>{rich(r.a)}</span><span className="on" data-l={b.b}>{rich(r.b)}</span></div>
          ))}
        </div>
      );
    case "checklist":
      return (
        <div className="lg-check" data-reveal>
          <h4>{b.title}</h4>
          <ul className={b.cols ? "cols" : ""}>{b.items.map((t) => <li key={t}><span className="ck"><Icon name="check" size={16} /></span><span>{rich(t)}</span></li>)}</ul>
        </div>
      );
    case "deep":
      return (
        <div className="lg-deep" data-reveal>
          <h4>{b.title}</h4>
          {b.items.map((d, i) => (
            <details key={d.q} open={i === 0}>
              <summary><span>{d.q}</span><i aria-hidden="true" /></summary>
              {d.a.map((p, j) => <p key={j}>{rich(p)}</p>)}
            </details>
          ))}
        </div>
      );
    case "callout":
      return (
        <aside className={`lg-call ${b.tone ?? "info"}`} data-reveal>
          <span className="lg-call-ico"><Icon name={b.tone === "warn" ? "alert" : b.tone === "good" ? "check" : "spark"} size={22} /></span>
          <div><h4>{b.title}</h4><p>{rich(b.text)}</p></div>
        </aside>
      );
    case "split":
      return (
        <div className={`lg-split ${b.flip ? "flip" : ""}`}>
          <figure className={`lg-art art-${b.art}`} data-reveal><LongArt name={b.art} />{b.caption && <figcaption>{b.caption}</figcaption>}</figure>
          <div className="lg-split-t" data-reveal><h3>{rich(b.head)}</h3>{b.paras.map((p, i) => <p key={i}>{rich(p)}</p>)}</div>
        </div>
      );
    case "sources":
      return (
        <details className="lg-src" data-reveal>
          <summary>Sources and further reading</summary>
          <ul>{b.items.map((s) => <li key={s}>{s}</li>)}</ul>
        </details>
      );
  }
}

export function Chapters({ chapters }: { chapters: Chapter[] }) {
  return (
    <>
      {chapters.map((c, i) => (
        <section key={c.id} id={c.id} className={`lg-ch t-${c.tone}`} data-ch={c.id}>
          <div className="wrap">
            <header className="lg-head" data-reveal>
              <p className="lg-kick"><span>{String(i + 1).padStart(2, "0")}</span>{c.kicker}</p>
              <h2 className="h2">{rich(c.title)}</h2>
              <p className="lede">{rich(c.intro)}</p>
            </header>
            <div className="lg-body">{c.blocks.map((b, j) => <Block key={j} b={b} />)}</div>
          </div>
        </section>
      ))}
    </>
  );
}
