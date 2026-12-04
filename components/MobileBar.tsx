"use client";

import { useEffect, useRef } from "react";
import { askWa, bookWa, site } from "@/lib/site";

export default function MobileBar() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    const target = document.querySelector("main .cta-row") || document.querySelector("main .btn")?.parentElement || document.querySelector("main .an-btn")?.parentElement;
    if (!target) {
      bar.classList.remove("mbar-hide");
      return;
    }

    const cta = target;
    const mobileBar = bar;
    function update() {
      const rect = cta.getBoundingClientRect();
      mobileBar.classList.toggle("mbar-hide", rect.bottom >= 0);
    }

    const observer = new IntersectionObserver(update, { threshold: 0 });
    observer.observe(cta);
    update();
    return () => observer.disconnect();
  }, []);

  return (
    <nav ref={ref} className="mbar mbar-hide" aria-label="Quick actions">
      <a href={bookWa} target="_blank" rel="noopener" className="mb-book">Book</a>
      <a href={`tel:${site.phoneTel}`}>Call</a>
      <a href={askWa("an appointment")} target="_blank" rel="noopener">WhatsApp</a>
    </nav>
  );
}
