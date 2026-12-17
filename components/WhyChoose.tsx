"use client";
import { useEffect, useRef, useState } from "react";

// "Why choose" scrollytelling: a sticky knee illustration that changes as each reason scrolls past.
// Step 0 bone saved, 1 thigh bone preserved, 2 PCL kept, 3 muscle spared, 4 high-flex bend.

const steps = [
  {
    k: "Less bone cut",
    t: "Total knee *resurfacing*, not reshaping.",
    d: "Only thin layers of worn surface are removed, because a cruciate-retaining implant needs less bone cut away. More of your own knee stays your own.",
  },
  {
    k: "Thigh bone preserved",
    t: "The thigh bone keeps its *strength*.",
    d: "The end of the thigh bone (femur) is preserved rather than boxed out for a post, which keeps the bone stronger and lowers the chance of a fracture around the implant.",
  },
  {
    k: "Posterior cruciate ligament kept",
    t: "Your own ligament, still *working*.",
    d: "The posterior cruciate ligament (PCL) at the back of the knee is kept. It carries nerve endings that tell your brain where the knee is, so the knee can feel more natural on stairs and uneven ground.",
  },
  {
    k: "No muscle cut",
    t: "Under the muscle, not *through* it.",
    d: "A subvastus or midvastus approach reaches the joint by moving the thigh muscle aside instead of cutting its tendon. The muscle that straightens your knee stays intact, which helps you get back on your feet sooner.",
  },
  {
    k: "High-flex implants",
    t: "Built to *bend*, built to last.",
    d: "High-quality high-flex implants are designed for deep bending, so many patients can sit cross-legged and on the floor again. Modern knee implants are made for long life, and most last 20 years or more.",
  },
];

const acc = (s: string) => s.split("*").map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p));

function KneeStory({ s }: { s: number }) {
  return (
    <svg viewBox="0 0 360 420" className={`wc-svg s${s}`} role="img" aria-label={`Knee illustration: ${steps[s].k}`}>
      <defs>
        <radialGradient id="wcGlow"><stop offset="0" stopColor="#E7C121" stopOpacity=".55" /><stop offset="1" stopColor="#E7C121" stopOpacity="0" /></radialGradient>
        <linearGradient id="wcBone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFDF6" /><stop offset="1" stopColor="#DCCFB2" /></linearGradient>
        <linearGradient id="wcBoneG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF6C9" /><stop offset="1" stopColor="#E7C121" /></linearGradient>
        <linearGradient id="wcMus" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B4513F" /><stop offset=".5" stopColor="#D9826D" /><stop offset="1" stopColor="#B4513F" /></linearGradient>
        <filter id="wcSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000" floodOpacity=".45" /></filter>
      </defs>
      <circle className="wc-glow" cx="180" cy="200" r="150" fill="url(#wcGlow)" />
      {/* quadriceps muscle and tendon on the front of the thigh */}
      <path className="wc-muscle" d="M96 20 C78 80 80 140 104 186 L128 186 C118 140 116 80 126 20 Z" />
      <path className="wc-tendon" d="M108 186 C110 196 114 202 122 206" />
      <path className="wc-route" d="M86 60 C80 110 86 150 112 196" />
      {/* femur */}
      <path className="wc-femur" d="M140 10 V140 C140 170 120 184 120 204 C120 226 146 236 180 236 C214 236 240 226 240 204 C240 184 220 170 220 140 V10 Z" />
      <path className="wc-hi" d="M150 14 V136 C150 160 136 174 130 188" />
      <path className="wc-ghost" d="M116 182 H244 M116 214 H244" />
      <path className="wc-cut" d="M118 206 C122 226 146 234 180 234 C214 234 238 226 242 206" />
      {/* tibia, rotates in the high-flex step */}
      <g className="wc-shin">
        <path className="wc-tibia" d="M128 262 C128 250 146 246 180 246 C214 246 232 250 232 262 V410 H144 Z" />
        <path className="wc-hi" d="M140 262 C140 300 150 360 154 404" />
        <path className="wc-cut" d="M128 260 C146 250 214 250 232 260" />
        <path className="wc-ghost" d="M124 276 H236" />
      </g>
      {/* posterior cruciate ligament */}
      <path className="wc-pcl" d="M206 214 C218 232 220 246 212 262" />
      {/* flex arc */}
      <path className="wc-arc" d="M180 250 m0 110 a110 110 0 0 1 -96 -164" />
      <g className="wc-labels">
        <text x="250" y="200" className="wc-lbl l0">thin layer only</text>
        <text x="250" y="120" className="wc-lbl l1">femur preserved</text>
        <text x="228" y="244" className="wc-lbl l2">PCL kept</text>
        <text x="20" y="40" className="wc-lbl l3">muscle intact</text>
        <text x="20" y="330" className="wc-lbl l4">deep bend</text>
      </g>
    </svg>
  );
}

export default function WhyChoose() {
  const [s, setS] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setS(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="wc">
      <div className="wc-stick">
        <div className="wc-frame">
          <KneeStory s={s} />
          <ol className="wc-dots" aria-hidden="true">
            {steps.map((x, i) => <li key={x.k} className={i === s ? "on" : i < s ? "past" : ""} />)}
          </ol>
          <p className="wc-cap"><b>{String(s + 1).padStart(2, "0")}</b> {steps[s].k}</p>
        </div>
      </div>
      <ol className="wc-steps">
        {steps.map((x, i) => (
          <li key={x.k} data-i={i} ref={(el) => { refs.current[i] = el; }} className={i === s ? "on" : ""}>
            <p className="label accent">{x.k}</p>
            <h3>{acc(x.t)}</h3>
            <p>{x.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
