"use client";
import { useEffect, useId, useRef, useState } from "react";
import { acc } from "@/components/Acc";
import type { Cx, Stage } from "@/lib/cx/types";

const v = (n: number | undefined, d = 0) => (n ?? d);

/* Storytelling joint drawing. Each Stage value (0..1) fades or moves one layer, with CSS transitions. */
export function JointArt({ joint, s, className = "" }: { joint: Cx["joint"]; s: Stage; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const hot = `${joint === "hip" ? "jaHot" : "jaHotK"}-${uid}`;
  const cart = v(s.cart, 1), imp = v(s.implant);
  const sw = (2 + 7 * cart) * (1 - imp);
  if (joint === "hip") {
    const dx = -(1 - cart) * 5, dy = -(1 - cart) * 8;
    return (
      <svg viewBox="0 0 400 420" className={`ja ${className}`} role="img" aria-label="Drawing of the hip joint">
        <defs><radialGradient id={hot}><stop offset="0" stopColor="#B3261E" stopOpacity=".55" /><stop offset="1" stopColor="#B3261E" stopOpacity="0" /></radialGradient></defs>
        <path className="ja-soft" d="M10 40 C120 14 270 14 390 28" />
        <path className="ja-bone" d="M87 143 C62 118 40 92 12 84 M220 120 C252 92 300 74 390 64" />
        <path className="ja-bone" d="M87 143 A78 78 0 0 1 220 120" />
        <path className="ja-cart" d="M90 140 A74 74 0 0 1 216 123" style={{ strokeWidth: sw }} />
        <g className="ja-spur" style={{ opacity: v(s.spur) }}><path d="M87 143 l-6 16 l14 -6 Z" /><path d="M220 120 l16 4 l-10 10 Z" /></g>
        <ellipse className="ja-hot" cx="160" cy="170" rx="120" ry="100" fill={`url(#${hot})`} style={{ opacity: v(s.hot) }} />
        <g className="ja-move" style={{ transform: `translate(${dx}px, ${dy}px)` }}>
          <path className="ja-bone ja-fill" d="M206 132 C230 150 250 176 278 182 C300 170 324 186 322 214 C320 240 306 256 300 290 L298 420 L240 420 L232 316 C216 312 212 296 222 280 C220 258 206 240 192 222 Z" />
          <circle className="ja-bone ja-fill" cx="160" cy="170" r="60" style={{ opacity: 1 - v(s.flat) }} />
          <path className="ja-bone ja-fill" d="M100 170 A60 60 0 0 0 220 170 C220 146 212 126 200 118 C182 126 140 126 120 118 C108 128 100 148 100 170 Z" style={{ opacity: v(s.flat) }} />
          <path className="ja-cart" d="M101 158 A60 60 0 0 1 214 142" style={{ strokeWidth: sw }} />
          <path className="ja-dead" d="M116 128 C138 110 182 108 204 124 L176 174 C160 182 132 170 116 128 Z" style={{ opacity: v(s.dead) * 0.6 }} />
          <path className="ja-crack" d="M118 132 C144 116 180 114 202 128" style={{ opacity: v(s.flat) }} />
          <g className="ja-spur" style={{ opacity: v(s.spur) }}><path d="M206 132 l14 -10 l-2 16 Z" /><path d="M192 222 l12 10 l-16 2 Z" /></g>
        </g>
      </svg>
    );
  }
  const ty = -(1 - cart) * 12 * (1 - imp);
  return (
    <svg viewBox="0 0 400 420" className={`ja ${className}`} role="img" aria-label="Drawing of the knee joint">
      <defs><radialGradient id={hot}><stop offset="0" stopColor="#B3261E" stopOpacity=".55" /><stop offset="1" stopColor="#B3261E" stopOpacity="0" /></radialGradient></defs>
      <ellipse className="ja-hot" cx="200" cy="245" rx="170" ry="90" fill={`url(#${hot})`} style={{ opacity: v(s.hot) }} />
      <path className="ja-bone ja-fill" d="M150 0 V120 C150 150 104 162 98 196 C94 222 116 236 150 234 C172 233 186 226 200 222 C214 226 228 233 250 234 C284 236 306 222 302 196 C296 162 250 150 250 120 V0 Z" />
      <path className="ja-cart" d="M100 206 C104 228 124 236 150 234 C172 233 186 226 200 222 C214 226 228 233 250 234 C276 236 296 228 300 206" style={{ strokeWidth: sw }} />
      <g className="ja-spur" style={{ opacity: v(s.spur) }}><path d="M98 196 l-14 8 l12 8 Z" /><path d="M302 196 l14 8 l-12 8 Z" /></g>
      <g className="ja-imp" style={{ opacity: imp }}>
        <path d="M104 196 C100 226 124 240 150 238 C172 237 186 230 200 226 C214 230 228 237 250 238 C276 240 300 226 296 196" />
        <rect x="104" y="244" width="192" height="10" rx="4" className="ja-poly" />
      </g>
      <g className="ja-move" style={{ transform: `translateY(${ty}px)` }}>
        <path className="ja-bone ja-fill" d="M92 268 C92 256 308 256 308 268 L302 296 C296 318 268 330 260 350 V420 H140 V350 C132 330 104 318 98 296 Z" />
        <path className="ja-soft" d="M316 300 C328 300 332 312 330 324 L324 420 M310 420 L314 324" />
        <path className="ja-cart" d="M96 266 C120 256 280 256 304 266" style={{ strokeWidth: sw }} />
        <g className="ja-men" style={{ opacity: 1 - imp }}>
          <path d="M98 262 C110 248 140 246 160 252 L150 258 C134 256 116 258 104 266 Z" />
          <path d="M302 262 C290 248 260 246 240 252 L250 258 C266 256 284 258 296 266 Z" />
        </g>
        <path className="ja-tear" d="M258 247 l5 7 l5 -7 l5 7 l5 -7" style={{ opacity: v(s.tear) }} />
        <g className="ja-spur" style={{ opacity: v(s.spur) }}><path d="M92 268 l-14 -2 l10 12 Z" /><path d="M308 268 l14 -2 l-10 12 Z" /></g>
        <g className="ja-imp" style={{ opacity: imp }}>
          <rect x="100" y="256" width="200" height="10" rx="3" />
          <rect x="188" y="266" width="24" height="54" rx="6" />
        </g>
        <rect className="ja-loose" x="180" y="262" width="40" height="66" rx="10" style={{ opacity: v(s.loose) }} />
      </g>
      <path className="ja-acl" d="M188 222 L214 268" style={{ opacity: v(s.acl, 1) * (1 - imp) }} />
      <g className="ja-acl-torn" style={{ opacity: (1 - v(s.acl, 1)) * (1 - imp) }}><path d="M188 222 L196 238" /><path d="M214 268 L207 254" /></g>
    </svg>
  );
}

/* Sticky illustration that changes as each story step scrolls into view */
export function StoryScroll({ joint, d }: { joint: Cx["joint"]; d: Cx["story"] }) {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="cx-story">
      <div className="cx-stick">
        <div className="cx-stage">
          <JointArt joint={joint} s={d.steps[on].s} />
          <p className="cx-stage-tag" aria-live="polite"><b>{d.steps[on].tag}</b>{d.steps[on].t.replace(/\*/g, "")}</p>
          <ol className="cx-dots" aria-hidden="true">{d.steps.map((_, i) => <li key={i} className={i <= on ? "on" : ""} />)}</ol>
        </div>
      </div>
      <ol className="cx-steps">
        {d.steps.map((st, i) => (
          <li key={st.t} data-i={i} ref={(el) => { refs.current[i] = el; }} className={i === on ? "on" : ""}>
            <span className="label accent">{st.tag}</span>
            <h3 className="h3">{acc(st.t)}</h3>
            <p>{st.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Hero drawing that slowly loops between healthy and the condition */
export function HeroArt({ joint, s }: { joint: Cx["joint"]; s: Stage }) {
  const [sick, setSick] = useState(true);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setSick((x) => !x), 3200);
    return () => clearInterval(t);
  }, []);
  const healthy: Stage = { implant: s.implant ? 1 : 0 };
  return (
    <div className="cx-hart">
      <JointArt joint={joint} s={sick ? s : healthy} />
      <p className="cx-hart-tag"><span className={sick ? "" : "on"}>Healthy</span><span className={sick ? "on" : ""}>Affected</span></p>
    </div>
  );
}

/* Tick-off list with a progress ring */
export function Todo({ items, unit = "done this week" }: { items: string[]; unit?: string }) {
  const [done, setDone] = useState<boolean[]>(items.map(() => false));
  const n = done.filter(Boolean).length;
  return (
    <div className="cx-todo">
      <div className="cx-ring" style={{ ["--d" as string]: n / items.length }}>
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle cx="60" cy="60" r="52" pathLength={1} className="cx-ring-on" /></svg>
        <b>{n}/{items.length}</b><span>{unit}</span>
      </div>
      <ul>
        {items.map((t, i) => (
          <li key={t}>
            <label className={done[i] ? "on" : ""}>
              <input type="checkbox" checked={done[i]} onChange={() => setDone((d) => d.map((x, j) => (j === i ? !x : x)))} />
              <span className="cx-box" aria-hidden="true" />{t}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
