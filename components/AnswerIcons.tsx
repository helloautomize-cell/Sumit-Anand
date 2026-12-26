/* Hand-drawn icon set for the answer pages.
   Each icon is drawn on a 64 x 64 grid with plain strokes. The hand-made feel comes from three layers:
   a soft marker blob behind, a slightly displaced ink line (SVG turbulence filter) and a faint second pass
   offset like a pencil retrace. Cobalt (.a) marks the part of the drawing the answer is about. */
import type { ReactNode } from "react";

const Knee = ({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M24 4v13c0 3-7 6-7 12 0 4 3 6 6 6 4 0 6-3 9-3s5 3 9 3c3 0 6-2 6-6 0-6-7-9-7-12V4" />
    <path d="M17 41c6-2 24-2 30 0M20 42c3 3 4 7 4 18M44 42c-3 3-4 7-4 18" />
  </g>
);
const Hip = ({ x = 0, y = 0 }: { x?: number; y?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M10 22c2-12 12-18 22-18s20 6 22 18" />
    <circle cx="30" cy="25" r="9" />
    <path d="M37 31l7 8M44 39c1 6 2 13 3 21M36 37c2 7 3 15 3 23" />
  </g>
);
const Rupee = ({ x = 0, y = 0 }: { x?: number; y?: number }) => (
  <g transform={`translate(${x} ${y})`} className="a">
    <circle cx="12" cy="12" r="11" />
    <path d="M7 7h10M7 11h10M10 7c4 0 6 2 6 4s-2 4-6 4h-2l7 6" />
  </g>
);

const I: Record<string, ReactNode> = {
  /* ---------- topics ---------- */
  choose: <><circle cx="26" cy="24" r="14" /><path d="M36 34l14 14" className="a" /><path d="M26 18a4 4 0 1 1 0 .1M19 32c1-5 4-7 7-7s6 2 7 7" /></>,
  specialist: <><circle cx="18" cy="16" r="6" /><path d="M8 34c1-7 5-10 10-10s9 3 10 10" /><circle cx="46" cy="16" r="6" className="a" /><path d="M36 34c1-7 5-10 10-10s9 3 10 10" className="a" /><path d="M32 40v8M32 48l-12 10M32 48l12 10" /></>,
  second: <><path d="M6 10h28v20H18l-7 6v-6H6z" /><path d="M30 26h28v20h-5v6l-7-6H30z" className="a" /><path d="M12 16h14M12 22h9M37 33h14M37 39h9" /></>,
  kneeQ: <><Knee x={-6} /><path d="M50 14c0-5 10-5 10 1 0 4-5 4-5 9M55 30v.5" className="a" /></>,
  kneeCost: <><Knee x={-8} /><Rupee x={38} y={30} /></>,
  noSurgery: <><path d="M10 50c8-2 14-10 18-20s10-18 22-20" /><path d="M12 54h40" /><path d="M40 8c6 0 12 4 12 12-8 0-12-4-12-12z" className="a" /><path d="M14 30h8M10 26v8M22 26v8" /></>,
  elderly: <><circle cx="24" cy="10" r="5" /><path d="M24 15c-2 6-4 10-4 16l2 12-4 15M22 31l8 6 4 21M20 22l-6 10" /><path d="M42 20c4 0 4 4 4 4v34" className="a" /><path d="M42 20c-3 0-4 2-4 4" className="a" /></>,
  twoKnees: <><Knee x={-12} s={0.95} /><Knee x={22} s={0.95} /><path d="M28 30h8" className="a" /></>,
  recovery: <><rect x="8" y="12" width="40" height="38" rx="4" /><path d="M8 22h40M18 8v8M38 8v8" /><path d="M16 32h4M26 32h4M36 32h4M16 41h4M26 41h4" /><path d="M44 46c4 2 8 6 12 12M50 40c3 1 5 3 6 5" className="a" /></>,
  night: <><Knee x={-8} /><path d="M54 8a10 10 0 1 0 6 16 8 8 0 0 1-6-16z" className="a" /><path d="M46 36h6M49 33v6" className="a" /></>,
  floor: <><circle cx="32" cy="12" r="6" /><path d="M32 18v16M22 26l10 4 10-4M14 46c6-8 12-10 18-10s12 2 18 10M14 46c6 2 12 2 18 0 6 2 12 2 18 0" /><path d="M6 54h52" className="a" /></>,
  hipQ: <><Hip x={-6} /><path d="M50 40c0-5 10-5 10 1 0 4-5 4-5 9M55 56v.5" className="a" /></>,
  postures: <><path d="M6 56h52" /><circle cx="14" cy="12" r="4" /><path d="M14 16v20l-3 20M14 36l3 20" /><circle cx="32" cy="22" r="4" /><path d="M32 26v12h8v18M26 38h14" /><circle cx="50" cy="12" r="4" /><path d="M50 16v18l-6 22M50 34l6 22" /><path d="M14 30h0M32 38h0M50 32h0" className="a" strokeWidth="6" /></>,
  hipCrack: <><Hip /><path d="M27 18l4 5-3 3 4 4" className="a" /></>,
  hipCost: <><Hip x={-8} /><Rupee x={38} y={34} /></>,
  halfKnee: <><Knee /><path d="M18 29c0 4 3 6 7 6h7V20c-6 0-9 4-14 9z" className="a" fill="currentColor" fillOpacity=".18" /><path d="M32 4v56" strokeDasharray="3 4" /></>,
  oneSide: <><Knee x={-6} /><path d="M12 35h14" className="a" strokeWidth="4" /><path d="M44 46l5 5 10-12" className="a" /></>,
  hemi: <><path d="M12 20c2-10 10-14 18-14" strokeDasharray="3 4" /><circle cx="30" cy="22" r="10" className="a" /><path d="M36 30l8 8c2 8 3 14 4 22h-6c-1-6-2-12-5-18" /></>,
  target: <><circle cx="32" cy="32" r="22" /><circle cx="32" cy="32" r="12" /><path d="M32 4v12M32 48v12M4 32h12M48 32h12" /><path d="M26 18l6 14 6 14" className="a" /><circle cx="32" cy="32" r="2.5" className="a" /></>,
  incision: <><path d="M14 4v56M50 4v56" /><path d="M14 10v44" className="a" strokeWidth="1" strokeDasharray="2 3" /><path d="M10 14h8M10 22h8M10 30h8M10 38h8M10 46h8" /><path d="M50 24v16M46 28h8M46 36h8" className="a" /></>,
  ligament: <><path d="M10 6c4 6 4 14 10 18M54 58c-4-6-4-14-10-18" /><path d="M20 24c6 4 10 6 14 6s8 4 10 10" className="a" /><path d="M30 26l4 4M34 26l-4 4" /><path d="M10 6h10M44 58h10" /></>,
  pop: <><Knee x={-2} /><path d="M50 22l8-4M50 30h10M50 38l8 4M14 22l-8-4M14 30H4M14 38l-8 4" className="a" /></>,
  cricket: <><path d="M14 54L40 12l6 4-26 42z" /><path d="M40 12l4-6 6 4-4 6" /><circle cx="48" cy="46" r="7" className="a" /><path d="M43 41c3 3 7 8 10 10" className="a" /></>,
  lock: <><path d="M10 40c0-14 10-24 22-24s22 10 22 24c-6 0-10-4-10-10 0-6-6-10-12-10s-12 4-12 10c0 6-4 10-10 10z" /><rect x="22" y="38" width="20" height="18" rx="3" className="a" /><path d="M26 38v-5a6 6 0 0 1 12 0v5M32 45v4" className="a" /></>,
  crossroads: <><path d="M32 60V22" /><path d="M32 22h20l6 6-6 6H32" className="a" /><path d="M32 14H12l-6 6 6 6h20" /><path d="M10 14c0-6 4-10 10-10" strokeDasharray="2 4" /></>,
  aclCost: <><path d="M8 6c4 6 4 14 10 18s10 6 14 6" /><path d="M18 24c6 4 10 6 14 6" className="a" /><Rupee x={36} y={34} /></>,
  scope: <><circle cx="40" cy="38" r="16" /><path d="M4 8l26 22" strokeWidth="3.4" /><circle cx="40" cy="38" r="6" className="a" /><path d="M30 30l4 3" className="a" /></>,
  keyhole: <><circle cx="32" cy="24" r="12" className="a" /><path d="M26 34l-4 22h20l-4-22" className="a" /><path d="M6 6h52v52H6z" strokeDasharray="4 5" /></>,
  swell: <><Knee x={-8} /><path d="M10 26c-4 4-4 12 2 14M46 26c4 4 4 12-2 14" className="a" /><circle cx="52" cy="52" r="8" /><path d="M46 48l12 8M48 58l6-12" /></>,
  run: <><path d="M6 46c8 0 14-4 22-12l8 8c4 4 10 6 20 6v8H10c-3 0-4-2-4-4z" /><path d="M28 34l-4-4M32 38l-3-4" /><path d="M38 12h18M42 8v8M52 8v8" className="a" /></>,

  /* ---------- sections ---------- */
  spark: <><path d="M36 4L14 36h16l-4 24 24-34H34z" className="a" /></>,
  pins: <><path d="M10 14l4 4 8-8M10 32l4 4 8-8M10 50l4 4 8-8" className="a" /><path d="M30 14h24M30 32h24M30 50h18" /></>,
  clip: <><rect x="12" y="10" width="40" height="48" rx="4" /><path d="M24 6h16v8H24z" className="a" /><path d="M20 26h24M20 34h24M20 42h14" /></>,
  bell: <><path d="M16 44V28a16 16 0 0 1 32 0v16l4 6H12z" /><path d="M26 54a6 6 0 0 0 12 0" /><path d="M32 6v4M8 20l4 2M56 20l-4 2" className="a" /></>,
  nib: <><path d="M32 6l14 22-14 30-14-30z" /><circle cx="32" cy="30" r="4" className="a" /><path d="M32 34v24" /><path d="M8 58c8-4 16 2 24 0" className="a" /></>,
  ask: <><path d="M8 10h48v32H30l-12 12V42H8z" /><path d="M26 20c0-5 12-5 12 1 0 4-6 4-6 9M32 36v.5" className="a" /></>,
  book: <><path d="M8 12c8-4 16-4 24 2v42c-8-6-16-6-24-2zM56 12c-8-4-16-4-24 2v42c8-6 16-6 24-2z" /><path d="M14 24c4-1 8-1 12 1M14 32c4-1 8-1 12 1" className="a" /></>,
  compass: <><circle cx="32" cy="32" r="24" /><path d="M24 40l6-16 10-0-6 16z" className="a" /><path d="M32 4v6M32 54v6" /></>,
  chat: <><path d="M32 8C18 8 8 17 8 29c0 5 2 9 5 13l-3 12 12-4c3 1 6 2 10 2 14 0 24-9 24-21S46 8 32 8z" /><path d="M24 24c0 6 6 12 12 12l4-4-4-3-3 2c-2-1-4-3-5-5l2-3-3-4z" className="a" /></>,
  shield: <><path d="M32 6l20 8v16c0 14-9 24-20 28C21 54 12 44 12 30V14z" /><path d="M23 31l6 6 12-13" className="a" /></>,
  cal: <><rect x="8" y="12" width="48" height="44" rx="5" /><path d="M8 24h48M20 6v10M44 6v10" /><path d="M26 40l5 5 9-10" className="a" /></>,
  arrow: <><path d="M8 32h46M40 18l14 14-14 14" className="a" /></>,

  /* ---------- blog topics ---------- */
  frontKnee: <><Knee /><circle cx="32" cy="28" r="7" className="a" /><path d="M50 18l6-4M51 28h8M50 38l6 4" className="a" /></>,
  kneecapSlip: <><Knee x={-7} /><ellipse cx="40" cy="28" rx="7" ry="8" className="a" /><path d="M49 28h11M54 22l6 6-6 6" className="a" /></>,
  jumper: <><circle cx="32" cy="9" r="5" /><path d="M32 16v16M32 20l-12-8M32 20l12-8M32 32l-10 8 4 10M32 32l10 8-4 10" /><circle cx="23" cy="40" r="3" className="a" /><path d="M14 58h36" className="a" strokeDasharray="4 4" /></>,
  itb: <><path d="M20 4c0 12 4 16 4 24s-4 10-4 16 4 8 4 16M44 4c0 12-4 16-4 24s4 10 4 16-4 8-4 16" /><path d="M37 8c-2 14 1 24 4 34" className="a" strokeWidth="4" /><path d="M50 36l6-3M51 43h8M50 50l6 3" className="a" /></>,
  osgood: <><path d="M20 4v14c0 5-6 6-6 12h30c0-6-6-7-6-12V4" /><path d="M16 36h28M22 36c3 6 3 10 2 24M40 36c-2 6-2 14-2 24" /><path d="M40 39c10 0 10 12-1 12" className="a" strokeWidth="3" /></>,
  racquet: <><ellipse cx="26" cy="23" rx="15" ry="18" transform="rotate(-35 26 23)" /><path d="M35 38l15 19M20 14l18 14M15 22l17 13" /><circle cx="50" cy="16" r="6" className="a" /></>,
  estimate: <><rect x="10" y="6" width="36" height="50" rx="4" /><path d="M17 17h22M17 26h22M17 35h12" /><circle cx="44" cy="44" r="13" className="a" /><path d="M39 38h10M39 43h10M39 38c8 0 8 10 0 10l8 8" className="a" strokeWidth="2" /></>,
  claimSteps: <><path d="M6 58V44h16V32h16V20h18" /><circle cx="14" cy="34" r="5" /><circle cx="30" cy="22" r="5" /><path d="M42 10l5 5 10-11" className="a" /></>,
  policy: <><path d="M12 6h26l10 10v16M12 6v52h18M38 6v10h10M19 22h18M19 31h14" /><path d="M46 36l12 5v8c0 6-5 10-12 12-7-2-12-6-12-12v-8z" className="a" /><path d="M41 49l4 4 7-8" className="a" /></>,
  boarding: <><path d="M10 58V10h36v48M4 58h48" /><path d="M22 26c6-6 14 2 8 8l-4 16" /><circle cx="28" cy="20" r="3" /><path d="M50 18c6 4 6 14 0 18M55 12c10 8 10 22 0 30" className="a" /></>,
  journey: <><path d="M14 8a9 9 0 0 1 9 9c0 7-9 15-9 15S5 24 5 17a9 9 0 0 1 9-9z" /><circle cx="14" cy="17" r="3" /><path d="M16 42c4 18 26 14 30-2" strokeDasharray="4 5" /><path d="M36 38V20h22v18zM47 24v10M42 29h10" className="a" /></>,
  implantCare: <><Knee x={-9} /><rect x="36" y="32" width="24" height="24" rx="4" className="a" /><path d="M36 40h24M42 28v7M54 28v7M42 48l4 4 8-8" className="a" /></>,
  graft: <><path d="M20 6c-3 10 0 18 0 26S16 48 18 58M32 6c-2 10 0 18 0 26s-3 16-1 26" className="a" /><path d="M20 14l12 6M20 24l12 6M20 36l11 6M19 46l12 6" /><path d="M46 12v24M42 18l4-6 4 6M40 46h14M47 40v14" /></>,
  kneeAge: <><Knee x={-10} /><circle cx="48" cy="24" r="12" className="a" /><path d="M45 20l-5 7h7M45 20v9" className="a" strokeWidth="2" /><ellipse cx="53" cy="24.5" rx="3" ry="4.5" className="a" strokeWidth="2" /></>,
  growth: <><path d="M20 4v18c0 4-6 5-6 11h28c0-6-6-7-6-11V4M14 43h28c0 6-6 7-6 11v6M14 43c0 6 6 7 6 11v6" /><path d="M14 38h4M22 38h4M30 38h4M38 38h4" className="a" strokeWidth="3" /><path d="M54 52V16M48 23l6-8 6 8" className="a" /></>,
  retear: <><Knee x={-6} /><path d="M20 26l7 5M31 34l7 5" className="a" strokeWidth="4" /><path d="M58 30c0 9-5 16-12 18M46 41l-1 8 8 1" className="a" /></>,
  meniscus: <><path d="M6 26c0-12 22-14 22 4S6 50 6 38c0-4 8-2 8-6s-8-2-8-6z" /><path d="M58 26c0-12-22-14-22 4s22 20 22 8c0-4-8-2-8-6s8-2 8-6z" /><path d="M40 22l7 6-5 3 7 7" className="a" /></>,
  rootTear: <><path d="M46 12C30 2 8 12 8 30s22 28 38 18" /><path d="M44 20c-10-6-24 0-24 10s14 16 24 10" /><path d="M46 12l-2 8M46 48l-2-8" /><path d="M50 26l8-4M50 32h10M50 38l8 4" className="a" /></>,
  crutches: <><path d="M12 8h14M19 8l2 26M15 8l4 30M17 36l2 22M13 58h12" /><path d="M38 8h14M45 8l-2 26M49 8l-4 30M47 36l-2 22M39 58h12" /><path d="M15 26h9M40 26h9" className="a" /></>,
  cartilage: <><path d="M18 4c0 14-10 14-10 24 0 8 6 12 12 12s8-4 12-4 6 4 12 4 12-4 12-12c0-10-10-10-10-24" /><path d="M10 50c10-6 34-6 44 0M14 52l4 8M50 52l-4 8" /><circle cx="43" cy="33" r="5" className="a" strokeDasharray="3 2" /></>,
  bakers: <><path d="M20 4c0 12 4 18 4 28s-6 18-4 28M38 4c0 10-2 16-2 22M36 46c0 6 0 8 2 14" /><ellipse cx="40" cy="36" rx="9" ry="11" className="a" /><path d="M54 30l6-3M55 37h7M54 44l6 3" className="a" /></>,
  mriReport: <><rect x="10" y="6" width="34" height="48" rx="4" /><path d="M17 16h20M17 24h20M17 32h10" /><circle cx="42" cy="42" r="12" className="a" /><path d="M50 51l9 9M37 42h10M42 37v10" className="a" /></>,
  pinch: <><path d="M14 16c4-10 26-10 30 2" /><circle cx="29" cy="28" r="11" /><path d="M36 36l9 9c2 5 3 10 3 15M27 39c1 7 2 14 2 21" /><path d="M46 20l8-6M48 28h10M40 12l3-9" className="a" /></>,
  labrum: <><path d="M10 38c0-30 44-30 44 0" /><circle cx="32" cy="38" r="14" /><path d="M10 38c2 4 5 5 8 3M54 38c-2 4-5 5-8 3" className="a" strokeWidth="4" /><path d="M42 20l3 6-4 2 3 5" className="a" /></>,
  avnHip: <><path d="M14 24a17 17 0 1 1 30 11l6 8c2 6 2 11 2 17M18 36c6 6 14 5 16 8s3 9 3 16" /><path d="M19 15c6 7 14 7 22 1" className="a" /><path d="M24 12l1 3M31 10v4M37 12l-2 3" className="a" /></>,
  outerHip: <><path d="M18 6c-2 14-6 20-4 32s6 14 6 22M42 6c0 12 10 18 10 30s-8 14-8 24" /><circle cx="44" cy="34" r="6" className="a" /><path d="M54 28l6-4M55 36h7M54 43l6 4" className="a" /></>,
  hipBack: <><rect x="12" y="6" width="16" height="9" rx="3" /><rect x="14" y="19" width="16" height="9" rx="3" className="a" /><rect x="12" y="32" width="16" height="9" rx="3" /><path d="M20 43c2 8 10 8 18 4" /><circle cx="45" cy="44" r="8" /><path d="M50 50l6 10" /><path d="M46 14c0-6 12-6 12 1 0 4-6 5-6 10M52 31v.5" className="a" /></>,
  revision: <><Knee /><path d="M8 24C10 12 20 6 30 7M25 3l6 4-5 5M56 40c-2 12-12 18-22 17M39 61l-6-4 5-5" className="a" /></>,
  germ: <><circle cx="32" cy="32" r="13" /><path d="M32 19V8M32 45v11M19 32H8M45 32h11M23 23l-8-8M41 41l8 8M41 23l8-8M23 41l-8 8" /><circle cx="28" cy="29" r="3" className="a" /><circle cx="37" cy="36" r="2" className="a" /></>,
  loose: <><path d="M16 26v34h24V26" /><path d="M24 8a9 9 0 1 1 8 14l2 28-6 6-4-6 1-28z" /><path d="M20 30v22M36 30v22" className="a" strokeDasharray="3 4" /><path d="M46 20l8-4M46 30h10" className="a" /></>,
  stiffKnee: <><path d="M14 4l6 26c0 6 4 10 10 10h26M28 4l4 24c1 1 2 2 4 2h20" /><path d="M10 44a22 22 0 0 0 26 14" className="a" /><path d="M30 52l7 6-9 3" className="a" /></>,
  groinHip: <><path d="M12 12c4-8 26-8 32 2" /><circle cx="28" cy="24" r="10" className="a" /><path d="M34 30l8 8c2 6 2 14 2 22M26 34c0 8 4 18 6 26M35 35l1 22" /><path d="M16 36l-6 6M18 44l-3 8" className="a" /></>,
  fracture: <><path d="M22 4c0 10 2 16 4 22M38 4c0 10-2 14-3 20M28 40c-2 8-4 12-4 20M40 38c0 8 0 14 2 22" /><path d="M22 30l7-4 3 5 6-7M24 40l6-4 4 6 8-6" className="a" /></>,
  syringe: <><path d="M40 10l14 14M47 17l-6 6M22 28l14 14 11-11-14-14z" /><path d="M26 32l-10 10M16 42l-8 14 14-8" className="a" /><path d="M29 25l4 4M34 20l4 4" /></>,
  bowLeg: <><path d="M20 8c-6 14-6 34 0 48M44 8c6 14 6 34 0 48" /><path d="M32 10v44" strokeDasharray="3 4" className="a" /><path d="M16 32h8M40 32h8" className="a" /></>,
  scale: <><rect x="10" y="12" width="44" height="44" rx="8" /><path d="M20 26a12 12 0 0 1 24 0" /><path d="M32 26l6-8" className="a" /><circle cx="32" cy="26" r="2.5" className="a" /><path d="M18 44h28" /></>,
  stairs: <><path d="M8 52h12V40h12V28h12V16h12" /><path d="M12 30l24-20M28 10h8v8" className="a" /></>,
  brace: <><Knee x={-8} /><path d="M10 24h26M10 38h26" className="a" /><path d="M46 18c4 0 4 4 4 4v34M46 18c-3 0-4 2-4 4" className="a" /></>,
  tkr: <><Knee /><path d="M18 24c4 3 10 4 14 4s10-1 14-4M18 40c6-2 22-2 28 0" className="a" strokeWidth="3.5" /></>,
  anaesthesia: <><path d="M32 6v52" /><path d="M24 14h16M23 24h18M24 34h16M25 44h14" /><circle cx="32" cy="34" r="14" className="a" strokeDasharray="4 4" /></>,
  implant: <><Knee x={-10} /><circle cx="46" cy="44" r="12" className="a" /><path d="M46 38v6l4 3" className="a" /></>,
  circulation: <><path d="M22 8c-2 16-2 32 2 48M36 8c2 16 2 32-2 48" /><path d="M29 14v36" className="a" /><path d="M24 26l5-6 5 6M24 42l5-6 5 6" className="a" /></>,
  painRelief: <><path d="M32 8l18 8v14c0 12-8 20-18 24C22 50 14 42 14 30V16z" /><path d="M32 22v16M24 30h16" className="a" /></>,
  heartCheck: <><path d="M32 52S10 39 10 23a12 12 0 0 1 22-6 12 12 0 0 1 22 6c0 16-22 29-22 29z" /><path d="M16 30h8l4-8 6 14 4-6h10" className="a" /></>,
};

const BLOBS = [
  "M14 20c6-12 24-16 36-8s12 26 2 34-30 10-38 0-6-16 0-26z",
  "M10 30c-2-14 14-22 28-20s20 14 16 26-20 16-30 12S12 40 10 30z",
  "M18 12c12-6 30 0 34 12s-2 26-16 30-28-4-30-16 0-22 12-26z",
  "M12 26c2-12 16-18 28-14s18 18 12 30-24 12-32 6-10-12-8-22z",
];
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export default function HIcon({ name, size = 56, blob = true, title }: { name: string; size?: number; blob?: boolean; title?: string }) {
  const art = I[name] ?? I.ask;
  const h = hash(name);
  return (
    <svg className="hi" viewBox="0 0 64 64" width={size} height={size} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {blob && <path className="hi-blob" d={BLOBS[h % BLOBS.length]} transform={`rotate(${(h % 40) - 20} 32 32) translate(${(h % 5) - 2} ${(h % 4) - 1})`} />}
      <g className="hi-ink" filter={`url(#hi-r${h % 3})`}>{art}</g>
      <g className="hi-ink hi-ghost" transform="translate(.7 -.5)">{art}</g>
    </svg>
  );
}
