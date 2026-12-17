"use client";
import { useEffect, useRef, useState } from "react";
import NavIcon from "@/components/NavIcons";
import { conditions, treatmentGroups, type NavItem } from "@/lib/nav";
import { askWa, bookWa, img, site } from "@/lib/site";

const plain = [
  { href: "/blog/", label: "Blog" },
  { href: "/answers/", label: "Answers" },
  { href: "/about/", label: "About" },
  { href: "/plan-your-visit/", label: "Plan your visit" },
  { href: "/contact/", label: "Contact" },
];
type Menu = "tx" | "cx" | null;

function Item({ it, i, onGo }: { it: NavItem; i: number; onGo: () => void }) {
  return (
    <li style={{ ["--k" as string]: i }}>
      <a href={it.href} className="mm-item" onClick={onGo}>
        <span className="mm-ico"><NavIcon name={it.icon} /></span>
        <span className="mm-txt"><b>{it.t}</b><small>{it.d}</small></span>
      </a>
    </li>
  );
}

const Chev = () => <svg className="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;

// Hover menus only for devices with a real pointer; touch devices use tap
const matchHover = () => () => typeof window !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [big, setBig] = useState(false);
  const [menu, setMenu] = useState<Menu>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hover = matchHover();
  const enter = (m: Menu) => { if (!hover()) return; clearTimeout(timer.current); timer.current = setTimeout(() => setMenu(m), 90); };
  const leave = () => { if (!hover()) return; clearTimeout(timer.current); timer.current = setTimeout(() => setMenu(null), 180); };
  const close = () => { setMenu(null); setOpen(false); };

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    const c = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest(".hdr")) setMenu(null); };
    addEventListener("keydown", k); addEventListener("click", c);
    return () => { removeEventListener("keydown", k); removeEventListener("click", c); };
  }, []);

  useEffect(() => {
    const bar = document.getElementById("progress");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        const h = document.documentElement.scrollHeight - innerHeight;
        if (bar) bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = big ? "112.5%" : "";
  }, [big]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      <div id="progress" aria-hidden="true" />
      <div className="utility">
        <div className="wrap utility-in">
          <p>
            Medical emergency? Call <a href="tel:108">108</a> or <a href="tel:112">112</a>
          </p>
          <p className="u-mid">{site.hoursText}</p>
          <p className="u-right">
            <a href="/international-patients/" className="u-intl">International patients</a>
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            <span className="textsize" role="group" aria-label="Text size">
              <button aria-pressed={!big} onClick={() => setBig(false)}>A</button>
              <button aria-pressed={big} onClick={() => setBig(true)} className="aplus">A+</button>
            </span>
          </p>
        </div>
      </div>
      <header className={`hdr ${scrolled ? "is-scrolled" : ""}`}>
        <div className="wrap hdr-in">
          <a href="/" className="logo" aria-label="Dr. Sumit Anand, home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img("logo-horizontal.png")} alt="Dr. Sumit Anand, Joint Replacement and Sports Injury Surgeon" width={587} height={146} />
          </a>
          <nav aria-label="Main" onMouseLeave={leave}>
            <ul>
              <li onMouseEnter={() => enter("tx")}>
                <button className="nav-dd" aria-expanded={menu === "tx"} aria-controls="mm-tx" onClick={() => setMenu(menu === "tx" ? null : "tx")}>Treatments <Chev /></button>
              </li>
              <li onMouseEnter={() => enter("cx")}>
                <button className="nav-dd" aria-expanded={menu === "cx"} aria-controls="mm-cx" onClick={() => setMenu(menu === "cx" ? null : "cx")}>Conditions <Chev /></button>
              </li>
              {plain.map((l) => (
                <li key={l.href} onMouseEnter={() => enter(null)}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
            <div id="mm-tx" className={`mm ${menu === "tx" ? "on" : ""}`} onMouseEnter={() => enter("tx")}>
              <div className="wrap mm-in mm-tx">
                {treatmentGroups.map((g, gi) => (
                  <div key={g.t} className="mm-col">
                    <a href={g.href} className="mm-head" onClick={close}><NavIcon name={g.icon} size={18} />{g.t}<span aria-hidden="true">→</span></a>
                    <ul>{g.items.map((it, i) => <Item key={it.href} it={it} i={gi * 4 + i} onGo={close} />)}</ul>
                  </div>
                ))}
                <aside className="mm-feat">
                  <p className="label on-dark">Not sure where to start?</p>
                  <p className="mm-feat-h">Start with <em>where</em> it hurts.</p>
                  <div className="mm-chips">{treatmentGroups.map((g) => <a key={g.href} href={g.href} onClick={close}><NavIcon name={g.icon} size={16} />{g.t}</a>)}</div>
                  <a className="mm-all" href="/treatments/" onClick={close}>See all treatments <span aria-hidden="true">→</span></a>
                  <a className="mm-wa" href={askWa("which treatment suits me")} target="_blank" rel="noopener">Ask Dr. Anand on WhatsApp</a>
                </aside>
              </div>
            </div>
            <div id="mm-cx" className={`mm ${menu === "cx" ? "on" : ""}`} onMouseEnter={() => enter("cx")}>
              <div className="wrap mm-in mm-cx">
                <aside className="mm-intro">
                  <p className="label accent">Conditions</p>
                  <p className="mm-feat-h">Understand <em>what</em> is going on.</p>
                  <p>Plain guides to the problems Dr. Anand treats most: symptoms, stages, causes and every option, from exercise to surgery.</p>
                </aside>
                <ul className="mm-grid">{conditions.map((it, i) => <Item key={it.href} it={it} i={i} onGo={close} />)}</ul>
              </div>
            </div>
          </nav>
          <a className="btn btn-primary btn-split hdr-book" href={bookWa} target="_blank" rel="noopener">
            Book a consultation <span className="ico" aria-hidden="true">→</span>
          </a>
          <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <span className="sr">Menu</span>
            <i /><i />
          </button>
        </div>
      </header>
      <div id="menu" className={`sheet ${open ? "open" : ""}`} hidden={!open}>
        <div className="sheet-scroll">
          <details className="sh-acc">
            <summary>Treatments <Chev /></summary>
            {treatmentGroups.map((g) => (
              <div key={g.t} className="sh-grp">
                <a href={g.href} className="mm-head" onClick={close}><NavIcon name={g.icon} size={18} />{g.t}<span aria-hidden="true">→</span></a>
                <ul>{g.items.map((it, i) => <Item key={it.href} it={it} i={i} onGo={close} />)}</ul>
              </div>
            ))}
            <a href="/treatments/" className="mm-all" onClick={close}>See all treatments <span aria-hidden="true">→</span></a>
          </details>
          <details className="sh-acc">
            <summary>Conditions <Chev /></summary>
            <ul>{conditions.map((it, i) => <Item key={it.href} it={it} i={i} onGo={close} />)}</ul>
          </details>
          <ul className="sh-plain">
            {[...plain, { href: "/international-patients/", label: "International patients" }].map((l) => <li key={l.href}><a href={l.href} onClick={close}>{l.label}</a></li>)}
          </ul>
        </div>
        <div className="sheet-foot">
          <a className="btn btn-primary" href={bookWa} target="_blank" rel="noopener">Book on WhatsApp</a>
          <a className="btn btn-ghost" href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
          <p>{site.hoursText}</p>
        </div>
      </div>
    </>
  );
}
