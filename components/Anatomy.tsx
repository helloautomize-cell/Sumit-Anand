// Inline SVG anatomy for the "Inside your knee" explainer. Labels live in HTML pills, never inside the art.
type P = { focus: string };

const bone = "url(#boneFill)";

export function KneeArt({ focus }: P) {
  const on = (id: string) => (focus === id ? "is-on" : "");
  return (
    <svg viewBox="0 0 400 480" className="anat" aria-hidden="true">
      <defs>
        <linearGradient id="boneFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F1EA" />
          <stop offset="1" stopColor="#C9CFDC" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#8FB0FF" stopOpacity=".55" />
          <stop offset="1" stopColor="#8FB0FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* compartment glow */}
      <ellipse className={`fx ${on("compartment")}`} cx="150" cy="285" rx="70" ry="60" fill="url(#glow)" />
      <ellipse className={`fx ${on("cartilage")}`} cx="150" cy="282" rx="60" ry="40" fill="url(#glow)" />

      {/* femur */}
      <path
        d="M168 0 L168 140 C168 182 118 192 110 232 C103 266 126 286 160 284 C181 283 191 270 200 262 C209 270 219 283 240 284 C274 286 297 266 290 232 C282 192 232 182 232 140 L232 0 Z"
        fill={bone}
        stroke="#0D1324"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M186 20 C190 60 190 100 186 140" stroke="#0D1324" strokeOpacity=".12" strokeWidth="2" fill="none" />

      {/* femoral cartilage caps */}
      <path className={`cart ${on("cartilage")} worn`} d="M112 244 C116 272 136 285 160 284 C176 283 186 276 192 268" />
      <path className="cart" d="M208 268 C214 276 224 283 240 284 C264 285 284 272 288 244" />

      {/* tibia */}
      <path
        d="M104 306 C104 296 296 296 296 306 L294 330 C290 352 252 362 242 384 L240 480 L168 480 L166 384 C156 362 112 352 108 330 Z"
        fill={bone}
        stroke="#0D1324"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path className="cart" d="M108 304 C150 299 250 299 292 304" />

      {/* fibula */}
      <path d="M282 350 C292 350 298 357 296 367 L288 480 L268 480 L272 367 C272 357 274 350 282 350 Z" fill={bone} stroke="#0D1324" strokeWidth="2" />

      {/* menisci */}
      <g className={`men ${on("meniscus")}`}>
        <path d="M112 300 C116 288 158 286 188 292 L186 299 C162 296 136 297 116 304 Z" />
        <path d="M288 300 C284 288 242 286 212 292 L214 299 C238 296 264 297 284 304 Z" />
        <path className="tear" d="M150 288 L156 300" />
      </g>

      {/* collateral ligaments */}
      <path className={`lig ${on("acl")}`} d="M110 236 C104 266 104 300 110 336" />
      <path className="lig" d="M290 236 C296 270 294 312 284 350" />

      {/* ACL */}
      <g className={`acl ${on("acl")}`}>
        <path d="M212 258 C204 272 196 286 186 300" />
      </g>
    </svg>
  );
}

export function LegArt() {
  return (
    <svg viewBox="0 0 400 480" className="anat" aria-hidden="true">
      <defs>
        <linearGradient id="boneFill2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F1EA" />
          <stop offset="1" stopColor="#C9CFDC" />
        </linearGradient>
      </defs>
      {/* pelvis hint */}
      <path d="M120 30 C150 10 230 8 260 26 C262 46 250 58 236 62 L180 64 C150 62 124 52 120 30 Z" fill="url(#boneFill2)" stroke="#0D1324" strokeWidth="2" opacity=".7" />
      {/* femoral head + femur */}
      <circle cx="232" cy="52" r="17" fill="url(#boneFill2)" stroke="#0D1324" strokeWidth="2" />
      <path d="M226 64 C214 74 204 78 200 90 L190 220 C188 232 182 236 178 244 L214 244 C210 236 206 230 206 220 L216 96 C222 84 236 76 244 64 Z" fill="url(#boneFill2)" stroke="#0D1324" strokeWidth="2" strokeLinejoin="round" />
      {/* knee */}
      <ellipse cx="196" cy="252" rx="26" ry="12" fill="url(#boneFill2)" stroke="#0D1324" strokeWidth="2" />
      {/* tibia */}
      <path d="M176 266 L216 266 C212 276 208 282 206 292 L204 430 C204 440 210 444 212 450 L184 450 C186 444 190 440 190 430 L188 292 C186 282 180 276 176 266 Z" fill="url(#boneFill2)" stroke="#0D1324" strokeWidth="2" strokeLinejoin="round" />
      {/* foot */}
      <path d="M180 452 C190 446 206 446 214 452 L250 466 C254 472 248 476 240 476 L178 476 C172 470 174 458 180 452 Z" fill="url(#boneFill2)" stroke="#0D1324" strokeWidth="2" />
      {/* load lines */}
      <line className="axis ideal" x1="232" y1="52" x2="198" y2="452" />
      <circle cx="232" cy="52" r="4" fill="#8FB0FF" />
      <circle cx="198" cy="452" r="4" fill="#8FB0FF" />
      <circle cx="196" cy="252" r="5" fill="#0D1324" stroke="#8FB0FF" strokeWidth="2" />
    </svg>
  );
}

export function HipArt() {
  return (
    <svg viewBox="0 0 400 480" className="anat" aria-hidden="true">
      <defs>
        <linearGradient id="boneFill3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F1EA" />
          <stop offset="1" stopColor="#C9CFDC" />
        </linearGradient>
      </defs>
      {/* pelvis wing */}
      <path d="M30 40 C80 10 190 20 230 70 C250 96 250 120 236 140 C222 160 200 170 170 176 C130 186 96 210 80 250 L52 250 C44 200 30 150 22 110 C16 80 18 56 30 40 Z" fill="url(#boneFill3)" stroke="#0D1324" strokeWidth="2" strokeLinejoin="round" />
      {/* socket */}
      <path className="cup" d="M168 128 A62 62 0 0 1 286 150" />
      {/* femur */}
      <path d="M226 160 C252 150 280 160 286 188 C290 210 276 222 276 236 L290 470 L220 470 L232 260 C230 242 218 230 206 222 C192 212 196 168 226 160 Z" fill="url(#boneFill3)" stroke="#0D1324" strokeWidth="2" strokeLinejoin="round" />
      <path d="M290 230 C312 226 326 240 322 262 L300 270" fill="url(#boneFill3)" stroke="#0D1324" strokeWidth="2" />
      {/* head */}
      <circle className="head" cx="226" cy="168" r="50" fill="url(#boneFill3)" stroke="#0D1324" strokeWidth="2" />
      <circle className="ring" cx="226" cy="168" r="58" />
    </svg>
  );
}
