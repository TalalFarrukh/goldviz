import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ServiceCTA from "@/components/ServiceCTA";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import PackageGrid from "@/components/PackageGrid";
import { livePackages, packageCategories, CATEGORY_LABELS, packagesIn, type PackageCategory } from "@/data/packages";
import { formatPKR } from "@/lib/site";

// Re-rendered hourly so Umrah groups drop off once they have departed.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const lowest = Math.min(...livePackages().map((p) => p.pricePerPerson!));
  return {
    title: "Travel Packages from Pakistan: Umrah, Honeymoon & Holidays",
    description: `Ready-to-book Umrah, honeymoon and holiday packages from Pakistan with return air tickets and hotels, from ${formatPKR(
      lowest
    )} per person. Book on WhatsApp with Goldviz Travels & Tours.`,
    alternates: { canonical: "/packages" },
  };
}

const SECTION_COPY: Record<PackageCategory, { title: string; subtitle: string }> = {
  honeymoon: {
    title: "Honeymoon Packages",
    subtitle: "Ready-made honeymoons with flights, hotels, transfers and tours for the two of you.",
  },
  holiday: {
    title: "Holiday Packages",
    subtitle: "Complete holidays with flights, hotels, transfers and tours in one price.",
  },
  umrah: {
    title: "Umrah Packages",
    subtitle: "Group Umrah packages with Umrah visa, return flights, hotels and transport. Pick your hotels and room type.",
  },
};

export default function PackagesPage() {
  const categories = packageCategories();
  if (categories.length === 0) notFound();

  return (
    <>
      <Navbar />
      <main>
        <ServiceHero
          eyebrow="Ready-to-Book Packages"
          title="Pick a Package,"
          highlight="We Handle the Rest"
          subtitle="Flights and hotels in one price. Choose a package and book it with us on WhatsApp."
          image="/media/headers/packages.webp"
          imagePosition="object-[70%_50%] lg:object-center"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Packages" }]}
        />

        {categories.length > 1 && (
          <nav aria-label="Package types" className="sticky top-16 z-30 bg-white/95 backdrop-blur border-b border-[#e8e0d0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-2 py-3 overflow-x-auto">
              {categories.map((c) => (
                <a
                  key={c}
                  href={`#${c}`}
                  className="shrink-0 px-4 py-2 rounded-full border border-[#e8e0d0] hover:border-[#c9a227] text-[#1a1a2e] text-sm font-[family-name:var(--font-body)] font-bold transition-colors"
                >
                  {CATEGORY_LABELS[c]} ({packagesIn(c).length})
                </a>
              ))}
            </div>
          </nav>
        )}

        {categories.map((c, i) => (
          <PackageGrid
            key={c}
            id={c}
            packages={packagesIn(c)}
            eyebrow={CATEGORY_LABELS[c]}
            title={SECTION_COPY[c].title}
            subtitle={SECTION_COPY[c].subtitle}
            tone={i % 2 === 0 ? "white" : "cream"}
          />
        ))}

        <ServiceCTA
          heading="Prefer Something Tailor-Made?"
          subheading="Tell us your destination, dates and budget. We'll build a package around you."
          whatsappText="Hi GTT, I'd like a tailor-made travel package."
        />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
