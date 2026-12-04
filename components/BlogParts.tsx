"use client";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import type { BBlock } from "@/lib/blog";
import { Md } from "@/components/BlogMd";

type Timeline = Extract<BBlock, { t: "timeline" }>;
type Rooms = Extract<BBlock, { t: "rooms" }>;

/* Sticky chapter bar: shows the current chapter and reading progress under the header. */
export function ChapterBar({ items }: { items: { id: string; t: string }[] }) {
  const [active, setActive] = useState("");
  const [pct, setPct] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const body = document.querySelector<HTMLElement>(".bp-body");
    const onScroll = () => {
      if (!body) return;
      const r = body.getBoundingClientRect();
      setPct(Math.min(1, Math.max(0, -r.top / Math.max(r.height - innerHeight * 0.5, 1))));
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-25% 0px -65% 0px" });
    items.forEach((it) => { const el = document.getElementById(it.id); if (el) io.observe(el); });
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); };
  }, [items]);
  const cur = items.find((i) => i.id === active);
  return (
    <div className={`bp-bar ${pct > 0.005 ? "on" : ""}`}>
      <div className="wrap bp-bar-in">
        <button type="button" className="bp-bar-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="bp-bar-k">Chapter {cur ? items.indexOf(cur) + 1 : 1} of {items.length}</span>
          <span className="bp-bar-t">{cur?.t ?? items[0]?.t}</span>
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
        <span className="bp-bar-pct" aria-hidden="true">{Math.round(pct * 100)}%</span>
      </div>
      <i className="bp-bar-line" style={{ transform: `scaleX(${pct})` }} aria-hidden="true" />
      {open && (
        <nav className="bp-bar-menu wrap" aria-label="Chapters">
          <ol>
            {items.map((it) => (
              <li key={it.id} className={it.id === active ? "on" : ""}><a href={`#${it.id}`} onClick={() => setOpen(false)}>{it.t}</a></li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}

/* Six-week countdown: pick a week, tick tasks off. Ticks stay on this device only. */
export function WeekPlan({ b, store }: { b: Timeline; store: string }) {
  const [i, setI] = useState(0);
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(store) ?? "{}")); } catch {} }, [store]);
  const tick = (k: string) => setDone((d) => { const n = { ...d, [k]: !d[k] }; try { localStorage.setItem(store, JSON.stringify(n)); } catch {} return n; });
  const total = b.weeks.reduce((s, w) => s + w.items.length, 0);
  const n = Object.values(done).filter(Boolean).length;
  const w = b.weeks[i];
  return (
    <div className="bp-wk">
      <div className="bp-wk-head">
        <p className="label accent">{b.title}</p>
        <span className="bp-wk-count"><b>{n}</b> of {total} done</span>
      </div>
      <div className="bp-wk-rail" role="tablist" aria-label="Weeks before surgery">
        <i className="bp-wk-track" aria-hidden="true"><i style={{ width: `${(i / (b.weeks.length - 1)) * 100}%` }} /></i>
        {b.weeks.map((x, j) => {
          const allDone = x.items.every((_, k) => done[`${j}-${k}`]);
          return (
            <button key={x.w} role="tab" aria-selected={i === j} className={`bp-wk-dot ${j <= i ? "past" : ""} ${allDone ? "ok" : ""}`} onClick={() => setI(j)}>
              <span className="bp-wk-n">{x.w}</span>
              <span className="bp-wk-t">{x.t}</span>
            </button>
          );
        })}
        <span className="bp-wk-end" aria-hidden="true">Surgery</span>
      </div>
      <div className="bp-wk-panel" role="tabpanel" key={i}>
        <div className="bp-wk-big" aria-hidden="true">{w.w.replace("Week ", "")}</div>
        <div>
          <h3>{w.w}: {w.t}</h3>
          <ul>
            {w.items.map((it, k) => {
              const key = `${i}-${k}`;
              return (
                <li key={key}>
                  <label className={done[key] ? "done" : ""}>
                    <input type="checkbox" checked={!!done[key]} onChange={() => tick(key)} />
                    <span className="bp-box" aria-hidden="true" />
                    <span><Md s={it} /></span>
                  </label>
                </li>
              );
            })}
          </ul>
          <div className="bp-wk-nav">
            <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>Earlier week</button>
            <button type="button" disabled={i === b.weeks.length - 1} onClick={() => setI(i + 1)}>Next week</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Floor plan: tap a room to see what to change there. */
const PLAN: Record<string, { x: number; y: number; w: number; h: number }> = {
  bed: { x: 20, y: 20, w: 170, h: 130 },
  bath: { x: 190, y: 20, w: 90, h: 80 },
  stairs: { x: 280, y: 20, w: 100, h: 80 },
  living: { x: 190, y: 100, w: 190, h: 140 },
  kitchen: { x: 20, y: 150, w: 170, h: 90 },
  entry: { x: 380, y: 140, w: 100, h: 100 },
};
function RoomArt({ id }: { id: string }) {
  const r = PLAN[id];
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
  const art: Record<string, ReactNode> = {
    bed: <><rect x={cx - 34} y={cy - 26} width="68" height="48" rx="6" /><rect x={cx - 28} y={cy - 22} width="22" height="14" rx="4" /><circle cx={cx + 46} cy={cy - 30} r="6" className="a" /></>,
    bath: <><path d={`M${cx - 14} ${cy - 18}h28v14a14 12 0 0 1-28 0z`} /><path d={`M${cx + 22} ${cy - 24}v30`} className="a" /></>,
    stairs: <path d={`M${cx - 36} ${cy + 10}h14v-12h14v-12h14v-12h14v-12`} />,
    living: <><path d={`M${cx - 30} ${cy}v-22h60v22M${cx - 36} ${cy}h72v20H${cx - 36}z`} /><path d={`M${cx - 28} ${cy + 20}v10M${cx + 28} ${cy + 20}v10`} /></>,
    kitchen: <><rect x={cx - 40} y={cy - 16} width="80" height="30" rx="3" /><circle cx={cx - 20} cy={cy - 1} r="6" /><circle cx={cx + 2} cy={cy - 1} r="6" /></>,
    entry: <><path d={`M${cx - 16} ${cy + 28}v-50h32v50`} /><circle cx={cx + 8} cy={cy + 4} r="2" className="a" /></>,
  };
  return <g className="bp-rm-art">{art[id]}</g>;
}
export function RoomPlanner({ b }: { b: Rooms }) {
  const [sel, setSel] = useState(b.rooms[0].id);
  const [seen, setSeen] = useState<Record<string, boolean>>({ [b.rooms[0].id]: true });
  const room = b.rooms.find((r) => r.id === sel)!;
  const pick = (id: string) => { setSel(id as typeof sel); setSeen((s) => ({ ...s, [id]: true })); };
  return (
    <div className="bp-rm">
      <div className="bp-rm-plan">
        <p className="label accent">{b.title}</p>
        <svg viewBox="0 0 480 260" role="group" aria-label="Floor plan. Choose a room.">
          <defs>
            <filter id="bp-rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="2.2" /></filter>
          </defs>
          {b.rooms.map((r) => {
            const p = PLAN[r.id];
            return (
              <g key={r.id} className={`bp-rm-room ${sel === r.id ? "on" : ""} ${seen[r.id] ? "seen" : ""}`} tabIndex={0} role="button" aria-pressed={sel === r.id} aria-label={r.t}
                onClick={() => pick(r.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(r.id); } }}>
                <rect x={p.x} y={p.y} width={p.w} height={p.h} className="bp-rm-fill" />
                <g filter="url(#bp-rough)"><rect x={p.x} y={p.y} width={p.w} height={p.h} className="bp-rm-wall" /><RoomArt id={r.id} /></g>
                <text x={p.x + 10} y={p.y + p.h - 10}>{r.t.split(" and ")[0]}</text>
              </g>
            );
          })}
        </svg>
        <p className="bp-rm-hint">{Object.keys(seen).length} of {b.rooms.length} rooms checked</p>
      </div>
      <div className="bp-rm-list" aria-live="polite" key={sel}>
        <h3>{room.t}</h3>
        <ul>{room.items.map((x, j) => <li key={j} style={{ ["--k" as string]: j }}><Md s={x} /></li>)}</ul>
        <div className="bp-rm-chips">
          {b.rooms.map((r) => <button key={r.id} type="button" aria-pressed={sel === r.id} onClick={() => pick(r.id)}>{r.t}</button>)}
        </div>
      </div>
    </div>
  );
}

/* Share row: WhatsApp share, copy link, print. */
export function Share({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState(path);
  useEffect(() => { setUrl(location.origin + path); }, [path]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };
  return (
    <div className="bp-share">
      <a href={`https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`} target="_blank" rel="noopener">Share on WhatsApp</a>
      <button type="button" onClick={copy}>{copied ? "Link copied" : "Copy link"}</button>
      <button type="button" onClick={() => print()}>Print checklist</button>
    </div>
  );
}
