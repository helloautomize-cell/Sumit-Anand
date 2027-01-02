"use client";
import { useState } from "react";
import { site, wa } from "@/lib/site";

const Q = [
  { k: "who", t: "Who is it for?", o: ["Me", "My parent", "My child", "Someone else"] },
  { k: "what", t: "What is the problem?", o: ["Knee pain", "Hip pain", "Sports injury", "Pain after a joint replacement", "A second opinion", "Something else"] },
  { k: "long", t: "How long has it been?", o: ["Under 2 weeks", "2 weeks to 3 months", "Over 3 months", "Years"] },
  { k: "rep", t: "Which reports do you have?", o: ["X-ray", "MRI", "Blood tests", "None yet"] },
  { k: "when", t: "When suits you?", o: ["Weekday", "Saturday", "Sunday morning", "Any day"] },
] as const;
type K = (typeof Q)[number]["k"];

/* Builds a clear first WhatsApp message from a few taps */
export function MsgBuilder() {
  const [a, setA] = useState<Record<K, string[]>>({ who: ["Me"], what: [], long: [], rep: [], when: [] });
  const multi = (k: K) => k === "rep";
  const pick = (k: K, v: string) =>
    setA((s) => ({ ...s, [k]: multi(k) ? (s[k].includes(v) ? s[k].filter((x) => x !== v) : [...s[k].filter((x) => x !== "None yet" && v !== "None yet"), v]) : [v] }));
  const who = a.who[0] ?? "Me";
  const forWho = who === "Me" ? "for myself" : who === "Someone else" ? "for someone I know" : `for ${who.toLowerCase()}`;
  const lines = [
    `Hello Dr. Sumit Anand, I would like to book a consultation ${forWho}.`,
    a.what[0] && `Problem: ${a.what[0]}`,
    a.long[0] && `Since: ${a.long[0].toLowerCase()}`,
    a.rep.length ? `Reports: ${a.rep.join(", ")}` : "",
    a.when[0] && `Preferred day: ${a.when[0]}`,
  ].filter(Boolean) as string[];
  const text = `${lines.join("\n")}\n\nSent from ${site.domain}`;
  const done = Q.filter((q) => a[q.k].length).length;
  return (
    <div className="mb">
      <div className="mb-qs">
        {Q.map((q, i) => (
          <fieldset key={q.k} className={a[q.k].length ? "on" : ""}>
            <legend><span>{i + 1}</span>{q.t}{multi(q.k) && <small> (pick any)</small>}</legend>
            <div className="mb-opts">
              {q.o.map((o) => (
                <button type="button" key={o} aria-pressed={a[q.k].includes(o)} onClick={() => pick(q.k, o)}>{o}</button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mb-phone">
        <div className="mb-bar"><span className="mb-av">SA</span><div><b>{site.name}</b><small>Clinic WhatsApp · {site.phoneDisplay}</small></div></div>
        <div className="mb-chat">
          <p className="mb-sys">Your message preview</p>
          <div className="mb-bub" aria-live="polite">{lines.map((l) => <p key={l}>{l}</p>)}</div>
          <p className="mb-tip">Attach photos of your X-ray or MRI after the message opens.</p>
        </div>
        <div className="mb-send">
          <div className="mb-prog" aria-hidden="true"><i style={{ width: `${(done / Q.length) * 100}%` }} /></div>
          <p className="mb-consent">By sending this, you agree that the clinic team may use these details to reply to you. Read our <a href="/privacy/">privacy policy</a>.</p>
          <a className="btn btn-primary btn-split" href={wa(text)} target="_blank" rel="noopener">Send on WhatsApp <span className="ico" aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>
  );
}
