// *word* -> italic accent, **word** -> bold
export const acc = (s: string) => s.split("*").map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p));
export const bold = (s: string) => s.split("**").map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p));
