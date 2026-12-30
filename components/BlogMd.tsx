import type { ReactNode } from "react";
/* Inline Markdown for blog text: [text](href), **bold** and [^key,key] source markers.
   `cite` maps a source key to its number in the page's source list. Without it, markers are left out.
   Safe in server and client components. */
export type Cite = Record<string, number>;

export function CiteMark({ keys, cite }: { keys: string[]; cite: Cite }) {
  const ns = keys.map((k) => cite[k]).filter(Boolean);
  if (!ns.length) return null;
  return (
    <sup className="cite">
      {ns.map((n) => <a key={n} href={`#src-${n}`} aria-label={`Source ${n}`}>{n}</a>)}
    </sup>
  );
}

export function Md({ s, cite }: { s: string; cite?: Cite }) {
  const out: ReactNode[] = [];
  const re = /\[\^([\w,]+)\]|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1]) { if (cite) out.push(<CiteMark key={k++} keys={m[1].split(",")} cite={cite} />); }
    else if (m[2]) {
      const ext = m[3].startsWith("http");
      out.push(<a key={k++} href={m[3]} className="an-link" {...(ext ? { target: "_blank", rel: "noopener" } : {})}>{m[2]}</a>);
    }
    else out.push(<strong key={k++}>{m[4]}</strong>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
}
export const plainMd = (s: string) => s.replace(/\[\^[\w,]+\]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
