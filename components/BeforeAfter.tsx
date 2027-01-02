"use client";
import { useState } from "react";
import { img, pic } from "@/lib/site";

// Drag-to-compare photo pair. A full-size transparent range input does the dragging, so it also works by keyboard and screen reader.
export default function BeforeAfter({ before, after, beforeAlt, afterAlt, w = 960, h = 1280 }: {
  before: string; after: string; beforeAlt: string; afterAlt: string; w?: number; h?: number;
}) {
  const [p, setP] = useState(50);
  return (
    <div className="ba" style={{ ["--p" as string]: `${p}%`, aspectRatio: `${w} / ${h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ba-after" src={img(after)} alt={afterAlt} width={w} height={h} loading="lazy" draggable={false} />
      <div className="ba-before">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...pic(before)} alt={beforeAlt} width={w} height={h} loading="lazy" draggable={false} />
      </div>
      <span className="ba-tag ba-t1">Before</span>
      <span className="ba-tag ba-t2">After</span>
      <span className="ba-handle" aria-hidden="true"><i /></span>
      <input className="ba-range" type="range" min={0} max={100} value={p} onChange={(e) => setP(Number(e.target.value))} aria-label="Slide to compare before and after" />
    </div>
  );
}
