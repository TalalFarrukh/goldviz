import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Moon, BedDouble, Plane, Star, Info } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import IncludedLists from "@/components/IncludedLists";
import { Reveal } from "@/components/Motion";
import { PUBLISHED_PACKAGES, findPackage } from "@/data/packages";
import { findTour } from "@/data/tours";
import { FLIGHT_PACKAGE_DISCLAIMER, formatPKR, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLISHED_PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pkg = findPackage(slug);
  const tour = pkg && findTour(pkg.destinationSlug);
  if (!pkg || !tour) return { title: "Package Not Found" };
  return {
    title: `${tour.destination} Package with Flights: ${pkg.title}, ${pkg.nights} Nights`,
    description: `${pkg.summary} Book your ${tour.destination} package with flights from Pakistan with Goldviz Travels & Tours.`,
    alternates: { canonical: `/packages/${pkg.slug}` },
  };
}

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pkg = findPackage(slug);
  const tour = pkg && findTour(pkg.destinationSlug);
  if (!pkg || !tour) notFound();

  // The team asks for departure city and month, then confirms the fare.
  const enquiry = whatsappLink(
    `Hi GTT, I'm interested in the ${tour.destination} "${pkg.title}" package with flights (${pkg.nights} nights).\nMy departure city: \nTravel month: \nNumber of travellers: `
  );

  return (
    <>
      <Navbar />
      <main>
        <ServiceHero
          eyebrow={`${tour.destination} · Flights included`}
          title={`${pkg.title},`}
          highlight={`${pkg.nights} Nights`}
          subtitle={pkg.summary}
          image={tour.image.header}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Packages with Flights", href: "/packages" },
            { label: pkg.title },
          ]}
        />

        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
            <Reveal className="lg:col-span-3">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e] mb-6">
                What&apos;s in This Package
              </h2>
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  { Icon: Moon, text: `${pkg.nights} nights` },
                  { Icon: BedDouble, text: pkg.stay },
                  { Icon: Plane, text: "Return flights" },
                ].map(({ Icon, text }) => (
                  <span key={text} className="inline-flex items-center gap-2 bg-[#faf7f0] border border-[#e8e0d0] rounded-full px-4 py-2 font-[family-name:var(--font-body)] text-sm text-[#1a1a2e]">
                    <Icon size={15} className="text-[#c9a227]" /> {text}
                  </span>
                ))}
              </div>
              <ul className="space-y-3">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 font-[family-name:var(--font-body)] text-[#1a1a2e] text-base">
                    <Star size={18} className="text-[#c9a227] shrink-0 mt-0.5" fill="#c9a227" />
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-2">
              <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0d2016] rounded-3xl p-8 border-2 border-[#c9a227]/30 shadow-xl lg:sticky lg:top-28">
                <p className="font-[family-name:var(--font-body)] text-white/60 text-xs uppercase tracking-widest mb-1">From</p>
                <p className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white">
                  {pkg.pricePerPerson ? formatPKR(pkg.pricePerPerson) : "—"}
                </p>
                <p className="font-[family-name:var(--font-body)] text-white/60 text-sm mb-6">per person · flights included</p>
                <a
                  href={enquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="flight_package"
                  className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1faa53] text-white font-[family-name:var(--font-body)] font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
                >
                  <FaWhatsapp size={18} /> Check price for my dates
                </a>
                <p className="mt-5 flex items-start gap-2 font-[family-name:var(--font-body)] text-white/50 text-xs leading-relaxed">
                  <Info size={14} className="shrink-0 mt-0.5" />
                  {FLIGHT_PACKAGE_DISCLAIMER}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="pb-20 lg:pb-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <IncludedLists inclusions={pkg.inclusions} exclusions={pkg.exclusions} />
            <p className="mt-10 text-center font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm">
              Want different dates, hotels or cities?{" "}
              <Link href={`/services/holiday-tours/${tour.slug}`} className="text-[#c9a227] font-bold hover:underline">
                Plan a tailor-made {tour.destination} trip
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
