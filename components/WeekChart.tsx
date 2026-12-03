"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { fmt, nowInKolkata } from "./hours";

const order = [1, 2, 3, 4, 5, 6, 0];
export default function WeekChart() {
  const [today, setToday] = useState(-1);
  const [nowMin, setNowMin] = useState(-1);
  useEffect(() => {
    const n = nowInKolkata();
    setToday(n.day);
    setNowMin(n.min);
  }, []);
  const start = 540, end = 1260; // 9 am to 9 pm axis
  const pct = (m: number) => ((m - start) / (end - start)) * 100;
  return (
    <div className="week">
      <ul>
        {order.map((d) => {
          const h = site.hours[d];
          return (
            <li key={d} className={d === today ? "today" : ""}>
              <span className="wd">{h.day}</span>
              <span className="track">
                <span className="bar" style={{ left: `${pct(h.open)}%`, width: `${pct(h.close) - pct(h.open)}%` }} />
                {d === today && nowMin > start && nowMin < end && <span className="now" style={{ left: `${pct(nowMin)}%` }} />}
              </span>
              <span className="hrs">{fmt(h.open)} to {fmt(h.close)}</span>
            </li>
          );
        })}
      </ul>
      <div className="axis" aria-hidden="true"><span>9 am</span><span>3 pm</span><span>9 pm</span></div>
    </div>
  );
}
