import { Fragment } from "react";
import type { Tx } from "@/lib/tx/types";
import Ph from "@/components/Ph";

/* Two options side by side: a picture at each end and the facts mirrored around a centre line. */

function Knee({ total }: { total: boolean }) {
  const id = total ? "duo-t" : "duo-p";
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={total ? "Knee with the whole joint resurfaced" : "Knee with one side resurfaced and the ligaments kept"}>
      <defs>
        <linearGradient id={`${id}-b`} x1="0" x2="1"><stop offset="0" stopColor="#CFC4A6" /><stop offset=".45" stopColor="#F6F0DE" /><stop offset="1" stopColor="#B9AD8D" /></linearGradient>
        <linearGradient id={`${id}-m`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#8F979F" /></linearGradient>
      </defs>
      <path fill={`url(#${id}-b)`} d="M110 -40 V96 C108 146 62 152 58 194 C56 226 84 236 112 230 C130 226 140 214 150 212 C160 214 170 226 188 230 C216 236 244 226 242 194 C238 152 192 146 190 96 V-40 Z" />
      <path fill={`url(#${id}-b)`} d="M62 270 C62 260 238 260 238 270 C240 294 230 308 214 322 C200 336 194 352 192 440 H108 C106 352 100 336 86 322 C70 308 60 294 62 270 Z" />
      {total ? (
        <>
          <path fill={`url(#${id}-m)`} d="M54 192 C50 234 82 244 112 239 C132 235 142 221 150 220 C158 221 168 235 188 239 C218 244 250 234 246 192 L235 198 C232 216 212 222 190 220 C172 216 162 203 150 202 C138 203 128 216 110 220 C88 222 68 216 65 198 Z" />
          <rect x="60" y="243" width="180" height="14" rx="6" fill="#E7C121" />
          <path fill={`url(#${id}-m)`} d="M56 257 H244 V267 H164 L156 318 H144 L136 267 H56 Z" />
        </>
      ) : (
        <>
          <path d="M66 214 C76 230 100 234 128 222" fill="none" stroke="#DDE6E8" strokeWidth="7" strokeLinecap="round" />
          <path d="M70 262 C90 257 120 257 138 260" fill="none" stroke="#DDE6E8" strokeWidth="7" strokeLinecap="round" />
          <path d="M138 214 L158 262" stroke="#C9705E" strokeWidth="9" strokeLinecap="round" />
          <path fill={`url(#${id}-m)`} d="M168 224 C176 236 184 239 190 239 C220 244 250 232 246 190 L235 196 C234 216 212 222 192 221 C182 221 176 222 168 224 Z" />
          <rect x="172" y="243" width="70" height="14" rx="6" fill="#E7C121" />
          <path fill={`url(#${id}-m)`} d="M168 257 H244 V267 H214 L210 286 H202 L198 267 H168 Z" />
        </>
      )}
    </svg>
  );
}

export default function Versus({ d }: { d: NonNullable<Tx["vs"]> }) {
  const knee = d.art === "knee" || !d.pics;
  const side = (total: boolean) => (
    <figure className={`duo-pic ${total ? "duo-b" : "duo-a"} ${knee ? "duo-art" : ""}`} style={d.at && ({ "--at": d.at[total ? 1 : 0] } as React.CSSProperties)}>
      {knee ? <Knee total={total} /> : <Ph label={d.pics![total ? 1 : 0]} tone="dark" />}
      <figcaption>{(total ? d.b : d.a).split("/").map((x, i) => <Fragment key={x}>{i > 0 && <>/<wbr /></>}{x}</Fragment>)}</figcaption>
    </figure>
  );
  return (
    <div className="duo" data-reveal>
      {side(false)}
      <ul className="duo-rows">
        {d.rows.map((r) => (
          <li key={r.k}>
            <h3>{r.k}</h3>
            <p><span className="sr">{d.a}: </span>{r.a}</p>
            <p><span className="sr">{d.b}: </span>{r.b}</p>
          </li>
        ))}
      </ul>
      {side(true)}
    </div>
  );
}
