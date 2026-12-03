// Small line-and-fill spot illustrations for the services card (kit D8).
const Knee = ({ half = false }: { half?: boolean }) => (
  <g>
    <path className="sp-bone" d="M48 0 V40 C48 54 32 56 30 68 C28 80 38 86 50 84 C56 84 58 80 60 78 C62 80 64 84 70 84 C82 86 92 80 90 68 C88 56 72 54 72 40 V0" />
    <path className="sp-bone" d="M30 94 C30 90 90 90 90 94 L89 102 C86 110 74 114 72 122 V160 H48 V122 C46 114 34 110 31 102 Z" />
    <path className={half ? "sp-hot" : "sp-cart"} d="M31 72 C33 82 42 86 52 84" />
    <path className={half ? "sp-cart" : "sp-hot"} d="M68 84 C78 86 87 82 89 72" />
    {!half && <path className="sp-hot" d="M31 72 C33 82 42 86 52 84" />}
  </g>
);

export function ServiceSpot({ slug }: { slug: string }) {
  let inner: React.ReactNode;
  switch (slug) {
    case "partial-knee-replacement":
      inner = <Knee half />;
      break;
    case "navigation-knee-replacement":
      inner = (
        <g>
          <Knee />
          <circle className="sp-line" cx="60" cy="80" r="24" />
          <path className="sp-line" d="M60 46 V60 M60 100 V114 M26 80 H40 M80 80 H94" />
        </g>
      );
      break;
    case "total-hip-replacement":
    case "partial-hip-replacement":
      inner = (
        <g>
          <path className="sp-bone" d="M10 30 C30 10 80 16 92 40 C96 54 86 64 70 68 C52 72 40 84 34 100 H22 C18 74 8 50 10 30 Z" />
          <path className="sp-bone" d="M78 66 C92 62 104 70 104 82 C104 92 98 96 98 104 L104 160 H78 L82 110 C80 100 70 96 66 90 C60 80 66 70 78 66 Z" />
          <circle className={slug === "total-hip-replacement" ? "sp-hot-fill" : "sp-bone"} cx="78" cy="70" r="16" />
          {slug === "total-hip-replacement" && <path className="sp-hot" d="M58 60 A22 22 0 0 1 98 62" />}
          {slug === "partial-hip-replacement" && <path className="sp-hot" d="M86 88 L94 96" />}
        </g>
      );
      break;
    case "revision-joint-replacement":
      inner = (
        <g>
          <Knee />
          <path className="sp-line" d="M100 40 A40 40 0 0 1 104 100 M104 100 l-8 -2 M104 100 l2 -8" />
          <path className="sp-line" d="M20 120 A40 40 0 0 1 16 60 M16 60 l8 2 M16 60 l-2 8" />
        </g>
      );
      break;
    case "acl-reconstruction":
      inner = (
        <g>
          <Knee />
          <path className="sp-hot thick" d="M66 76 L54 96" />
        </g>
      );
      break;
    case "meniscus-repair":
      inner = (
        <g>
          <ellipse className="sp-bone" cx="60" cy="80" rx="50" ry="34" />
          <path className="sp-hot thick" d="M24 92 C16 70 36 54 54 60" />
          <path className="sp-cart thick" d="M96 92 C104 70 84 54 66 60" />
          <path className="sp-line" d="M30 66 l6 6 M36 60 l6 6" />
        </g>
      );
      break;
    case "arthroscopy":
      inner = (
        <g>
          <Knee />
          <path className="sp-line" d="M110 30 L72 74" />
          <circle className="sp-hot-fill" cx="72" cy="74" r="4" />
          <path className="sp-line" d="M10 40 L46 76" />
        </g>
      );
      break;
    case "sports-medicine":
      inner = (
        <g>
          <circle className="sp-hot-fill" cx="74" cy="22" r="10" />
          <path className="sp-line thick" d="M70 36 L56 72 L80 92 L74 126 M56 72 L30 104 L12 104 M66 46 L92 58 L104 46 M66 46 L44 52 L32 40" />
        </g>
      );
      break;
    default:
      inner = <Knee />;
  }
  return (
    <svg viewBox="0 0 120 160" className="spot" aria-hidden="true">
      {inner}
    </svg>
  );
}
