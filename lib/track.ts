// Named events for calls, WhatsApp taps, bookings and forms. They reach Google Analytics only after analytics consent.
export function track(event: string, params: Record<string, string> = {}) {
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", event, { page_path: location.pathname, ...params });
}

/** Short page name for WhatsApp messages, so the clinic knows which page a patient came from. */
export const pageName = () => document.title.split("|").map((s) => s.trim()).find((s) => s && s !== "Dr. Sumit Anand") ?? document.title;
