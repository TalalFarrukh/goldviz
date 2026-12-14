import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PopularPackages from "@/components/PopularPackages";
import PackageGrid from "@/components/PackageGrid";
import { FEATURED_PACKAGES } from "@/data/packages";
import UmrahSpotlight from "@/components/UmrahSpotlight";
import HoneymoonSpotlight from "@/components/HoneymoonSpotlight";
import WhyUs from "@/components/WhyUs";
import TrustBadges from "@/components/TrustBadges";
import HowItWorks from "@/components/HowItWorks";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { JsonLd, travelAgencySchema } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={travelAgencySchema()} />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <PackageGrid
          packages={FEATURED_PACKAGES}
          eyebrow="Ready to Book"
          title="Featured Packages"
          subtitle="Flights, hotels, transfers and tours in one price."
          allLink={{ href: "/packages", label: "See all packages" }}
        />
        <PopularPackages />
        <UmrahSpotlight showPageLink />
        <HoneymoonSpotlight />
        <WhyUs />
        <HowItWorks />
        {/* <Testimonials /> is hidden until we have real customer reviews (data/testimonials.ts). */}
        <TrustBadges />
        <Contact />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
