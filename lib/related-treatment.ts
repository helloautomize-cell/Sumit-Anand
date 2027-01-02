// Picks the treatment page that matches an article or answer, from its slug. New articles get a link on publish.
const T = {
  tkr: { href: "/treatments/total-knee-replacement/", t: "Total knee replacement in Gurugram" },
  thr: { href: "/treatments/total-hip-replacement/", t: "Total hip replacement in Gurugram" },
  rkr: { href: "/treatments/revision-knee-replacement/", t: "Revision knee replacement" },
  rhr: { href: "/treatments/revision-hip-replacement/", t: "Revision hip replacement" },
  acl: { href: "/treatments/acl-reconstruction/", t: "ACL reconstruction surgery" },
  men: { href: "/treatments/meniscus-repair/", t: "Meniscus repair surgery" },
  scope: { href: "/treatments/arthroscopy/", t: "Knee arthroscopy (keyhole surgery)" },
  sport: { href: "/treatments/sports-medicine/", t: "Sports injury treatment" },
  knee: { href: "/knee/", t: "Knee pain treatment in Gurugram" },
  hip: { href: "/hip/", t: "Hip pain treatment in Gurugram" },
  all: { href: "/treatments/", t: "Knee, hip and sports injury treatments" },
};

const rules: [RegExp, keyof typeof T][] = [
  [/after-hip-replacement.*(groin|thigh)|groin.*after-hip-replacement/, "rhr"],
  [/fracture-around|infection-after|implant-loosening|stiff-knee-replacement|revision-joint/, "rkr"],
  [/acl/, "acl"],
  [/meniscus/, "men"],
  [/cartilage-defects/, "scope"],
  [/iliotibial|jumpers|osgood|kneecap|padel|runners/, "sport"],
  [/hip-labral|impingement|outer-hip|back-pain|groin-pain/, "hip"],
  [/hip-replacement-under|hip-implant|hip-precautions|leg-length|necrosis|hip-replacement-approaches/, "thr"],
  [/braces|injections|stairs-in|weight-diet|bakers|mri-report/, "knee"],
  [/surgeon-gurugram|second-opinion/, "all"],
  [/replacement|joint|knee/, "tkr"],
  [/hip/, "thr"],
];

export function relatedTreatment(slug: string, related: { href: string }[]) {
  if (related.some((r) => r.href.startsWith("/treatments/"))) return null;
  const hit = rules.find(([re]) => re.test(slug));
  return hit ? T[hit[1]] : null;
}
