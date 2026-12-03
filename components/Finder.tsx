"use client";
import { useMemo, useState } from "react";
import { concerns, serviceBySlug } from "@/lib/content";
import { askWa, img } from "@/lib/site";

type Part = "knee" | "hip" | "shoulder";
const parts: { id: Part; label: string; spots: { x: number; y: number }[] }[] = [
  { id: "shoulder", label: "Shoulder", spots: [{ x: 30, y: 21.6 }, { x: 70, y: 21.6 }] },
  { id: "hip", label: "Hip", spots: [{ x: 37.8, y: 46.8 }, { x: 62, y: 46.8 }] },
  { id: "knee", label: "Knee", spots: [{ x: 37.8, y: 68.5 }, { x: 62, y: 68.5 }] },
];

const layers = ["base", "shoulder", "hip", "knee"] as const;

const serviceHref = (slug: string) =>
  slug === "revision-joint-replacement" ? "/conditions/painful-joint-replacement/" : `/treatments/${slug}/`;

function Figure({ part }: { part: Part }) {
  return (
    <div className="body-img" aria-hidden="true">
      {layers.map((l) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={l} src={img(`body-${l}.webp`)} alt="" width={560} height={1233} className={l === "base" || l === part ? "on" : ""} draggable={false} />
      ))}
    </div>
  );
}

export default function Finder() {
  const [part, setPart] = useState<Part>("knee");
  const list = useMemo(() => concerns.filter((c) => c.part === part || c.part === "any"), [part]);
  const [id, setId] = useState(list[0].id);
  const c = concerns.find((x) => x.id === id) ?? list[0];
  const pick = (p: Part) => {
    setPart(p);
    setId(concerns.find((x) => x.part === p)!.id);
  };

  return (
    <div className="finder2">
      <div className="f-body">
        <div className="f-fig">
          <Figure part={part} />
          {parts.map((p) =>
            p.spots.map((s, k) => (
              <button
                key={p.id + k}
                className={`spot-btn ${part === p.id ? "on" : ""}`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                onClick={() => pick(p.id)}
                aria-label={`${p.label}${k ? " (left)" : " (right)"}`}
                tabIndex={k ? -1 : 0}
              >
                <span />
              </button>
            ))
          )}
        </div>
        <div className="f-parts" role="tablist" aria-label="Body area">
          {parts.map((p) => (
            <button key={p.id} role="tab" aria-selected={part === p.id} onClick={() => pick(p.id)}>{p.label}</button>
          ))}
        </div>
        <p className="f-ai">AI-generated illustration</p>
      </div>

      <div className="f-right">
        <p className="label">What do you notice most</p>
        <ul className="f-chips" aria-label="Symptoms">
          {list.map((o) => (
            <li key={o.id}>
              <button aria-pressed={o.id === c.id} onClick={() => setId(o.id)}>{o.short}</button>
            </li>
          ))}
        </ul>

        <div className="f-card" key={c.id} aria-live="polite">
          <div className="f-card-top">
            <p className="label accent">{c.area}</p>
            <p className="f-quote">&ldquo;Right now, {c.label}.&rdquo;</p>
          </div>
          <h3>{c.title}</h3>
          <p className="f-text">{c.text}</p>
          <div className="f-cols">
            <div>
              <p className="label">What Dr. Anand checks</p>
              <ol className="f-checks">
                {c.checks.map((k, i) => <li key={k} style={{ animationDelay: `${150 + i * 110}ms` }}>{k}</li>)}
              </ol>
            </div>
            <div>
              <p className="label">Read about</p>
              <ul className="f-links">
                {c.services.map((s) => (
                  <li key={s}><a href={serviceHref(s)}>{serviceBySlug(s).title}<span aria-hidden="true">↗</span></a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="f-cta">
            <a className="btn btn-primary btn-split" href={askWa(c.short.toLowerCase())} target="_blank" rel="noopener">Ask about this on WhatsApp <span className="ico" aria-hidden="true">→</span></a>
            <p className="fine">General information, not a diagnosis. He decides the right tests and treatment after examining you.</p>
          </div>
        </div>
      </div>
      <noscript>
        <ul className="nojs-list">
          {concerns.map((o) => <li key={o.id}><a href={serviceHref(o.services[0])}>{o.label}</a></li>)}
        </ul>
      </noscript>
    </div>
  );
}
