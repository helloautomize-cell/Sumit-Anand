"use client";
import { useEffect, useState } from "react";

/*
  Recovery scenes: one illustrated scene per stage, a side-view person built from jointed limbs.
  Limbs swing with SMIL rotate (around each joint's local origin), switched off for reduced motion.
  viewBox 0 0 420 300, ground at y = 262.
*/

type Outfit = "home" | "gown";
type Mode = "walker" | "stick" | "walk" | "stride";
type Kind = "knee" | "hip";

const C = {
  skin: "#B9785A", skinB: "#9E6247", hair: "#231F1C",
  top: "#1D4ED8", topB: "#173FAE", trou: "#2B3245", trouB: "#1B2130",
  gown: "#D7E4FF", gownB: "#B4C9F3", gownDot: "#A9BFEF",
  shoe: "#101114", sneaker: "#FFFFFF", sole: "#C9D3EA",
};

function useMotion() {
  const [ok, setOk] = useState(true);
  useEffect(() => { setOk(!matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  return ok;
}

// rotate animation around local origin
const Rot = ({ v, dur, begin = "0s", kt }: { v: string; dur: number; begin?: string; kt?: string }) => (
  <animateTransform attributeName="transform" type="rotate" values={v} dur={`${dur}s`} begin={begin} repeatCount="indefinite" calcMode="spline" keyTimes={kt ?? v.split(";").map((_, i, a) => (i / (a.length - 1)).toFixed(3)).join(";")} keySplines={v.split(";").slice(1).map(() => ".45 0 .55 1").join(";")} />
);

function Glow({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="jg">
      <circle r="18" className="jg-halo" />
      <circle r="7" className="jg-core" />
    </g>
  );
}

function Leg({ back, outfit, mode, anim, dur, kind, stage, shoes }: { back?: boolean; outfit: Outfit; mode: Mode; anim: boolean; dur: number; kind: Kind; stage: number; shoes: string }) {
  const amp = mode === "stride" ? 26 : mode === "walk" ? 20 : mode === "stick" ? 12 : 9;
  const knee = mode === "stride" ? 40 : mode === "walk" ? 32 : 16;
  const begin = back ? `-${dur / 2}s` : "0s";
  const bare = outfit === "gown";
  const thighCol = bare ? (back ? C.skinB : C.skin) : back ? C.trouB : C.trou;
  const shinCol = bare ? (back ? C.skinB : C.skin) : back ? C.trouB : C.trou;
  return (
    <g>
      {anim && <Rot v={`${-amp};${amp};${-amp}`} dur={dur} begin={begin} />}
      <path d="M0 0 L0 50" stroke={thighCol} strokeWidth={bare ? 15 : 21} strokeLinecap="round" />
      <g transform="translate(0 50)">
        <g>
          {anim && <Rot v={`0;0;${knee};0`} kt="0;0.45;0.75;1" dur={dur} begin={begin} />}
          <path d="M0 0 L0 44" stroke={shinCol} strokeWidth={bare ? 13 : 18} strokeLinecap="round" />
          {bare && <path d="M0 40 L0 47" stroke={back ? "#C9D3EA" : "#E8EEF9"} strokeWidth={13} strokeLinecap="round" />}
          {/* shoe */}
          <path d="M-5 50 Q-5 44 2 44 L14 46 Q20 48 20 52 L-5 52 Z" fill={shoes === "sneaker" ? C.sneaker : C.shoe} stroke={shoes === "sneaker" ? C.sole : "none"} strokeWidth={2} />
          {/* bandage on the operated knee, first days */}
          {!back && kind === "knee" && stage <= 3 && <rect x={-9} y={-8} width={18} height={12} rx={3} fill="#fff" stroke="#C9D3EA" strokeWidth={1.5} />}
          {!back && kind === "knee" && <Glow />}
        </g>
      </g>
    </g>
  );
}

function Arm({ back, outfit, pose, anim, dur }: { back?: boolean; outfit: Outfit; pose: "swing" | "walker" | "stick" | "rest"; anim: boolean; dur: number }) {
  const sleeve = outfit === "gown" ? (back ? C.gownB : C.gown) : back ? C.topB : C.top;
  const skin = back ? C.skinB : C.skin;
  // upper arm angle / forearm angle (deg, 0 = straight down, negative = forward)
  const a = pose === "walker" ? [-38, -42] : pose === "stick" ? (back ? [6, -10] : [-26, -48]) : pose === "rest" ? [4, -30] : back ? [10, -14] : [-10, -26];
  return (
    <g>
      {anim && pose === "swing" && <Rot v={back ? "16;-16;16" : "-16;16;-16"} dur={dur} />}
      <g transform={`rotate(${a[0]})`}>
        <path d="M0 0 L0 30" stroke={sleeve} strokeWidth={13} strokeLinecap="round" />
        <g transform="translate(0 30)">
          <g transform={`rotate(${a[1] - a[0]})`}>
            <path d="M0 0 L0 26" stroke={skin} strokeWidth={9} strokeLinecap="round" />
            <circle cy={29} r={5.5} fill={skin} />
          </g>
        </g>
      </g>
    </g>
  );
}

function Head({ smile }: { smile: boolean }) {
  return (
    <g>
      <path d="M2 -78 L5 -86" stroke={C.skinB} strokeWidth={10} strokeLinecap="round" />
      <circle cx={7} cy={-100} r={17} fill={C.skin} />
      <path d="M-11 -98 C-13 -116 6 -124 20 -113 C24 -110 25 -106 24 -103 C16 -108 8 -106 5 -101 C2 -97 -2 -94 -4 -88 C-8 -88 -11 -92 -11 -98 Z" fill={C.hair} />
      <circle cx={0} cy={-98} r={3.6} fill={C.skinB} />
      <path d="M23 -100 Q27 -97 23 -94" fill={C.skin} stroke={C.skinB} strokeWidth={1.2} />
      <circle cx={16} cy={-102} r={1.7} fill={C.hair} />
      <path d={smile ? "M14 -91 Q18 -88 21 -91" : "M15 -91 L20 -91"} stroke={C.skinB} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </g>
  );
}

function Torso({ outfit }: { outfit: Outfit }) {
  if (outfit === "gown")
    return (
      <g>
        <path d="M-13 -76 C-18 -40 -20 0 -19 30 L22 30 C22 0 20 -40 17 -76 C9 -82 -6 -82 -13 -76 Z" fill={C.gown} />
        <path d="M-13 -76 C-18 -40 -20 0 -19 30 L-8 30 C-9 0 -8 -40 -4 -78 Z" fill={C.gownB} opacity=".55" />
        {[[-6, -50], [8, -38], [-4, -20], [10, -4], [-8, 10], [6, 20]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={1.8} fill={C.gownDot} />)}
        <path d="M-4 -78 Q4 -70 12 -78" stroke={C.gownB} strokeWidth={2} fill="none" />
      </g>
    );
  return (
    <g>
      <path d="M-13 -76 C-17 -46 -17 -16 -14 6 L18 6 C20 -16 20 -46 17 -76 C9 -82 -6 -82 -13 -76 Z" fill={C.top} />
      <path d="M-13 -76 C-17 -46 -17 -16 -14 6 L-4 6 C-6 -20 -6 -50 -2 -79 Z" fill={C.topB} opacity=".6" />
      <path d="M-4 -78 Q4 -70 12 -78" stroke="#8FB0FF" strokeWidth={2} fill="none" />
      <path d="M-14 2 L18 2" stroke={C.trou} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
}

function Figure({ x, outfit, mode, kind, stage, anim }: { x: number; outfit: Outfit; mode: Mode; kind: Kind; stage: number; anim: boolean }) {
  const dur = mode === "stride" ? 1 : mode === "walk" ? 1.15 : mode === "stick" ? 1.9 : 2.3;
  const shoes = mode === "walk" || mode === "stride" ? "sneaker" : "shoe";
  const arm = mode === "walker" ? "walker" : mode === "stick" ? "stick" : "swing";
  const lean = mode === "walker" ? 8 : mode === "stick" ? 3 : mode === "stride" ? 4 : 2;
  return (
    <g transform={`translate(${x} 158)`}>
      <ellipse cx={8} cy={104} rx={46} ry={6} fill="#0D1324" opacity=".08" />
      <g>
        {anim && <animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur={`${dur / 2}s`} repeatCount="indefinite" />}
        <g transform={`translate(-4 -70) rotate(${lean}) translate(4 70)`}>
          <g transform="translate(-2 -70)"><Arm back outfit={outfit} pose={arm} anim={anim} dur={dur} /></g>
        </g>
        <g transform="translate(-3 0)"><Leg back outfit={outfit} mode={mode} anim={anim} dur={dur} kind={kind} stage={stage} shoes={shoes} /></g>
        <g transform={`rotate(${lean})`}>
          <Torso outfit={outfit} />
          {kind === "hip" && <Glow x={4} y={0} />}
          <Head smile={stage >= 4} />
        </g>
        <g transform="translate(4 0)"><Leg outfit={outfit} mode={mode} anim={anim} dur={dur} kind={kind} stage={stage} shoes={shoes} /></g>
        <g transform={`rotate(${lean})`}>
          <g transform="translate(4 -70)"><Arm outfit={outfit} pose={arm} anim={anim} dur={dur} /></g>
        </g>
      </g>
      {mode === "walker" && (
        <g className="ra-walker">
          <path d="M36 -4 H88" stroke="#7D8AA8" strokeWidth={6} strokeLinecap="round" />
          <path d="M40 -4 L34 104 M84 -4 L92 104" stroke="#9AA6C2" strokeWidth={6} strokeLinecap="round" />
          <path d="M46 -4 L44 104 M78 -4 L82 104" stroke="#7D8AA8" strokeWidth={4} strokeLinecap="round" opacity=".7" />
          <path d="M37 40 H90" stroke="#9AA6C2" strokeWidth={4} strokeLinecap="round" />
          <rect x={30} y={-9} width={14} height={10} rx={4} fill="#1D4ED8" />
          <circle cx={34} cy={104} r={4} fill="#1D4ED8" /><circle cx={92} cy={104} r={4} fill="#1D4ED8" />
        </g>
      )}
      {mode === "stick" && (
        <g>
          <path d="M44 -10 Q44 -18 36 -18" stroke="#1D4ED8" strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d="M44 -10 L48 104" stroke="#3B4A6B" strokeWidth={5} strokeLinecap="round" />
          <rect x={43} y={100} width={10} height={6} rx={2} fill="#101114" />
        </g>
      )}
    </g>
  );
}

/* ---------- scenes ---------- */
const Ground = ({ y = 262, tone = "#C9D3EA" }: { y?: number; tone?: string }) => <path d={`M0 ${y} H420`} stroke={tone} strokeWidth={2} />;

function Clinic({ kind, anim }: { kind: Kind; anim: boolean }) {
  return (
    <g>
      <rect x={0} y={262} width={420} height={38} fill="#E9EEF8" />
      {/* light box with X-ray */}
      <g transform="translate(250 60)">
        <rect width={130} height={150} rx={12} fill="#0D1324" />
        <rect x={8} y={8} width={114} height={134} rx={7} fill="#16203A" />
        {kind === "knee" ? (
          <g fill="#DCE6FB" opacity=".92">
            <path d="M48 8 V52 C48 64 36 66 35 74 C34 82 42 86 52 85 C58 84 62 81 65 79 C68 81 72 84 78 85 C88 86 96 82 95 74 C94 66 82 64 82 52 V8 Z" />
            <path d="M36 92 C36 88 94 88 94 92 L92 100 C89 108 80 111 78 118 V142 H52 V118 C50 111 41 108 38 100 Z" />
          </g>
        ) : (
          <g fill="#DCE6FB" opacity=".92">
            <path d="M14 20 C40 14 70 22 88 40 C92 50 84 58 72 54 C60 50 50 40 30 40 Z" />
            <circle cx={84} cy={64} r={14} />
            <path d="M80 76 L70 142 H84 L94 78 Z" />
          </g>
        )}
        <circle cx={kind === "knee" ? 65 : 84} cy={kind === "knee" ? 88 : 64} r={16} fill="none" stroke="#8FB0FF" strokeWidth={2.5} strokeDasharray="4 4">
          {anim && <animateTransform attributeName="transform" type="rotate" values={`0 ${kind === "knee" ? 65 : 84} ${kind === "knee" ? 88 : 64};360 ${kind === "knee" ? 65 : 84} ${kind === "knee" ? 88 : 64}`} dur="8s" repeatCount="indefinite" />}
        </circle>
        <rect x={50} y={150} width={30} height={52} fill="#C9D3EA" />
      </g>
      {/* plant */}
      <g transform="translate(40 200)">
        <path d="M10 62 L4 30 H36 L30 62 Z" fill="#fff" stroke="#C9D3EA" strokeWidth={2} />
        <path d="M20 30 C10 10 2 6 -6 2 C6 0 16 8 20 22 C22 6 30 -4 42 -6 C34 2 26 12 22 30" fill="#9DB4EC" />
      </g>
      {/* chair + seated patient */}
      <g transform="translate(130 0)">
        <path d="M0 200 H64 M6 200 V262 M58 200 V262 M0 200 V136" stroke="#9AA6C2" strokeWidth={6} strokeLinecap="round" fill="none" />
        <g transform="translate(28 190)">
          {/* back leg */}
          <path d="M-4 0 L44 2" stroke={C.trouB} strokeWidth={20} strokeLinecap="round" />
          <path d="M44 2 L46 60" stroke={C.trouB} strokeWidth={17} strokeLinecap="round" />
          <path d="M41 70 Q41 64 48 64 L60 66 Q66 68 66 72 L41 72 Z" fill={C.shoe} />
          <Torso outfit="home" />
          <Head smile={false} />
          <path d="M2 0 L50 4" stroke={C.trou} strokeWidth={21} strokeLinecap="round" />
          <g transform="translate(50 4)">
            <path d="M0 0 L2 58" stroke={C.trou} strokeWidth={18} strokeLinecap="round" />
            <path d="M-3 66 Q-3 60 4 60 L16 62 Q22 64 22 68 L-3 68 Z" fill={C.shoe} />
            {kind === "knee" && <Glow />}
          </g>
          {kind === "hip" && <Glow x={4} y={0} />}
          <g transform="translate(4 -70)"><Arm outfit="home" pose="rest" anim={false} dur={1} /></g>
        </g>
      </g>
      {/* speech card */}
      <g transform="translate(176 40)" className="ra-bubble">
        <rect width={64} height={40} rx={12} fill="#fff" stroke="#DCE1EA" strokeWidth={1.5} />
        <path d="M14 40 L10 52 L26 40" fill="#fff" stroke="#DCE1EA" strokeWidth={1.5} />
        <path d="M14 15 H50 M14 25 H40" stroke="#1D4ED8" strokeWidth={3} strokeLinecap="round" />
      </g>
    </g>
  );
}

function Theatre({ kind, anim }: { kind: Kind; anim: boolean }) {
  return (
    <g>
      <rect x={0} y={262} width={420} height={38} fill="#E9EEF8" />
      {/* monitor */}
      <g transform="translate(300 40)">
        <rect width={92} height={64} rx={10} fill="#0D1324" />
        <path d="M8 34 H28 L34 20 L40 48 L46 26 L50 34 H84" stroke="#5EE0A0" strokeWidth={2.5} fill="none" strokeLinejoin="round" pathLength={1} className={anim ? "ra-ecg" : ""} />
        <text x={84} y={20} textAnchor="end" fill="#8FB0FF" fontSize={11} fontWeight={600} fontFamily="Inter, sans-serif">72</text>
        <path d="M46 64 V96 M30 96 H62" stroke="#9AA6C2" strokeWidth={4} strokeLinecap="round" />
      </g>
      {/* drip */}
      <g transform="translate(60 30)">
        <path d="M10 0 V232 M-6 232 H26" stroke="#9AA6C2" strokeWidth={4} strokeLinecap="round" />
        <path d="M0 14 H20" stroke="#9AA6C2" strokeWidth={3} strokeLinecap="round" />
        <rect x={-2} y={18} width={24} height={40} rx={8} fill="#E3EAFB" stroke="#9DB4EC" strokeWidth={2} />
        <path d="M10 58 V70" stroke="#9DB4EC" strokeWidth={2} />
        <circle cx={10} cy={74} r={2.5} fill="#1D4ED8" className={anim ? "ra-drop" : ""} />
        <path d="M10 80 C10 120 50 130 80 150" stroke="#9DB4EC" strokeWidth={2} fill="none" />
      </g>
      {/* bed */}
      <g transform="translate(70 150)">
        <rect x={0} y={60} width={280} height={18} rx={6} fill="#fff" stroke="#C9D3EA" strokeWidth={2} />
        <path d="M14 78 V112 M266 78 V112" stroke="#9AA6C2" strokeWidth={6} strokeLinecap="round" />
        <circle cx={14} cy={112} r={5} fill="#1D4ED8" /><circle cx={266} cy={112} r={5} fill="#1D4ED8" />
        <path d="M0 60 V20 Q0 10 10 10 H20 V60" fill="#E3EAFB" stroke="#C9D3EA" strokeWidth={2} />
        <rect x={22} y={34} width={58} height={24} rx={12} fill="#F4F7FE" stroke="#DCE1EA" strokeWidth={1.5} />
        {/* patient */}
        <circle cx={52} cy={26} r={16} fill={C.skin} />
        <path d="M36 26 C34 8 54 2 66 12 C58 12 50 14 46 22 C44 26 40 30 36 26 Z" fill={C.hair} />
        <path d="M58 24 Q62 26 66 24" stroke={C.skinB} strokeWidth={1.8} fill="none" strokeLinecap="round" />
        <path d="M66 46 C90 32 140 36 160 40 C190 30 216 30 240 40 L262 46 L262 60 H66 Z" fill="#C7D6F8" />
        <path d="M66 46 C90 32 140 36 160 40" stroke="#A9BFEF" strokeWidth={2} fill="none" />
        <path d="M110 40 Q140 44 170 40" stroke="#fff" strokeWidth={2} fill="none" opacity=".7" />
        <g className={anim ? "ra-breathe" : ""}><path d="M72 50 C90 38 110 38 124 44" stroke="#B0C4F2" strokeWidth={10} strokeLinecap="round" fill="none" /></g>
        {kind === "knee" ? <Glow x={196} y={34} /> : <Glow x={146} y={42} />}
      </g>
      {/* lamp */}
      <g transform="translate(180 0)">
        <path d="M20 0 V30" stroke="#9AA6C2" strokeWidth={4} />
        <path d="M-6 30 H46 L36 46 H4 Z" fill="#DCE6FB" stroke="#9DB4EC" strokeWidth={2} />
        <path d="M4 46 L-30 140 H70 L36 46 Z" fill="url(#ra-light)" opacity=".5" />
      </g>
    </g>
  );
}

function Room({ variant }: { variant: "ward" | "home" | "clinic" | "park" | "city" }) {
  if (variant === "ward")
    return (
      <g>
        <rect x={0} y={262} width={420} height={38} fill="#E9EEF8" />
        <rect x={40} y={40} width={110} height={120} rx={8} fill="#E3EAFB" stroke="#C9D3EA" strokeWidth={2} />
        <path d="M95 40 V160 M40 100 H150" stroke="#C9D3EA" strokeWidth={2} />
        <circle cx={124} cy={70} r={14} fill="#FFFFFF" opacity=".9" />
        <path d="M270 262 V196 Q270 186 280 186 H380 Q390 186 390 196 V262" fill="#fff" stroke="#C9D3EA" strokeWidth={2} />
        <path d="M300 186 V172 H360 V186" fill="none" stroke="#C9D3EA" strokeWidth={2} />
        {/* physio clipboard on wall */}
        <g transform="translate(330 60)">
          <rect width={50} height={64} rx={6} fill="#fff" stroke="#C9D3EA" strokeWidth={2} />
          <path d="M10 18 H40 M10 30 H34 M10 42 H38" stroke="#9DB4EC" strokeWidth={3} strokeLinecap="round" />
          <path d="M10 52 l4 4 l8 -8" stroke="#1D4ED8" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    );
  if (variant === "home")
    return (
      <g>
        <rect x={0} y={262} width={420} height={38} fill="#EEE7DD" />
        <rect x={0} y={0} width={420} height={262} fill="#FBF8F3" opacity=".7" />
        {/* door */}
        <rect x={30} y={90} width={74} height={172} rx={4} fill="#fff" stroke="#DCD3C6" strokeWidth={2} />
        <circle cx={92} cy={180} r={4} fill="#1D4ED8" />
        {/* sofa */}
        <g transform="translate(290 196)">
          <rect x={0} y={18} width={120} height={36} rx={10} fill="#C7D6F8" />
          <rect x={8} y={0} width={104} height={30} rx={10} fill="#DCE6FB" />
          <path d="M12 54 V66 M108 54 V66" stroke="#9AA6C2" strokeWidth={5} strokeLinecap="round" />
        </g>
        {/* frame + lamp */}
        <rect x={310} y={90} width={70} height={50} rx={4} fill="#fff" stroke="#DCD3C6" strokeWidth={2} />
        <path d="M318 132 L338 112 L352 124 L362 114 L374 132 Z" fill="#9DB4EC" />
        <path d="M150 30 V70" stroke="#C9BFAF" strokeWidth={2} />
        <path d="M134 70 H166 L160 86 H140 Z" fill="#F3E3C3" />
        {/* bag */}
        <g transform="translate(120 228)"><rect width={40} height={34} rx={6} fill="#1D4ED8" /><path d="M10 0 Q20 -14 30 0" stroke="#173FAE" strokeWidth={4} fill="none" /></g>
      </g>
    );
  if (variant === "clinic")
    return (
      <g>
        <rect x={0} y={262} width={420} height={38} fill="#E9EEF8" />
        {/* calendar showing 15 */}
        <g transform="translate(300 50)">
          <rect width={86} height={92} rx={12} fill="#fff" stroke="#C9D3EA" strokeWidth={2} />
          <rect width={86} height={26} rx={12} fill="#1D4ED8" />
          <rect y={14} width={86} height={12} fill="#1D4ED8" />
          <text x={43} y={74} textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize={36} fontWeight={600} fill="#101114">15</text>
          <circle cx={22} cy={13} r={3} fill="#fff" /><circle cx={64} cy={13} r={3} fill="#fff" />
        </g>
        <path d="M40 120 H200" stroke="#DCE1EA" strokeWidth={10} strokeLinecap="round" />
        <path d="M40 120 H130" stroke="#8FB0FF" strokeWidth={10} strokeLinecap="round" />
        <text x={40} y={104} fontFamily="Inter, sans-serif" fontSize={11} fontWeight={600} fill="#4C5260" letterSpacing="1.5">KNEE BEND</text>
        <path d="M330 262 V210 H392 V262" fill="#fff" stroke="#C9D3EA" strokeWidth={2} />
      </g>
    );
  return (
    <g>
      <rect x={0} y={0} width={420} height={262} fill={variant === "city" ? "#EAF1FF" : "#EEF5FF"} />
      <circle cx={variant === "city" ? 340 : 320} cy={variant === "city" ? 54 : 70} r={26} fill="#FFE4A8" />
      <path d="M0 210 C80 180 160 200 230 190 C300 180 360 196 420 186 V262 H0 Z" fill="#DCEBDF" />
      <rect x={0} y={262} width={420} height={38} fill="#D7E4D7" />
      <path d="M0 268 C120 260 300 276 420 266" stroke="#fff" strokeWidth={8} fill="none" opacity=".7" />
      {variant === "park" ? (
        <g>
          <g transform="translate(330 140)">
            <rect x={-5} y={30} width={10} height={92} fill="#9C7A5B" />
            <circle cx={0} cy={20} r={38} fill="#8BC79E" /><circle cx={-24} cy={40} r={24} fill="#7AB98E" /><circle cx={24} cy={38} r={26} fill="#9BD2AC" />
          </g>
          <g transform="translate(40 226)"><rect width={70} height={8} rx={3} fill="#9C7A5B" /><path d="M8 8 V36 M62 8 V36" stroke="#7D5F46" strokeWidth={4} /></g>
        </g>
      ) : (
        <g>
          <path d="M20 210 V140 H60 V210 M70 210 V110 H110 V210 M300 196 V128 H346 V196" fill="#DCE6FB" stroke="#C9D3EA" strokeWidth={2} />
          {[150, 170].map((y) => [30, 44, 80, 94].map((x) => <rect key={`${x}${y}`} x={x} y={y} width={8} height={10} fill="#fff" />))}
          <g className="ra-birds" fill="none" stroke="#4C5260" strokeWidth={2} strokeLinecap="round">
            <path d="M200 50 q6 -6 12 0 q6 -6 12 0" /><path d="M236 70 q5 -5 10 0 q5 -5 10 0" />
          </g>
        </g>
      )}
    </g>
  );
}

export default function RecoveryArt({ stage, kind }: { stage: number; kind: Kind }) {
  const anim = useMotion();
  return (
    <svg viewBox="0 0 420 300" className="ra" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="ra-light" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6D8" /><stop offset="1" stopColor="#FFF6D8" stopOpacity="0" /></linearGradient>
      </defs>
      {stage === 0 && <Clinic kind={kind} anim={anim} />}
      {stage === 1 && <Theatre kind={kind} anim={anim} />}
      {stage === 2 && <><Room variant="ward" /><Ground /><Figure x={170} outfit="gown" mode="walker" kind={kind} stage={stage} anim={anim} /></>}
      {stage === 3 && <><Room variant="home" /><Figure x={200} outfit="home" mode="walker" kind={kind} stage={stage} anim={anim} /></>}
      {stage === 4 && <><Room variant="clinic" /><Figure x={190} outfit="home" mode="stick" kind={kind} stage={stage} anim={anim} /></>}
      {stage === 5 && <><Room variant="park" /><Figure x={190} outfit="home" mode="walk" kind={kind} stage={stage} anim={anim} /></>}
      {stage === 6 && <><Room variant="city" /><Figure x={190} outfit="home" mode="stride" kind={kind} stage={stage} anim={anim} /></>}
    </svg>
  );
}
