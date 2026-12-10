"use client";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useRef, useState } from "react";
import { img } from "@/lib/site";

export type Slide = { src: string; place: string; caption: string; w: number; h: number };

export default function Carousel({ slides }: { slides: Slide[] }) {
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start", duration: 12, skipSnaps: true }, reduce ? [] : [Autoplay({ delay: 1200, stopOnInteraction: false, stopOnMouseEnter: false })]);
  const [sel, setSel] = useState(0);
  const [playing, setPlaying] = useState(true);
  const playIntent = useRef(true);
  useEffect(() => { if (reduce) setPlaying(false); }, [reduce]);
  useEffect(() => {
    if (!api) return;
    const on = () => setSel(api.selectedScrollSnap());
    api.on("select", on);
    on();
    return () => {
      api.off("select", on);
    };
  }, [api]);
  const setPlayIntent = (value: boolean) => {
    playIntent.current = value;
    setPlaying(value);
  };
  const pauseForManualNav = () => {
    const ap = api?.plugins()?.autoplay;
    setPlayIntent(false);
    if (ap?.isPlaying()) ap.stop();
  };
  const pauseOnHover = () => {
    api?.plugins()?.autoplay?.stop();
  };
  const resumeAfterHover = () => {
    if (playIntent.current) api?.plugins()?.autoplay?.play();
  };
  const prev = () => { pauseForManualNav(); api?.scrollPrev(); };
  const next = () => { pauseForManualNav(); api?.scrollNext(); };
  const keyNav = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
  };

  const toggle = useCallback(() => {
    const ap = api?.plugins()?.autoplay;
    if (!ap) return;
    if (playIntent.current) { ap.stop(); setPlayIntent(false); } else { ap.play(); setPlayIntent(true); }
  }, [api]);
  return (
    <div className="carousel" onKeyDown={keyNav} onMouseEnter={pauseOnHover} onMouseLeave={resumeAfterHover}>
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
            <button type="button" key={i} aria-label={`Go to slide ${i + 1}`} aria-current={sel === i} onClick={() => { pauseForManualNav(); api?.scrollTo(i); }} />
          ))}
        </div>
        <div className="arrows">
          <button type="button" onClick={toggle} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="round">
            {playing ? <svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></svg> : <svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z" /></svg>}
          </button>
          <button type="button" onClick={prev} aria-label="Previous slide" className="round"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button>
          <button type="button" onClick={next} aria-label="Next slide" className="round"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button>
        </div>
      </div>
    </div>
  );
}
