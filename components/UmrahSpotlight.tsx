"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/site";
import MediaFrame from "@/components/MediaFrame";

const UMRAH_FEATURES = [
  "Customised Group & Solo Packages",
  "Visa & Documentation Support",
  "Hotel Near Haram — All Budgets",
  "Flight Bookings & Airport Transfers",
  "Ziyarat Arrangements in Makkah & Madinah",
];

const STEPS = [
  { label: "Ihram", desc: "Niyyah & preparation" },
  { label: "Tawaf", desc: "Seven circuits around the Kaaba" },
  { label: "Sa'i", desc: "Between Safa and Marwa" },
  { label: "Completion", desc: "Shaving & completion" },
];

export default function UmrahSpotlight({ showPageLink = false }: { showPageLink?: boolean }) {
  return (
    <section aria-label="Umrah packages spotlight" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
              Umrah Packages
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-5 leading-tight">
              Embark on a Sacred Journey{" "}
              <span className="text-[#c9a227]">with Confidence</span>
            </h2>
            <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base leading-relaxed mb-8">
              At Goldviz, we understand that Umrah is not just a trip — it is
              one of the most meaningful experiences of your life. We handle
              every detail with the care and respect it deserves, so you can
              focus entirely on your ibadah.
            </p>

            {/* Feature list */}
            <ul className="space-y-3 mb-10">
              {UMRAH_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 font-[family-name:var(--font-body)] text-[#1a1a2e] text-sm"
                >
                  <CheckCircle2
                    size={18}
                    className="text-[#6b9e2b] shrink-0"
                    strokeWidth={2}
                  />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={whatsappLink("Hi GTT, I'd like to enquire about an Umrah package.")}
              target="_blank"
              rel="noopener noreferrer"
              data-track="umrah_spotlight"
              className="inline-flex items-center justify-center gap-2 bg-[#c9a227] hover:bg-[#e8c84a] text-[#1a1a2e] font-[family-name:var(--font-body)] font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-200 shadow-md shadow-[#c9a227]/20 hover:shadow-[#c9a227]/40"
            >
              <FaWhatsapp size={17} />
              Start Planning Your Umrah
            </a>
            {showPageLink && (
              <Link
                href="/services/umrah"
                className="group inline-flex items-center gap-1.5 text-[#1a1a2e] hover:text-[#c9a227] font-[family-name:var(--font-body)] font-bold text-sm transition-colors"
              >
                See Umrah packages
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
            </div>
          </motion.div>

          {/* Right — photo (U1) with the journey steps floating over it */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="relative lg:pl-16"
          >
            <MediaFrame
              src="/media/umrah/parent-care.webp"
              alt="An elderly pilgrim in ihram guided through the airport by his son"
              aspect="aspect-[4/5]"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="rounded-3xl shadow-2xl"
            />

            {/* Steps card */}
            <div className="relative -mt-24 mx-4 sm:mx-8 lg:mx-0 lg:mt-0 lg:absolute lg:left-0 lg:bottom-10 lg:w-[300px] bg-gradient-to-br from-[#1a1a2e] to-[#0d2016] rounded-2xl p-6 border border-[#c9a227]/40 shadow-2xl">
              <p className="font-[family-name:var(--font-heading)] text-[#c9a227] text-xs font-bold uppercase tracking-widest mb-5">
                Your Umrah Journey
              </p>
              <ol className="space-y-3.5">
                {STEPS.map((step, index) => (
                  <li key={step.label} className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#c9a227] flex items-center justify-center text-[#1a1a2e] font-bold text-xs shrink-0 font-[family-name:var(--font-body)]">
                      {index + 1}
                    </span>
                    <span>
                      <span className="block font-[family-name:var(--font-heading)] text-white font-bold text-sm">
                        {step.label}
                      </span>
                      <span className="block font-[family-name:var(--font-body)] text-white/50 text-xs">
                        {step.desc}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
