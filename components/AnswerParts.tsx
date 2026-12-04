"use client";
import { useEffect, useMemo, useState } from "react";

/* Reading progress bar + table of contents scroll spy for an answer page. */
export function AnRail({ items }: { items: { id: string; t: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const art = document.querySelector<HTMLElement>(".an-body");
    const onScroll = () => {
      if (!art) return;
      const r = art.getBoundingClientRect();
      const total = r.height - innerHeight * 0.6;
      setPct(Math.min(1, Math.max(0, -r.top / Math.max(total, 1))));
    };
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    items.forEach((it) => { const el = document.getElementById(it.id); if (el) io.observe(el); });
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); };
  }, [items]);
  return (
    <>
      <div className="an-prog" aria-hidden="true"><i style={{ transform: `scaleX(${pct})` }} /></div>
      <nav className="an-toc" aria-label="On this page">
        <p className="label">On this page</p>
        <ol>
          {items.map((it) => (
            <li key={it.id} className={active === it.id ? "on" : ""}>
              <a href={`#${it.id}`}>{it.t}</a>
            </li>
          ))}
        </ol>
        <div className="an-toc-bar" aria-hidden="true"><i style={{ height: `${pct * 100}%` }} /></div>
      </nav>
    </>
  );
}

/* Copy the short answer to the clipboard (handy for families sharing it on WhatsApp). */
export function CopyAnswer({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="an-btn ghost"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1800); }).catch(() => {});
      }}
    >
      {done ? "Copied" : "Copy this answer"}
    </button>
  );
}

/* Index page: search box and topic chips. All cards are server-rendered; this only hides the ones that do not match. */
export function AnFilter({ topics }: { topics: string[] }) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("All");
  const [shown, setShown] = useState<number | null>(null);
  const norm = useMemo(() => q.trim().toLowerCase(), [q]);
  useEffect(() => {
    let n = 0;
    document.querySelectorAll<HTMLElement>("[data-an-card]").forEach((el) => {
      const okT = topic === "All" || el.dataset.topic === topic;
      const okQ = !norm || (el.dataset.text ?? "").includes(norm);
      const ok = okT && okQ;
      el.hidden = !ok;
      if (ok) n++;
    });
    document.querySelectorAll<HTMLElement>("[data-an-group]").forEach((g) => {
      g.hidden = !g.querySelector("[data-an-card]:not([hidden])");
    });
    setShown(n);
  }, [norm, topic]);
  return (
    <div className="an-filter">
      <label className="an-search">
        <span className="sr">Search the answers</span>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        <input type="search" placeholder="Type a worry, like stairs, cost or cricket" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <div className="an-chips" role="group" aria-label="Filter by topic">
        {["All", ...topics].map((t) => (
          <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>
        ))}
      </div>
      <p className="an-count" aria-live="polite">{shown === null ? "" : shown === 0 ? "No answer matches yet. Ask Dr. Anand on WhatsApp below." : `${shown} answer${shown === 1 ? "" : "s"}`}</p>
    </div>
  );
}
