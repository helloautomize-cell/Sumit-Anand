"use client";
import { useEffect, useState } from "react";
import { site, wa } from "@/lib/site";
import { track } from "@/lib/track";

const email = `${site.emailUser}@${site.emailDomain}`;

// Clinic hours (Mon to Sat, 10 am to 8 pm India time) shown in the visitor's own time zone.
function useLocalHours() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (!tz || tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return;
      const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date()); // YYYY-MM-DD
      const at = (h: number) => new Date(`${day}T${String(h).padStart(2, "0")}:00:00+05:30`);
      const f = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz });
      const zone = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "short" }).formatToParts(at(10)).find((p) => p.type === "timeZoneName")?.value ?? "";
      setT(`${f.format(at(10)).toLowerCase()} to ${f.format(at(20)).toLowerCase()} your time${zone ? ` (${zone})` : ""}`);
    } catch { /* keep India time only */ }
  }, []);
  return t;
}

export default function IntlEnquiry() {
  const [f, setF] = useState({ name: "", country: "", mail: "", phone: "", joint: "Knee", note: "" });
  const [err, setErr] = useState("");
  const local = useLocalHours();
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const body = () =>
    [
      "Hello Dr. Sumit Anand, I am writing as an international patient.",
      "",
      `Name: ${f.name}`,
      `Country: ${f.country}`,
      f.mail ? `Email: ${f.mail}` : null,
      f.phone ? `Phone or WhatsApp: ${f.phone}` : null,
      `Joint: ${f.joint}`,
      `About my pain: ${f.note}`,
      "",
      "I will attach my X-rays and reports.",
      "",
      `Sent from ${site.domain}`,
      "Page: International patients",
    ].filter((l) => l !== null).join("\n");

  const ok = () => {
    if (!f.name.trim() || !f.country.trim() || !f.note.trim()) { setErr("Please add your name, your country and a few words about your pain."); return false; }
    if (!navigator.onLine) { setErr("You seem to be offline. Your details are still here. Please try again when your internet is back."); return false; }
    setErr(""); track("form_submit", { form: "international_enquiry" }); return true;
  };
  const viaWa = (e: React.FormEvent) => { e.preventDefault(); if (ok()) window.open(wa(body()), "_blank", "noopener"); };
  const viaMail = () => {
    if (!ok()) return;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`International patient enquiry: ${f.joint}`)}&body=${encodeURIComponent(body())}`;
  };

  return (
    <div className="ixq">
      <form className="ixq-form" onSubmit={viaWa} noValidate>
        <div className="ixq-grid">
          <label><span>Your name</span><input value={f.name} onChange={set("name")} autoComplete="name" required /></label>
          <label><span>Country you live in</span><input value={f.country} onChange={set("country")} autoComplete="country-name" required /></label>
          <label><span>Email <small>optional</small></span><input type="email" value={f.mail} onChange={set("mail")} autoComplete="email" /></label>
          <label><span>Phone or WhatsApp <small>optional</small></span><input type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
          <label className="wide"><span>Which joint?</span>
            <select value={f.joint} onChange={set("joint")}>
              <option>Knee</option><option>Hip</option><option>Both knees</option><option>Both hips</option><option>Not sure yet</option>
            </select>
          </label>
          <label className="wide"><span>Tell us about your pain</span><textarea rows={4} value={f.note} onChange={set("note")} placeholder="Where it hurts, for how long, and how far you can walk" required /></label>
        </div>
        {err && <p className="ixq-err" role="alert">{err}</p>}
        <div className="ixq-acts">
          <button className="btn btn-primary" type="submit">Send on WhatsApp</button>
          <button className="btn btn-ghost" type="button" onClick={viaMail}>Send by email</button>
        </div>
        <p className="fine">By sending this, you agree that the clinic team may use these details to reply to you. Read our <a href="/privacy/">privacy policy</a>.</p>
        <p className="fine">This opens WhatsApp or your email app with your message filled in, so you can attach photos of your X-rays before you send. Nothing you type here is stored on this website.</p>
      </form>

      <aside className="ixq-side">
        <dl>
          <div><dt>WhatsApp</dt><dd><a href={wa(`Hello Dr. Sumit Anand, I am writing as an international patient.\n\nSent from ${site.domain}`)} target="_blank" rel="noopener">{site.phoneDisplay}</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>
          <div><dt>Clinic hours</dt><dd>Mon to Sat, 10 am to 8 pm India time{local && <><br /><span className="ixq-local">That is {local}</span></>}</dd></div>
          <div><dt>Hospital</dt><dd>{site.address.line1}, {site.address.line2}, {site.address.line3}</dd></div>
        </dl>
      </aside>
    </div>
  );
}
