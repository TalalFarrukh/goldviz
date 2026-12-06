// Thin wrapper around gtag so components don't touch window directly.

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event", action: string, params?: GtagParams) => void;
  }
}

export function track(event: string, params?: GtagParams) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}
