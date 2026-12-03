import Icon from "@/components/Icon";
import { phImage, phId } from "@/lib/images";
import { img } from "@/lib/site";

/* Image slot: shows the real image once one is mapped (lib/images.ts), otherwise a labelled placeholder. */
export default function Ph({ label, className = "", tone = "light" }: { label: string; className?: string; tone?: "light" | "dark" }) {
  const m = phImage(label);
  if (m)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={img(m.src)} alt={m.alt} className={`imgph is-img ${className}`} loading="lazy" width={1200} height={900} />;
  return (
    <div className={`imgph imgph-${tone} ${className}`} role="img" aria-label={`Photo to come: ${label}`} data-ph={phId(label)}>
      <span className="imgph-grid" aria-hidden="true" />
      <span className="imgph-tag"><Icon name="camera" size={16} /> Photo to come</span>
      <span className="imgph-label">{label}</span>
    </div>
  );
}
