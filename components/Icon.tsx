// One line-icon set for the whole site: 24px grid, 1.6 stroke, round caps. Decorative only (aria-hidden).
const paths: Record<string, React.ReactNode> = {
  knee: <><path d="M8 2v7c0 2 1 3 3 3.4" /><path d="M16 2v6.5c0 2.2-1.4 3.6-3.4 3.9" /><path d="M7.5 15.5c1.6-1.3 3.4-1.8 4.5-1.8s2.9.5 4.5 1.8" /><path d="M9 15.6V22M15 15.6V22" /><circle cx="12" cy="12.6" r="1.4" /></>,
  hip: <><path d="M4 6c2.5 0 3.5 2 3.5 4S6 14 8 15.5" /><path d="M20 6c-2.5 0-3.5 2-3.5 4S18 14 16 15.5" /><path d="M7.5 10h9" /><circle cx="8.5" cy="16.5" r="1.8" /><circle cx="15.5" cy="16.5" r="1.8" /><path d="M7.6 18.2 6.5 22M16.4 18.2l1.1 3.8" /></>,
  ligament: <><path d="M6 3c0 4 2 6 6 7" /><path d="M18 21c0-4-2-6-6-7" /><path d="M9 9.2 15 14.8" /><path d="M15 9.2 9 14.8" /></>,
  revision: <><path d="M20 12a8 8 0 1 1-2.4-5.7" /><path d="M20 4v4h-4" /><path d="M9.5 12.5l2 2 3.5-4" /></>,
  scope: <><path d="M3 21l8.5-8.5" /><path d="M13 5.5l5.5 5.5" /><path d="M11.5 7l5.5 5.5-3 3L8.5 10z" /><circle cx="19.5" cy="4.5" r="1.5" /></>,
  sport: <><circle cx="14.5" cy="4.5" r="2" /><path d="M8 21l3-6 3 2v5" /><path d="M5.5 12.5l3-3.5 4 .5 2.5 3 3 .5" /><path d="M11 15l1.5-5.5" /></>,
  shoulder: <><path d="M4 20c0-5 2-8 5-9.5" /><path d="M9 10.5c1.5-3 4.5-4.5 8-4.5h3" /><circle cx="10.5" cy="9.5" r="2.2" /><path d="M12 14v7" /></>,
  cap: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /><path d="M22 9v5" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.7 3 2.7 15 0 18M12 3c-2.7 3-2.7 15 0 18" /></>,
  book: <><path d="M4 5.5C6 4 9 4 12 6c3-2 6-2 8-.5V19c-2-1.5-5-1.5-8 .5-3-2-6-2-8-.5z" /><path d="M12 6v13.5" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0" /><path d="M12 17.5V21M8.5 21h7" /></>,
  award: <><circle cx="12" cy="9" r="5.5" /><path d="M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5" /><path d="M10 9l1.5 1.5L14.5 7.5" /></>,
  users: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c.5-3.6 3-5.6 6-5.6s5.5 2 6 5.6" /><path d="M15.5 4.9a3.2 3.2 0 0 1 0 6.2" /><path d="M17.5 14.6c2 .6 3.2 2.4 3.5 5.4" /></>,
  chat: <><path d="M4 5h16v10H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  scan: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M9 7v10M15 7v10M9 12h6" /></>,
  hand: <><path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11" /><path d="M10 10V4.5a1.5 1.5 0 0 1 3 0V10" /><path d="M13 10V5.5a1.5 1.5 0 0 1 3 0V11" /><path d="M16 11V8.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6.5 7-3 0-4.6-1.6-6-4l-2.2-3.6a1.5 1.5 0 0 1 2.6-1.5L7 13" /></>,
  route: <><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" /></>,
  plane: <><path d="M2.5 13.5 21 6.5l-4.5 13-4-5.5z" /><path d="M12.5 14 21 6.5" /></>,
  flask: <><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3" /><path d="M7 15h10" /></>,
  id: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="8.5" cy="11" r="2" /><path d="M5.5 16c.6-1.6 1.7-2.3 3-2.3s2.4.7 3 2.3M14 10h4M14 13.5h3" /></>,
  pin: <><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></>,
  bone: <><path d="M7 4.5a2.5 2.5 0 0 0-3.5 3.5L5 9.5l9.5 9.5 1.5 1.5a2.5 2.5 0 0 0 3.5-3.5 2.5 2.5 0 0 0-3.5-3.5L9.5 5A2.5 2.5 0 0 0 7 4.5z" /><path d="M11 13l2-2" /></>,
  blood: <><path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z" /><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" /></>,
  spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  camera: <><path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13" r="3.5" /></>,
  check: <><path d="M5 12.5l4.5 4.5L19 7.5" /></>,
  alert: <><path d="M12 3.5 21.5 20h-19z" /><path d="M12 10v4.5M12 17.5v.01" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  lang: <><path d="M3 5h9M7.5 3v2M5 5c.6 3.4 2.6 6 6 7.5" /><path d="M10 5c-.7 3.5-3 6.3-6.5 7.8" /><path d="M13 21l4-10 4 10M14.5 17.5h5" /></>,
};

export type IconName = keyof typeof paths;

export default function Icon({ name, size = 24, className = "" }: { name: string; size?: number; className?: string }) {
  return (
    <svg className={`ico-line ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
