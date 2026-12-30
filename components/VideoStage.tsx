"use client";
import { useMemo, useRef, useState } from "react";
import VideoCard, { Player, PlayIcon, useSolo } from "@/components/Video";
import { SocialIcon } from "@/components/SocialLinks";
import { img, site } from "@/lib/site";
import { pick, poster, reels, stage, videos } from "@/lib/videos";

const tabs = [["all", "All"], ["before", "Before surgery"], ["after", "Recovery"], ["daily", "Daily life"]] as const;

export default function VideoStage() {
  const [tab, setTab] = useState<(typeof tabs)[number][0]>("all");
  const [cur, setCur] = useState(stage[0].id);
  const { on, play, stop } = useSolo();
  const rail = useRef<HTMLUListElement>(null);
  const list = useMemo(() => stage.filter((s) => tab === "all" || s.when === tab).map((s) => videos[s.id]), [tab]);
  const v = videos[cur];

  const choose = (id: string) => { if (id === cur && !on) return play(); setCur(id); play(); };
  const filter = (t: typeof tab) => {
    setTab(t);
    if (!on && t !== "all") setCur(stage.find((s) => s.when === t)!.id);
  };
  const slide = (d: number) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <>
      <div className="wrap">
        <div className="vst" data-reveal>
          <div className="vst-screen">
            {on ? <Player v={v} /> : (
              <button type="button" className="vst-poster" onClick={play} aria-label={`Play video: ${v.t}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={v.id} src={img(poster(v))} alt="" width={960} height={540} loading="lazy" />
                <PlayIcon />
                <span className="vst-q"><b key={v.id}>{v.t}</b><small>{[v.dur, v.lang].filter(Boolean).join(" · ")}</small></span>
              </button>
            )}
          </div>
          <div className="vst-side">
            <div className="vst-tabs" role="group" aria-label="Filter questions">
              {tabs.map(([k, t]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => filter(k)}>{t}</button>)}
            </div>
            <ol className="vst-list">
              {list.map((x) => (
                <li key={x.id}>
                  <button type="button" aria-current={x.id === cur} onClick={() => choose(x.id)}>
                    <i aria-hidden="true" />
                    <span>{x.t}</span>
                    <time>{x.dur}</time>
                  </button>
                </li>
              ))}
            </ol>
            <p className="vst-note">Videos load from YouTube only when you press play.{on && <> <button type="button" onClick={stop}>Close video</button></>}</p>
          </div>
        </div>
      </div>

      <div className="rl" data-reveal>
        <div className="wrap rl-head">
          <h3 className="h3">Quick answers, from his <em>reels</em>.</h3>
          <div className="arrows">
            <button type="button" className="round" aria-label="Previous reels" onClick={() => slide(-1)}><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button>
            <button type="button" className="round" aria-label="More reels" onClick={() => slide(1)}><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button>
          </div>
        </div>
        <ul className="rl-rail" ref={rail} tabIndex={0} aria-label="Reels">
          {pick(reels).map((r) => <li key={r.id}><VideoCard v={r} /></li>)}
          <li className="rl-more">
            <a href={site.social[0].href} target="_blank" rel="noopener">
              <SocialIcon id="instagram" />
              <b>More reels on Instagram</b>
              <span>{site.social[0].handle}</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="wrap">
        <ul className="vst-soc" data-reveal>
          {site.social.map((s) => (
            <li key={s.id}><a href={s.href} target="_blank" rel="me noopener"><SocialIcon id={s.id} /><span><b>{s.name}</b><small>{s.handle}</small></span><i aria-hidden="true">→</i></a></li>
          ))}
        </ul>
      </div>
    </>
  );
}
