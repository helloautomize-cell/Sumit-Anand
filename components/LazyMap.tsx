"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

export default function LazyMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setLoad(true); io.disconnect(); } }, { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="map" ref={ref}>
      {load ? (
        <iframe
          title={`Map showing ${site.hospitalShort}, Sector 82, Gurugram`}
          src={site.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button className="map-ph" onClick={() => setLoad(true)}>
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="none" stroke="currentColor" strokeWidth="1.75"/><circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.75"/></svg>
          <strong>{site.hospital}</strong>
          <span>Map loads as you scroll. Get directions</span>
        </button>
      )}
      <noscript><a href={site.mapLink}>Open in Google Maps</a></noscript>
    </div>
  );
}
