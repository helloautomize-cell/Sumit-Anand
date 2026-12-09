// Illustrations for the overview pages. Line art on the dark hero, drawn in with stroke animation (pathLength=1).
const P = ({ d, c = "" }: { d: string; c?: string }) => <path d={d} pathLength={1} className={c} />;

function Callout({ x, y, lx, ly, t, i, href }: { x: number; y: number; lx: number; ly: number; t: string; i: number; href?: string }) {
  const right = lx > x;
  const labelWidth = t.length * 8 + 18;
  const labelX = right ? lx + 22 : lx - 22 - labelWidth;
  const inner = (
    <g className="ha-call" style={{ animationDelay: `${0.9 + i * 0.18}s` }}>
      <path d={`M${x} ${y} L${lx} ${ly} H${right ? lx + 16 : lx - 16}`} className="ha-lead" pathLength={1} style={{ animationDelay: `${0.9 + i * 0.18}s` }} />
      <circle cx={x} cy={y} r={11} className="ha-ring" />
      <circle cx={x} cy={y} r={4.5} className="ha-dot" />
      <rect x={labelX} y={ly - 40} width={labelWidth} height={88} fill="transparent" />
      <text x={right ? lx + 22 : lx - 22} y={ly + 4} textAnchor={right ? "start" : "end"} className="ha-t">{t}</text>
    </g>
  );
  return href ? <a href={href} className="ha-link">{inner}</a> : inner;
}

function KneeHero() {
  return (
    <svg viewBox="-70 -10 580 480" className="ha" aria-hidden="true">
      <g className="ha-draw">
        <P d="M170 0 V150 C170 186 128 196 122 226 C116 252 140 268 172 264 C192 262 206 252 220 246 C234 252 248 262 268 264 C300 268 324 252 318 226 C312 196 270 186 270 150 V0" />
        <P d="M116 300 C116 288 324 288 324 300 L318 326 C312 348 280 358 272 376 V460 M168 460 V376 C160 358 128 348 122 326 Z" />
        <P d="M330 336 C342 336 346 348 344 360 L338 460 M324 460 L328 360" />
        <P d="M206 150 C190 150 180 170 184 192 C188 214 204 224 220 224 C236 224 252 214 256 192 C260 170 250 150 234 150 Z" c="soft" />
        <P d="M126 272 C160 282 196 282 214 276 M226 276 C246 282 282 282 314 272" c="acc" />
        <P d="M198 232 L240 300" c="acc2" />
        <P d="M242 236 L204 300" c="acc2" />
        <P d="M120 230 C110 262 112 290 118 310 M320 230 C330 262 328 290 322 310" c="soft" />
      </g>
      <Callout x={220} y={190} lx={360} ly={150} t="Kneecap" i={0} />
      <Callout x={218} y={266} lx={70} ly={236} t="Cartilage" i={1} />
      <Callout x={226} y={268} lx={380} ly={262} t="ACL" i={2} />
      <Callout x={140} y={280} lx={60} ly={320} t="Meniscus" i={3} />
      <Callout x={320} y={300} lx={390} ly={380} t="Ligaments" i={4} />
    </svg>
  );
}

function HipHero() {
  return (
    <svg viewBox="-70 -10 580 480" className="ha" aria-hidden="true">
      <g className="ha-draw">
        <P d="M40 60 C80 20 170 30 210 80 C228 102 232 126 224 150 C214 176 190 186 168 180" />
        <P d="M40 60 C30 110 50 160 92 196 C118 218 150 226 168 220" />
        <P d="M224 150 C250 170 262 200 256 236 C252 262 232 280 212 286" />
        <circle cx={214} cy={210} r={44} pathLength={1} className="soft" />
        <circle cx={214} cy={210} r={36} pathLength={1} className="acc" />
        <P d="M244 236 C262 252 276 270 300 282 L318 292 C332 300 340 316 334 330 L300 460 M262 460 L282 340 C286 322 278 306 262 298 L238 280" />
        <P d="M300 282 C320 270 344 274 352 290" c="soft" />
        <P d="M150 230 C160 258 186 276 214 278" c="acc2" />
      </g>
      <Callout x={214} y={210} lx={360} ly={170} t="Ball (femoral head)" i={0} />
      <Callout x={180} y={190} lx={60} ly={250} t="Socket" i={1} />
      <Callout x={250} y={196} lx={380} ly={240} t="Cartilage" i={2} />
      <Callout x={290} y={300} lx={380} ly={330} t="Thigh bone" i={3} />
      <Callout x={130} y={110} lx={60} ly={120} t="Pelvis" i={4} />
    </svg>
  );
}

function SportHero() {
  return (
    <svg viewBox="-70 -10 580 480" className="ha" aria-hidden="true">
      <g className="ha-draw">
        <circle cx={250} cy={70} r={30} pathLength={1} className="soft" />
        <P d="M240 102 L210 210" />
        <P d="M232 130 L290 170 L330 150" />
        <P d="M232 130 L170 150 L140 120" />
        <P d="M210 210 L280 262 L262 352" c="acc" />
        <P d="M262 352 L300 362" c="acc" />
        <P d="M210 210 L160 280 L92 300" />
        <P d="M92 300 L78 280" />
        <P d="M40 180 H110 M20 214 H90 M50 248 H120" c="motion" />
        <P d="M40 380 C120 360 300 360 420 384" c="soft" />
        <circle cx={200} cy={420} r={14} pathLength={1} className="acc2" />
        <P d="M186 420 H214 M200 406 V434" c="acc2" />
      </g>
      <Callout x={280} y={262} lx={380} ly={226} t="ACL" i={0} />
      <Callout x={272} y={270} lx={390} ly={300} t="Meniscus" i={1} />
      <Callout x={232} y={130} lx={110} ly={70} t="Shoulder" i={2} />
      <Callout x={160} y={280} lx={60} ly={350} t="Hamstring" i={3} />
    </svg>
  );
}

function BodyHero() {
  return (
    <svg viewBox="-70 -10 580 480" className="ha" role="group" aria-label="Body area links">
      <g className="ha-draw">
        <circle cx={220} cy={46} r={28} pathLength={1} />
        <P d="M206 74 V88 M234 74 V88" />
        <P d="M160 100 C180 90 260 90 280 100 L292 210 C292 236 280 246 268 250 H172 C160 246 148 236 148 210 Z" c="soft" />
        <P d="M160 104 C140 120 130 170 126 230 L120 300 M280 104 C300 120 310 170 314 230 L320 300" />
        <P d="M180 250 L182 340 L186 440 M260 250 L258 340 L254 440" />
        <P d="M220 96 V250" c="soft" />
        <P d="M176 236 C196 252 244 252 264 236" c="acc2" />
      </g>
      <Callout x={164} y={112} lx={60} ly={100} t="Shoulder" i={0} href="/sports-injuries/" />
      <Callout x={190} y={252} lx={60} ly={240} t="Hip" i={1} href="/hip/" />
      <Callout x={258} y={340} lx={380} ly={320} t="Knee" i={2} href="/knee/" />
      <Callout x={182} y={340} lx={60} ly={380} t="Sports injury" i={3} href="/sports-injuries/" />
    </svg>
  );
}

export function HeroArt({ kind }: { kind: string }) {
  if (kind === "knee") return <KneeHero />;
  if (kind === "hip") return <HipHero />;
  if (kind === "sport") return <SportHero />;
  return <BodyHero />;
}

/* Ladder step drawings (light card) */
export function LadderArt({ kind }: { kind: string }) {
  const g = (() => {
    switch (kind) {
      case "talk":
        return (<>
          <P d="M60 90 H200 Q214 90 214 104 V170 Q214 184 200 184 H110 L80 210 V184 H74 Q60 184 60 170 V104 Q60 90 74 90 Z" />
          <P d="M90 122 H180 M90 148 H150" c="acc" />
          <rect x={232} y={130} width={120} height={150} rx={12} pathLength={1} />
          <P d="M270 150 V196 C270 208 258 212 258 222 C258 232 266 236 276 234 C284 232 290 228 292 226 C294 228 300 232 308 234 C318 236 326 232 326 222 C326 212 314 208 314 196 V150" c="acc" />
          <P d="M260 246 C260 242 324 242 324 246 L322 256 C318 264 310 266 306 272 M278 272 C274 266 266 264 262 256 Z" c="acc" />
          <P d="M60 300 H352" c="soft" />
        </>);
      case "move":
        return (<>
          <P d="M40 300 H360" c="soft" />
          <rect x={70} y={286} width={260} height={14} rx={7} pathLength={1} className="soft" />
          <circle cx={110} cy={252} r={16} pathLength={1} />
          <P d="M126 262 L220 274" />
          <P d="M220 274 L300 272" c="acc" />
          <P d="M220 274 L262 218 L300 160" c="acc" />
          <P d="M146 266 L170 240 L196 252" />
          <P d="M300 140 C320 150 324 170 312 186" c="dash" />
          <P d="M318 186 l-8 2 l2 -8" c="acc" />
        </>);
      case "meds":
        return (<>
          <rect x={70} y={150} width={140} height={60} rx={30} pathLength={1} transform="rotate(-24 140 180)" />
          <P d="M140 150 L140 210" c="acc" />
          <P d="M250 90 L330 250" />
          <rect x={236} y={130} width={40} height={110} rx={8} pathLength={1} transform="rotate(-26 256 185)" className="acc" />
          <P d="M226 100 L274 76 M240 94 L248 110" />
          <P d="M318 236 L340 280" c="acc" />
          <circle cx={120} cy={270} r={20} pathLength={1} className="soft" />
          <circle cx={176} cy={286} r={14} pathLength={1} className="soft" />
        </>);
      case "scope":
        return (<>
          <rect x={220} y={60} width={140} height={100} rx={12} pathLength={1} />
          <circle cx={290} cy={110} r={30} pathLength={1} className="acc" />
          <P d="M272 104 C282 94 298 94 308 104" c="acc" />
          <P d="M290 160 V186 M260 186 H320" />
          <P d="M90 140 V210 C90 232 70 236 70 252 C70 268 84 274 100 272 C108 271 114 266 118 262 C122 266 128 271 136 272 C152 274 166 268 166 252 C166 236 146 232 146 210 V140" c="soft" />
          <P d="M72 286 C72 280 164 280 164 286 L160 300 M76 300 L72 286" c="soft" />
          <P d="M40 330 L118 270" c="acc" />
          <P d="M200 330 L128 276" />
          <P d="M118 270 C170 230 200 160 220 120" c="dash" />
        </>);
      case "implant":
        return (<>
          <P d="M90 80 C90 150 140 178 188 174 C204 172 214 164 218 158 C222 164 232 172 248 174 C296 178 346 150 346 80 L316 68 C316 120 292 140 262 140 C242 140 230 130 218 120 C206 130 192 140 172 140 C142 140 120 120 120 68 Z" />
          <P d="M104 216 C140 204 190 206 218 214 C246 206 296 204 332 216 V242 H104 Z" c="acc" />
          <P d="M96 272 H340 V290 H240 V370 L218 390 L196 370 V290 H96 Z" />
          <P d="M150 70 V30 M286 70 V30" c="soft" />
        </>);
      case "revision":
        return (<>
          <P d="M150 60 V160 C150 200 130 220 140 250 C150 280 190 290 218 280" c="soft" />
          <circle cx={218} cy={200} r={42} pathLength={1} />
          <P d="M218 158 C250 158 270 180 270 200" c="acc" />
          <P d="M270 200 l-10 -8 M270 200 l8 -10" c="acc" />
          <P d="M240 240 L290 300 L270 400" />
          <P d="M300 120 A90 90 0 1 1 130 140" c="dash" />
          <P d="M130 140 l-4 14 M130 140 l14 2" c="acc" />
        </>);
      case "rehab":
        return (<>
          <circle cx={150} cy={200} r={70} pathLength={1} />
          <circle cx={150} cy={200} r={8} pathLength={1} className="acc" />
          <P d="M150 200 L200 160" c="acc" />
          <P d="M220 300 H340 M240 300 V230 M320 300 V230 M230 230 H330" />
          <P d="M250 210 l10 -30 h40 l10 30" c="acc" />
          <P d="M60 300 H360" c="soft" />
        </>);
      default: // return
        return (<>
          <P d="M40 300 H380" c="soft" />
          <circle cx={240} cy={90} r={22} pathLength={1} />
          <P d="M232 114 L210 200" />
          <P d="M226 136 L270 160 L300 140" />
          <P d="M226 136 L180 150 L160 128" />
          <P d="M210 200 L262 236 L248 296" c="acc" />
          <P d="M210 200 L170 250 L120 262" />
          <circle cx={320} cy={270} r={26} pathLength={1} className="acc" />
          <P d="M300 258 C312 270 328 270 340 258 M300 282 C312 270 328 270 340 282" c="acc" />
          <P d="M60 150 H120 M40 180 H100" c="dash" />
        </>);
    }
  })();
  return <g>{g}</g>;
}
