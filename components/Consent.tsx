"use client";

import { useEffect, useState } from "react";
import { CONSENT_EVENT, CONSENT_KEY, CONSENT_OPEN_EVENT, consentEventDetail, type ConsentChoices } from "@/lib/consent";

function readStored(): ConsentChoices | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentChoices>;
    if (parsed.version !== 1 || typeof parsed.analytics !== "boolean" || typeof parsed.decidedAt !== "string") return null;
    return { version: 1, analytics: parsed.analytics, decidedAt: parsed.decidedAt };
  } catch {
    return null;
  }
}

export default function Consent() {
  const [stored, setStored] = useState<ConsentChoices | null | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const current = readStored();
    setStored(current);
    setAnalytics(current?.analytics ?? false);

    function openChoices() {
      const saved = readStored();
      setStored(saved);
      setAnalytics(saved?.analytics ?? false);
      setSettings(false);
      setOpen(true);
    }

    window.addEventListener(CONSENT_OPEN_EVENT, openChoices);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, openChoices);
  }, []);

  function save(value: boolean) {
    const next: ConsentChoices = { version: 1, analytics: value, decidedAt: new Date().toISOString() };
    localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    setStored(next);
    setAnalytics(value);
    setOpen(false);
    setSettings(false);
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consentEventDetail(next) }));
  }

  if (stored === undefined) return null;

  if (stored && !open) return null;

  return (
    <aside className="consent" role="region" aria-label="Privacy choices">
      <div className="consent-card">
        <div className="consent-copy">
          <p className="label">Privacy choices</p>
          <h2>Your browser, <em>your</em> choice.</h2>
          <p>
            <span className="consent-more">We use necessary browser storage to remember this choice. </span>Analytics storage and scripts are optional, are off unless you accept them, and are never used for medical details or message text.
          </p>
          <a href="/privacy/">Read the privacy policy</a>
        </div>

        {settings && (
          <div className="consent-settings" id="consent-settings">
            <div className="consent-row necessary">
              <div>
                <b>Necessary storage</b>
                <span>Needed to remember your choice and run features you request.</span>
              </div>
              <small>Always on</small>
            </div>
            <label className="consent-row">
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
              <span>
                <b>Analytics</b>
                <small>Counts page and button use after consent. No names, phone numbers, medical details or message text.</small>
              </span>
            </label>
          </div>
        )}

        <div className="consent-actions">
          <button type="button" className="btn btn-primary" onClick={() => save(settings ? analytics : true)}>
            {settings ? "Save choices" : "Accept"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => save(false)}>Reject</button>
          <button
            type="button"
            className="consent-link"
            aria-expanded={settings}
            aria-controls="consent-settings"
            onClick={() => setSettings(!settings)}
          >
            Settings
          </button>
          {stored && (
            <button type="button" className="consent-link" onClick={() => { setOpen(false); setSettings(false); setAnalytics(stored.analytics); }}>
              Close
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
