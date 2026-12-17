"use client";
import { useState } from "react";

// Which sport do you play? Shows the movements that load the ACL most, as animated bars.
const sports = [
  { k: "Cricket", m: [["Pivot", 60], ["Cut", 55], ["Land", 45]], n: "Fast bowlers' front-foot landing and fielders' sudden turns load the knee hardest." },
  { k: "Football", m: [["Pivot", 95], ["Cut", 95], ["Land", 70]], n: "Cutting past a defender and turning on a planted boot are the classic ACL moments." },
  { k: "Kabaddi", m: [["Pivot", 90], ["Cut", 85], ["Land", 75]], n: "Raids and tackles combine twisting, contact and awkward falls on a bent knee." },
  { k: "Basketball", m: [["Pivot", 85], ["Cut", 80], ["Land", 95]], n: "Landing from a rebound on a straight knee and quick pivots are the main risks." },
  { k: "Badminton", m: [["Pivot", 75], ["Cut", 70], ["Land", 80]], n: "Lunges to the net and landing from a jump smash load one knee at a time." },
  { k: "Running", m: [["Pivot", 20], ["Cut", 20], ["Land", 40]], n: "Straight-line running loads the ACL less. Trail running and sprint drills add more." },
] as const;

export default function SportPick() {
  const [i, setI] = useState(1);
  const s = sports[i];
  return (
    <div className="sp">
      <div className="sp-chips" role="group" aria-label="Choose your sport">
        {sports.map((x, j) => <button key={x.k} type="button" aria-pressed={i === j} onClick={() => setI(j)}>{x.k}</button>)}
      </div>
      <div className="sp-out" aria-live="polite">
        <ul className="sp-bars">
          {s.m.map(([t, v]) => (
            <li key={t}>
              <span>{t}</span>
              <span className="sp-track"><i style={{ width: `${v}%` }} /></span>
              <b>{v >= 80 ? "High" : v >= 50 ? "Moderate" : "Lower"}</b>
            </li>
          ))}
        </ul>
        <p>{s.n}</p>
        <p className="fine">How much each movement typically loads the ACL in this sport. A guide, not a measurement.</p>
      </div>
    </div>
  );
}
