import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ServiceCTA from "@/components/ServiceCTA";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import FlightPackages from "@/components/FlightPackages";
import { PUBLISHED_PACKAGES } from "@/data/packages";

export const metadata: Metadata = {
  title: "Tour Packages with Flights from Pakistan",
  description:
    "Ready-to-book holiday packages from Pakistan with return flights, hotels, transfers and tours included. Prices confirmed for your departure city and dates.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  if (PUBLISHED_PACKAGES.length === 0) notFound();

  return (
    <>
      <Navbar />
      <main>
        <ServiceHero
          eyebrow="Packages with Flights"
          title="Ready-to-Book Packages,"
          highlight="Flights Included"
          subtitle="Return flights, hotels, transfers and tours in one price. Choose a package and we'll confirm the fare for your departure city and dates."
          image="/media/headers/flights.webp"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Packages with Flights" }]}
        />
        <FlightPackages tone="white" />
        <ServiceCTA
          heading="Prefer Something Tailor-Made?"
          subheading="Tell us your destination, dates and budget. We'll build a package around you."
          whatsappText="Hi GTT, I'd like a tailor-made holiday package."
        />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
