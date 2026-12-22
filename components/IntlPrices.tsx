"use client";
import { useEffect, useRef, useState } from "react";
import { askWa } from "@/lib/site";
import { findPrice, usd, type Joint } from "@/lib/intl";

function useCount(to: number) {
  const [v, setV] = useState(to);
  const from = useRef(to);
  useEffect(() => {
    const start = from.current;
    if (start === to || matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); from.current = to; return; }
    let raf = 0; const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 500); const e = 1 - (1 - k) ** 3;
      setV(Math.round(start + (to - start) * e));
      if (k < 1) raf = requestAnimationFrame(step); else from.current = to;
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); from.current = to; };
  }, [to]);
  return v;
}

const rows: { joint: Joint; both: boolean; t: string }[] = [
  { joint: "Knee", both: false, t: "One knee" },
  { joint: "Knee", both: true, t: "Both knees" },
  { joint: "Hip", both: false, t: "One hip" },
  { joint: "Hip", both: true, t: "Both hips" },
];

// Price picker and full price table in one widget: choosing in either updates the other.
export default function IntlPrices() {
  const [joint, setJoint] = useState<Joint>("Knee");
  const [both, setBoth] = useState(false);
  const [robotic, setRobotic] = useState(false);
  const pick = findPrice(joint, both, robotic);
  const v = useCount(pick.usd);
  const one = joint === "Knee" ? "One knee" : "One hip";
  const two = joint === "Knee" ? "Both knees" : "Both hips";
  const choose = (j: Joint, b: boolean, r: boolean) => { setJoint(j); setBoth(b); setRobotic(r); };

  return (
    <div className="ipx-wrap">
      <div className="ipx">
        <div className="ipx-pick">
          <div className="ipx-row">
            <span className="ipx-k" id="ipx-joint">Joint</span>
            <div className="seg" role="group" aria-labelledby="ipx-joint">
              {(["Knee", "Hip"] as const).map((j) => <button key={j} type="button" aria-pressed={joint === j} onClick={() => setJoint(j)}>{j}</button>)}
            </div>
          </div>
          <div className="ipx-row">
            <span className="ipx-k" id="ipx-sides">How many</span>
            <div className="seg" role="group" aria-labelledby="ipx-sides">
              <button type="button" aria-pressed={!both} onClick={() => setBoth(false)}>{one}</button>
              <button type="button" aria-pressed={both} onClick={() => setBoth(true)}>{two}</button>
            </div>
          </div>
          <div className="ipx-row">
            <span className="ipx-k" id="ipx-tech">Technique</span>
            <div className="seg" role="group" aria-labelledby="ipx-tech">
              <button type="button" aria-pressed={!robotic} onClick={() => setRobotic(false)}>Standard</button>
              <button type="button" aria-pressed={robotic} onClick={() => setRobotic(true)}>Robotic-assisted</button>
            </div>
            <p className="ipx-help">Not sure? Dr. Anand tells you on the video call whether robotic-assisted surgery adds anything for your joint.</p>
          </div>
        </div>

        <div className="ipx-out" aria-live="polite">
          <p className="label accent">Package price</p>
          <p className="ipx-name">{pick.t}</p>
          <p className="ipx-price"><span>USD</span>{v.toLocaleString("en-US")}</p>
          <p className="ipx-per">Per patient, 2026 price. Confirmed in your written estimate before you travel.</p>
          <div className="ipx-acts">
            <a className="btn btn-primary" href={askWa(`the international package for ${pick.t.toLowerCase()} (${usd(pick.usd)})`)} target="_blank" rel="noopener">Ask about this package</a>
            <a className="tlink" href="#included">What the price covers <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </div>

      <div className="ipx-table">
        <table>
          <caption>All packages, per patient, in US dollars</caption>
          <thead>
            <tr><th scope="col">Joint replacement</th><th scope="col">Standard</th><th scope="col">Robotic-assisted</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.t}>
                <th scope="row">{r.t}</th>
                {[false, true].map((rob) => {
                  const p = findPrice(r.joint, r.both, rob);
                  const on = p === pick;
                  return (
                    <td key={String(rob)}>
                      <button type="button" aria-pressed={on} aria-label={`${p.t}: ${usd(p.usd)}`} onClick={() => choose(r.joint, r.both, rob)}>
                        {p.usd.toLocaleString("en-US")}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="fine">Prices for 2026, per patient, and subject to change. Your final cost depends on your medical tests and is confirmed in writing before you book travel.</p>
      </div>
    </div>
  );
}
