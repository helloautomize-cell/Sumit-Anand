"use client";
import { useEffect, useRef, useState } from "react";
import { img, site } from "@/lib/site";

type Stop = { x: number; y: number; city: string; year: string; title: string; text: string; photo?: string; alt?: string; lx?: "l" | "r" };
// Positions: equirectangular, lon -85..95 -> 0..1000, lat 60..10 -> 0..400
const stops: Stop[] = [
  { x: 877, y: 328, city: "Mumbai", year: "2004", title: "MBBS", text: "Grant Medical College and Sir J.J. Group of Hospitals, Mumbai.", lx: "l" },
  { x: 905, y: 246, city: "New Delhi", year: "2011", title: "MS Orthopaedics", text: "Lady Hardinge Medical College, University of Delhi.", lx: "r" },
  { x: 912, y: 236, city: "AIIMS, New Delhi", year: "2014 to 2017", title: "Arthroplasty training", text: "Hip and knee replacement training at the All India Institute of Medical Sciences, and co-organising the AIIMS Arthroplasty Update.", photo: "aiims-arthroplasty-update-2016.webp", alt: "Dr. Anand at the 5th AIIMS Arthroplasty Update, 2016", lx: "r" },
  { x: 61, y: 153, city: "New Jersey, USA", year: "Fellowship", title: "Englewood Hospital", text: "Hip and knee arthroplasty fellowship, operating alongside a dedicated joint replacement team.", photo: "englewood-knee-replacement-theatre.webp", alt: "Knee replacement in theatre at Englewood Hospital", lx: "r" },
  { x: 548, y: 72, city: "Dresden, Germany", year: "Fellowship", title: "Carl Gustav Carus University Hospital", text: "Arthroplasty fellowship, with the daily X-ray conference that plans every case.", photo: "dresden-fellowship-certificate.webp", alt: "Receiving the fellowship certificate in Dresden", lx: "r" },
  { x: 519, y: 101, city: "Zurich, Switzerland", year: "2017", title: "Schulthess Klinik", text: "Revision arthroplasty fellowship at one of Europe's specialist orthopaedic hospitals.", photo: "schulthess-klinik-zurich.webp", alt: "Schulthess Klinik, Zurich", lx: "l" },
  { x: 896, y: 254, city: "Gurugram", year: "Today", title: "Apollo Spectra Hospital, Sector 82", text: "Knee and hip replacement, revision surgery and sports injuries. Before this, Paras Hospital, Gurugram, and Primus Hospital, New Delhi.", photo: "knee-replacement-surgery-team.webp", alt: "Dr. Anand operating with his surgical team", lx: "l" },
  { x: 857, y: 150, city: "Tashkent, Uzbekistan", year: "Visiting", title: "Visiting orthopaedic OPD", text: "Regular OPDs at Almazmed Line, Tashkent, for knee, hip and sports injury consultations.", photo: "tashkent-opd-xray-consultation.webp", alt: "Explaining an X-ray to a patient in Tashkent", lx: "l" },
];

type Pin = { x: number; y: number; label: string; lx?: "l" | "r"; stopIndexes: number[] };
const pins: Pin[] = [
  { x: stops[0].x, y: stops[0].y, label: "Mumbai", lx: stops[0].lx, stopIndexes: [0] },
  { x: stops[1].x, y: stops[1].y, label: "Delhi NCR", lx: "l", stopIndexes: [1, 2, 6] },
  { x: stops[3].x, y: stops[3].y, label: "New Jersey, USA", lx: stops[3].lx, stopIndexes: [3] },
  { x: stops[4].x, y: stops[4].y, label: "Germany and Switzerland", lx: "r", stopIndexes: [4, 5] },
  { x: stops[7].x, y: stops[7].y, label: "Tashkent, Uzbekistan", lx: stops[7].lx, stopIndexes: [7] },
];

const arc = (a: Stop, b: Stop) => {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  return `M${a.x} ${a.y} Q${mx} ${my - Math.max(30, d * 0.28)} ${b.x} ${b.y}`;
};

const creds = [
  { k: "Qualifications", v: "MBBS, Grant Medical College, Mumbai · MS Orthopaedics, University of Delhi" },
  { k: "Fellowships", v: "Englewood, USA · Dresden, Germany · Schulthess, Zurich · FACS" },
  { k: "Registration", v: site.registration },
  { k: "Memberships", v: "Delhi Orthopaedic Association · ISKSAA (life member)" },
];

const principles = [
  { n: "i.", t: "Listen before deciding.", d: "The first minutes are yours: where it hurts, what you can no longer do, what you want back." },
  { n: "ii.", t: "Surgery when it is the answer.", d: "Exercises, weight care and medicines come first wherever they can still help." },
  { n: "iii.", t: "Say it plainly.", d: "Your X-ray on the screen, the options side by side, and no word you cannot follow." },
];

export default function Doctor() {
  const [a, setA] = useState(0);
  const [auto, setAuto] = useState(false);
  const [flip, setFlip] = useState(-1);
  const mapRef = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mapRef.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setAuto(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setA((v) => (v + 1) % stops.length), 3200);
    return () => clearInterval(id);
  }, [auto]);

  const go = (k: number) => { setAuto(false); setA((k + stops.length) % stops.length); };
  const onTilt = (e: React.PointerEvent) => {
    const r = tilt.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    tilt.current!.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    tilt.current!.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    tilt.current!.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const s = stops[a];

  return (
    <div className="panel doc2">
      <div className="d2-top">
        <div className="d2-photo" onPointerMove={onTilt} onPointerLeave={() => tilt.current && (tilt.current.style.transform = "")}>
          <div className="d2-tilt" ref={tilt}>
            <div className="arch dark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img("dr-sumit-anand.webp")} alt="Portrait of Dr. Sumit Anand" loading="lazy" width={956} height={1200} />
              <span className="sheen" aria-hidden="true" />
            </div>
            <p className="namebar"><b>Dr. Sumit Anand</b><span>{site.degrees}</span></p>
          </div>
          <svg className="badge-rot" viewBox="0 0 200 200" aria-hidden="true">
            <defs><path id="circ" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" /></defs>
            <text><textPath href="#circ" textLength="480">MS ORTHO · FACS · AIIMS · FELLOWSHIPS USA, GERMANY, SWITZERLAND ·</textPath></text>
          </svg>
        </div>

        <div className="d2-copy">
          <p className="label on-dark">Meet your surgeon</p>
          <h2 className="h2 on-dark">Dr. Sumit <em>Anand</em>.</h2>
          <p className="on-dark-soft big">
            A joint replacement and sports injury surgeon who trained at AIIMS New Delhi, then where hip and knee replacement is a speciality of its own: New Jersey, Dresden and Zurich. His main work is knee and hip replacement and revision surgery, with keyhole surgery for ligament and meniscus injuries.
          </p>
          <dl className="cred2">
            {creds.map((c) => (
              <div key={c.k} tabIndex={0}><dt>{c.k}</dt><dd>{c.v}</dd></div>
            ))}
          </dl>
        </div>
      </div>

      <div className="d2-path" ref={mapRef}>
        <div className="d2-path-head">
          <p className="label on-dark">His path · {a + 1} of {stops.length}</p>
          <div className="arrows">
            <button className="round dark" onClick={() => go(a - 1)} aria-label="Previous stop"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button>
            <button className="round dark" onClick={() => go(a + 1)} aria-label="Next stop"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button>
          </div>
        </div>
        <div className="d2-map-wrap">
          <div className="d2-map">
            <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" /></pattern>
              </defs>
              <rect width="1000" height="400" fill="url(#dots)" className="dotgrid" />
              {[100, 200, 300].map((y) => <line key={y} x1="0" x2="1000" y1={y} y2={y} className="grat" />)}
              {stops.slice(1).map((b, k) => <path key={`b${k}`} d={arc(stops[k], b)} className="arcb" />)}
              {stops.slice(1).map((b, k) => (
                <path key={k} d={arc(stops[k], b)} className={`arcp ${k < a ? "done" : ""} ${k === a - 1 ? "now" : ""}`} pathLength={1} />
              ))}
              {a > 0 && (
                <circle r="5" className="traveller" key={a}>
                  <animateMotion dur="1.4s" repeatCount="1" fill="freeze" path={arc(stops[a - 1], stops[a])} />
                </circle>
              )}
            </svg>
            <span className="region" style={{ left: "6%", top: "56%" }} aria-hidden="true">North America</span>
            <span className="region" style={{ left: "44%", top: "36%" }} aria-hidden="true">Europe</span>
            <span className="region" style={{ left: "72%", top: "70%" }} aria-hidden="true">India</span>
            <span className="region" style={{ left: "70%", top: "24%" }} aria-hidden="true">Central Asia</span>
            {pins.map((pin) => {
              const current = pin.stopIndexes.indexOf(a);
              const nextStop = stops[pin.stopIndexes[(current + 1) % pin.stopIndexes.length]];
              const multi = pin.stopIndexes.length > 1;
              return (
                <button
                  key={pin.label}
                  className={`city ${current !== -1 ? "on" : ""} ${pin.stopIndexes.every((k) => k < a) ? "past" : ""} lx-${pin.lx}`}
                  style={{ left: `${pin.x / 10}%`, top: `${pin.y / 4}%` }}
                  onClick={() => go(pin.stopIndexes[(current + 1) % pin.stopIndexes.length])}
                  aria-label={multi ? `${pin.label}: ${pin.stopIndexes.length} stops. Show ${nextStop.city}, ${nextStop.year}: ${nextStop.title}` : `${nextStop.city}, ${nextStop.year}: ${nextStop.title}`}
                >
                  <span className="pin" />
                  {multi && <span className="count" aria-hidden="true">{pin.stopIndexes.length}</span>}
                  <span className="cl">{current !== -1 ? stops[a].city : pin.label}</span>
                </button>
              );
            })}
          </div>
          <article className="d2-card" key={a}>
            {s.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={img(s.photo)} alt={s.alt} loading="lazy" />
            ) : (
              <div className="d2-noimg" aria-hidden="true">{s.year}</div>
            )}
            <div>
              <p className="label on-dark">{s.year} · {s.city}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </article>
        </div>
      </div>

      <div className="d2-princ">
        <p className="label on-dark">How he works</p>
        <ul>
          {principles.map((p, k) => (
            <li key={p.n}>
              <button aria-expanded={flip === k} onClick={() => setFlip(flip === k ? -1 : k)} onMouseEnter={() => setFlip(k)} onMouseLeave={() => setFlip(-1)}>
                <span className="pn">{p.n}</span>
                <b>{p.t}</b>
                <span className="pd">{p.d}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="sr">
        <ol>{stops.map((st) => <li key={st.city + st.year}>{st.year}, {st.city}: {st.title}. {st.text}</li>)}</ol>
      </div>
    </div>
  );
}
