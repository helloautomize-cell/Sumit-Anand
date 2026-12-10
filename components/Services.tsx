"use client";
import { useState } from "react";
import { services } from "@/lib/content";
import { askWa } from "@/lib/site";
import { ServiceSpot } from "./Spots";

export default function Services() {
  const [open, setOpen] = useState(0);
  const [preview, setPreview] = useState(0);
  const s = services[preview];
  return (
    <div className="svc">
      <aside className="svc-card" aria-hidden="true">
        <div className="svc-card-in" key={s.slug}>
          <p className="label">{s.group}</p>
          <div className="svc-spot"><ServiceSpot slug={s.slug} /></div>
          <p className="svc-card-t">{s.title}</p>
          <ol className="bda">
            {(["Before", "During", "After"] as const).map((k, i) => (
              <li key={k}><span>{k}</span>{s.path[i]}</li>
            ))}
          </ol>
          <p className="fine">A typical path. Every patient&apos;s plan is made for them.</p>
        </div>
      </aside>
      <ul className="svc-list">
        {services.map((x, i) => {
          const isOpen = open === i;
          return (
            <li key={x.slug} className={`svc-row ${isOpen ? "open" : ""}`} onMouseEnter={() => setPreview(i)}>
              <h3>
                <button aria-expanded={isOpen} aria-controls={`svc-${x.slug}`} onFocus={() => setPreview(i)} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="svc-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="svc-t">{x.title}</span>
                  <span className="svc-g">{x.group}</span>
                  <span className="pm" aria-hidden="true" />
                </button>
              </h3>
              <div id={`svc-${x.slug}`} className="svc-body" inert={!isOpen} data-open={isOpen}>
                <div className="svc-body-in">
                  <p>{x.line}</p>
                  <p className="label">Often for</p>
                  <ul className="tags">{x.often.map((o) => <li key={o}>{o}</li>)}</ul>
                  <div className="svc-ctas">
                    <a className="btn btn-primary btn-sm" href={askWa(x.title.toLowerCase())} target="_blank" rel="noopener">Ask about this</a>
                    <a className="btn btn-ghost btn-sm" href={x.slug === "revision-joint-replacement" ? "/conditions/painful-joint-replacement/" : `/treatments/${x.slug}/`}>Read the full guide</a>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
