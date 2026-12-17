"use client";
import Icon from "@/components/Icon";
import { askWa } from "@/lib/site";

// Homepage band: the three procedures Dr. Anand wants patients to find first.
// Each card carries a small animated illustration that plays once the card is revealed.

const Arrow = () => <span aria-hidden="true">→</span>;

function KneeArt() {
  return (
    <svg viewBox="0 0 240 200" className="mp-art mp-knee" aria-hidden="true">
      <path className="mp-bone" d="M88 0 V58 C88 84 70 92 70 108 C70 124 90 128 120 128 C150 128 170 124 170 108 C170 92 152 84 152 58 V0" />
      <path className="mp-cut" d="M64 100 H176" />
      <path className="mp-cap" d="M72 104 C72 122 92 126 120 126 C148 126 168 122 168 104" />
      <path className="mp-bone" d="M74 200 V162 C74 150 86 146 120 146 C154 146 166 150 166 162 V200" />
      <path className="mp-cap" d="M76 150 C90 146 150 146 164 150" />
      <path className="mp-lig" d="M128 118 C134 132 132 140 126 156" />
      <text className="mp-tag" x="186" y="104">thin layer</text>
      <text className="mp-tag" x="140" y="140">PCL kept</text>
    </svg>
  );
}

function HipArt() {
  return (
    <svg viewBox="0 0 240 200" className="mp-art mp-hip" aria-hidden="true">
      <path className="mp-bone" d="M20 30 C60 20 110 26 140 50 C150 58 152 70 146 80" />
      <path className="mp-cap mp-cup" d="M96 92 A42 42 0 0 1 178 92" />
      <g className="mp-ball">
        <circle className="mp-head" cx="137" cy="100" r="30" />
        <path className="mp-bone" d="M126 128 L104 168 C100 176 104 196 112 200 M150 128 L150 200" />
      </g>
      <circle className="mp-orbit" cx="137" cy="100" r="48" />
    </svg>
  );
}

function AclArt() {
  return (
    <svg viewBox="0 0 240 200" className="mp-art mp-acl" aria-hidden="true">
      <path className="mp-bone" d="M70 0 V60 C70 86 84 96 120 96 C156 96 170 86 170 60 V0" />
      <path className="mp-bone" d="M66 200 V146 C66 132 90 126 120 126 C150 126 174 132 174 146 V200" />
      <path className="mp-men" d="M78 130 C90 120 106 120 112 128" />
      <path className="mp-men" d="M128 128 C136 120 152 120 162 130" />
      <path className="mp-stitch" d="M94 120 v8 M104 121 v8 M142 121 v8 M152 122 v8" />
      <path className="mp-graft" d="M104 78 C112 100 126 116 140 150" />
      <circle className="mp-dot" cx="104" cy="78" r="5" />
      <circle className="mp-dot" cx="140" cy="150" r="5" />
    </svg>
  );
}

const cards = [
  {
    k: "knee", n: "01", body: "Knee", t: "Total knee resurfacing", href: "/treatments/total-knee-replacement/",
    d: "Only thin layers of worn surface are replaced. A cruciate-retaining, high-flex implant keeps more of your own knee.",
    pts: [["bone", "Less bone removed"], ["ligament", "Posterior cruciate ligament kept"], ["hand", "No muscle cut"]],
    topic: "total knee resurfacing", Art: KneeArt,
  },
  {
    k: "hip", n: "02", body: "Hip", t: "Total hip replacement", href: "/treatments/total-hip-replacement/",
    d: "A new ball, liner and cup, sized and angled to your own anatomy and leg length.",
    pts: [["route", "Planned for leg length"], ["clock", "Walking with support from day 1"], ["check", "Fellowship-trained in hip surgery"]],
    topic: "total hip replacement", Art: HipArt,
  },
  {
    k: "acl", n: "03", body: "Sports", t: "ACL and meniscus surgery", href: "/treatments/acl-reconstruction/",
    d: "Keyhole surgery to rebuild a torn ACL and to save the meniscus wherever it can be stitched.",
    pts: [["scope", "Keyhole surgery"], ["ligament", "Own-tendon or synthetic graft"], ["sport", "Return-to-sport plan"]],
    topic: "ACL and meniscus surgery", Art: AclArt,
  },
] as const;

export default function MainProcedures() {
  const glow = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <ul className="mp-grid">
      {cards.map(({ Art, ...c }, i) => (
        <li key={c.k} className={`mp-card mp-${c.k}`} data-reveal style={{ transitionDelay: `${i * 0.1}s` }} onPointerMove={glow}>
          <div className="mp-top">
            <span className="mp-n">{c.n}</span>
            <span className="mp-body">{c.body}</span>
          </div>
          <div className="mp-stage"><Art /></div>
          <h3><a href={c.href} className="stretch">{c.t}</a></h3>
          <p>{c.d}</p>
          <ul className="mp-pts">
            {c.pts.map(([ic, t]) => <li key={t}><span><Icon name={ic} size={18} /></span>{t}</li>)}
          </ul>
          <div className="mp-foot">
            <span className="mp-go">Read the guide <Arrow /></span>
            <a className="mp-wa" href={askWa(c.topic)} target="_blank" rel="noopener">Ask on WhatsApp</a>
          </div>
        </li>
      ))}
    </ul>
  );
}
