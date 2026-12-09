"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import Ph from "@/components/Ph";
import { acc, bold } from "@/components/Acc";
import type { Tx } from "@/lib/tx/types";

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Scroll-linked motion for the page: parallax on [data-par], progress on [data-prog] (sets --p 0..1). */
export function Motion() {
  useEffect(() => {
    if (reduced()) return;
    const par = Array.from(document.querySelectorAll<HTMLElement>("[data-par]"));
    const prog = Array.from(document.querySelectorAll<HTMLElement>("[data-prog]"));
    let raf = 0;
    const tick = () => {
      const vh = innerHeight;
      par.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const mid = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(-mid * Number(el.dataset.par)).toFixed(1)}px, 0)`;
      });
      prog.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
        el.style.setProperty("--p", p.toFixed(3));
      });
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    tick();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  return null;
}

/* Front view of a right knee with three compartments */
function KneeFront({ on }: { on: string }) {
  return (
    <svg viewBox="0 0 400 420" className="km-svg" aria-hidden="true">
      <defs>
        <radialGradient id="kmGlow"><stop offset="0" stopColor="#1D4ED8" stopOpacity=".55" /><stop offset="1" stopColor="#1D4ED8" stopOpacity="0" /></radialGradient>
      </defs>
      <path className="km-bone" d="M150 0 V120 C150 150 104 162 98 196 C94 222 116 236 150 234 C172 233 186 226 200 222 C214 226 228 233 250 234 C284 236 306 222 302 196 C296 162 250 150 250 120 V0" />
      <path className="km-bone" d="M92 268 C92 256 308 256 308 268 L302 296 C296 318 268 330 260 350 V420 M140 420 V350 C132 330 104 318 98 296 Z" />
      <path className="km-bone soft" d="M316 300 C328 300 332 312 330 324 L324 420 M310 420 L314 324" />
      {/* compartments */}
      <g className={`km-zone ${on === "outer" ? "on" : ""}`}>
        <ellipse cx="135" cy="250" rx="70" ry="44" fill="url(#kmGlow)" />
        <path d="M100 240 C118 230 160 230 182 240 M100 260 C118 268 160 268 182 260" />
      </g>
      <g className={`km-zone ${on === "inner" ? "on" : ""}`}>
        <ellipse cx="265" cy="250" rx="70" ry="44" fill="url(#kmGlow)" />
        <path d="M218 240 C240 230 282 230 300 240 M218 260 C240 268 282 268 300 260" />
      </g>
      <g className={`km-zone ${on === "front" ? "on" : ""}`}>
        <ellipse cx="200" cy="168" rx="70" ry="60" fill="url(#kmGlow)" />
        <path d="M168 132 C168 112 232 112 232 132 C236 166 220 200 200 204 C180 200 164 166 168 132 Z" strokeDasharray="6 7" />
      </g>
      <path className="km-acl" d="M188 222 L214 272" />
      <text x="14" y="236" className="km-lab">Outer</text>
      <text x="386" y="236" className="km-lab" textAnchor="end">Inner</text>
      <text x="262" y="96" className="km-lab">Kneecap</text>
    </svg>
  );
}

export function Explore({ d }: { d: NonNullable<Tx["explore"]> }) {
  const compartments = d.items;
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || reduced()) return;
    const t = setInterval(() => setI((x) => (x + 1) % compartments.length), 4200);
    return () => clearInterval(t);
  }, [auto]);
  const c = compartments[i];
  return (
    <div className="km">
      <div className="km-stage">
        {d.art === "knee" ? <KneeFront on={c.id} /> : <div className="km-photo" key={c.id}><Ph label={c.img} /></div>}
        <p className="km-cap">{d.caption ?? c.tech}</p>
      </div>
      <div className="km-side">
        <div className="km-tabs" role="tablist" aria-label={d.label}>
          {compartments.map((x, j) => (
            <button key={x.id} role="tab" aria-selected={i === j} onClick={() => { setI(j); setAuto(false); }}>
              <span>{String(j + 1).padStart(2, "0")}</span>{x.t}
              {i === j && auto && <i className="km-timer" aria-hidden="true" />}
            </button>
          ))}
        </div>
        {compartments.map((x, j) => (
          <div className="km-panel" role="tabpanel" key={x.id} hidden={i !== j}>
            <p className="label accent">{x.tech}</p>
            <h3>{x.t}</h3>
            <p>{x.d}</p>
            <p className="km-share"><Icon name="spark" size={16} />{x.share}</p>
            {d.art === "knee" && <Ph label={x.img} className="km-ph" />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Partial vs total switch with a morphing implant drawing */
export function Switch({ d }: { d: NonNullable<Tx["vs"]> }) {
  const [t, setT] = useState(false);
  const vsRows = d.rows;
  return (
    <div className={`vs ${t ? "is-total" : "is-partial"}`}>
      <div className="vs-switch" role="radiogroup" aria-label="Compare">
        <button role="radio" aria-checked={!t} onClick={() => setT(false)}>{d.a}</button>
        <button role="radio" aria-checked={t} onClick={() => setT(true)}>{d.b}</button>
        <span className="vs-thumb" aria-hidden="true" />
      </div>
      <div className="vs-grid">
        {d.art !== "knee" && d.pics ? (
          <div className="vs-pics">
            <div className={`vs-pic ${t ? "" : "on"}`}><Ph label={d.pics[0]} tone="dark" /></div>
            <div className={`vs-pic ${t ? "on" : ""}`}><Ph label={d.pics[1]} tone="dark" /></div>
            <span className="vs-pic-tag">{t ? d.b : d.a}</span>
          </div>
        ) : (
        <div className="vs-art">
          <svg viewBox="0 0 400 400" aria-hidden="true">
            <path className="vs-bone" d="M150 0 V110 C150 140 104 152 98 186 C94 212 116 226 150 224 C172 223 186 216 200 212 C214 216 228 223 250 224 C284 226 306 212 302 186 C296 152 250 140 250 110 V0" />
            <path className="vs-bone" d="M92 262 C92 250 308 250 308 262 L302 290 C296 312 268 324 260 344 V400 M140 400 V344 C132 324 104 312 98 290 Z" />
            <path className="vs-acl" d="M188 212 L214 262" />
            {/* inner side implant (both) */}
            <path className="vs-metal" d="M214 214 C232 224 286 232 300 196" />
            <rect className="vs-metal" x="212" y="250" width="92" height="10" rx="3" />
            <rect className="vs-poly" x="214" y="232" width="86" height="16" rx="6" />
            {/* outer side + kneecap parts (total only) */}
            <g className="vs-extra">
              <path className="vs-metal" d="M186 214 C168 224 114 232 100 196" />
              <rect className="vs-metal" x="96" y="250" width="116" height="10" rx="3" />
              <rect className="vs-poly" x="100" y="232" width="200" height="16" rx="6" />
              <path className="vs-metal" d="M170 120 C190 112 210 112 230 120" />
              <path className="vs-metal" d="M200 260 V300" />
            </g>
            <text x="200" y="392" textAnchor="middle" className="vs-cap">{t ? "Whole joint resurfaced" : "One side resurfaced, the rest kept"}</text>
          </svg>
        </div>
        )}
        <div className="sr"><table><caption>{d.a} compared with {d.b}</caption><tbody>{vsRows.map((r) => <tr key={r.k}><th scope="row">{r.k}</th><td>{d.a}: {r.a}</td><td>{d.b}: {r.b}</td></tr>)}</tbody></table></div>
        <ul className="vs-rows" aria-hidden="true">
          {vsRows.map((r) => (
            <li key={r.k}>
              <span className="vs-k">{r.k}</span>
              <span className="vs-v" key={String(t)}>{t ? r.b : r.a}</span>
              <span className="vs-bar"><i style={{ width: `${t ? r.bv : r.av}%` }} /></span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Flip cards for the suitability checklist */
export function FitCards({ items: fit }: { items: Tx["fit"]["items"] }) {
  const [open, setOpen] = useState<number[]>([]);
  const flip = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  return (
    <>
      <ul className="fc">
        {fit.map((f, i) => {
          const on = open.includes(i);
          return (
            <li key={f.t} className={`fc-i fc-${i} ${on ? "on" : ""}`} data-reveal style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
              <button aria-expanded={on} onClick={() => flip(i)}>
                <span className="fc-front">
                  <span className="fc-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="fc-ico"><Icon name={f.icon} size={30} /></span>
                  <b>{f.t}</b>
                  <span className="fc-f">{f.f}</span>
                  <span className="fc-hint">Tap to see why <Icon name="arrow" size={16} /></span>
                </span>
                <span className="fc-back">
                  <b>{f.t}</b>
                  <span>{f.b}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="fc-count" aria-live="polite">{open.length ? `${open.length} of ${fit.length} explained.` : "Tap any card to turn it over."}</p>
    </>
  );
}

/* Pinned horizontal story of the operation (vertical scroll drives it on wide screens) */
export function OpTrack({ d, label = "Inside the operation" }: { d: Tx["op"]; label?: string }) {
  const steps = d.steps;
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const w = wrap.current, tr = track.current;
    if (!w || !tr) return;
    let raf = 0;
    const size = () => {
      if (innerWidth < 900 || reduced()) { w.style.height = ""; tr.style.transform = ""; return; }
      w.style.height = `${tr.scrollWidth - innerWidth + innerHeight + 120}px`;
    };
    const tick = () => {
      if (innerWidth < 900 || reduced()) return;
      const r = w.getBoundingClientRect();
      const max = tr.scrollWidth - innerWidth + 80;
      const q = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      tr.style.transform = `translate3d(${(-q * max).toFixed(1)}px,0,0)`;
      setP(q);
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    const rs = () => { size(); tick(); };
    rs();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", rs);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", rs); };
  }, []);
  return (
    <div className="op" ref={wrap}>
      <div className="op-pin">
        <div className="wrap op-head">
          <div>
            <p className="label on-dark">{label}</p>
            <h2 className="h2 on-dark">{acc(d.head)}</h2>
          </div>
          <div className="op-prog" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /><span>{String(Math.min(steps.length, Math.floor(p * steps.length) + 1)).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span></div>
        </div>
        <ol className="op-track" ref={track} tabIndex={0} aria-label="Operation steps">
          {steps.map((s, i) => (
            <li key={s.t} className="op-card">
              <Ph label={s.img} tone="dark" className="op-ph" />
              <div className="op-txt">
                <span className="op-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </li>
          ))}
          <li className="op-end">
            <p>{bold(d.end)}</p>
          </li>
        </ol>
      </div>
    </div>
  );
}

/* FAQ with a live filter */
export function FaqFilter({ faqs }: { faqs: Tx["faqs"] }) {
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase();
  const shown = faqs.map((f) => !s || (f.q + " " + f.a).toLowerCase().includes(s));
  const n = shown.filter(Boolean).length;
  return (
    <div className="ff">
      <label className="ff-search">
        <Icon name="search" size={20} />
        <span className="sr">Search the questions</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: cost, squat, how long..." />
      </label>
      <p className="ff-n" aria-live="polite">{s ? `${n} ${n === 1 ? "answer" : "answers"} found` : `${faqs.length} questions`}</p>
      <div className="ff-list">
        {faqs.map((f, i) => (
          <details key={f.q} hidden={!shown[i]} open={i === 0}>
            <summary><span className="ff-i">{String(i + 1).padStart(2, "0")}</span><span>{f.q}</span><i aria-hidden="true" /></summary>
            <p>{f.a}</p>
          </details>
        ))}
        {n === 0 && <p className="ff-none">No match. Ask Dr. Anand directly on WhatsApp.</p>}
      </div>
    </div>
  );
}

/* Count up a number once visible */
export function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        const f = to % 1 ? 10 : 1; setV(Math.round(to * f * (1 - Math.pow(1 - k, 3))) / f);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toLocaleString("en-IN", { minimumFractionDigits: to % 1 ? 1 : 0 })}{suffix}</span>;
}
