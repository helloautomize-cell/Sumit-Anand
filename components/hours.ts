import { site } from "@/lib/site";
export function nowInKolkata() {
  const d = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(d);
  const wd = parts.find((p) => p.type === "weekday")!.value;
  const h = Number(parts.find((p) => p.type === "hour")!.value) % 24;
  const m = Number(parts.find((p) => p.type === "minute")!.value);
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
  return { day, min: h * 60 + m };
}
export function fmt(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  const hh = ((h + 11) % 12) + 1;
  return `${hh}${m ? ":" + String(m).padStart(2, "0") : ""} ${h >= 12 ? "pm" : "am"}`;
}
export function status() {
  const { day, min } = nowInKolkata();
  const t = site.hours[day];
  if (min >= t.open && min < t.close) return { open: true, text: `Open now, until ${fmt(t.close)}`, day };
  if (min < t.open) return { open: false, text: `Opens today at ${fmt(t.open)}`, day };
  const n = site.hours[(day + 1) % 7];
  return { open: false, text: `Closed now · Opens ${n.day === "Sun" ? "Sunday" : "tomorrow"} at ${fmt(n.open)}`, day };
}
