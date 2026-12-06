"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

// One delegated listener for every WhatsApp / phone / email link on the site,
// so new buttons are tracked automatically without per-component wiring.
export default function ContactTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";

      let event: string | null = null;
      if (href.includes("wa.me/")) event = "whatsapp_click";
      else if (href.startsWith("tel:")) event = "phone_click";
      else if (href.startsWith("mailto:")) event = "email_click";
      else if (href.includes("google.com/maps")) event = "directions_click";
      if (!event) return;

      track(event, {
        page_path: window.location.pathname,
        link_location: link.getAttribute("data-track") ?? undefined,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
