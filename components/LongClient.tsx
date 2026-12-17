"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";

const rich = (s: string) =>
  s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) =>
    p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b> : p.startsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : p,
  );

export function LongTabs({ label, items }: { label: string; items: { t: string; sub?: string; body: string[]; points?: string[] }[] }) {
  const [i, setI] = useState(0);
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setI((i + 1) % items.length);
    if (e.key === "ArrowLeft") setI((i - 1 + items.length) % items.length);
  };
  return (
    <div className="lg-tabs">
      <div className="lg-tablist" role="tablist" aria-label={label} onKeyDown={key}>
        {items.map((x, j) => (
          <button key={x.t} role="tab" type="button" aria-selected={i === j} tabIndex={i === j ? 0 : -1} onClick={() => setI(j)}>
            <span className="n">{String(j + 1).padStart(2, "0")}</span>
            <span className="t">{x.t}{x.sub && <small>{x.sub}</small>}</span>
          </button>
        ))}
      </div>
      {items.map((x, j) => (
        <div className="lg-tabpanel" role="tabpanel" key={x.t} hidden={i !== j}>
          <h4>{x.t}</h4>
          {x.body.map((p, k) => <p key={k}>{rich(p)}</p>)}
          {x.points && <ul>{x.points.map((p) => <li key={p}><span className="ck"><Icon name="check" size={14} /></span><span>{rich(p)}</span></li>)}</ul>}
        </div>
      ))}
    </div>
  );
}

export function LongCarousel({ label, items }: { label: string; items: { k: string; t: string; d: string; icon: string }[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const go = (d: number) => {
    const el = ref.current; if (!el) return;
    const card = el.querySelector("li"); const w = card ? card.getBoundingClientRect().width + 16 : 320;
    el.scrollBy({ left: d * w, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const on = () => { const card = el.querySelector("li"); const w = card ? card.getBoundingClientRect().width + 16 : 320; setAt(Math.round(el.scrollLeft / w)); };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="lg-car" onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}>
      <div className="lg-car-top">
        <p className="lg-car-l">{label}</p>
        <div className="arrows">
          <button type="button" className="round" aria-label="Previous" onClick={() => go(-1)}><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button>
          <button type="button" className="round" aria-label="Next" onClick={() => go(1)}><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button>
        </div>
      </div>
      <ul className="lg-car-track" ref={ref} tabIndex={0} aria-label={label}>
        {items.map((x, j) => (
          <li key={x.t} className={j === at ? "on" : ""}>
            <span className="lg-car-ico"><Icon name={x.icon} size={26} /></span>
            <p className="lg-car-k">{x.k}</p>
            <h4>{x.t}</h4>
            <p>{rich(x.d)}</p>
          </li>
        ))}
      </ul>
      <div className="lg-car-dots" aria-hidden="true">{items.map((x, j) => <i key={x.t} className={j === at ? "on" : ""} />)}</div>
    </div>
  );
}

// Chapter bar under the header: current chapter, reading progress, and a menu of all chapters.
export function ChapterNav({ items }: { items: { id: string; nav: string }[] }) {
  const [on, setOn] = useState(items[0]?.id);
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setOn((e.target as HTMLElement).id); }), { rootMargin: "-30% 0px -65% 0px" });
    items.forEach((x) => { const el = document.getElementById(x.id); if (el) io.observe(el); });
    const first = document.getElementById(items[0]?.id ?? ""), last = document.getElementById(items[items.length - 1]?.id ?? "");
    let raf = 0;
    const sc = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!first || !last) return;
        const a = first.getBoundingClientRect().top + scrollY - 160, b = last.getBoundingClientRect().bottom + scrollY - innerHeight;
        const y = scrollY;
        setShow(y > a && y < b + innerHeight * .6);
        setP(Math.max(0, Math.min(1, (y - a) / Math.max(1, b - a))));
      });
    };
    addEventListener("scroll", sc, { passive: true }); sc();
    return () => { io.disconnect(); removeEventListener("scroll", sc); cancelAnimationFrame(raf); };
  }, [items]);
  useEffect(() => { if (!show) setOpen(false); }, [show]);
  const idx = Math.max(0, items.findIndex((x) => x.id === on));
  return (
    <nav className={`lg-nav ${show ? "on" : ""}`} aria-label="Chapters on this page">
      <div className="wrap lg-nav-in">
        <button type="button" className="lg-nav-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="lg-nav-n">{String(idx + 1).padStart(2, "0")}<i>/{String(items.length).padStart(2, "0")}</i></span>
          <span className="lg-nav-t">{items[idx]?.nav}</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
        <ol className="lg-nav-dots" aria-hidden="true">{items.map((x, i) => <li key={x.id} className={i < idx ? "past" : i === idx ? "now" : ""} />)}</ol>
        <span className="lg-nav-pct">{Math.round(p * 100)}%</span>
      </div>
      {open && (
        <div className="wrap lg-nav-menu">
          <ol>
            {items.map((x, i) => (
              <li key={x.id} className={x.id === on ? "on" : ""}>
                <a href={`#${x.id}`} onClick={() => setOpen(false)}><span>{String(i + 1).padStart(2, "0")}</span>{x.nav}</a>
              </li>
            ))}
          </ol>
        </div>
      )}
      <i className="lg-nav-line" style={{ transform: `scaleX(${p})` }} />
    </nav>
  );
}
