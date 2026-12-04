import type { ReactNode } from "react";
/* Hand-drawn cover illustrations for blog posts, in the same ink-and-marker style as the answer icons.
   One scene per post family (Post.art). Strokes use currentColor; .a marks cobalt accents. */
const scenes: Record<string, ReactNode> = {
  prep: (
    <>
      {/* calendar with a countdown */}
      <g transform="translate(30 40)">
        <rect x="0" y="0" width="190" height="170" rx="14" />
        <path d="M0 42h190M44 -12v28M146 -12v28" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 22 + (i % 3) * 52, y = 66 + Math.floor(i / 3) * 50;
          return <g key={i}><rect x={x} y={y} width="40" height="36" rx="6" />{i < 5 ? <path d={`M${x + 8} ${y + 8}l24 20M${x + 32} ${y + 8}l-24 20`} className="a" /> : <circle cx={x + 20} cy={y + 18} r="11" className="a" />}</g>;
        })}
        <text x="22" y="30" className="bp-art-t">6 weeks to go</text>
      </g>
      {/* walker */}
      <g transform="translate(250 90)">
        <path d="M20 10h80M20 10v150M100 10v150M20 70h80M14 160h12M94 160h12" />
        <path d="M20 10c-4 0-8 4-8 8M100 10c4 0 8 4 8 8" />
      </g>
      {/* raised toilet seat */}
      <g transform="translate(390 120)">
        <path d="M10 40h90c0 30-20 50-45 50S10 70 10 40z" />
        <path d="M30 90v40h50V90M20 130h70" />
        <path d="M0 20h110v20H0z" className="a" />
        <path d="M120 0v120" className="a" />
      </g>
      {/* checklist */}
      <g transform="translate(60 240)">
        <rect x="0" y="0" width="300" height="120" rx="12" />
        <path d="M20 30l8 8 16-16M20 64l8 8 16-16" className="a" />
        <rect x="20" y="88" width="20" height="20" rx="4" />
        <path d="M60 32h200M60 66h170M60 98h140" />
      </g>
      {/* plant for warmth */}
      <g transform="translate(420 270)">
        <path d="M20 90h50l-6 40H26z" />
        <path d="M45 90c0-30-20-40-30-60M45 90c0-30 16-46 30-56M45 90V40" className="a" />
      </g>
    </>
  ),
};

export default function BlogArt({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg className={`bp-art ${className}`} viewBox="0 0 560 420" aria-hidden="true">
      <defs>
        <filter id="bp-art-r" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
      </defs>
      <path className="bp-art-blob" d="M60 120c40-90 200-110 320-70s170 150 110 250-250 120-360 60S20 210 60 120z" />
      <g className="bp-art-ink" filter="url(#bp-art-r)">{scenes[name] ?? scenes.prep}</g>
      <g className="bp-art-ink bp-art-ghost" transform="translate(1.2 -.8)">{scenes[name] ?? scenes.prep}</g>
    </svg>
  );
}
