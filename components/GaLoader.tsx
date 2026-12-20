"use client";

// Loads GA4 only after the visitor allows analytics in the privacy choices
// banner. Ad signals stay denied (Consent Mode v2). Nothing loads before consent.
import { useEffect, useState } from "react";
import { CONSENT_EVENT, CONSENT_KEY } from "@/lib/consent";

const GA_ID = "G-LE12ZWJMCL";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function storedAnalytics(): boolean {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { version?: number; analytics?: unknown };
    return parsed.version === 1 && parsed.analytics === true;
  } catch {
    return false;
  }
}

export default function GaLoader() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(storedAnalytics());
    const onChange = () => setAllowed(storedAnalytics());
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  useEffect(() => {
    if (!allowed || document.getElementById("ga4")) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
    const s = document.createElement("script");
    s.id = "ga4";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
  }, [allowed]);

  return null;
}
