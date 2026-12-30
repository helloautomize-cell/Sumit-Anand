// Site navigation data: one source for the desktop mega menu and the mobile sheet.
export type NavItem = { href: string; t: string; d: string; icon: string };
export type NavGroup = { t: string; href: string; icon: string; items: NavItem[] };

export const treatmentGroups: NavGroup[] = [
  { t: "Knee", href: "/knee/", icon: "knee", items: [
    { href: "/treatments/total-knee-replacement/", t: "Total knee resurfacing", d: "Less bone cut, high-flex knee", icon: "tkr" },
    { href: "/treatments/partial-knee-replacement/", t: "Partial knee replacement", d: "Replace only the worn part", icon: "pkr" },
    { href: "/treatments/navigation-knee-replacement/", t: "Robot/navigation knee replacement", d: "Computer-guided alignment", icon: "nav" },
    { href: "/treatments/revision-knee-replacement/", t: "Revision knee replacement", d: "Redoing a failed knee", icon: "rkr" },
  ] },
  { t: "Hip", href: "/hip/", icon: "hip", items: [
    { href: "/treatments/total-hip-replacement/", t: "Total hip replacement", d: "New ball and socket", icon: "thr" },
    { href: "/treatments/total-hip-replacement/#anterior-approach", t: "Direct anterior approach", d: "New hip from the front", icon: "thr" },
    { href: "/treatments/partial-hip-replacement/", t: "Partial hip replacement", d: "For hip fractures", icon: "phr" },
    { href: "/treatments/revision-hip-replacement/", t: "Revision hip replacement", d: "Redoing a failed hip", icon: "rhr" },
  ] },
  { t: "Sports injuries", href: "/sports-injuries/", icon: "sport", items: [
    { href: "/treatments/acl-reconstruction/", t: "ACL reconstruction", d: "Rebuild a torn ligament", icon: "acl" },
    { href: "/treatments/meniscus-repair/", t: "Meniscus repair", d: "Save the knee's cushion", icon: "men" },
    { href: "/treatments/arthroscopy/", t: "Knee arthroscopy", d: "Keyhole surgery", icon: "scope" },
    { href: "/treatments/sports-medicine/", t: "Sports injury care", d: "Rehab and return to play", icon: "sport" },
    { href: "/athletes/", t: "Professional athletes", d: "Synthetic graft ACL and LET", icon: "acl" },
  ] },
];

export const conditions: NavItem[] = [
  { href: "/conditions/knee-osteoarthritis/", t: "Knee osteoarthritis", d: "Worn cartilage, stiff knee", icon: "koa" },
  { href: "/conditions/hip-arthritis/", t: "Hip arthritis", d: "Groin pain and stiffness", icon: "hoa" },
  { href: "/conditions/avascular-necrosis-hip/", t: "Avascular necrosis", d: "Lost blood supply to the hip", icon: "avn" },
  { href: "/conditions/acl-tear/", t: "ACL tear", d: "A knee that gives way", icon: "aclt" },
  { href: "/conditions/meniscus-tear/", t: "Meniscus tear", d: "Catching and locking", icon: "ment" },
  { href: "/conditions/painful-joint-replacement/", t: "Painful joint replacement", d: "Still hurting after surgery", icon: "pjr" },
];
