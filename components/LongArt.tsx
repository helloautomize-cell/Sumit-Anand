// Story illustrations for long-form chapters. Flat shapes with soft gradients, drawn on a 480x360 stage.
// Classes: la-draw (stroke draws in), la-float, la-pop, la-spin, la-pulse animate once the figure is revealed.

export const Defs = ({ p }: { p: string }) => (
  <defs>
    <linearGradient id={`${p}-bone`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFDF6" /><stop offset="1" stopColor="#E3D8BF" /></linearGradient>
    <linearGradient id={`${p}-gold`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F6DE6A" /><stop offset=".55" stopColor="#E7C121" /><stop offset="1" stopColor="#B8920F" /></linearGradient>
    <linearGradient id={`${p}-ink`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2B2E" /><stop offset="1" stopColor="#0E0F10" /></linearGradient>
    <radialGradient id={`${p}-glow`}><stop offset="0" stopColor="#E7C121" stopOpacity=".55" /><stop offset="1" stopColor="#E7C121" stopOpacity="0" /></radialGradient>
    <filter id={`${p}-sh`} x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0E0F10" floodOpacity=".28" /></filter>
  </defs>
);


// Front view of a knee, shared by the anatomy and LET drawings.
export const Knee = ({ p, noMen }: { p: string; noMen?: boolean }) => (
  <g>
    <path d="M196 0 V70 C196 98 168 112 152 132 C138 150 140 176 160 186 C178 194 200 190 214 178 C224 170 232 168 240 168 C248 168 256 170 266 178 C280 190 302 194 320 186 C340 176 342 150 328 132 C312 112 284 98 284 70 V0 Z" fill={`url(#${p}-bone)`} stroke="#B9AE93" strokeWidth="1.5" />
    <path d="M206 0 V66 C206 96 182 110 166 128" stroke="#fff" strokeOpacity=".7" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M150 164 C156 184 186 194 214 178 M266 178 C294 194 326 184 332 164" stroke="#F1DE9A" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M150 222 C150 212 170 206 196 206 C216 206 230 212 240 212 C250 212 264 206 284 206 C312 206 332 212 332 222 C332 238 314 246 300 254 C290 262 286 276 286 296 V360 H196 V296 C196 276 192 262 182 254 C168 246 150 238 150 222 Z" fill={`url(#${p}-bone)`} stroke="#B9AE93" strokeWidth="1.5" />
    <path d="M206 360 V300 C206 280 200 266 190 258" stroke="#fff" strokeOpacity=".7" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M338 250 C352 250 356 262 352 276 L348 360 H330 L332 276 C330 262 328 250 338 250 Z" fill={`url(#${p}-bone)`} stroke="#B9AE93" strokeWidth="1.5" />
    {!noMen && <path d="M156 214 C172 206 200 204 226 210 L220 219 C200 214 178 215 160 222 Z" fill="#8FB3A2" />}
    {!noMen && <path d="M326 214 C310 206 282 204 256 210 L262 219 C282 214 304 215 322 222 Z" fill="#8FB3A2" />}
    <path d="M148 146 C144 190 152 230 168 262" stroke="#D8CFB8" strokeWidth="9" strokeLinecap="round" fill="none" />
    <path d="M334 146 C342 190 342 226 338 254" stroke="#D8CFB8" strokeWidth="8" strokeLinecap="round" fill="none" />
    <path d="M228 170 C236 186 250 202 264 214" stroke="#C9A85A" strokeWidth="10" strokeLinecap="round" fill="none" opacity=".75" />
  </g>
);

const Chip = ({ x, y, t, dark }: { x: number; y: number; t: string; dark?: boolean }) => (
  <g className="la-pop">
    <rect x={x} y={y} width={t.length * 8 + 28} height="26" rx="13" fill={dark ? "#0E0F10" : "#fff"} stroke={dark ? "none" : "#E3E1D8"} />
    <circle cx={x + 13} cy={y + 13} r="4" fill="#E7C121" />
    <text x={x + 23} y={y + 17.5} fontSize="12" fontWeight="600" fill={dark ? "#F4F4F2" : "#111"}>{t}</text>
  </g>
);

const arts: Record<string, (p: string) => React.ReactNode> = {
  passport: (p) => (
    <>
      <circle cx="240" cy="180" r="150" fill={`url(#${p}-glow)`} className="la-pulse" />
      <g filter={`url(#${p}-sh)`} className="la-float">
        <rect x="120" y="70" width="170" height="230" rx="16" fill="#1A1B1D" />
        <rect x="132" y="82" width="146" height="206" rx="10" fill="none" stroke="#E7C121" strokeOpacity=".35" />
        <circle cx="205" cy="160" r="38" fill="none" stroke={`url(#${p}-gold)`} strokeWidth="3" />
        <path d="M167 160h76M205 122c-14 14-14 62 0 76M205 122c14 14 14 62 0 76" fill="none" stroke={`url(#${p}-gold)`} strokeWidth="2" />
        <text x="205" y="236" textAnchor="middle" fill="#E7C121" className="la-d" fontSize="15" fontStyle="italic">Passport</text>
      </g>
      <g filter={`url(#${p}-sh)`} className="la-pop">
        <rect x="236" y="150" width="190" height="110" rx="14" fill={`url(#${p}-gold)`} />
        <path d="M376 150v110" stroke="#111" strokeOpacity=".25" strokeDasharray="4 5" />
        <text x="254" y="182" fill="#111" fontSize="11" fontWeight="700" letterSpacing="2">E-MEDICAL VISA</text>
        <text x="254" y="216" fill="#111" className="la-d" fontSize="26" fontWeight="600">DEL</text>
        <path d="M306 208h40m-8-6 8 6-8 6" stroke="#111" strokeWidth="2" fill="none" strokeLinecap="round" />
        <text x="254" y="242" fill="#111" fillOpacity=".7" fontSize="11">Patient + attendant</text>
        <circle cx="401" cy="205" r="14" fill="none" stroke="#111" strokeWidth="2" className="la-spin" strokeDasharray="6 4" />
      </g>
    </>
  ),
  flight: (p) => (
    <>
      <rect x="60" y="60" width="360" height="240" rx="120" fill={`url(#${p}-ink)`} />
      <rect x="90" y="88" width="300" height="184" rx="92" fill="#22303A" />
      <path d="M90 230 C170 200 260 250 390 210 V272 H90 Z" fill="#2E3B44" />
      <circle cx="330" cy="130" r="22" fill={`url(#${p}-gold)`} className="la-pulse" />
      <g className="la-float"><path d="M150 150 l70 -6 l40 -36 l14 2 l-22 36 l40 -4 l14 -14 l10 2 l-8 22 l-110 18 z" fill="#F4F4F2" /></g>
      <path d="M110 168 C170 150 250 140 360 150" stroke="#E7C121" strokeWidth="2" strokeDasharray="5 7" fill="none" className="la-draw" />
      <rect x="60" y="60" width="360" height="240" rx="120" fill="none" stroke="#E7C121" strokeOpacity=".4" strokeWidth="2" />
    </>
  ),
  calendar: (p) => (
    <>
      <circle cx="240" cy="180" r="160" fill={`url(#${p}-glow)`} />
      <g filter={`url(#${p}-sh)`}>
        <rect x="80" y="60" width="320" height="250" rx="22" fill="#FFFFFF" />
        <rect x="80" y="60" width="320" height="56" rx="22" fill="#0E0F10" />
        <rect x="80" y="96" width="320" height="20" fill="#0E0F10" />
        <text x="104" y="96" fill="#E7C121" className="la-d" fontSize="20" fontStyle="italic">Your three weeks</text>
      </g>
      {Array.from({ length: 21 }).map((_, i) => {
        const x = 100 + (i % 7) * 42, y = 134 + Math.floor(i / 7) * 54;
        const tone = i < 2 ? "#F1EDDF" : i < 6 ? "#E7C121" : i === 14 ? "#0E0F10" : "#FBF4C4";
        return <rect key={i} x={x} y={y} width="34" height="44" rx="8" fill={tone} className="la-pop" style={{ animationDelay: `${i * 40}ms` }} />;
      })}
      <text x="117" y="162" textAnchor="middle" fontSize="10" fill="#111" fontWeight="700">TESTS</text>
      <text x="201" y="162" textAnchor="middle" fontSize="10" fill="#111" fontWeight="700">SURGERY</text>
      <text x="117" y="270" textAnchor="middle" fontSize="10" fill="#E7C121" fontWeight="700">REVIEW</text>
    </>
  ),
  video: (p) => (
    <>
      <circle cx="240" cy="180" r="150" fill={`url(#${p}-glow)`} className="la-pulse" />
      <g filter={`url(#${p}-sh)`} className="la-float">
        <rect x="70" y="70" width="300" height="200" rx="18" fill={`url(#${p}-ink)`} />
        <rect x="84" y="84" width="272" height="150" rx="10" fill="#22252A" />
        <circle cx="220" cy="140" r="30" fill="#3A3B3E" /><path d="M170 234 c10-40 90-40 100 0" fill="#3A3B3E" />
        <rect x="270" y="170" width="76" height="56" rx="8" fill="#2E3034" stroke="#E7C121" strokeWidth="1.5" />
        <rect x="282" y="180" width="52" height="36" rx="3" fill="#0E0F10" /><path d="M290 210 l10-14 8 10 6-6 12 10" stroke="#F4F4F2" strokeWidth="1.5" fill="none" />
        <circle cx="190" cy="252" r="8" fill="#E5776A" /><circle cx="220" cy="252" r="8" fill="#E7C121" /><circle cx="250" cy="252" r="8" fill="#3A3B3E" />
      </g>
      <g className="la-pop" filter={`url(#${p}-sh)`}>
        <rect x="300" y="230" width="130" height="64" rx="14" fill={`url(#${p}-gold)`} />
        <text x="316" y="258" fontSize="11" fontWeight="700" fill="#111" letterSpacing="1.5">X-RAY REVIEW</text>
        <text x="316" y="280" fontSize="13" fill="#111">Plan in plain words</text>
      </g>
    </>
  ),
  wallet: (p) => (
    <>
      <circle cx="240" cy="180" r="150" fill={`url(#${p}-glow)`} />
      <g filter={`url(#${p}-sh)`} className="la-float">
        <rect x="110" y="60" width="200" height="250" rx="14" fill="#FFFFFF" />
        <text x="130" y="96" className="la-d" fontSize="20" fontStyle="italic" fill="#111">Written estimate</text>
        {[124, 150, 176, 202].map((y, i) => <g key={y}><rect x="130" y={y} width={110 - i * 12} height="8" rx="4" fill="#E3E1D8" /><rect x="262" y={y} width="28" height="8" rx="4" fill="#E3E1D8" /></g>)}
        <path d="M130 236 H290" stroke="#111" strokeWidth="1.5" />
        <text x="130" y="268" fontSize="11" fontWeight="700" letterSpacing="1.5" fill="#5C5F63">TOTAL, USD</text>
        <text x="290" y="290" textAnchor="end" className="la-d" fontSize="28" fontWeight="600" fill="#111">4,000</text>
      </g>
      <g className="la-pop" filter={`url(#${p}-sh)`}>
        <circle cx="340" cy="230" r="58" fill={`url(#${p}-gold)`} />
        <text x="340" y="244" textAnchor="middle" className="la-d" fontSize="44" fontWeight="600" fill="#111">$</text>
      </g>
    </>
  ),
  hospital: (p) => (
    <>
      <rect x="0" y="260" width="480" height="100" fill="#1A1B1D" />
      <circle cx="380" cy="80" r="40" fill={`url(#${p}-gold)`} className="la-pulse" />
      <g filter={`url(#${p}-sh)`}>
        <rect x="120" y="90" width="240" height="190" rx="8" fill={`url(#${p}-ink)`} />
        <rect x="200" y="50" width="80" height="60" rx="6" fill="#2A2B2E" />
        <path d="M240 62v36M222 80h36" stroke="#E7C121" strokeWidth="8" strokeLinecap="round" />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={140 + (i % 4) * 54} y={120 + Math.floor(i / 4) * 44} width="40" height="28" rx="4" fill={i % 3 === 0 ? "#E7C121" : "#3A3B3E"} className="la-pop" style={{ animationDelay: `${i * 60}ms` }} />)}
        <rect x="216" y="236" width="48" height="44" rx="4" fill="#E7C121" />
      </g>
      <path d="M40 300 H440" stroke="#E7C121" strokeDasharray="10 10" strokeWidth="2" className="la-draw" />
    </>
  ),
  home: (p) => (
    <>
      <circle cx="240" cy="180" r="150" fill={`url(#${p}-glow)`} />
      <g filter={`url(#${p}-sh)`} className="la-float">
        <circle cx="240" cy="180" r="110" fill={`url(#${p}-ink)`} />
        <ellipse cx="240" cy="180" rx="110" ry="40" fill="none" stroke="#E7C121" strokeOpacity=".3" />
        <ellipse cx="240" cy="180" rx="40" ry="110" fill="none" stroke="#E7C121" strokeOpacity=".3" />
        <path d="M130 180h220" stroke="#E7C121" strokeOpacity=".3" />
      </g>
      <path d="M150 120 C200 40 320 60 330 150" stroke="#E7C121" strokeWidth="3" fill="none" strokeDasharray="6 8" className="la-draw" />
      <g className="la-pop">
        <rect x="300" y="150" width="80" height="60" rx="10" fill={`url(#${p}-gold)`} />
        <path d="M318 172 l22 -14 22 14 v22 h-44z" fill="#111" />
      </g>
      <circle cx="150" cy="120" r="8" fill="#E7C121" />
    </>
  ),
  suitcase: (p) => (
    <>
      <circle cx="240" cy="190" r="150" fill={`url(#${p}-glow)`} />
      <g filter={`url(#${p}-sh)`} className="la-float">
        <rect x="200" y="60" width="80" height="40" rx="14" fill="none" stroke="#2A2B2E" strokeWidth="10" />
        <rect x="140" y="90" width="200" height="220" rx="24" fill={`url(#${p}-ink)`} />
        <path d="M190 90v220M290 90v220" stroke="#E7C121" strokeWidth="6" />
        <circle cx="180" cy="318" r="10" fill="#2A2B2E" /><circle cx="300" cy="318" r="10" fill="#2A2B2E" />
      </g>
      <g className="la-pop" filter={`url(#${p}-sh)`}>
        <rect x="290" y="200" width="140" height="80" rx="12" fill="#FFFFFF" transform="rotate(-6 360 240)" />
        <text x="306" y="234" fontSize="11" fontWeight="700" letterSpacing="1.5" fill="#5C5F63" transform="rotate(-6 360 240)">BRING</text>
        <text x="306" y="258" fontSize="14" fill="#111" transform="rotate(-6 360 240)">X-rays · MRI · meds</text>
      </g>
    </>
  ),
  anatomy: (p) => (
    <>
      <circle cx="240" cy="190" r="170" fill={`url(#${p}-glow)`} />
      <g filter={`url(#${p}-sh)`}><Knee p={p} /></g>
      <path d="M258 166 C252 182 238 198 224 212" stroke={`url(#${p}-gold)`} strokeWidth="11" strokeLinecap="round" fill="none" className="la-draw" />
      <path d="M250 172 C246 188 238 200 232 212" stroke="#FFF1B0" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".8" />
      <g stroke="#111" strokeWidth="1" fill="none" opacity=".55">
        <path d="M232 196 L112 254" /><path d="M262 206 L372 262" /><path d="M164 216 L96 186" /><path d="M148 180 L72 132" /><path d="M200 120 L120 80" />
      </g>
      <Chip x={40} y={242} t="ACL" dark />
      <Chip x={366} y={250} t="PCL" />
      <Chip x={10} y={174} t="Meniscus" />
      <Chip x={14} y={118} t="MCL" />
      <Chip x={50} y={66} t="Thigh bone" />
    </>
  ),
  mechanism: (p) => (
    <>
      <rect x="0" y="290" width="480" height="70" fill="#1A1B1D" />
      <path d="M0 290h480" stroke="#E7C121" strokeOpacity=".4" />
      <g className="la-float">
        <circle cx="250" cy="52" r="22" fill="#F4F4F2" />
        <path d="M248 78 L236 170" stroke="#F4F4F2" strokeWidth="22" strokeLinecap="round" />
        <path d="M244 96 L300 130 M244 96 L190 124" stroke="#F4F4F2" strokeWidth="12" strokeLinecap="round" />
        <path d="M236 170 L280 226 L262 286" stroke="#F4F4F2" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M236 170 L190 230 L150 250" stroke="#F4F4F2" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity=".6" />
        <path d="M262 286 h34" stroke="#F4F4F2" strokeWidth="12" strokeLinecap="round" />
      </g>
      <circle cx="280" cy="226" r="22" fill="none" stroke="#E5776A" strokeWidth="3" className="la-pulse" />
      <path d="M318 214 a40 40 0 1 1 -10 -40" stroke="#E7C121" strokeWidth="3" fill="none" strokeDasharray="6 6" className="la-spin" />
      <g fontWeight="700" fontSize="12" letterSpacing="1.5">
        <text x="330" y="160" fill="#E7C121">TWIST</text><text x="300" y="320" fill="#E7C121">PLANTED FOOT</text><text x="30" y="36" fill="#F4F4F2" opacity=".7">CHANGE OF DIRECTION</text>
      </g>
    </>
  ),
  mri: (p) => (
    <>
      <rect x="70" y="40" width="340" height="280" rx="20" fill="#0B0B0C" />
      <g opacity=".95">
        <path d="M190 40 V130 C190 156 170 168 170 186 C170 204 204 210 240 210 C276 210 310 204 310 186 C310 168 290 156 290 130 V40" fill="#6E6E70" />
        <path d="M176 320 V244 C176 232 204 226 240 226 C276 226 304 232 304 244 V320" fill="#5E5E60" />
        <path d="M256 160 C248 180 236 196 228 214" stroke="#D9D9D6" strokeWidth="5" fill="none" strokeDasharray="10 8" />
        <ellipse cx="236" cy="196" rx="34" ry="20" fill="#F4F4F2" opacity=".25" className="la-pulse" />
      </g>
      <rect x="70" y="40" width="340" height="280" rx="20" fill="none" stroke="#E7C121" strokeOpacity=".35" />
      <path d="M90 180 H390" stroke="#E7C121" strokeWidth="2" opacity=".8" className="la-scan" />
      <text x="92" y="66" fill="#E7C121" fontSize="11" fontWeight="700" letterSpacing="2">MRI · SAGITTAL</text>
      <text x="300" y="300" fill="#F4F4F2" opacity=".7" fontSize="11">bone bruise pattern</text>
    </>
  ),
  grafts: (p) => (
    <>
      <circle cx="240" cy="180" r="160" fill={`url(#${p}-glow)`} />
      {[["Hamstring", 90, "#C9A85A"], ["Patellar", 190, "#D7BE7E"], ["Quadriceps", 290, "#BF9E56"], ["Synthetic", 390, `url(#${p}-gold)`]].map(([t, x, c], i) => (
        <g key={t as string} className="la-pop" style={{ animationDelay: `${i * 120}ms` }}>
          <rect x={(x as number) - 34} y="70" width="68" height="200" rx="34" fill={i === 3 ? "#0E0F10" : "#FFFFFF"} filter={`url(#${p}-sh)`} />
          <path d={`M${x} 96 C${(x as number) - 12} 140 ${(x as number) + 12} 200 ${x} 244`} stroke={c as string} strokeWidth="16" strokeLinecap="round" fill="none" />
          {i === 3 && <path d={`M${(x as number) - 5} 100 C${(x as number) - 16} 140 ${(x as number) + 6} 200 ${(x as number) - 5} 240 M${(x as number) + 5} 100 C${(x as number) - 6} 140 ${(x as number) + 16} 200 ${(x as number) + 5} 240`} stroke="#111" strokeOpacity=".35" strokeWidth="1.5" fill="none" />}
          <text x={x as number} y="300" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">{t as string}</text>
        </g>
      ))}
    </>
  ),
  let: (p) => (
    <>
      <circle cx="240" cy="190" r="170" fill={`url(#${p}-glow)`} />
      <g filter={`url(#${p}-sh)`}><Knee p={p} /></g>
      <path d="M258 166 C252 182 238 198 224 212" stroke={`url(#${p}-gold)`} strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M372 0 C378 110 374 200 352 268" stroke="#D9D2C0" strokeWidth="18" strokeLinecap="round" fill="none" opacity=".9" />
      <path d="M352 262 C380 214 372 150 330 124" stroke={`url(#${p}-gold)`} strokeWidth="9" strokeLinecap="round" fill="none" className="la-draw" />
      <circle cx="330" cy="124" r="7" fill="#111" className="la-pop" />
      <path d="M150 330 C210 352 300 352 350 322" stroke="#111" strokeWidth="2.5" fill="none" strokeDasharray="6 6" className="la-draw" />
      <path d="M342 316 l10 6 -4 11" stroke="#111" strokeWidth="2.5" fill="none" />
      <g stroke="#111" strokeWidth="1" fill="none" opacity=".55"><path d="M236 196 L120 246" /><path d="M362 200 L404 160" /></g>
      <Chip x={50} y={234} t="New ACL" dark />
      <Chip x={392} y={136} t="LET" dark />
      <Chip x={170} y={292} t="Rotation held" />
    </>
  ),
  meniscus: (p) => (
    <>
      <circle cx="240" cy="180" r="160" fill={`url(#${p}-glow)`} />
      <ellipse cx="240" cy="190" rx="190" ry="120" fill={`url(#${p}-bone)`} stroke="#B9AE93" strokeWidth="2" filter={`url(#${p}-sh)`} />
      <path d="M90 190 C90 110 200 100 220 150 C200 130 130 140 130 190 C130 240 200 250 220 230 C200 280 90 270 90 190 Z" fill="#8FA89C" />
      <path d="M390 190 C390 110 280 100 260 150 C280 130 350 140 350 190 C350 240 280 250 260 230 C280 280 390 270 390 190 Z" fill="#8FA89C" />
      <path d="M108 160 l14 10 M104 190 l18 0 M108 220 l14 -10" stroke="#E5776A" strokeWidth="3" />
      <path d="M100 150 l30 14 M98 182 l32 6 M100 214 l30 -4" stroke="#111" strokeWidth="2" strokeDasharray="4 4" className="la-draw" />
      <circle cx="240" cy="190" r="10" fill={`url(#${p}-gold)`} />
      <Chip x={30} y={308} t="Tear stitched" dark />
      <Chip x={330} y={308} t="Healthy side" />
    </>
  ),
  rehab: (p) => (
    <>
      <rect x="40" y="40" width="400" height="280" rx="20" fill={`url(#${p}-ink)`} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M70 ${90 + i * 55} H410`} stroke="#F4F4F2" strokeOpacity=".08" />)}
      <path d="M70 280 C120 270 140 220 180 210 S260 150 300 120 S370 80 410 74" stroke={`url(#${p}-gold)`} strokeWidth="5" fill="none" strokeLinecap="round" className="la-draw" />
      <path d="M70 280 C120 270 140 220 180 210 S260 150 300 120 S370 80 410 74 V300 H70 Z" fill="#E7C121" opacity=".08" />
      {[[120, 262, "Calm"], [190, 205, "Walk"], [270, 140, "Run"], [350, 92, "Train"], [405, 76, "Play"]].map(([x, y, t], i) => (
        <g key={t as string} className="la-pop" style={{ animationDelay: `${400 + i * 150}ms` }}>
          <circle cx={x as number} cy={y as number} r="8" fill="#E7C121" stroke="#0E0F10" strokeWidth="3" />
          <text x={x as number} y={(y as number) - 16} textAnchor="middle" fill="#F4F4F2" fontSize="12" fontWeight="600">{t as string}</text>
        </g>
      ))}
      <text x="70" y="306" fill="#B4B6B8" fontSize="11">Weeks →</text>
    </>
  ),
  hop: (p) => (
    <>
      <circle cx="240" cy="180" r="160" fill={`url(#${p}-glow)`} />
      <path d="M40 300 H440" stroke="#111" strokeWidth="2" />
      {[80, 180, 280, 380].map((x, i) => <g key={x} className="la-pop" style={{ animationDelay: `${i * 160}ms` }}><ellipse cx={x} cy="300" rx="26" ry="6" fill="#111" opacity=".15" /><path d={`M${x - 14} 296 q14 -10 28 0`} stroke="#111" strokeWidth="6" strokeLinecap="round" fill="none" /></g>)}
      <path d="M80 280 q50 -120 100 0 q50 -120 100 0 q50 -120 100 0" stroke={`url(#${p}-gold)`} strokeWidth="4" fill="none" strokeDasharray="8 8" className="la-draw" />
      <g filter={`url(#${p}-sh)`} className="la-float">
        <rect x="150" y="40" width="180" height="70" rx="14" fill="#0E0F10" />
        <text x="170" y="68" fill="#B4B6B8" fontSize="11" fontWeight="700" letterSpacing="1.5">LIMB SYMMETRY</text>
        <text x="170" y="98" fill="#E7C121" className="la-d" fontSize="26" fontWeight="600">≥ 90%</text>
      </g>
    </>
  ),
  mind: (p) => (
    <>
      <circle cx="240" cy="180" r="160" fill={`url(#${p}-glow)`} className="la-pulse" />
      <g filter={`url(#${p}-sh)`}>
        <path d="M170 90 C200 50 290 50 320 96 C356 104 368 150 346 176 C360 210 330 250 290 244 C270 280 210 280 196 246 C150 250 126 206 144 178 C120 150 136 100 170 90 Z" fill={`url(#${p}-ink)`} />
        <path d="M200 120 c20 10 20 40 0 50 M250 100 c-16 20 -10 50 14 60 M290 130 c-14 20 0 50 24 50 M220 200 c20 -10 50 0 56 24" stroke="#E7C121" strokeWidth="3" fill="none" strokeLinecap="round" className="la-draw" />
      </g>
      <g className="la-pop"><rect x="320" y="230" width="120" height="54" rx="27" fill={`url(#${p}-gold)`} /><text x="380" y="263" textAnchor="middle" fontWeight="700" fontSize="14" fill="#111">Confidence</text></g>
    </>
  ),
  prevent: (p) => (
    <>
      <circle cx="240" cy="180" r="160" fill={`url(#${p}-glow)`} />
      <g filter={`url(#${p}-sh)`} className="la-float">
        <path d="M240 50 L340 90 V180 C340 250 290 290 240 310 C190 290 140 250 140 180 V90 Z" fill={`url(#${p}-ink)`} />
        <path d="M240 72 L320 104 V180 C320 236 280 270 240 288 Z" fill={`url(#${p}-gold)`} opacity=".9" />
        <path d="M200 180 l28 28 l52 -60" stroke="#F4F4F2" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" className="la-draw" />
      </g>
      <g fontWeight="700" fontSize="12" letterSpacing="1.5" fill="#111"><text x="40" y="120">WARM-UP</text><text x="370" y="130">LANDING</text><text x="40" y="260">STRENGTH</text><text x="370" y="270">BALANCE</text></g>
    </>
  ),
};

export default function LongArt({ name }: { name: string }) {
  const f = arts[name];
  if (!f) return null;
  const p = `la-${name}`;
  return (
    <svg viewBox="0 0 480 360" className={`la la-${name}`} role="img" aria-hidden="true">
      <Defs p={p} />
      {f(p)}
    </svg>
  );
}
