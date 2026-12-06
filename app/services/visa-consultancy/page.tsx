import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ServiceCTA from "@/components/ServiceCTA";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import Faq from "@/components/Faq";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import {
  VISA_PURPOSES,
  SCHENGEN_COUNTRIES,
  OTHER_VISA_COUNTRIES,
  CONSULTANCY_SERVICES,
  VISA_DISCLAIMER,
  VISA_FAQS,
} from "@/data/visas";
import { ICONS } from "@/lib/icons";
import { CheckCircle2, Globe2, Stamp, Info, ArrowRight, Palmtree } from "lucide-react";

// Goldviz are visa consultants. Copy on this page must never promise a visa,
// an appointment slot or a processing time, or imply we issue visas or book
// appointments ourselves. See VISA_DISCLAIMER in data/visas.ts.

export const metadata: Metadata = {
  title: "Visa Consultants in Pakistan: Schengen & More",
  description:
    "Visa consultancy from Pakistan for Schengen, Thailand, Malaysia, Indonesia, Sri Lanka, China, Japan, Uzbekistan, Azerbaijan, Turkey, Qatar and more. Requirement checks, file review and interview preparation.",
  alternates: { canonical: "/services/visa-consultancy" },
};

export default function VisaConsultancyPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServiceHero
          image="/media/headers/visas.webp"
          eyebrow="Visa Consultancy"
          title="Expert Visa Guidance,"
          highlight="From File to Interview"
          subtitle="Schengen and other visa applications, explained clearly. We help you understand the requirements, prepare a strong file and walk into your embassy appointment ready."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/#services" },
            { label: "Visa Consultancy" },
          ]}
        />

        {/* How we help */}
        <section className="py-20 lg:py-24 bg-[#faf7f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-14">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                How We Help
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
                Advice You Can Act On
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-2xl mx-auto">
                Visa rules change often and every case is different. We help you
                get your application right, step by step.
              </p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CONSULTANCY_SERVICES.map(({ icon, title, text }) => {
                const Icon = ICONS[icon];
                return (
                  <StaggerItem key={title}>
                    <div className="group h-full bg-white rounded-2xl p-6 shadow-sm border border-[#e8e0d0] hover:shadow-xl hover:border-[#c9a227] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-1 bg-[#c9a227] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                      <div className="w-12 h-12 rounded-full bg-[#c9a227]/10 flex items-center justify-center mb-5 group-hover:bg-[#c9a227]/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        {Icon && <Icon size={22} className="text-[#c9a227]" strokeWidth={1.75} />}
                      </div>
                      <h3 className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-lg mb-2 group-hover:text-[#c9a227] transition-colors duration-300">
                        {title}
                      </h3>
                      <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm leading-relaxed">{text}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>

        {/* Schengen */}
        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-12">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3 flex items-center justify-center gap-2">
                <Stamp size={14} /> Schengen &amp; Europe
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
                One Visa, <span className="text-[#c9a227]">Many Countries</span>
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-2xl mx-auto">
                A Schengen visa opens most of Europe. Each embassy has its own
                checklist and quirks, and we help you prepare for the one
                you&apos;re applying to.
              </p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10" stagger={0.05}>
              {SCHENGEN_COUNTRIES.map((country) => (
                <StaggerItem key={country.name}>
                  <div className="h-full bg-white rounded-2xl p-5 text-center border border-[#e8e0d0]">
                    <div className="text-4xl mb-2.5">{country.flag}</div>
                    <p className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-base mb-0.5">
                      {country.name}
                    </p>
                    {country.notes && (
                      <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs">{country.notes}</p>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <Reveal className="bg-white rounded-2xl border border-[#e8e0d0] p-6 sm:p-8">
              <p className="font-[family-name:var(--font-body)] text-[#1a1a2e] text-xs font-bold uppercase tracking-widest mb-4">
                Purposes We Advise On
              </p>
              <div className="flex flex-wrap gap-3">
                {VISA_PURPOSES.map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6b9e2b]/10 text-[#1a1a2e] text-sm font-[family-name:var(--font-body)] font-bold"
                  >
                    <CheckCircle2 size={14} className="text-[#6b9e2b]" />
                    {p}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Other destinations */}
        <section className="py-20 lg:py-24 bg-[#faf7f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-12">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3 flex items-center justify-center gap-2">
                <Globe2 size={14} /> Beyond Europe
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
                Asia &amp; the <span className="text-[#c9a227]">Middle East</span>
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-2xl mx-auto">
                From e-visas to embassy appointments, every country works
                differently. We tell you exactly what yours needs.
              </p>
            </Reveal>

            <StaggerGroup className="flex flex-wrap justify-center gap-3" stagger={0.04}>
              {OTHER_VISA_COUNTRIES.map((country) => (
                <StaggerItem
                  key={country.name}
                  className="w-[calc(50%-6px)] sm:w-[calc(33.333%-8px)] lg:w-[calc(16.666%-10px)]"
                >
                  <div className="h-full flex flex-col items-center bg-white rounded-2xl p-5 text-center border border-[#e8e0d0]">
                    <div className="text-4xl mb-2.5">{country.flag}</div>
                    <p className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-base mb-0.5">
                      {country.name}
                    </p>
                    {country.notes && (
                      <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs">{country.notes}</p>
                    )}
                    {country.holidaySlug && (
                      <Link
                        href={`/services/holiday-tours/${country.holidaySlug}`}
                        className="mt-auto pt-3 inline-flex items-center gap-1 font-[family-name:var(--font-body)] text-[11px] font-bold text-[#c9a227] hover:text-[#1a1a2e] transition-colors"
                      >
                        Holiday packages <ArrowRight size={11} />
                      </Link>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <p className="text-center font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm mt-8">
              Don&apos;t see your destination? Ask us. We advise on many more.
            </p>

            {/* Holiday packages */}
            <Reveal className="mt-14 max-w-3xl mx-auto">
              <Link
                href="/services/holiday-tours"
                className="group flex items-center gap-4 rounded-2xl bg-white border border-[#e8e0d0] hover:border-[#c9a227] px-6 py-5 transition-colors"
              >
                <div className="w-11 h-11 shrink-0 rounded-full bg-[#6b9e2b]/10 flex items-center justify-center">
                  <Palmtree size={20} className="text-[#6b9e2b]" />
                </div>
                <p className="flex-1 font-[family-name:var(--font-body)] text-[#1a1a2e] text-sm">
                  <span className="font-bold">Planning a holiday?</span> Many of our holiday packages already include the visa cost.
                </p>
                <ArrowRight size={18} className="text-[#c9a227] group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>
          </div>
        </section>

        <Faq items={VISA_FAQS} title="Visa Questions, Answered" />

        {/* Disclaimer */}
        <section className="pb-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="flex items-start gap-2.5 rounded-2xl border border-[#e8e0d0] bg-[#faf7f0] px-5 py-4 font-[family-name:var(--font-body)] text-[#5a5a5a] text-xs leading-relaxed">
              <Info size={15} className="text-[#c9a227] shrink-0 mt-0.5" />
              {VISA_DISCLAIMER}
            </p>
          </div>
        </section>

        <ServiceCTA
          heading="Planning a Visa Application?"
          subheading="Tell us the country, your purpose of travel and when you plan to go. We'll tell you what you need."
          whatsappText="Hi GTT, I'd like some advice on a visa application."
        />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
