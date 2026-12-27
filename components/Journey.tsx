"use client";
import { useEffect, useRef, useState } from "react";
import RecoveryArt from "@/components/RecoveryArt";

type Pose = "sit" | "bed" | "walker" | "stick" | "walk";
type Stage = { day: string; num: number; unit: string; title: string; pose: Pose; place: string; can: string; focus: string; knee: string; hip: string };

const stages: Stage[] = [
  { day: "Before", num: 14, unit: "days before", title: "Counselling and fitness check", pose: "sit", place: "Clinic", can: "Ask every question. Learn the exercises early.", focus: "Blood tests, ECG and a physician check", knee: "He explains what will be replaced in the knee and why, on your own X-rays.", hip: "He explains the implant chosen for your hip and how leg length is planned." },
  { day: "Day 0", num: 0, unit: "surgery day", title: "Surgery", pose: "bed", place: "Hospital", can: "Rest. A nerve block keeps pain low.", focus: "Spinal anaesthesia, then recovery", knee: "About 1.5 to 2 hours. A muscle-sparing approach where the knee allows.", hip: "About 1 to 1.5 hours. The new ball, liner and cup are sized to your anatomy." },
  { day: "Day 1", num: 1, unit: "after surgery", title: "Walking and first stairs", pose: "walker", place: "Hospital", can: "Walk with a walker within hours to a day. Stairs from about day 2.", focus: "Ankle pumps, thigh tightening, bending", knee: "You start bending the knee with the physiotherapist.", hip: "You learn how to sit, lie and get out of bed safely." },
  { day: "Day 3 to 4", num: 3, unit: "after surgery", title: "Going home", pose: "walker", place: "Home", can: "Walk with a walker, manage a few stairs.", focus: "Exercise sheet, medicines, review date", knee: "Some swelling and stiffness at home is normal.", hip: "Follow the hip precautions you were taught." },
  { day: "Day 15", num: 15, unit: "after surgery", title: "Review visit", pose: "stick", place: "Clinic", can: "Many patients move from a walker to a stick.", focus: "Stitches out, exercises moved on", knee: "He checks how far the knee bends and straightens.", hip: "He checks your walking and hip strength." },
  { day: "6 weeks", num: 6, unit: "weeks after", title: "Walking on your own", pose: "walk", place: "Out and about", can: "Most people walk without support. Driving after advice.", focus: "Strength and stamina", knee: "Swelling keeps settling for some months.", hip: "Strength keeps improving week by week." },
  { day: "3 months", num: 3, unit: "months after", title: "Back to daily life", pose: "walk", place: "Your routine", can: "Daily activities, light work and travel.", focus: "Keep up the exercises", knee: "The knee keeps improving for up to a year.", hip: "Stamina keeps improving for up to a year." },
];

export default function Journey() {
  const [i, setI] = useState(0);
  const [kind, setKind] = useState<"knee" | "hip">("knee");
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const userPaused = useRef(false);
  const s = stages[i];

  const pauseByUser = () => {
    userPaused.current = true;
    setPlaying(false);
  };
  const togglePlay = () => {
    if (playing) {
      pauseByUser();
      return;
    }
    userPaused.current = false;
    if (i >= stages.length - 1) setI(0);
    setPlaying(true);
  };

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!userPaused.current) setPlaying(true);
      } else {
        setPlaying(false);
      }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => setI((v) => { if (v >= stages.length - 1) { setPlaying(false); return v; } return v + 1; }), 2200);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [playing]);

  const pct = (i / (stages.length - 1)) * 100;

  return (
    <div className="wrap rj" ref={root}>
      <div className="rj-head" data-reveal>
        <div>
          <p className="label">Knee and hip replacement · what to expect</p>
          <h2 className="h2">From first visit to your <em>first</em> walk.</h2>
        </div>
        <div className="rj-ctrl">
          <div className="seg" role="group" aria-label="Type of surgery">
            <button aria-pressed={kind === "knee"} onClick={() => setKind("knee")}>Knee</button>
            <button aria-pressed={kind === "hip"} onClick={() => setKind("hip")}>Hip</button>
          </div>
          <button className="round play" onClick={togglePlay} aria-label={playing ? "Pause the journey" : "Play the journey"}>
            {playing ? <svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></svg> : <svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z" /></svg>}
          </button>
        </div>
      </div>

      <div className="rj-board">
        <div className="rj-scene">
          <div className="rj-art" key={`a${i}${kind}`}><RecoveryArt stage={i} kind={kind} /></div>
          <div className="rj-place" key={s.place}>{s.place}</div>
        </div>

        <div className="rj-info" key={`i${i}${kind}`}>
          <p className="rj-big"><span className="big">{s.num}</span><span className="unit">{s.unit}</span></p>
          {s.day.includes(" to ") && <p className="label accent">{s.day}</p>}
          <h3 className="h3">{s.title}</h3>
          <p className="rj-lead">{kind === "knee" ? s.knee : s.hip}</p>
          <dl>
            <div><dt>You can</dt><dd>{s.can}</dd></div>
            <div><dt>Focus</dt><dd>{s.focus}</dd></div>
          </dl>
        </div>
      </div>

      <div className="rj-track">
        <div className="rj-rail"><span style={{ width: `${pct}%` }} /></div>
        <input
          type="range" min={0} max={stages.length - 1} step={1} value={i}
          onChange={(e) => { pauseByUser(); setI(Number(e.target.value)); }}
          aria-label="Recovery stage" aria-valuetext={`${s.day}: ${s.title}`}
        />
        <ol className="rj-stops">
          {stages.map((st, k) => (
            <li key={st.day} style={{ left: `${(k / (stages.length - 1)) * 100}%` }}>
              <button className={k <= i ? "past" : ""} aria-current={k === i} aria-label={`${st.day}: ${st.title}`} onClick={() => { pauseByUser(); setI(k); }}>
                <span className="dot" />
                <span className="lbl">{st.day}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className="fine rj-note">Typical timings for a healthy adult. Your own plan depends on your age, health and the findings at surgery, and is made with you.</p>

      <div className="sr">
        {stages.map((st) => <p key={st.day}>{st.day}: {st.title}. {st.knee} {st.can}</p>)}
      </div>
    </div>
  );
}
