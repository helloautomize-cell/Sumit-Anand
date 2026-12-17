"use client";
import { useEffect, useState } from "react";

// Interactive knee for the athletes page: torn ACL, synthetic graft, LET, back to pivoting.
const stages = [
  { k: "tear", t: "The tear", d: "A sudden twist on a planted foot snaps the ACL. The shin can now slide forward and rotate under the thigh bone, so the knee gives way when you cut or land." },
  { k: "graft", t: "Synthetic graft", d: "A strong artificial ligament is passed through small bone tunnels along the path of the old ACL and fixed at both ends. No tendon is taken from your leg." },
  { k: "let", t: "LET added", d: "A narrow strip of the iliotibial band on the outer side of the knee is re-anchored to the thigh bone. It acts like a seatbelt against the twisting that strains a new ACL." },
  { k: "pivot", t: "Back to pivoting", d: "With the centre and the outer side of the knee both controlled, the knee holds firm on turning, cutting and landing, once rehab tests are passed." },
];

export default function AthleteKnee() {
  const [s, setS] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setS((x) => (x + 1) % stages.length), 4200);
    return () => clearInterval(id);
  }, [auto]);
  const go = (i: number) => { setAuto(false); setS(i); };
  return (
    <div className={`ak st-${stages[s].k}`}>
      <div className="ak-stage">
        <svg viewBox="0 0 400 440" role="img" aria-label={`Knee diagram: ${stages[s].t}`}>
          <defs>
            <radialGradient id="akG"><stop offset="0" stopColor="#E7C121" stopOpacity=".45" /><stop offset="1" stopColor="#E7C121" stopOpacity="0" /></radialGradient>
            <linearGradient id="akBone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFDF6" /><stop offset="1" stopColor="#DCCFB2" /></linearGradient>
            <filter id="akSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#000" floodOpacity=".5" /></filter>
          </defs>
          <circle cx="200" cy="220" r="180" fill="url(#akG)" className="ak-glow" />
          <g className="ak-knee">
            <path className="ak-bone" d="M140 0 V120 C140 160 112 176 112 200 C112 222 150 230 200 230 C250 230 288 222 288 200 C288 176 260 160 260 120 V0 Z" />
            <path className="ak-bone" d="M116 440 V272 C116 256 150 248 200 248 C250 248 284 256 284 272 V440 Z" />
            <path className="ak-bone fib" d="M300 300 C312 300 316 310 316 320 V440 H296 V320 Z" />
            <path className="ak-hi" d="M152 6 V118 C152 150 132 168 126 186 M130 440 V280" />
            <path className="ak-cart" d="M116 204 C124 222 160 228 200 228 C240 228 276 222 284 204" />
            <path className="ak-men" d="M124 254 C140 242 168 240 186 248 M214 248 C232 240 260 242 276 254" />
            {/* torn ACL stumps */}
            <path className="ak-torn" d="M214 196 L204 214 M186 262 L192 244" />
            {/* synthetic graft */}
            <path className="ak-graft" d="M218 186 C210 214 196 236 184 272" />
            <path className="ak-fibres" d="M222 186 C214 214 200 236 188 272 M214 186 C206 214 192 236 180 272" />
            <circle className="ak-fix" cx="218" cy="186" r="6" /><circle className="ak-fix" cx="184" cy="272" r="6" />
            {/* LET on the outer side */}
            <path className="ak-it" d="M300 20 C304 120 300 200 292 300" />
            <path className="ak-let" d="M296 250 C312 222 306 186 284 168" />
            <circle className="ak-fix let" cx="284" cy="168" r="5" />
          </g>
          {/* rotation arrow */}
          <path className="ak-rot" d="M110 340 C150 372 250 372 290 340" />
          <path className="ak-rot-h" d="M276 330 L290 340 L276 352" />
          <text className="ak-lbl l-graft" x="40" y="150">synthetic ACL</text>
          <text className="ak-lbl l-let" x="304" y="150">LET</text>
          <text className="ak-lbl l-tear" x="40" y="150">torn ACL</text>
          <text className="ak-lbl l-pivot" x="128" y="400">rotation controlled</text>
        </svg>
      </div>
      <div className="ak-side">
        <div className="ak-tabs" role="tablist" aria-label="Stages">
          {stages.map((x, i) => (
            <button key={x.k} role="tab" type="button" aria-selected={s === i} onClick={() => go(i)}>
              <span>{String(i + 1).padStart(2, "0")}</span>{x.t}
              {s === i && auto && <i className="ak-timer" />}
            </button>
          ))}
        </div>
        <div className="ak-text" key={s} role="tabpanel">
          <h3>{stages[s].t}</h3>
          <p>{stages[s].d}</p>
        </div>
      </div>
    </div>
  );
}
