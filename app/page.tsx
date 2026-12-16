import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PopularPackages from "@/components/PopularPackages";
import PackageGrid from "@/components/PackageGrid";
import { featuredPackages } from "@/data/packages";
import UmrahSpotlight from "@/components/UmrahSpotlight";
import HoneymoonSpotlight from "@/components/HoneymoonSpotlight";
import WhyUs from "@/components/WhyUs";
import TrustBadges from "@/components/TrustBadges";
import HowItWorks from "@/components/HowItWorks";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { JsonLd, travelAgencySchema } from "@/lib/schema";

// Re-rendered hourly so Umrah groups drop off once they have departed.
export const revalidate = 3600;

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
          packages={featuredPackages()}
          eyebrow="Ready to Book"
          title="Featured Packages"
          subtitle="Umrah, honeymoon and holiday packages with flights and hotels in one price."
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
