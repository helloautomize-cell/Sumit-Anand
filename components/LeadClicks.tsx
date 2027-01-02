"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";
import { pageName, track } from "@/lib/track";

/** Adds the page name to WhatsApp messages and sends call, WhatsApp and booking taps to Google Analytics.
    call_click and whatsapp_click are the earlier names, kept until reports move to the new ones. */
export function LeadClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        if (href !== `tel:${site.phoneTel}`) return;
        track("click_call", { link_url: href });
        track("call_click", { link_url: href });
      } else if (href.startsWith(`https://wa.me/${site.whatsapp}`)) {
        const url = new URL(href);
        const text = url.searchParams.get("text") ?? "";
        if (!text.includes("Page: ")) {
          a.href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`${text}\nPage: ${pageName()}`)}`;
        }
        track("click_whatsapp");
        track("whatsapp_click");
        if (/appointment|book a consultation/i.test(text)) track("book_click");
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
