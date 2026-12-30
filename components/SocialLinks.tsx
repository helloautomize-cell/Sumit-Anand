import { site } from "@/lib/site";

const path: Record<string, React.ReactNode> = {
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".9" className="f" /></>,
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10.2 9.2v5.6l4.8-2.8z" className="f" /></>,
  facebook: <><circle cx="12" cy="12" r="9" /><path d="M15.6 7.4h-1.2c-1.4 0-2.2.8-2.2 2.2V21M9.6 12.6h5.2" /></>,
};
export function SocialIcon({ id }: { id: string }) {
  return <svg viewBox="0 0 24 24" className="soc-i" aria-hidden="true">{path[id]}</svg>;
}

/** Row of round icons (footer, contact, doctor panel) */
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`soc ${className}`} aria-label="Dr. Sumit Anand on social media">
      {site.social.map((s) => (
        <li key={s.id}><a href={s.href} target="_blank" rel="me noopener" aria-label={`${s.name}, ${s.handle}`} title={s.name}><SocialIcon id={s.id} /></a></li>
      ))}
    </ul>
  );
}
