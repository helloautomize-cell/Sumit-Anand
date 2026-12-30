"use client";
import { useEffect } from "react";
// Adds .in and data-in to [data-reveal] once in view. Content is visible without JS (CSS only hides when html.js is set).
export default function Reveal() {
  useEffect(() => {
    // data-in survives when a component re-renders its own className
    const show = (e: Element) => { e.classList.add("in"); e.setAttribute("data-in", ""); };
    document.documentElement.classList.add("js");
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}
