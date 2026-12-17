"use client";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";
import { img } from "@/lib/site";

// Patients sitting cross-legged after knee surgery. Photos shared with consent, faces cropped out.
const shots = [
  { src: "high-flex-cross-legged-1.webp", alt: "A patient sitting cross-legged on a clinic bed after knee replacement" },
  { src: "high-flex-cross-legged-2.webp", alt: "A patient sitting cross-legged after knee replacement, the surgical scar visible on the knee" },
  { src: "high-flex-cross-legged-3.webp", alt: "A patient sitting cross-legged with the operated knee fully bent" },
  { src: "high-flex-cross-legged-4.webp", alt: "A patient sitting cross-legged after knee replacement, hands resting on the knees" },
];

export default function FlexGallery() {
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [ref, api] = useEmblaCarousel({ loop: true, align: "center", duration: 22 }, reduce ? [] : [Autoplay({ delay: 3200, stopOnInteraction: true })]);
  const [sel, setSel] = useState(0);
  useEffect(() => {
    if (!api) return;
    const on = () => setSel(api.selectedScrollSnap());
    api.on("select", on); on();
    return () => { api.off("select", on); };
  }, [api]);
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); api?.scrollPrev(); }
    if (e.key === "ArrowRight") { e.preventDefault(); api?.scrollNext(); }
  };
  return (
    <div className="fg" onKeyDown={key}>
      <div className="fg-gauge" data-reveal aria-hidden="true">
        <svg viewBox="0 0 240 200">
          <path className="fg-track" d="M190 110 A60 60 0 0 1 75.6 135.4" />
          <path className="fg-fill" d="M190 110 A60 60 0 0 1 75.6 135.4" />
          <path className="fg-thigh" d="M24 110 L130 110" />
          <g className="fg-calf-g">
            <path className="fg-calf" d="M130 110 L226 110 L232 92" />
          </g>
          <circle cx="130" cy="110" r="10" className="fg-joint" />
        </svg>
        <p><b>Deep bend</b>High-flex implants are designed for the bend that sitting cross-legged needs.</p>
      </div>
      <div className="fg-car">
        <div className="fg-vp" ref={ref}>
          <ul className="fg-track-l">
            {shots.map((s, i) => (
              <li key={s.src} className={`fg-s ${i === sel ? "on" : ""}`} aria-roledescription="slide" aria-label={`${i + 1} of ${shots.length}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(s.src)} alt={s.alt} width={1280} height={630} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <div className="fg-ctrl">
          <p className="fine">Dr. Anand&apos;s patients after knee replacement. Shared with their consent, faces hidden. Results vary from person to person.</p>
          <div className="arrows">
            <button type="button" className="round" aria-label="Previous photo" onClick={() => api?.scrollPrev()}><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button>
            <button type="button" className="round" aria-label="Next photo" onClick={() => api?.scrollNext()}><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button>
          </div>
        </div>
      </div>
    </div>
  );
}
