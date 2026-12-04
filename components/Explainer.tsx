"use client";
import { useEffect, useRef, useState } from "react";
import { chapters, serviceBySlug } from "@/lib/content";
import { HipArt, KneeArt, LegArt } from "./Anatomy";

export default function Explainer() {
  const [i, setI] = useState(0);
  const [steps, setSteps] = useState<number | null>(null);
  const t0 = useRef(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const c = chapters[i];

  // A live, harmless fact: an average walking cadence is about 100 steps a minute.
  useEffect(() => {
    t0.current = Date.now();
    const id = setInterval(() => setSteps(Math.round(((Date.now() - t0.current) / 60000) * 100)), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const tabs = tabsRef.current;
    const active = tabs?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!tabs || !active) return;
    tabs.scrollTo({ left: active.offsetLeft - (tabs.clientWidth - active.offsetWidth) / 2, behavior: "smooth" });
  }, [i]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setI((i + 1) % chapters.length);
    if (e.key === "ArrowLeft") setI((i - 1 + chapters.length) % chapters.length);
  };

  return (
    <div className="explainer">
      <div className="ex-stage">
        <div className="ex-art" key={c.id}>
          {c.view === "knee" && <KneeArt focus={c.id} />}
          {c.view === "leg" && <LegArt />}
          {c.view === "hip" && <HipArt />}
          {c.pills.map((p, k) => (
            <span key={p.t} className="pill" data-side={p.x > 50 ? "right" : "left"} style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${200 + k * 120}ms` }}>
              {p.t}
            </span>
          ))}
        </div>
        <div className="ex-copy" key={`t-${c.id}`}>
          <p className="label on-dark">{c.eyebrow}</p>
          <h3 className="h3 on-dark">{c.h[0]}<em>{c.h[1]}</em>{c.h[2]}</h3>
          <p>{c.text}</p>
          <ul className="chips">
            {c.chips.map((s) => (
              <li key={s}><a href={`/treatments/${s}/`}>{serviceBySlug(s).title} <span aria-hidden="true">↗</span></a></li>
            ))}
          </ul>
        </div>
      </div>
      <div ref={tabsRef} className="ex-tabs" role="tablist" aria-label="Chapters" onKeyDown={onKey}>
        {chapters.map((ch, k) => (
          <button key={ch.id} role="tab" aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}>
            <span className="n">0{k + 1}</span>{ch.tab}
          </button>
        ))}
      </div>
      <p className="live">
        Since you opened this section, a person walking at an easy pace would have taken about <b>{steps ?? 0}</b> steps. Each one passes through the knee.
      </p>
      {/* All chapter text stays crawlable */}
      <div className="sr">
        {chapters.map((ch) => (
          <section key={ch.id}><h4>{ch.h.join("")}</h4><p>{ch.text}</p></section>
        ))}
      </div>
    </div>
  );
}
