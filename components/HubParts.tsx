"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { LadderArt } from "@/components/HubArt";
import type { Hub } from "@/lib/hubs";



/* Symptom chips + treatment bento. Every card is in the server HTML; chips only highlight. */
export function TreatFinder({ hub }: { hub: Hub }) {
  const [sym, setSym] = useState<string | null>(null);
  const hits = hub.treatments.filter((t) => sym && t.tags.includes(sym)).length;
  return (
    <div className="tf">
      <div className="tf-bar">
        <p className="tf-q"><Icon name="spark" size={18} /> What do you feel?</p>
        <ul className="tf-chips" aria-label="Symptoms">
          {hub.symptoms.map((s) => (
            <li key={s.id}><button aria-pressed={sym === s.id} onClick={() => setSym(sym === s.id ? null : s.id)}>{s.t}</button></li>
          ))}
        </ul>
        <p className="tf-status" aria-live="polite">
          {sym ? (hits ? `${hits} ${hits === 1 ? "treatment" : "treatments"} often help this.` : "This is usually treated first with rehab and medicines.") : "Showing every treatment."}
          {sym && <button className="tf-clear" onClick={() => setSym(null)}>Clear</button>}
        </p>
      </div>
      <ul className={`tb2 ${sym ? "filtering" : ""}`}>
        {hub.treatments.map((t, i) => {
          const on = sym ? t.tags.includes(sym) : false;
          const Tag = t.slug ? "a" : "div";
          return (
            <li key={t.title} className={`tc ${t.size ?? ""} ${on ? "hit" : ""}`} data-reveal style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
              <Tag className="tc-in" {...(t.slug ? { href: `/treatments/${t.slug}/` } : {})}>
                <span className="tc-top">
                  <span className="tc-ico"><Icon name={t.icon} size={t.size === "big" ? 34 : 28} /></span>
                  <span className="tc-group">{t.group}</span>
                </span>
                <h3>{t.title}</h3>
                <p className="tc-line">{t.line}</p>
                <dl className="tc-meta">
                  <div><dt>For</dt><dd>{t.forWho}</dd></div>
                  <div><dt>Stay</dt><dd>{t.stay}</dd></div>
                </dl>
                {t.slug ? <span className="tc-go" aria-hidden="true"><Icon name="arrow" size={18} /></span> : <span className="tc-soon">Ask on WhatsApp</span>}
              </Tag>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* Sticky scroll story for the ladder of care */
export function Ladder({ hub }: { hub: Hub }) {
  const [a, setA] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setA(Number((e.target as HTMLElement).dataset.i))), { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const n = hub.ladder.length;
  return (
    <div className="ld2">
      <div className="ld2-stage" aria-hidden="true">
        <div className="ld2-card">
          <div className="ld2-steps">
            {hub.ladder.map((s, i) => <span key={s.title} className={i === a ? "on" : i < a ? "past" : ""} style={{ height: `${28 + i * 14}%` }} />)}
          </div>
          <div className="ld2-arts">
            {hub.ladder.map((s, i) => (
              <svg key={s.title} viewBox="0 0 400 400" className={`ld2-art ${i === a ? "on" : ""}`}><LadderArt kind={s.art} /></svg>
            ))}
          </div>
          <div className="ld2-foot">
            <b key={a}>{String(a + 1).padStart(2, "0")}<span>/{String(n).padStart(2, "0")}</span></b>
            <span key={`t${a}`}>{hub.ladder[a].title}</span>
          </div>
        </div>
      </div>
      <ol className="ld2-text">
        {hub.ladder.map((s, i) => (
          <li key={s.title} data-i={i} ref={(el) => { refs.current[i] = el; }} className={i === a ? "on" : ""}>
            <svg viewBox="0 0 400 400" className="ld2-art on ld2-mob" aria-hidden="true"><LadderArt kind={s.art} /></svg>
            <p className="label accent">{s.k}</p>
            <h3 className="h3">{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Comparison table with a column focus (tabs on mobile) */
export function Compare({ hub }: { hub: Hub }) {
  const [c, setC] = useState(hub.compareCols.length - 1);
  return (
    <div className="cmp">
      <div className="cmp-tabs" role="group" aria-label="Choose an option to focus">
        {hub.compareCols.map((k, i) => <button key={k} aria-pressed={c === i} onClick={() => setC(i)}>{k}</button>)}
      </div>
      <div className="cmp-wrap">
        <table>
          <thead>
            <tr><th scope="col"><span className="sr">Compare</span></th>{hub.compareCols.map((k, i) => <th key={k} scope="col" className={i === c ? "on" : ""}><button onClick={() => setC(i)}>{k}</button></th>)}</tr>
          </thead>
          <tbody>
            {hub.compare.map((r) => (
              <tr key={r.k}>
                <th scope="row">{r.k}</th>
                {r.vals.map((v, i) => <td key={i} className={i === c ? "on" : ""}>{v}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="fine">Typical figures for a healthy adult. Your own plan depends on your joint, your health and your goals.</p>
    </div>
  );
}
