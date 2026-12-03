// Small custom line icons for the navigation menus (24px grid, stroke = currentColor)
const P: Record<string, React.ReactNode> = {
  knee: <><path d="M8 2v4.5C8 8.6 5 9 5 11.6 5 13 6.3 13.6 8 13.4L12 13l4 .4c1.7.2 3-.4 3-1.8C19 9 16 8.6 16 6.5V2" /><path d="M5.5 16.5c0-.8 13-.8 13 0l-.6 2.2c-.6 1.3-2.4 1.8-2.9 3.3M9 22c-.5-1.5-2.3-2-2.9-3.3" /></>,
  tkr: <><path d="M8 2v4.5C8 8.6 5 9 5 11.6 5 13 6.3 13.6 8 13.4L12 13l4 .4c1.7.2 3-.4 3-1.8C19 9 16 8.6 16 6.5V2" /><path d="M4.6 12.4c.6 1.8 2.2 2.5 3.6 2.4l3.8-.6 3.8.6c1.4.1 3-.6 3.6-2.4" strokeWidth="2.6" className="ni-hi" /><path d="M5 17h14M12 17v5" strokeWidth="2.2" className="ni-hi" /></>,
  pkr: <><path d="M8 2v4.5C8 8.6 5 9 5 11.6 5 13 6.3 13.6 8 13.4L12 13l4 .4c1.7.2 3-.4 3-1.8C19 9 16 8.6 16 6.5V2" /><path d="M5 12.6c.7 1.6 2 2.2 3.2 2.1L12 14.2" strokeWidth="2.6" className="ni-hi" /><path d="M5 17h7" strokeWidth="2.4" className="ni-hi" /><path d="M14 17h5M9 22l.6-3M15 22l-.6-3" /></>,
  nav: <><path d="M7 2v4.5C7 8.6 4 9 4 11.6 4 13 5.3 13.6 7 13.4l3.5-.4 3.5.4" /><path d="M4.5 16.5h9M7.5 22l.5-5.5M10.5 22l-.5-5.5" /><circle cx="18" cy="7" r="3.2" className="ni-hi" /><path d="M18 2v2M18 10v2M13 7h2M21 7h2" className="ni-hi" /></>,
  rkr: <><path d="M8 2v4.5C8 8.6 5 9 5 11.6 5 13 6.3 13.6 8 13.4L12 13" /><path d="M5.5 16.5h7M8 22l.5-5.5" /><path d="M21 13.5a5 5 0 1 1-1.6-3.7" className="ni-hi" /><path d="M20.5 7v3h-3" className="ni-hi" /></>,
  hip: <><path d="M2.5 7.5C5 4 10 2.5 14.5 4" /><circle cx="9" cy="10" r="4" /><path d="M12.5 12l3 2.5c1.2.5 2-.4 3 .6.8 1 0 2.2-.6 3.2L17 22M10.5 14l1.8 3.5c.4 1.2 0 2.5.8 4.5" /></>,
  thr: <><path d="M2.5 7.5C5 4 10 2.5 14.5 4" strokeWidth="2.6" className="ni-hi" /><circle cx="9" cy="10" r="3.6" className="ni-hi" /><path d="M11.6 12.6 19 22" strokeWidth="2.6" className="ni-hi" /><path d="M13 12l3.5 1.5c1.4.4 2.4 1.5 2.2 3" /></>,
  phr: <><path d="M2.5 7.5C5 4 10 2.5 14.5 4" /><circle cx="9" cy="10" r="3.6" className="ni-hi" /><path d="M11.6 12.6 19 22" strokeWidth="2.6" className="ni-hi" /><path d="M13 12l3.5 1.5c1.4.4 2.4 1.5 2.2 3" /></>,
  rhr: <><path d="M2.5 7.5C5 4 8 3 11 3.2" /><circle cx="8" cy="10" r="3.4" /><path d="M10.5 12.5l4 7.5" /><path d="M22 14a5 5 0 1 1-1.6-3.7" className="ni-hi" /><path d="M21.5 7.5v3h-3" className="ni-hi" /></>,
  acl: <><path d="M5 2v5c0 2.2 2.5 3.4 7 3.4S19 9.2 19 7V2" /><path d="M5 22v-5c0-2.2 2.5-3.4 7-3.4s7 1.2 7 3.4v5" /><path d="M9.5 9.8l5 4.4" strokeWidth="2.6" className="ni-hi" /></>,
  men: <><path d="M3 13c0-3 2.5-5 6-5.2.8 0 1 .8.3 1.1C7 9.8 6 11.2 6.2 13" strokeWidth="2" className="ni-hi" /><path d="M21 13c0-3-2.5-5-6-5.2-.8 0-1 .8-.3 1.1 2.3.9 3.3 2.3 3.1 4.1" strokeWidth="2" className="ni-hi" /><path d="M3 17h18M3 5h18" /></>,
  scope: <><path d="M3 21l8.5-8.5" strokeWidth="2.4" /><circle cx="15" cy="9" r="4.2" className="ni-hi" /><circle cx="15" cy="9" r="1.4" className="ni-hi" /><path d="M5.5 15.5l3 3" /></>,
  sport: <><circle cx="15" cy="4" r="2" className="ni-hi" /><path d="M14 7l-3 5 4 3-1 6M11 12l-5 1M15 9l4 3M10 18l-4 3" /></>,
  /* conditions */
  koa: <><path d="M8 2v4.5C8 8.6 5 9 5 11.6 5 13 6.3 13.6 8 13.4L12 13l4 .4c1.7.2 3-.4 3-1.8C19 9 16 8.6 16 6.5V2" /><path d="M5.5 16c0-.6 13-.6 13 0l-.6 2.3c-.6 1.3-2.4 1.8-2.9 3.3M9 22c-.5-1.5-2.3-2-2.9-3.3" /><path d="M3.5 12.5 2 14M20.5 12.5 22 14M9 14.6l1 .9M14 14.6l-1 .9" className="ni-alert" /></>,
  hoa: <><path d="M2.5 7.5C5 4 10 2.5 14.5 4" /><circle cx="9" cy="10" r="4" /><path d="M12.5 12l3 2.5c1.2.5 2-.4 3 .6.8 1 0 2.2-.6 3.2L17 22" /><path d="M6 6.6 5 5.2M9 5.8V4.2M12 6.6l1-1.4" className="ni-alert" /></>,
  avn: <><path d="M2.5 7.5C5 4 10 2.5 14.5 4" /><circle cx="9" cy="10" r="4" /><path d="M6.2 7.2a4 4 0 0 1 5.6 0L9 10.4Z" className="ni-fill" /><path d="M12.5 12l3 2.5c1.2.5 2-.4 3 .6.8 1 0 2.2-.6 3.2L17 22" /></>,
  aclt: <><path d="M5 2v5c0 2.2 2.5 3.4 7 3.4S19 9.2 19 7V2" /><path d="M5 22v-5c0-2.2 2.5-3.4 7-3.4s7 1.2 7 3.4v5" /><path d="M9.5 9.8l1.6 1.4M14.5 14.2l-1.6-1.4" strokeWidth="2.6" className="ni-alert" /></>,
  ment: <><path d="M3 13c0-3 2.5-5 6-5.2.8 0 1 .8.3 1.1C7 9.8 6 11.2 6.2 13" strokeWidth="2" /><path d="M21 13c0-3-2.5-5-6-5.2-.8 0-1 .8-.3 1.1 2.3.9 3.3 2.3 3.1 4.1" strokeWidth="2" /><path d="M16 9l1 1.6 1-1.6 1 1.6" className="ni-alert" /><path d="M3 17h18" /></>,
  pjr: <><path d="M8 2v4.5C8 8.6 5 9 5 11.6 5 13 6.3 13.6 8 13.4L12 13" /><path d="M4.6 12.4c.6 1.8 2.2 2.5 3.6 2.4L12 14.2" strokeWidth="2.6" className="ni-hi" /><path d="M5 17h7M8.5 17v5" strokeWidth="2.2" className="ni-hi" /><path d="M16 6l2-2M18 10h3M16 14l2 2" className="ni-alert" /></>,
};

export default function NavIcon({ name, size = 26 }: { name: string; size?: number }) {
  return (
    <svg className="ni" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name]}
    </svg>
  );
}
