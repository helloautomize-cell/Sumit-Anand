"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const places = ["AIIMS, New Delhi", "Englewood, USA", "Dresden, Germany", "Schulthess, Zurich"];

function Count({ to }: { to: number }) {
  const [v, setV] = useState(to);
  const done = useRef(false);
  useEffect(() => {
    if (done.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    done.current = true;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setV(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{v}</>;
}

export default function HeroCreds() {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setK((x) => (x + 1) % places.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="hcred" role="list" aria-label="At a glance">
      <div role="listitem" className="hc">
        <b className="hc-n"><Count to={site.experienceYears} />+</b>
        <span>years in orthopaedics</span>
      </div>
      <div role="listitem" className="hc">
        <b className="hc-n"><Count to={3} /></b>
        <span>international fellowships</span>
      </div>
      <div role="listitem" className="hc hc-trained">
        <span className="hc-l">Trained at</span>
        <span className="hc-tick" aria-live="off">
          {places.map((p, i) => (
            <span key={p} className={i === k ? "on" : i === (k + places.length - 1) % places.length ? "out" : ""}>{p}</span>
          ))}
        </span>
        <span className="hc-deg">{site.degrees}</span>
      </div>
    </div>
  );
}
