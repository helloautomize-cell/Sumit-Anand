"use client";
import { useEffect, useRef, useState } from "react";
import { chapters } from "@/lib/about";

// "*word*" -> italic accent word
export const accent = (s: string) => s.split("*").map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p));

// Line illustrations, one per chapter. Paths use pathLength=1 so CSS can draw them in.
function Art({ kind }: { kind: string }) {
  const P = (d: string, c = "") => <path d={d} pathLength={1} className={c} />;
  switch (kind) {
    case "college":
      return (
        <g>
          {P("M60 330 H340")}
          {P("M80 330 V190 H320 V330")}
          {P("M70 190 L200 120 L330 190", "acc")}
          {P("M170 120 V92 a30 30 0 0 1 60 0 V120")}
          {P("M200 62 V44", "acc")}
          {[105, 150, 250, 295].map((x) => <g key={x}>{P(`M${x - 14} 330 V250 a14 14 0 0 1 28 0 V330`)}</g>)}
          {P("M180 330 V262 a20 20 0 0 1 40 0 V330", "acc")}
          {P("M92 214 H308")}
          <circle cx="200" cy="160" r="9" className="fillacc" />
        </g>
      );
    case "book":
      return (
        <g>
          {P("M60 300 C110 270 160 272 200 300 C240 272 290 270 340 300 V130 C290 100 240 102 200 130 C160 102 110 100 60 130 Z")}
          {P("M200 130 V300")}
          {P("M92 150 C110 146 128 148 140 156 M92 178 C110 174 128 176 140 184")}
          {P("M228 140 C236 170 236 196 252 214 C262 226 286 226 296 214 C312 196 312 170 320 140", "acc")}
          {P("M240 264 C246 240 258 228 274 228 C290 228 302 240 308 264", "acc")}
          {P("M92 214 C110 210 128 212 150 220 M92 242 C110 238 128 240 150 248")}
        </g>
      );
    case "implant":
      return (
        <g>
          {P("M160 40 V140 C160 172 130 178 122 204 C116 224 136 236 166 232 C182 230 192 222 200 214 C208 222 218 230 234 232 C264 236 284 224 278 204 C270 178 240 172 240 140 V40")}
          {P("M116 214 C132 196 268 196 284 214", "acc")}
          {P("M112 252 H288 V266 H112 Z", "acc")}
          {P("M190 266 V318 H210 V266", "acc")}
          {P("M150 266 L150 360 M250 266 L250 360")}
          {P("M150 360 C170 370 230 370 250 360")}
          <circle cx="200" cy="240" r="5" className="fillacc" />
        </g>
      );
    case "globe":
      return (
        <g>
          <circle cx="200" cy="210" r="130" pathLength={1} />
          {P("M70 210 H330")}
          {P("M200 80 C150 130 150 290 200 340 C250 290 250 130 200 80")}
          {P("M90 150 C150 168 250 168 310 150 M90 270 C150 252 250 252 310 270")}
          {P("M110 186 C160 90 260 96 300 150", "acc dash")}
          {P("M300 150 C320 190 300 236 262 250", "acc dash")}
          <circle cx="110" cy="186" r="7" className="fillacc" />
          <circle cx="300" cy="150" r="7" className="fillacc" />
          <circle cx="262" cy="250" r="7" className="fillacc" />
          {P("M282 120 l26 -8 -10 24 -6 -10 z", "acc")}
        </g>
      );
    case "hospital":
      return (
        <g>
          {P("M40 340 H360")}
          {P("M130 340 V110 H270 V340")}
          {P("M60 340 V200 H130 M270 220 H340 V340")}
          {P("M186 150 H214 M200 136 V164", "acc")}
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={148 + c * 38} y={190 + r * 40} width="22" height="22" rx="3" pathLength={1} />))}
          {P("M180 340 V310 H220 V340", "acc")}
          {P("M76 230 H112 M76 262 H112 M286 250 H324 M286 282 H324")}
          {P("M300 110 a26 26 0 1 1 0.1 0", "acc")}
        </g>
      );
    default:
      return (
        <g>
          {P("M120 340 H280 M150 340 L170 230 H230 L250 340")}
          {P("M160 230 H240")}
          {P("M188 230 V200 M212 230 V200")}
          <rect x="176" y="120" width="48" height="80" rx="24" pathLength={1} className="acc" />
          {P("M150 170 a50 50 0 0 0 100 0", "acc")}
          {P("M90 130 C70 150 70 190 90 210 M310 130 C330 150 330 190 310 210")}
          {P("M62 108 C30 146 30 194 62 232 M338 108 C370 146 370 194 338 232", "acc")}
        </g>
      );
  }
}

export function ChapterArt({ kind, on }: { kind: string; on: boolean }) {
  return (
    <svg viewBox="0 0 400 400" className={`st-art ${on ? "on" : ""}`} aria-hidden="true">
      <Art kind={kind} />
    </svg>
  );
}

export default function AboutStory() {
  const [a, setA] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setA(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const c = chapters[a];
  return (
    <div className="st">
      <div className="st-stage" aria-hidden="true">
        <div className="st-card">
          <div className="st-arts">
            {chapters.map((ch, i) => <ChapterArt key={ch.id} kind={ch.art} on={i === a} />)}
          </div>
          <div className="st-meta">
            <span className="st-year" key={c.year}>{c.year}</span>
            <span className="st-place" key={c.place}>{c.place}</span>
          </div>
          <ol className="st-rail">
            {chapters.map((ch, i) => <li key={ch.id} className={i === a ? "on" : i < a ? "past" : ""} />)}
          </ol>
        </div>
      </div>
      <div className="st-text">
        {chapters.map((ch, i) => (
          <article key={ch.id} className={`st-ch ${i === a ? "on" : ""}`} data-i={i} ref={(el) => { refs.current[i] = el; }}>
            <div className="st-mobile-art" aria-hidden="true"><ChapterArt kind={ch.art} on /></div>
            <p className="label accent"><span className="st-n">0{i + 1}</span> {ch.year} · {ch.place}</p>
            <h3 className="h3">{accent(ch.title)}</h3>
            {ch.body.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </article>
        ))}
      </div>
    </div>
  );
}
