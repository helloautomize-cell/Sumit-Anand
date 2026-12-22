// Light globe for the international patients page: planes fly along dashed routes into India.
// Pure SVG and CSS; the planes are hidden when the visitor prefers reduced motion.

const PIN = { x: 290, y: 226 };

const routes = [
  { id: "usa", label: "USA", from: { x: 58, y: 178 }, d: "M58 178 C100 60 250 70 290 226", lx: 22, ly: 206 },
  { id: "uk", label: "UK", from: { x: 150, y: 96 }, d: "M150 96 C205 62 282 120 290 226", lx: 122, ly: 84 },
  { id: "uzb", label: "Uzbekistan", from: { x: 262, y: 124 }, d: "M262 124 C302 136 312 190 290 226", lx: 226, ly: 112 },
];

const plane = "M12 0 L-1 -2.2 L-6 -10 L-9 -10 L-5.5 -2.2 L-10 -2.2 L-12.5 -6 L-14.5 -6 L-12.5 0 L-14.5 6 L-12.5 6 L-10 2.2 L-5.5 2.2 L-9 10 L-6 10 L-1 2.2 Z";

export default function IntlGlobe() {
  return (
    <div className="ixg" aria-hidden="true">
      <svg viewBox="0 0 460 440">
        <defs>
          <radialGradient id="ixgSea" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#FFFEF8" /><stop offset=".7" stopColor="#F6F0DA" /><stop offset="1" stopColor="#EADFB9" /></radialGradient>
          <pattern id="ixgDots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.35" fill="#6E5B00" fillOpacity=".3" /></pattern>
          <clipPath id="ixgClip"><circle cx="230" cy="220" r="180" /></clipPath>
        </defs>

        <circle cx="230" cy="220" r="196" className="ixg-halo" />
        <circle cx="230" cy="220" r="180" fill="url(#ixgSea)" className="ixg-sea" />

        <g clipPath="url(#ixgClip)">
          <g className="ixg-grid">
            <ellipse cx="230" cy="220" rx="180" ry="62" /><ellipse cx="230" cy="220" rx="180" ry="124" />
            <ellipse cx="230" cy="220" rx="62" ry="180" /><ellipse cx="230" cy="220" rx="124" ry="180" />
            <path d="M50 220 H410 M230 40 V400" />
          </g>
          {/* stylised land: Europe and Africa, Asia, Australia, the Americas at the edge */}
          <path fill="url(#ixgDots)" d="M118 96 C150 78 196 82 214 104 C226 120 206 134 214 150 C224 172 206 182 196 200 C214 222 222 262 206 300 C192 334 164 350 148 330 C134 310 150 276 138 250 C126 226 108 214 112 188 C116 164 98 150 104 126 C106 112 110 102 118 96 Z" />
          <path fill="url(#ixgDots)" d="M224 88 C268 72 330 80 368 108 C392 128 392 158 370 170 C350 180 340 176 326 190 C314 202 312 196 300 194 L270 196 C252 190 240 176 230 160 C220 142 212 104 224 88 Z" />
          <path fill="url(#ixgDots)" d="M330 270 C352 260 384 266 392 288 C398 306 380 318 360 316 C340 314 322 300 324 286 C325 278 326 274 330 270 Z" />
          <path fill="url(#ixgDots)" d="M50 150 C62 132 78 128 84 144 C90 162 76 186 82 214 C86 236 70 260 58 252 C46 244 44 200 50 150 Z" />
          {/* India, highlighted */}
          <path className="ixg-india" d="M270 196 L304 194 L314 206 L304 218 L298 238 L291 256 L284 240 L276 224 L266 210 Z" />
        </g>

        <circle cx="230" cy="220" r="180" className="ixg-rim" />

        {routes.map((r) => <path key={r.id} d={r.d} className={`ixg-route r-${r.id}`} />)}
        {routes.map((r) => (
          <g key={`o-${r.id}`}>
            <circle cx={r.from.x} cy={r.from.y} r="4.5" className="ixg-from" />
            <text x={r.lx} y={r.ly} className="ixg-lbl">{r.label}</text>
          </g>
        ))}
        {routes.map((r, i) => (
          <g key={`p-${r.id}`} className="ixg-plane" style={{ offsetPath: `path("${r.d}")`, animationDelay: `${i * 1.7}s` }}>
            <path d={plane} />
          </g>
        ))}

        <circle cx={PIN.x} cy={PIN.y} r="22" className="ixg-pulse" />
        <circle cx={PIN.x} cy={PIN.y} r="22" className="ixg-pulse p2" />
        <circle cx={PIN.x} cy={PIN.y} r="7" className="ixg-pin" />
        <text x={PIN.x + 22} y={PIN.y + 34} className="ixg-in">India</text>
        <text x={PIN.x + 22} y={PIN.y + 50} className="ixg-city">Gurugram</text>
      </svg>
    </div>
  );
}
