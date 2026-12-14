import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ServiceCTA from "@/components/ServiceCTA";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import PackageGrid from "@/components/PackageGrid";
import { PUBLISHED_PACKAGES, PACKAGE_CATEGORIES, CATEGORY_LABELS, packagesIn, type PackageCategory } from "@/data/packages";
import { formatPKR } from "@/lib/site";

const LOWEST = Math.min(...PUBLISHED_PACKAGES.map((p) => p.pricePerPerson!));

export const metadata: Metadata = {
  title: "Travel Packages from Pakistan: Honeymoon, Holidays & Umrah",
  description: `Ready-to-book travel packages from Pakistan with return air tickets, hotels, transfers and tours, from ${formatPKR(
    LOWEST
  )} per person. Book on WhatsApp with Goldviz Travels & Tours.`,
  alternates: { canonical: "/packages" },
};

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
    subtitle: "Umrah packages with visa, hotels near the Haram, transfers and ziyarat.",
  },
};

export default function PackagesPage() {
  if (PUBLISHED_PACKAGES.length === 0) notFound();

  return (
    <>
      <Navbar />
      <main>
        <ServiceHero
          eyebrow="Ready-to-Book Packages"
          title="Pick a Package,"
          highlight="We Handle the Rest"
          subtitle="Flights, hotels, transfers and tours in one price. Choose a package and we'll confirm it for your departure city and dates on WhatsApp."
          image="/media/headers/packages.webp"
          imagePosition="object-[70%_50%] lg:object-center"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Packages" }]}
        />

        {PACKAGE_CATEGORIES.length > 1 && (
          <nav aria-label="Package types" className="sticky top-16 z-30 bg-white/95 backdrop-blur border-b border-[#e8e0d0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-2 py-3 overflow-x-auto">
              {PACKAGE_CATEGORIES.map((c) => (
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

        {PACKAGE_CATEGORIES.map((c, i) => (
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
