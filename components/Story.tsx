"use client";
import { useEffect, useRef, useState } from "react";

// An interactive first visit: the patient answers, the notes fill, the X-ray is scanned, the options are explained.
const qs = [
  { k: "where", q: "Where does it hurt?", opts: ["Right knee", "Left knee", "Both knees", "Hip"] },
  { k: "long", q: "For how long?", opts: ["A few weeks", "Some months", "Over a year"] },
  { k: "hard", q: "What has become hard?", opts: ["Stairs", "Long walks", "Sleeping", "Sport"] },
] as const;

const marks = [
  { at: 22, x: 27, y: 60, t: "Inner joint space narrowed" },
  { at: 48, x: 50, y: 30, t: "Bone edges look healthy" },
  { at: 74, x: 73, y: 62, t: "Outer side well preserved" },
];

const options = [
  { k: "A", t: "Exercises, weight care, medicines", d: "Strength work for the thigh and hip, a weight goal where it helps, and pain relief. Many people start, and stay, here.", time: "Weeks to months", visits: "Review in 6 to 8 weeks" },
  { k: "B", t: "Injections or keyhole surgery", d: "For selected problems: an injection to settle a flare, or arthroscopy for a mechanical problem such as a torn meniscus.", time: "Day care or 1 night", visits: "Physiotherapy after" },
  { k: "C", t: "Partial or total replacement", d: "When the cartilage is worn through and daily life stays limited despite A and B. Partial if only one side is worn.", time: "3 to 4 days in hospital", visits: "Review on day 15" },
];

const steps = ["Listen", "Look", "Plan"] as const;

export default function Story() {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<Record<string, string>>({});
  const [scan, setScan] = useState(8);
  const [opt, setOpt] = useState(0);
  const drag = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const answered = qs.every((q) => ans[q.k]);
  const scanned = scan >= 80;

  // Let the scanner sweep by itself once, the first time the Look step opens
  const swept = useRef(false);
  useEffect(() => {
    if (step !== 1 || swept.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    swept.current = true;
    let v = 8;
    const id = setInterval(() => { v += 1.6; setScan(Math.min(v, 92)); if (v >= 92) clearInterval(id); }, 30);
    return () => clearInterval(id);
  }, [step]);

  const move = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setScan(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  const notes = [
    ["Where", ans.where],
    ["How long", ans.long],
    ["Hardest", ans.hard],
  ];

  return (
    <div className="consult wrap">
      <div className="consult-head" data-reveal>
        <div>
          <p className="label">Your first visit</p>
          <h2 className="h2">Try a first visit, <em>here</em>.</h2>
        </div>
        <p className="lede">Every consultation follows three steps. Answer a few questions and see how Dr. Anand works through them. This is an example, not a diagnosis.</p>
      </div>

      <div className="consult-ui">
        <div className="c-steps" role="tablist" aria-label="Consultation steps">
          {steps.map((s, i) => (
            <button key={s} role="tab" aria-selected={step === i} className={i < step ? "done" : ""} onClick={() => setStep(i)}>
              <span className="n">0{i + 1}</span>
              <span className="t">{s}</span>
              <span className="d">{["He asks, and waits for the answer", "He examines and reads the X-ray with you", "Every option, in plain words"][i]}</span>
            </button>
          ))}
          <span className="c-bar" style={{ transform: `scaleX(${(step + 1) / 3})` }} aria-hidden="true" />
        </div>

        <div className="c-stage">
          {step === 0 && (
            <div className="c-pane c-listen" key="l">
              <div className="c-qs">
                {qs.map((q, qi) => {
                  const unlocked = qi === 0 || Boolean(ans[qs[qi - 1].k]);
                  return (
                    <div key={q.k} className={`c-q ${unlocked ? "show" : ""}`}>
                      <p className="c-ask"><span className="av" aria-hidden="true">SA</span>{q.q}</p>
                      <div className="c-opts">
                        {q.opts.map((o) => (
                          <button key={o} aria-pressed={ans[q.k] === o} disabled={!unlocked} onClick={() => setAns({ ...ans, [q.k]: o })}>{o}</button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="c-note">
                <p className="label">Doctor&apos;s notes</p>
                <ul>
                  {notes.map(([k, v]) => (
                    <li key={k}><span>{k}</span><em className={v ? "w" : ""} key={v ?? "x"}>{v ?? "..."}</em></li>
                  ))}
                  <li><span>Goal</span><em className={answered ? "w" : ""}>{answered ? `${ans.hard} again` : "..."}</em></li>
                </ul>
                <p className="tag">Example only</p>
                <button className="btn btn-primary btn-sm c-next" disabled={!answered} onClick={() => setStep(1)}>
                  {answered ? "Next: the examination →" : "Answer all three to continue"}
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="c-pane c-look" key="o">
              <div
                className="c-xray"
                ref={box}
                onPointerDown={(e) => { drag.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
                onPointerMove={(e) => drag.current && move(e.clientX)}
                onPointerUp={() => (drag.current = false)}
              >
                <svg viewBox="0 0 400 260" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
                  <g className="xb">
                    <path d="M150 0 L150 70 C150 98 104 106 98 130 C92 152 110 164 140 162 C162 161 172 152 200 146 C228 152 238 161 260 162 C290 164 308 152 302 130 C296 106 250 98 250 70 L250 0" />
                    <path d="M96 182 C96 172 304 172 304 182 L300 200 C294 218 262 226 254 240 L252 260 M148 260 L146 240 C138 226 106 218 100 200 Z" />
                    <path d="M300 214 C308 214 312 222 310 230 L306 260" />
                  </g>
                  <path className="jsp narrow" d="M110 168 L186 174" />
                  <path className="jsp" d="M214 174 L290 168" />
                </svg>
                <div className="scan-reveal" style={{ clipPath: `inset(0 ${100 - scan}% 0 0)` }} aria-hidden="true">
                  {marks.map((m) => <span key={m.t} className="ring" style={{ left: `${m.x}%`, top: `${m.y}%` }} />)}
                </div>
                <div className="scan-line" style={{ left: `${scan}%` }} aria-hidden="true"><span>Drag</span></div>
                {marks.map((m) => (
                  <p key={m.t} className={`x-label ${scan >= m.at + 6 ? "on" : ""}`} style={{ left: `${m.x}%`, top: `${m.y > 50 ? m.y + 14 : m.y - 16}%` }}>{m.t}</p>
                ))}
                <p className="tag dark">Example reading</p>
              </div>
              <div className="c-look-side">
                <label className="label" htmlFor="scan">Scan the X-ray</label>
                <input id="scan" type="range" min={0} max={100} value={Math.round(scan)} onChange={(e) => setScan(Number(e.target.value))} />
                <ul className="c-exam">
                  {["Watches you walk", "Checks how far the joint bends", "Tests the ligaments by hand", "Reads the standing X-ray with you"].map((t, i) => (
                    <li key={t} className={scan > 15 + i * 20 ? "on" : ""}>{t}</li>
                  ))}
                </ul>
                <button className="btn btn-primary btn-sm c-next" disabled={!scanned} onClick={() => setStep(2)}>
                  {scanned ? "Next: the plan →" : "Scan to the right to continue"}
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="c-pane c-plan" key="p">
              <div className="c-ladder">
                <p className="c-for">
                  For: <b>{ans.where ?? "Right knee"}</b>, <b>{(ans.long ?? "Over a year").toLowerCase()}</b>, hardest is <b>{(ans.hard ?? "Stairs").toLowerCase()}</b>
                </p>
                <ol>
                  {options.map((o, i) => (
                    <li key={o.k}>
                      <button aria-expanded={opt === i} onClick={() => setOpt(i)}>
                        <b>{o.k}</b><span>{o.t}</span>
                      </button>
                    </li>
                  ))}
                </ol>
                <p className="fine">The usual order is A, then B, then C. Many people never need C.</p>
              </div>
              <div className="c-opt" key={opt}>
                <p className="label accent">Option {options[opt].k}</p>
                <h3 className="h3">{options[opt].t}</h3>
                <p>{options[opt].d}</p>
                <dl>
                  <div><dt>Time</dt><dd>{options[opt].time}</dd></div>
                  <div><dt>After</dt><dd>{options[opt].visits}</dd></div>
                </dl>
                <p className="tag">Every option explained. You choose.</p>
                <button className="tlink" onClick={() => { setStep(0); setAns({}); setScan(8); setOpt(0); swept.current = false; }}>Start again ↺</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
