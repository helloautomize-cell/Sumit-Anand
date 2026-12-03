"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { status } from "./hours";

export default function StatusChip({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [s, setS] = useState<null | { open: boolean; text: string }>(null);
  useEffect(() => {
    const tick = () => setS(status());
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className={`chip-status ${tone}`} aria-live="polite">
      <span className={`dot ${s ? (s.open ? "open" : "closed") : ""}`} aria-hidden="true" />
      <span>{s ? s.text : "Hours"}</span>
      <span className="sep" aria-hidden="true">·</span>
      <span className="muted">{site.hoursText}</span>
    </p>
  );
}
