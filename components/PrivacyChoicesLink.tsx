"use client";

import { CONSENT_OPEN_EVENT } from "@/lib/consent";

export default function PrivacyChoicesLink() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}>
      Privacy choices
    </button>
  );
}
