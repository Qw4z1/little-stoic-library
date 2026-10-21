type Props = Record<string, string>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, opts?: { props?: Props }) => void;
  }
}

/**
 * Sends an event to whichever analytics tool is installed
 * (Google Tag Manager dataLayer, GA4 gtag, or Plausible) and fires a DOM event.
 */
export function trackEvent(name: string, props: Props) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...props });
  window.gtag?.("event", name, props);
  window.plausible?.(name, { props });
  window.dispatchEvent(new CustomEvent("dsw:analytics", { detail: { name, ...props } }));
}
