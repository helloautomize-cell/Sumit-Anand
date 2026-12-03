"use client";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState } from "react";
import { img } from "@/lib/site";

export type Slide = { src: string; place: string; caption: string; w: number; h: number };

export default function Carousel({ slides }: { slides: Slide[] }) {
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start" }, reduce ? [] : [Autoplay({ delay: 4200, stopOnInteraction: false, stopOnMouseEnter: true })]);
  const [sel, setSel] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => { if (reduce) setPlaying(false); }, [reduce]);
  useEffect(() => {
    if (!api) return;
    const on = () => setSel(api.selectedScrollSnap());
    api.on("select", on);
    on();
  }, [api]);
  const toggle = useCallback(() => {
    const ap = api?.plugins()?.autoplay;
    if (!ap) return;
    if (ap.isPlaying()) { ap.stop(); setPlaying(false); } else { ap.play(); setPlaying(true); }
  }, [api]);
  return (
    <div className="carousel">
      <div className="embla" ref={ref}>
        <ul className="embla-c">
          {slides.map((s, i) => (
            <li className="embla-s" key={s.src} aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
              <figure>
                <div className="ph">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(s.src)} alt={s.caption} width={s.w} height={s.h} loading="lazy" />
                </div>
                <figcaption><span className="label">{s.place}</span>{s.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <div className="car-ctrl">
        <div className="dots">
          {slides.map((_, i) => (
            <button key={i} aria-label={`Go to slide ${i + 1}`} aria-current={sel === i} onClick={() => api?.scrollTo(i)} />
          ))}
        </div>
        <div className="arrows">
          <button onClick={toggle} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="round">
            {playing ? <svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></svg> : <svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z" /></svg>}
          </button>
          <button onClick={() => api?.scrollPrev()} aria-label="Previous slide" className="round"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button>
          <button onClick={() => api?.scrollNext()} aria-label="Next slide" className="round"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button>
        </div>
      </div>
    </div>
  );
}
