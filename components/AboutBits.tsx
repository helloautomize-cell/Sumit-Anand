"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { pubs, stats, treats, type Pub } from "@/lib/about";

// Counts up once when visible. The final number is in the server HTML.
function Count({ n, suffix }: { n: number; suffix: string }) {
  const [v, setV] = useState(n);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        setV(Math.round(n * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      setV(0);
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [n]);
  return <span ref={ref}>{v}{suffix}</span>;
}

export function Stats() {
  return (
    <ul className="ab-stats">
      {stats.map((s, i) => (
        <li key={s.label} className={`abs abs-${i}`} data-reveal>
          <b>{"still" in s && s.still ? <span>{s.n}{s.suffix}</span> : <Count n={s.n} suffix={s.suffix} />}</b>
          <span className="abs-l">{s.label}</span>
          <span className="abs-n">{s.note}</span>
        </li>
      ))}
    </ul>
  );
}

export function Treats() {
  const [t, setT] = useState(0);
  return (
    <div className="tr">
      <div className="tr-tabs" role="tablist" aria-label="Areas he treats">
        {treats.map((g, i) => (
          <button key={g.id} role="tab" id={`tr-tab-${g.id}`} aria-controls={`tr-${g.id}`} aria-selected={t === i} onClick={() => setT(i)}>
            <span className="tr-ico"><Icon name={g.icon} size={26} /></span>
            <span>{g.label}</span>
            <span className="tr-count">{g.items.length}</span>
          </button>
        ))}
      </div>
      <div className="tr-panels">
        {treats.map((g, i) => (
          <div key={g.id} id={`tr-${g.id}`} role="tabpanel" aria-labelledby={`tr-tab-${g.id}`} className={`tr-panel ${t === i ? "on" : ""}`}>
            <p className="tr-lead">{g.lead}</p>
            <ul className="tr-chips">
              {g.items.map((x, k) => <li key={x} style={{ transitionDelay: `${k * 50}ms` }}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const tags: ("All" | Pub["tag"])[] = ["All", "Knee", "Hip", "Trauma", "Case report"];
export function Pubs() {
  const [f, setF] = useState<(typeof tags)[number]>("All");
  const [more, setMore] = useState(false);
  const list = pubs.filter((p) => f === "All" || p.tag === f);
  return (
    <div className="pb">
      <div className="pb-filter" role="group" aria-label="Filter publications">
        {tags.map((t) => (
          <button key={t} aria-pressed={f === t} onClick={() => setF(t)}>
            {t}<span>{t === "All" ? pubs.length : pubs.filter((p) => p.tag === t).length}</span>
          </button>
        ))}
      </div>
      <ol className={`pb-list ${more || f !== "All" ? "all" : ""}`}>
        {list.map((p) => (
          <li key={p.t}>
            <span className="pb-y">{p.y || "Earlier"}</span>
            <div>
              <p className="pb-t">{p.t}</p>
              <p className="pb-j">{p.j} · <span>{p.tag}</span></p>
            </div>
          </li>
        ))}
      </ol>
      {f === "All" && (
        <button className="tlink pb-more" onClick={() => setMore(!more)} aria-expanded={more}>
          {more ? "Show fewer" : `Show all ${pubs.length}`}
        </button>
      )}
    </div>
  );
}
