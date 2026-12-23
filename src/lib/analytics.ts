/** Sends an event to Google Analytics, which is only loaded after the visitor allows analytics cookies
 * (CookieConsent.astro). Without consent this does nothing. Never pass personal data. */
export function analytics(name: string, params: Record<string, string | number> = {}) {
  const gtag = (window as unknown as {gtag?: (...a: unknown[]) => void}).gtag;
  gtag?.('event', name, params);
}
