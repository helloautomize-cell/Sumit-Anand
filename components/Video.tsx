"use client";
import { useEffect, useId, useRef, useState } from "react";
import { img } from "@/lib/site";
import { poster, watchUrl, type Video } from "@/lib/videos";

/* Click-to-play video. The page only carries a local poster; the YouTube player is added when a visitor presses play.
   Starting one video stops any other on the page. */
const EVT = "video:play";

export const embedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;

export function PlayIcon() {
  return <span className="vp" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8.5 5.6v12.8c0 .8.9 1.3 1.6.8l9.6-6.4c.6-.4.6-1.2 0-1.6l-9.6-6.4c-.7-.5-1.6 0-1.6.8z" /></svg></span>;
}

export function Player({ v }: { v: Video }) {
  const f = useRef<HTMLIFrameElement>(null);
  useEffect(() => { f.current?.focus({ preventScroll: true }); }, [v.id]);
  return (
    <iframe ref={f} key={v.id} src={embedUrl(v.id)} title={v.t} loading="eager"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
  );
}

/** One "playing" slot per page */
export function useSolo() {
  const me = useId();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const stop = (e: Event) => { if ((e as CustomEvent<string>).detail !== me) setOn(false); };
    window.addEventListener(EVT, stop);
    return () => window.removeEventListener(EVT, stop);
  }, [me]);
  const play = () => { setOn(true); window.dispatchEvent(new CustomEvent(EVT, { detail: me })); };
  return { on, play, stop: () => setOn(false) };
}

export default function VideoCard({ v }: { v: Video }) {
  const { on, play } = useSolo();
  const inside = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img(poster(v))} alt="" width={v.kind === "reel" ? 540 : 960} height={v.kind === "reel" ? 960 : 540} loading="lazy" decoding="async" />
      <PlayIcon />
      <span className="vc-t">
        <b>{v.t}</b>
        <small>{[v.dur, v.lang, v.embed === false && "Opens on YouTube"].filter(Boolean).join(" · ") || "Reel"}</small>
      </span>
    </>
  );
  return (
    <div className={`vc vc-${v.kind} ${on ? "on" : ""}`}>
      {on ? <Player v={v} />
        : v.embed === false ? <a className="vc-b" href={watchUrl(v)} target="_blank" rel="noopener">{inside}</a>
        : <button type="button" className="vc-b" onClick={play} aria-label={`Play video: ${v.t}`}>{inside}</button>}
    </div>
  );
}
