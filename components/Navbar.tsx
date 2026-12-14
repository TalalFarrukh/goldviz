"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, MapPin, ArrowRight, Plane, BedDouble, type LucideIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { TOURS } from "@/data/tours";
import { PUBLISHED_PACKAGES } from "@/data/packages";
import { formatPKR, whatsappLink } from "@/lib/site";

type NavChild = {
  label: string;
  href: string;
  hint?: string;
  /** Defaults to a map pin. */
  icon?: LucideIcon;
  /** Shown below a divider, e.g. "All destinations". */
  footer?: boolean;
};

type NavItem = {
  label: string;
  /** Omit for a menu that only groups its children. */
  href?: string;
  children?: NavChild[];
};

// Order: the three products (each its own door), then ready-to-book Packages
// across them, then the single services.
const NAV: NavItem[] = [
  { label: "Umrah", href: "/services/umrah" },
  { label: "Honeymoon", href: "/services/honeymoon" },
  {
    label: "Holidays",
    href: "/services/holiday-tours",
    children: [
      ...TOURS.filter((t) => t.priceFrom).map((t) => ({
        label: t.destination,
        href: `/services/holiday-tours/${t.slug}`,
        hint: t.priceFrom ? `from ${formatPKR(t.priceFrom)}` : undefined,
      })),
      { label: "All destinations", href: "/services/holiday-tours", footer: true, icon: ArrowRight },
    ],
  },
  // Ready-to-book packages across all three (shown once any are published).
  ...(PUBLISHED_PACKAGES.length > 0 ? [{ label: "Packages", href: "/packages" }] : []),
  {
    label: "Flights & Hotels",
    children: [
      { label: "Flights", href: "/services/air-tickets", hint: "Domestic & international", icon: Plane },
      { label: "Hotels", href: "/services/hotels", hint: "Worldwide", icon: BedDouble },
    ],
  },
  { label: "Visa Consultancy", href: "/services/visa-consultancy" },
  { label: "Insurance", href: "/services/travel-insurance" },
];

const linkBase =
  "text-sm font-[family-name:var(--font-body)] tracking-wide transition-colors duration-200 relative after:absolute after:bottom-[-6px] after:left-0 after:h-[2px] after:bg-[#c9a227] after:transition-all after:duration-200";

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const matches = (href: string) =>
    href !== "/" && (pathname === href || pathname.startsWith(`${href}/`));
  const isActive = (item: NavItem) =>
    item.href ? matches(item.href) : !!item.children?.some((c) => matches(c.href));

  const closeAll = () => {
    setIsOpen(false);
    setMobileSub(null);
    setOpenMenu(null);
  };

  const hoverOpen = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-[#1a1a2e] shadow-lg"
          : "bg-gradient-to-b from-[#0d1120]/80 to-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main">
        <div
          className={`flex items-center transition-[height] duration-300 ${
            scrolled ? "h-16 lg:h-20" : "h-20 lg:h-24"
          }`}
        >
          {/* Logo */}
          <Link href="/" onClick={closeAll} className="shrink-0 flex items-center">
            <Image
              src="/logo.webp"
              alt="Goldviz Travels & Tours"
              width={220}
              height={75}
              className={`w-auto object-contain transition-[height] duration-300 ${
                scrolled ? "h-14 lg:h-16" : "h-20 lg:h-24"
              }`}
              priority
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex flex-1 items-center justify-center gap-4 xl:gap-8">
            {NAV.map((item) => {
              const active = isActive(item);
              const cls = `${linkBase} ${
                active
                  ? "text-[#c9a227] after:w-full"
                  : "text-white/85 hover:text-[#c9a227] after:w-0 hover:after:w-full"
              }`;

              if (!item.children && item.href) {
                return (
                  <li key={item.label}>
                    <Link href={item.href} className={cls}>
                      {item.label}
                    </Link>
                  </li>
                );
              }

              if (!item.children) return null;
              const open = openMenu === item.label;
              const triggerContent = (
                <>
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                  />
                </>
              );
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hoverOpen(item.label)}
                  onMouseLeave={hoverClose}
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`${cls} inline-flex items-center gap-1`}
                      aria-haspopup="true"
                      aria-expanded={open}
                      onFocus={() => hoverOpen(item.label)}
                    >
                      {triggerContent}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={`${cls} inline-flex items-center gap-1`}
                      aria-haspopup="true"
                      aria-expanded={open}
                      onFocus={() => hoverOpen(item.label)}
                      onClick={() => setOpenMenu(open ? null : item.label)}
                    >
                      {triggerContent}
                    </button>
                  )}

                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-5 transition-all duration-200 ${
                      open ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    <ul className="w-64 bg-[#1a1a2e] border border-[#c9a227]/30 rounded-2xl shadow-2xl shadow-black/40 p-2">
                      {item.children.map((child, i) => {
                        const last = i === item.children!.length - 1;
                        const ChildIcon = child.icon ?? MapPin;
                        return (
                          <li key={child.href} className={child.footer ? "mt-1 pt-1 border-t border-white/10" : ""}>
                            <Link
                              href={child.href}
                              onClick={closeAll}
                              onBlur={last ? hoverClose : undefined}
                              className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors"
                            >
                              <span className="flex items-center gap-2.5">
                                <ChildIcon
                                  size={14}
                                  className={child.footer ? "text-[#c9a227]" : "text-[#6b9e2b] group-hover:text-[#c9a227]"}
                                />
                                <span className="font-[family-name:var(--font-body)] text-sm font-bold text-white group-hover:text-[#c9a227]">
                                  {child.label}
                                </span>
                              </span>
                              {child.hint && (
                                <span className="text-[11px] text-white/40">{child.hint}</span>
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex shrink-0">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              data-track="navbar"
              className="inline-flex items-center gap-2 bg-[#c9a227] hover:bg-[#e8c84a] text-[#1a1a2e] font-[family-name:var(--font-body)] font-bold text-sm px-5 py-2.5 rounded-full transition-colors duration-200"
            >
              <FaWhatsapp size={16} />
              Get a Quote
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden ml-auto text-white p-2 rounded-md hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#1a1a2e] border-t border-white/10 px-4 pb-5 pt-2 max-h-[85vh] overflow-y-auto">
          <ul className="flex flex-col gap-0.5">
            {NAV.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => setMobileSub(mobileSub === item.label ? null : item.label)}
                      className="w-full flex items-center justify-between text-white/85 hover:text-[#c9a227] hover:bg-white/5 px-3 py-3 rounded-lg text-base font-[family-name:var(--font-body)] transition-colors"
                      aria-expanded={mobileSub === item.label}
                    >
                      {item.label}
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          mobileSub === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <ul
                      className={`overflow-hidden transition-all duration-300 ml-4 pl-3 border-l-2 border-[#c9a227]/30 ${
                        mobileSub === item.label ? "max-h-96 mb-2" : "max-h-0"
                      }`}
                    >
                      {item.children.map((child) =>
                        child.footer ? (
                          <li key={child.href} className="mt-1 pt-1 border-t border-white/10">
                            <Link
                              href={child.href}
                              onClick={closeAll}
                              className="flex items-center gap-2 text-[#c9a227] hover:text-[#e8c84a] px-3 py-2 text-sm font-bold font-[family-name:var(--font-body)]"
                            >
                              <ArrowRight size={14} />
                              {child.label}
                            </Link>
                          </li>
                        ) : (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={closeAll}
                              className="flex items-center justify-between gap-3 text-white/70 hover:text-[#c9a227] px-3 py-2 text-sm font-[family-name:var(--font-body)]"
                            >
                              {child.label}
                              {child.hint && <span className="text-[11px] text-white/40">{child.hint}</span>}
                            </Link>
                          </li>
                        ),
                      )}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href ?? "/"}
                    onClick={closeAll}
                    className={`block px-3 py-3 rounded-lg text-base font-[family-name:var(--font-body)] transition-colors hover:bg-white/5 ${
                      isActive(item) ? "text-[#c9a227]" : "text-white/85 hover:text-[#c9a227]"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link
                href="/#contact"
                onClick={closeAll}
                className="block px-3 py-3 rounded-lg text-base font-[family-name:var(--font-body)] text-white/85 hover:text-[#c9a227] hover:bg-white/5"
              >
                Contact
              </Link>
            </li>
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-track="navbar_mobile"
            onClick={closeAll}
            className="mt-4 flex items-center justify-center gap-2 bg-[#c9a227] hover:bg-[#e8c84a] text-[#1a1a2e] font-bold text-sm px-5 py-3.5 rounded-full transition-colors w-full"
          >
            <FaWhatsapp size={18} />
            Get a Quote on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
