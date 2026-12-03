export const CONSENT_KEY = "drsumitanand-consent-v1";
export const CONSENT_EVENT = "drsumitanand:consent";

export type ConsentChoices = {
  version: 1;
  analytics: boolean;
  decidedAt: string;
};

export function consentEventDetail(choices: ConsentChoices) {
  return { analytics: choices.analytics, decidedAt: choices.decidedAt };
}
