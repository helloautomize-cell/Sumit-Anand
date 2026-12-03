"use client";
import { useEffect, useRef, useState } from "react";
import { parts, signs, toc } from "@/lib/tkr";
import { askWa, bookWa } from "@/lib/site";

/* ---------- Before / after knee, drag to compare ---------- */
function Bones({ worn }: { worn: boolean }) {
  return (
    <g>
      {/* femur */}
      <path className="kb-bone" d="M150 0 V120 C150 150 112 158 108 186 C104 208 124 222 152 220 C170 219 184 210 200 204 C216 210 230 219 248 220 C276 222 296 208 292 186 C288 158 250 150 250 120 V0 Z" />
      {/* tibia */}
      <path className="kb-bone" d="M104 262 C104 250 296 250 296 262 L292 284 C286 304 258 312 250 328 V400 H150 V328 C142 312 114 304 108 284 Z" />
      {/* fibula */}
      <path className="kb-bone soft" d="M298 292 C308 292 312 302 310 312 L306 400 H292 L294 312 Z" />
      {worn ? (
        <g>
          <path className="kb-cart thin" d="M112 226 C140 236 172 236 196 228" />
          <path className="kb-cart" d="M204 226 C228 234 262 236 290 226" />
          <path className="kb-cart thin" d="M108 252 C140 246 172 246 196 252" />
          <path className="kb-cart" d="M204 250 C232 244 262 244 294 250" />
          <path className="kb-spur" d="M106 190 l-12 6 l10 6 M102 256 l-12 -4 l8 10" />
          <circle className="kb-hot" cx="150" cy="238" r="34" />
          <path className="kb-gap" d="M120 238 H190" />
        </g>
      ) : (
        <g>
          <path className="kb-metal" d="M104 186 C104 216 128 230 154 228 C172 226 186 216 200 212 C214 216 228 226 246 228 C272 230 296 216 296 186 L284 180 C284 204 270 214 250 214 C232 214 218 204 200 198 C182 204 168 214 150 214 C130 214 116 204 116 180 Z" />
          <rect className="kb-poly" x="112" y="232" width="176" height="16" rx="6" />
          <path className="kb-metal" d="M106 250 H294 V258 H212 V300 H188 V258 H106 Z" />
          <path className="kb-align" d="M200 10 V390" />
        </g>
      )}
    </g>
  );
}

export function KneeCompare() {
  const [x, setX] = useState(52);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const move = (cx: number) => {
    const r = box.current!.getBoundingClientRect();
    setX(Math.max(4, Math.min(96, ((cx - r.left) / r.width) * 100)));
  };
  return (
    <figure className="kc">
      <div
        className="kc-box"
        ref={box}
        onPointerDown={(e) => { drag.current = true; (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
        onPointerMove={(e) => drag.current && move(e.clientX)}
        onPointerUp={() => (drag.current = false)}
      >
        <svg viewBox="0 0 400 400" className="kc-svg" aria-hidden="true"><Bones worn /></svg>
        <svg viewBox="0 0 400 400" className="kc-svg kc-after" style={{ clipPath: `inset(0 0 0 ${x}%)` }} aria-hidden="true"><Bones worn={false} /></svg>
        <span className="kc-tag l">Worn knee</span>
        <span className="kc-tag r">After replacement</span>
        <div className="kc-handle" style={{ left: `${x}%` }} aria-hidden="true"><span>‹ ›</span></div>
      </div>
      <label className="sr" htmlFor="kc-range">Compare the worn knee with the replaced knee</label>
      <input id="kc-range" className="kc-range" type="range" min={4} max={96} value={Math.round(x)} onChange={(e) => setX(Number(e.target.value))} />
      <figcaption>Left: cartilage worn thin on the inner side, with bone spurs. Right: the worn surfaces capped with metal and a plastic insert, and the leg straightened. Drag to compare.</figcaption>
    </figure>
  );
}

/* ---------- Self-check ---------- */
export function SelfCheck() {
  const [on, setOn] = useState<boolean[]>(() => signs.map(() => false));
  const n = on.filter(Boolean).length;
  const level = n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : 3;
  const msg = [
    "Tick the statements that are true for you.",
    "A few signs. Exercises, weight care and medicines often help at this stage. A check-up can confirm what is causing the pain.",
    "Several signs. It is worth having the knee examined and X-rayed to see how much cartilage is left, and which options fit.",
    "Many signs. Your knee is limiting daily life. An examination with standing X-rays will show whether replacement, or another step, is right for you.",
  ][level];
  const picked = signs.filter((_, i) => on[i]);
  return (
    <div className={`sc lv-${level}`}>
      <ul className="sc-list">
        {signs.map((s, i) => (
          <li key={s}>
            <button aria-pressed={on[i]} onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))}>
              <span className="sc-box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
              {s}
            </button>
          </li>
        ))}
      </ul>
      <div className="sc-out" aria-live="polite">
        <div className="sc-meter" aria-hidden="true">
          <svg viewBox="0 0 120 70"><path d="M10 64 A50 50 0 0 1 110 64" className="tr" /><path d="M10 64 A50 50 0 0 1 110 64" className="fg" pathLength={1} style={{ strokeDashoffset: 1 - n / signs.length }} /></svg>
          <b>{n}<span>/{signs.length}</span></b>
        </div>
        <p className="sc-msg">{msg}</p>
        {n > 0 && (
          <a className="btn btn-primary btn-sm" href={askWa(`my knee. I noticed: ${picked.join("; ").toLowerCase()}`)} target="_blank" rel="noopener">Send these to Dr. Anand</a>
        )}
        <p className="fine">This is not a test or a diagnosis. Only an examination and X-rays can show what your knee needs.</p>
      </div>
    </div>
  );
}

/* ---------- Implant explorer ---------- */
export function Implant() {
  const [p, setP] = useState(0);
  const [apart, setApart] = useState(true);
  const cur = parts[p];
  const cls = (id: string) => `ip-${id} ${cur.id === id ? "on" : ""}`;
  return (
    <div className={`ip ${apart ? "apart" : ""}`}>
      <div className="ip-stage">
        <svg viewBox="0 0 400 420" aria-hidden="true">
          <g className={cls("femur")} onClick={() => setP(0)}>
            <path d="M70 70 C70 140 120 168 168 164 C186 162 196 152 200 146 C204 152 214 162 232 164 C280 168 330 140 330 70 L300 58 C300 110 276 130 246 130 C226 130 212 120 200 110 C188 120 174 130 154 130 C124 130 100 110 100 58 Z" />
            <path d="M150 64 V20 M250 64 V20" className="peg" />
          </g>
          <g className={cls("patella")} onClick={() => setP(3)}>
            <ellipse cx="200" cy="40" rx="34" ry="14" />
          </g>
          <g className={cls("insert")} onClick={() => setP(1)}>
            <path d="M84 206 C120 194 170 196 200 204 C230 196 280 194 316 206 V232 H84 Z" />
          </g>
          <g className={cls("tibia")} onClick={() => setP(2)}>
            <path d="M76 262 H324 V280 H222 V380 L200 400 L178 380 V280 H76 Z" />
          </g>
        </svg>
        <button className="ip-toggle" onClick={() => setApart(!apart)} aria-pressed={!apart}>{apart ? "Put it together" : "Take it apart"}</button>
      </div>
      <div className="ip-side">
        <div className="ip-tabs" role="tablist" aria-label="Parts of a knee replacement">
          {parts.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={p === i} onClick={() => setP(i)}>
              <span className="ip-n">0{i + 1}</span>{x.t}
            </button>
          ))}
        </div>
        <div className="ip-detail" key={cur.id}>
          <h3>{cur.t}</h3>
          <p>{cur.d}</p>
        </div>
        <ul className="sr">{parts.map((x) => <li key={x.id}>{x.t}: {x.d}</li>)}</ul>
      </div>
    </div>
  );
}

/* ---------- Sticky contents with scroll spy ---------- */
export function Toc() {
  const [a, setA] = useState(toc[0].id);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    toc.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  const i = toc.findIndex((t) => t.id === a);
  return (
    <aside className="toc">
      <nav aria-label="On this page">
        <p className="label">On this page</p>
        <ol>
          {toc.map((t, k) => (
            <li key={t.id} className={t.id === a ? "on" : k < i ? "past" : ""}><a href={`#${t.id}`}>{t.t}</a></li>
          ))}
        </ol>
        <div className="toc-bar" aria-hidden="true"><span style={{ transform: `scaleY(${(i + 1) / toc.length})` }} /></div>
      </nav>
      <div className="toc-book">
        <p className="label accent">Talk to Dr. Anand</p>
        <p>Bring your knee X-rays. He will explain what they show.</p>
        <a className="btn btn-primary btn-sm" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp</a>
      </div>
    </aside>
  );
}
