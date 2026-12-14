import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ServiceCTA from "@/components/ServiceCTA";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { TOURS } from "@/data/tours";
import { packagesIn } from "@/data/packages";

const HOLIDAY_PACKAGES = packagesIn("holiday");
import TourCard from "@/components/TourCard";
import PackageGrid from "@/components/PackageGrid";
import { LAND_PRICE_NOTE, formatPKR } from "@/lib/site";

const LOWEST_PRICE = Math.min(...TOURS.flatMap((t) => (t.priceFrom ? [t.priceFrom] : [])));

export const metadata: Metadata = {
  title: "Holiday Destinations & Tour Packages from Pakistan",
  description:
    `Tailor-made holidays from Pakistan to Thailand, Turkey, the Maldives, Indonesia, Malaysia, Azerbaijan, Sri Lanka, Uzbekistan and China. Land packages from ${formatPKR(LOWEST_PRICE)} per person, most with the visa included.${HOLIDAY_PACKAGES.length ? " Ready-to-book packages with flights too." : ""}`,
  alternates: { canonical: "/services/holiday-tours" },
};

export default function HolidayToursPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServiceHero
          image="/media/headers/holidays.webp"
          eyebrow="Holidays"
          title="Nine Destinations,"
          highlight="Planned Your Way"
          subtitle="Pick a country to see where trips start. Cities, hotels, nights and tours are all tailored to you."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Destinations" },
          ]}
        />

        <PackageGrid
          packages={HOLIDAY_PACKAGES}
          tone="cream"
          title="Packages with Flights"
          subtitle="Ready-to-book packages with return air tickets, hotels, transfers and tours."
          allLink={{ href: "/packages", label: "See all packages" }}
        />

        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-14">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                Destinations
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
                Where Would You Like to Go?
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-2xl mx-auto">
                Starting prices are per person, with the visa included for
                most destinations. Cities, hotels, nights and tours are all
                tailored to you.
              </p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.06}>
              {TOURS.map((tour) => (
                <StaggerItem key={tour.slug} className="h-full">
                  <TourCard tour={tour} />
                </StaggerItem>
              ))}
            </StaggerGroup>
            <p className="text-center font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs mt-6">
              {LAND_PRICE_NOTE}
            </p>
          </div>
        </section>

        <ServiceCTA
          heading="Ready to Plan Your Holiday?"
          subheading="Tell us your destination, departure city, dates and how many are travelling. We'll build the rest."
          whatsappText="Hi GTT, I'd like to plan a holiday."
        />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
