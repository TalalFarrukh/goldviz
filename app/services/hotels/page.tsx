import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plane, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ServiceCTA from "@/components/ServiceCTA";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import FeatureGrid from "@/components/FeatureGrid";
import PlaceGroups from "@/components/PlaceGroups";
import StepList from "@/components/StepList";
import Faq from "@/components/Faq";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { ICONS } from "@/lib/icons";
import { HOTEL_TYPES, HOTEL_PROMISES, HOTEL_REGIONS, HOTEL_STEPS, HOTEL_NOTE, HOTEL_FAQS } from "@/data/hotels";

export const metadata: Metadata = {
  title: "Hotel Booking Worldwide from Pakistan",
  description:
    "Hotel bookings in Makkah, Madinah, Dubai, Istanbul, Bangkok, Kuala Lumpur, Bali, London and many more cities. City hotels, resorts, family rooms and group bookings through Goldviz Travels & Tours.",
  alternates: { canonical: "/services/hotels" },
};

export default function HotelsPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServiceHero
          image="/media/headers/hotels.webp"
          imagePosition="object-[72%_50%] lg:object-center"
          eyebrow="Hotel Bookings"
          title="The Right Hotel,"
          highlight="Wherever You're Going"
          subtitle="City hotels, beach resorts and family stays in many countries around the world. Tell us the city, dates and budget, and we'll find a stay that fits."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/#services" },
            { label: "Hotels" },
          ]}
        />

        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-14">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                What We Book
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
                A Stay for Every Trip
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-2xl mx-auto">
                A night near the airport or two weeks by the sea, on its own or
                as part of a bigger trip.
              </p>
            </Reveal>
            <FeatureGrid items={HOTEL_TYPES} />
          </div>
        </section>

        {/* Why book with us */}
        <section className="py-20 lg:py-24 bg-[#1a1a2e] relative overflow-hidden">
          <div className="absolute -top-20 right-0 w-96 h-96 bg-[#c9a227]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-12">
              <p className="text-[#e8c84a] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                Why Book Through Us
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                More Than a Booking Site
              </h2>
            </Reveal>
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {HOTEL_PROMISES.map((p) => {
                const Icon = ICONS[p.icon];
                return (
                  <StaggerItem key={p.title}>
                    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                      {Icon && <Icon size={24} className="text-[#e8c84a] mb-4" strokeWidth={1.5} />}
                      <h3 className="font-[family-name:var(--font-heading)] font-bold text-white text-lg mb-1.5">{p.title}</h3>
                      <p className="font-[family-name:var(--font-body)] text-white/60 text-sm leading-relaxed">{p.text}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>

        <section className="py-20 lg:py-24 bg-[#faf7f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-12">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                Around the World
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
                Popular Hotel Cities
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-2xl mx-auto">
                A few of the cities our customers stay in most. Going somewhere
                else? Tell us your city and we&apos;ll find options.
              </p>
            </Reveal>
            <PlaceGroups groups={HOTEL_REGIONS} />
          </div>
        </section>

        <StepList title="Booked in Four Steps" steps={HOTEL_STEPS} className="bg-white" />

        <section className="pb-20 lg:pb-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Reveal>
              <Link
                href="/services/air-tickets"
                className="group flex items-center gap-4 rounded-2xl bg-[#faf7f0] border border-[#e8e0d0] hover:border-[#c9a227] px-6 py-5 transition-colors"
              >
                <div className="w-11 h-11 shrink-0 rounded-full bg-[#6b9e2b]/10 flex items-center justify-center">
                  <Plane size={20} className="text-[#6b9e2b]" />
                </div>
                <p className="flex-1 font-[family-name:var(--font-body)] text-[#1a1a2e] text-sm">
                  <span className="font-bold">Need flights too?</span> We book domestic and international air tickets as well.
                </p>
                <ArrowRight size={18} className="text-[#c9a227] group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>
            <p className="flex items-start gap-2 font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs px-1">
              <Info size={14} className="text-[#c9a227] shrink-0 mt-0.5" />
              {HOTEL_NOTE}
            </p>
          </div>
        </section>

        <Faq items={HOTEL_FAQS} title="Hotel Questions, Answered" />

        <ServiceCTA
          heading="Where Are You Staying?"
          subheading="Send us the city, your dates, number of guests and a rough budget. We'll send you options."
          whatsappText="Hi GTT, I'd like to book a hotel."
        />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
