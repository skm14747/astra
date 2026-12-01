/** Cookie / ads / analytics consent (browser localStorage). */

export type ConsentValue = 'granted' | 'denied';

export const CONSENT_STORAGE_KEY = 'astra.cookie-consent';
/** Pre-migration key — still read once for existing visitors. */
export const LEGACY_CONSENT_STORAGE_KEY = 'astra.analytics-consent';
export const CONSENT_EVENT = 'astra-consent-change';

function readRaw(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const current = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (current === 'granted' || current === 'denied') return current;
    const legacy = window.localStorage.getItem(LEGACY_CONSENT_STORAGE_KEY);
    if (legacy === 'granted' || legacy === 'denied') {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, legacy);
      return legacy;
    }
  } catch {
    // private mode / blocked storage
  }
  return null;
}

/** Returns granted/denied, or null if the user has not chosen yet. */
export function getConsent(): ConsentValue | null {
  const raw = readRaw();
  return raw === 'granted' || raw === 'denied' ? raw : null;
}

export function setConsent(value: ConsentValue): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    window.localStorage.setItem(LEGACY_CONSENT_STORAGE_KEY, value);
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

/** Subscribe to consent changes (custom event + cross-tab storage). Returns unsubscribe. */
export function subscribeConsent(listener: (value: ConsentValue | null) => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const onCustom = (e: Event) => {
    const detail = (e as CustomEvent<ConsentValue>).detail;
    listener(detail === 'granted' || detail === 'denied' ? detail : getConsent());
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key !== CONSENT_STORAGE_KEY && e.key !== LEGACY_CONSENT_STORAGE_KEY) return;
    listener(getConsent());
  };

  window.addEventListener(CONSENT_EVENT, onCustom);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onCustom);
    window.removeEventListener('storage', onStorage);
  };
}
