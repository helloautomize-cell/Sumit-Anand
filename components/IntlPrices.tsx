"use client";
import { useEffect, useRef, useState } from "react";
import { askWa } from "@/lib/site";
import { prices } from "@/lib/intl";



const fmt = (n: number) => `USD ${n.toLocaleString("en-US")}`;

function useCount(to: number) {
  const [v, setV] = useState(to);
  const from = useRef(to);
  useEffect(() => {
    const start = from.current;
    if (start === to || matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); from.current = to; return; }
    let raf = 0; const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 700); const e = 1 - (1 - k) ** 3;
      setV(Math.round(start + (to - start) * e));
      if (k < 1) raf = requestAnimationFrame(step); else from.current = to;
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); from.current = to; };
  }, [to]);
  return v;
}

export default function IntlPrices() {
  const [joint, setJoint] = useState<"Knee" | "Hip">("Knee");
  const [both, setBoth] = useState(false);
  const [robotic, setRobotic] = useState(false);
  const pick = prices.find((p) => p.joint === joint && p.robotic === robotic && p.sides.startsWith(both ? "Both" : "One"))!;
  const v = useCount(pick.usd);
  const max = 9500;
  return (
    <div className="ip">
      <div className="ip-ctrl">
        <div className="ip-row">
          <span className="ip-k">Joint</span>
          <div className="seg" role="group" aria-label="Joint">
            {(["Knee", "Hip"] as const).map((j) => <button key={j} type="button" aria-pressed={joint === j} onClick={() => setJoint(j)}>{j}</button>)}
          </div>
        </div>
        <div className="ip-row">
          <span className="ip-k">Sides</span>
          <div className="seg" role="group" aria-label="Sides">
            <button type="button" aria-pressed={!both} onClick={() => setBoth(false)}>One side</button>
            <button type="button" aria-pressed={both} onClick={() => setBoth(true)}>Both sides</button>
          </div>
        </div>
        <div className="ip-row">
          <span className="ip-k">Technique</span>
          <div className="seg" role="group" aria-label="Technique">
            <button type="button" aria-pressed={!robotic} onClick={() => setRobotic(false)}>Standard</button>
            <button type="button" aria-pressed={robotic} onClick={() => setRobotic(true)}>Robotic</button>
          </div>
        </div>
      </div>
      <div className="ip-out" aria-live="polite">
        <div className="ip-art" aria-hidden="true">
          <svg viewBox="0 0 200 200" className={`ip-svg ${joint === "Hip" ? "hip" : "knee"} ${both ? "both" : ""} ${robotic ? "robo" : ""}`}>
            <circle className="ip-ring" cx="100" cy="100" r="86" />
            <circle className="ip-ring2" cx="100" cy="100" r="70" />
            <g className="ip-l">
              <path d="M84 20 V80 C84 92 76 96 76 104 C76 112 88 114 100 114 C112 114 124 112 124 104 C124 96 116 92 116 80 V20" />
              <path d="M80 182 V132 C80 126 88 122 100 122 C112 122 120 126 120 132 V182" />
            </g>
            <g className="ip-h">
              <path d="M30 60 C60 48 100 54 118 74" />
              <circle cx="108" cy="96" r="20" />
              <path d="M100 116 L84 170 M118 114 L120 170" />
            </g>
            <path className="ip-beam" d="M100 14 L100 186" />
          </svg>
        </div>
        <p className="ip-name">{pick.t}</p>
        <p className="ip-price"><span>USD</span>{v.toLocaleString("en-US")}</p>
        <div className="ip-bar"><i style={{ width: `${(pick.usd / max) * 100}%` }} /></div>
        <p className="fine">Package price per patient. Your written estimate confirms exactly what it includes before you travel.</p>
        <a className="btn btn-primary" href={askWa(`the international package for ${pick.t.toLowerCase()} (${fmt(pick.usd)})`)} target="_blank" rel="noopener">Ask about this package</a>
      </div>
    </div>
  );
}
