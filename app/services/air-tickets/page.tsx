import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Hotel, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ServiceCTA from "@/components/ServiceCTA";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import FeatureGrid from "@/components/FeatureGrid";
import PlaceGroups from "@/components/PlaceGroups";
import StepList from "@/components/StepList";
import Faq from "@/components/Faq";
import { Reveal } from "@/components/Motion";
import { FLIGHT_FEATURES, FLIGHT_REGIONS, FLIGHT_STEPS, FLIGHT_NOTE, FLIGHT_FAQS } from "@/data/flights";

export const metadata: Metadata = {
  title: "Air Tickets from Pakistan: Domestic & International Flights",
  description:
    "Book domestic and international air tickets from Pakistan with Goldviz Travels & Tours. Fares compared across airlines, group bookings and urgent travel. Authorized agent for FlyJinnah.",
  alternates: { canonical: "/services/air-tickets" },
};

export default function AirTicketsPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServiceHero
          image="/media/headers/flights.webp"
          eyebrow="Air Tickets"
          title="Flights Anywhere,"
          highlight="Booked the Easy Way"
          subtitle="Domestic and international air tickets on most major airlines. Send us your route and dates, and we'll find the right flight for your trip."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/#services" },
            { label: "Air Tickets" },
          ]}
        />

        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-14">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                Why Book with Goldviz
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
                More Than Just a Booking
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-2xl mx-auto">
                Search engines list flights. We find the right one for your
                trip, your group and your budget, and stay with you if plans change.
              </p>
            </Reveal>
            <FeatureGrid items={FLIGHT_FEATURES} />
          </div>
        </section>

        <section className="py-20 lg:py-24 bg-[#faf7f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-12">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                Where We Fly You
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
                Popular Destinations
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-2xl mx-auto">
                A few of the places our customers fly to most. If an airline
                flies there, ask us.
              </p>
            </Reveal>
            <PlaceGroups groups={FLIGHT_REGIONS} />
          </div>
        </section>

        <StepList title="Your Ticket in Three Steps" steps={FLIGHT_STEPS} className="bg-white" />

        <section className="pb-20 lg:pb-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Reveal>
              <Link
                href="/services/hotels"
                className="group flex items-center gap-4 rounded-2xl bg-[#faf7f0] border border-[#e8e0d0] hover:border-[#c9a227] px-6 py-5 transition-colors"
              >
                <div className="w-11 h-11 shrink-0 rounded-full bg-[#6b9e2b]/10 flex items-center justify-center">
                  <Hotel size={20} className="text-[#6b9e2b]" />
                </div>
                <p className="flex-1 font-[family-name:var(--font-body)] text-[#1a1a2e] text-sm">
                  <span className="font-bold">Need a hotel too?</span> We book hotels in many countries, on their own or with your flights.
                </p>
                <ArrowRight size={18} className="text-[#c9a227] group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>
            <p className="flex items-start gap-2 font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs px-1">
              <Info size={14} className="text-[#c9a227] shrink-0 mt-0.5" />
              {FLIGHT_NOTE}
            </p>
          </div>
        </section>

        <Faq items={FLIGHT_FAQS} title="Flight Questions, Answered" />

        <ServiceCTA
          heading="Ready to Book Your Flight?"
          subheading="Send us your route, dates and number of passengers. We'll come back with options."
          whatsappText="Hi GTT, I'd like to book a flight."
        />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
