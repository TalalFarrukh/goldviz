"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink, DEFAULT_WA_TEXT } from "@/lib/site";

// Pre-filled message per section, so the team knows what the lead wants
// before they've even replied.
const MESSAGES: [prefix: string, text: string][] = [
  ["/services/umrah", "Hi GTT, I'd like to enquire about an Umrah package."],
  ["/services/honeymoon", "Hi GTT, we're planning our honeymoon and would love some options."],
  ["/services/holiday-tours/", "Hi GTT, I'm interested in the {page} holiday package."],
  ["/services/holiday-tours", "Hi GTT, I'd like to enquire about a holiday package."],
  ["/services/visa-consultancy", "Hi GTT, I'd like some advice on a visa application."],
  ["/services/air-tickets", "Hi GTT, I'd like a quote for air tickets."],
  ["/services/hotels", "Hi GTT, I'd like to book a hotel."],
  ["/services/travel-insurance", "Hi GTT, I'd like a travel insurance quote."],
];

function messageFor(pathname: string) {
  for (const [prefix, text] of MESSAGES) {
    if (pathname.startsWith(prefix)) {
      const slug = pathname.slice(prefix.length).split("/")[0];
      const page = slug.charAt(0).toUpperCase() + slug.slice(1);
      return text.replace("{page}", page);
    }
  }
  return DEFAULT_WA_TEXT;
}

export default function WhatsAppFloat() {
  const pathname = usePathname() ?? "/";
  // On the homepage the hero has its own WhatsApp CTA; reveal the float after it.
  const isHome = pathname === "/";
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  // Package pages have their own booking bar and price card.
  if (/^\/packages\/[^/]+/.test(pathname)) return null;

  const hidden = isHome && !pastHero;

  return (
    <a
      href={whatsappLink(messageFor(pathname))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-track="floating_button"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`${hidden ? "opacity-0 translate-y-4 pointer-events-none" : "opacity-100"} group fixed bottom-5 right-4 sm:bottom-8 sm:right-8 z-40 flex items-center gap-2 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 hover:bg-[#1faa53] transition-all duration-200 h-14 pl-4 pr-4 sm:pr-5 hover:-translate-y-0.5`}
    >
      <FaWhatsapp size={26} className="relative shrink-0" />
      <span className="relative hidden sm:inline font-[family-name:var(--font-body)] font-bold text-sm">
        Chat with us
      </span>
    </a>
  );
}
