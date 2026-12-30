"use client";
import Icon from "@/components/Icon";
import { askWa } from "@/lib/site";
import { Defs, Knee } from "@/components/LongArt";

// Homepage band: the three procedures Dr. Anand wants patients to find first.
// Each card carries a small animated illustration that plays once the card is revealed.

const Arrow = () => <span aria-hidden="true">→</span>;

function KneeArt() {
  return (
    <svg viewBox="0 0 240 200" className="mp-art mp-knee" aria-hidden="true">
      <Defs p="mpk" />
      <g transform="translate(-60 -42) scale(.75)">
        <g filter="url(#mpk-sh)"><Knee p="mpk" noMen /></g>
        <path className="mp-cut" d="M120 174 H360" />
        <path className="mp-cap" pathLength={220} d="M148 160 C152 186 186 198 214 180 C226 172 234 170 240 170 C246 170 254 172 266 180 C294 198 330 186 334 160" />
        <path className="mp-cap" pathLength={220} d="M152 214 C176 206 210 206 240 212 C270 206 306 206 330 214" />
        <path className="mp-lig" d="M228 170 C236 186 250 202 264 214" />
        <text className="mp-tag" x="340" y="152" fontSize="15">thin layer</text>
        <text className="mp-tag" x="272" y="246" fontSize="15">PCL kept</text>
      </g>
    </svg>
  );
}

function HipArt() {
  return (
    <svg viewBox="0 0 240 200" className="mp-art mp-hip" aria-hidden="true">
      <Defs p="mph" />
      <radialGradient id="mph-metal" cx="35%" cy="30%"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".5" stopColor="#D5D8DC" /><stop offset="1" stopColor="#8E9399" /></radialGradient>
      <g filter="url(#mph-sh)">
        <path d="M0 26 C50 6 120 8 162 38 C182 52 192 72 188 96 C176 86 160 84 148 92 C132 70 104 62 72 66 C40 70 14 58 0 26 Z" fill="url(#mph-bone)" stroke="#B9AE93" strokeWidth="1.2" />
        <g className="mp-ball">
          <path d="M124 116 C116 132 104 140 96 152 C88 164 92 182 98 204 H152 C148 176 150 152 158 136 C164 124 162 112 150 106 Z" fill="url(#mph-bone)" stroke="#B9AE93" strokeWidth="1.2" />
          <path d="M136 108 L120 150 L126 204" stroke="#C3C7CC" strokeWidth="7" strokeLinecap="round" fill="none" />
          <circle cx="137" cy="100" r="27" fill="url(#mph-metal)" stroke="#8E9399" strokeWidth="1" />
          <ellipse cx="128" cy="90" rx="8" ry="5" fill="#fff" opacity=".8" />
        </g>
      </g>
      <path className="mp-cap mp-cup" d="M96 96 A42 42 0 0 1 178 96" />
      <circle className="mp-orbit" cx="137" cy="100" r="50" />
    </svg>
  );
}

function AclArt() {
  return (
    <svg viewBox="0 0 240 200" className="mp-art mp-acl" aria-hidden="true">
      <Defs p="mpa" />
      <g transform="translate(-60 -42) scale(.75)">
        <g filter="url(#mpa-sh)"><Knee p="mpa" /></g>
        <path className="mp-graft" pathLength={120} d="M258 166 C252 182 238 198 224 212" />
        <path className="mp-stitch" pathLength={10} d="M176 204 v14 M192 202 v14 M208 203 v14" />
        <circle className="mp-dot" cx="258" cy="166" r="6" />
        <circle className="mp-dot" cx="224" cy="212" r="6" />
      </g>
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
    pts: [["route", "Planned for leg length"], ["clock", "Walking within a few hours to a day"], ["check", "Direct anterior approach where it suits"]],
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
