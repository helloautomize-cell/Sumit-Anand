"use client";
import { useRef, useState } from "react";

/* Three routes to the hip joint, drawn as a slice through the right hip seen from above the feet.
   Front of the body is at the top of the picture. */
const routes = [
  { id: "front", t: "Front", tech: "Direct anterior", d: "Through the gap between the muscles at the front of the thigh. They are moved aside, not cut across.", path: "M196 26 C194 66 208 104 236 142", at: [196, 26] },
  { id: "side", t: "Side", tech: "Lateral", d: "Through or around the abductors, the muscles that lift the leg outwards and keep the hips level when you walk.", path: "M30 186 C84 184 150 178 214 176", at: [30, 186] },
  { id: "back", t: "Back", tech: "Posterior", d: "Through the buttock muscle. The small tendons behind the joint are released, then stitched back.", path: "M132 338 C156 292 194 246 232 208", at: [132, 338] },
] as const;

export default function ApproachMap() {
  const [i, setI] = useState(0);
  const btn = useRef<(HTMLButtonElement | null)[]>([]);
  const r = routes[i];
  const key = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + routes.length) % routes.length;
    setI(n); btn.current[n]?.focus();
  };
  return (
    <div className="apm" data-route={r.id} data-reveal>
      <svg viewBox="0 -14 420 392" role="img" aria-label={`Cross-section of the hip showing the ${r.tech.toLowerCase()} route`}>
        <defs>
          <radialGradient id="am-ball" cx="38%" cy="32%"><stop offset="0" stopColor="#FFFDF4" /><stop offset="1" stopColor="#DDD2B0" /></radialGradient>
          <clipPath id="am-clip"><path d="M46 190 C40 96 112 30 216 28 C310 26 392 60 404 132 C414 210 380 320 290 344 C176 370 54 300 46 190 Z" /></clipPath>
        </defs>
        <path className="apm-skin" d="M46 190 C40 96 112 30 216 28 C310 26 392 60 404 132 C414 210 380 320 290 344 C176 370 54 300 46 190 Z" />
        <g clipPath="url(#am-clip)">
          <ellipse className="apm-m f1" cx="140" cy="96" rx="44" ry="27" transform="rotate(-34 140 96)" />
          <ellipse className="apm-m f2" cx="248" cy="78" rx="42" ry="25" transform="rotate(12 248 78)" />
          <ellipse className="apm-m" cx="326" cy="112" rx="44" ry="27" transform="rotate(24 326 112)" />
          <ellipse className="apm-m s1" cx="100" cy="182" rx="30" ry="56" transform="rotate(4 100 182)" />
          <path className="apm-m b1" d="M66 238 C96 316 196 352 300 334 C318 320 306 292 280 288 C206 284 140 262 104 226 C88 212 64 220 66 238 Z" />
          <ellipse className="apm-m b2" cx="222" cy="254" rx="52" ry="14" transform="rotate(-8 222 254)" />
        </g>
        <path className="apm-bone" d="M300 126 C336 134 356 170 344 212 C332 244 300 254 282 240 C300 220 306 196 300 172 C296 154 290 140 300 126 Z" />
        <path className="apm-bone" d="M226 160 C196 150 168 152 150 166 C138 178 142 200 160 206 C184 212 206 206 230 206 Z" />
        <circle cx="258" cy="182" r="40" fill="url(#am-ball)" stroke="#B9AE93" strokeWidth="1.5" />
        <g className="apm-dim">{routes.map((x, k) => k !== i && <path key={x.id} d={x.path} />)}</g>
        <path key={r.id} className="apm-route" d={r.path} pathLength={100} />
        <circle className="apm-dot" cx={r.at[0]} cy={r.at[1]} r="8" />
        <text x="196" y="4" textAnchor="middle">Front</text>
        <text x="230" y="370" textAnchor="middle">Back</text>
        <text x="0" y="166">Side</text>
      </svg>
      <div className="apm-tabs" role="tablist" aria-label="Routes to the hip" onKeyDown={key}>
        {routes.map((x, k) => (
          <button key={x.id} ref={(el) => { btn.current[k] = el; }} role="tab" type="button" id={`am-t-${x.id}`} aria-controls="am-p" aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}>{x.t}</button>
        ))}
      </div>
      <p id="am-p" role="tabpanel" aria-labelledby={`am-t-${r.id}`} aria-live="polite"><b>{r.tech}</b>{r.d}</p>
    </div>
  );
}
