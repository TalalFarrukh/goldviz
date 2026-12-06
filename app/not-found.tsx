import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { whatsappLink } from "@/lib/site";
import { ArrowRight, Compass } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

const LINKS = [
  { label: "Umrah Packages", href: "/services/umrah" },
  { label: "Honeymoon Packages", href: "/services/honeymoon" },
  { label: "Holiday Destinations", href: "/services/holiday-tours" },
  { label: "Air Tickets", href: "/services/air-tickets" },
  { label: "Hotel Bookings", href: "/services/hotels" },
  { label: "Visa Consultancy", href: "/services/visa-consultancy" },
  { label: "Travel Insurance", href: "/services/travel-insurance" },
];

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="bg-[#faf7f0] pt-36 pb-24 lg:pt-44 lg:pb-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 rounded-full bg-[#c9a227]/10 flex items-center justify-center mx-auto mb-6">
            <Compass size={30} className="text-[#c9a227]" strokeWidth={1.5} />
          </div>
          <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
            Page Not Found
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
            This Page Took a <span className="text-[#c9a227]">Different Route</span>
          </h1>
          <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg mb-10">
            The page you&apos;re looking for has moved or no longer exists. Try one of these instead.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="px-4 py-2 rounded-full bg-white border border-[#e8e0d0] hover:border-[#c9a227] hover:text-[#c9a227] text-[#1a1a2e] text-sm font-[family-name:var(--font-body)] font-bold transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a1a2e] hover:bg-[#c9a227] text-white text-sm font-[family-name:var(--font-body)] font-bold transition-colors"
            >
              Back to Home <ArrowRight size={16} />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white text-sm font-[family-name:var(--font-body)] font-bold transition-colors"
            >
              <FaWhatsapp size={17} /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
