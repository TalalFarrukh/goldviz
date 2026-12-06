import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SITE, whatsappLink, ADDRESS_LINE, MAPS_URL } from "@/lib/site";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Why Goldviz", href: "/#why-us" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Contact", href: "/#contact" },
];

const SERVICE_LINKS = [
  { label: "Umrah Packages", href: "/services/umrah" },
  { label: "Honeymoon Packages", href: "/services/honeymoon" },
  { label: "Holiday Tours", href: "/services/holiday-tours" },
  { label: "Air Tickets", href: "/services/air-tickets" },
  { label: "Hotel Bookings", href: "/services/hotels" },
  { label: "Visa Consultancy", href: "/services/visa-consultancy" },
  { label: "Travel Insurance", href: "/services/travel-insurance" },
];

const SOCIAL_LINKS = [
  {
    Icon: Facebook,
    href: SITE.social.facebook,
    label: "Facebook",
  },
  {
    Icon: Instagram,
    href: SITE.social.instagram,
    label: "Instagram",
  },
  {
    Icon: FaWhatsapp,
    href: whatsappLink(),
    label: "WhatsApp",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1 — Brand */}
          <div>
            <div className="mb-2">
              <Image
                src="/logo.webp"
                alt="Goldviz Travels & Tours"
                width={200}
                height={70}
                className="h-24 w-auto object-contain"
              />
            </div>
            <p className="font-[family-name:var(--font-body)] text-white/50 text-sm leading-relaxed italic mb-4">
              Where Comfort Meets True Care.
            </p>
            <p className="font-[family-name:var(--font-body)] text-white/40 text-xs leading-relaxed">
              Umrah, honeymoon and holiday packages, visa consultancy,
              tickets and insurance, serving families and couples across Pakistan.
            </p>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="text-white font-[family-name:var(--font-body)] font-bold text-xs uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-[family-name:var(--font-body)] text-white/50 hover:text-[#c9a227] text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services */}
          <div>
            <h4 className="text-white font-[family-name:var(--font-body)] font-bold text-xs uppercase tracking-widest mb-5">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-[family-name:var(--font-body)] text-white/50 hover:text-[#c9a227] text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h4 className="text-white font-[family-name:var(--font-body)] font-bold text-xs uppercase tracking-widest mb-5">
              Contact Us
            </h4>
            <ul className="space-y-3 mb-6">
              <li>
                <a
                  href={SITE.phoneHref}
                  className="flex items-center gap-2.5 text-white/50 hover:text-[#c9a227] transition-colors group"
                >
                  <Phone size={14} className="shrink-0 text-[#c9a227]" strokeWidth={1.75} />
                  <span className="font-[family-name:var(--font-body)] text-sm">
                    {SITE.phone}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white/50 hover:text-[#c9a227] transition-colors"
                >
                  <FaWhatsapp size={16} className="shrink-0 text-[#c9a227]" />
                  <span className="font-[family-name:var(--font-body)] text-sm">
                    WhatsApp Us
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 text-white/50 hover:text-[#c9a227] transition-colors"
                >
                  <Mail size={14} className="shrink-0 text-[#c9a227]" strokeWidth={1.75} />
                  <span className="font-[family-name:var(--font-body)] text-sm break-all">
                    {SITE.email}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-white/50 hover:text-[#c9a227] transition-colors"
                >
                  <MapPin size={14} className="shrink-0 text-[#c9a227] mt-0.5" strokeWidth={1.75} />
                  <address className="not-italic font-[family-name:var(--font-body)] text-sm leading-relaxed">
                    {ADDRESS_LINE}
                  </address>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/50">
                <Clock size={14} className="shrink-0 text-[#c9a227] mt-0.5" strokeWidth={1.75} />
                <span className="font-[family-name:var(--font-body)] text-sm leading-relaxed">
                  Office hours: {SITE.hours.office}
                </span>
              </li>
            </ul>

            {/* Social icons */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#c9a227]/20 flex items-center justify-center text-white/50 hover:text-[#c9a227] transition-all duration-200"
                >
                  <Icon size={15} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-[family-name:var(--font-body)] text-white/30 text-xs">
            © {new Date().getFullYear()} Goldviz Travels & Tours · All Rights Reserved
          </p>
          <p className="font-[family-name:var(--font-body)] text-white/20 text-xs">
            www.goldviztravels.com
          </p>
        </div>
      </div>
    </footer>
  );
}
