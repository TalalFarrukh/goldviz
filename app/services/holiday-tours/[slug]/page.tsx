import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, Moon, BedDouble, Plane, ArrowRight, SlidersHorizontal, Stamp, Users, Sun, Info, CalendarDays, Wallet } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ServiceCTA from "@/components/ServiceCTA";
import PriceTag from "@/components/PriceTag";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import IncludedLists from "@/components/IncludedLists";
import FlightPackageCard from "@/components/FlightPackageCard";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { TOURS, findTour, visaBadge, type VisaStatus } from "@/data/tours";
import { packagesFor } from "@/data/packages";
import { FLIGHT_PACKAGE_DISCLAIMER, formatPKR, whatsappLink } from "@/lib/site";
import { JsonLd, destinationSchema } from "@/lib/schema";

const VISA_LABEL: Record<VisaStatus, string> = {
  included: "Included",
  "on-arrival": "Free on arrival",
  "not-included": "Not included",
};

export function generateStaticParams() {
  return TOURS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = findTour(slug);
  if (!tour) return { title: "Destination Not Found" };
  const badge = visaBadge(tour);
  const lead = tour.priceFrom
    ? `${tour.destination} land packages from ${formatPKR(tour.priceFrom)} per person${badge ? `, ${badge.toLowerCase()}` : ""}.`
    : `Tailor-made ${tour.destination} trips from Pakistan.`;
  return {
    title: `${tour.destination} Tour Packages from Pakistan`,
    description: `${lead} ${tour.summary} Planned your way by Goldviz Travels & Tours.`,
    alternates: { canonical: `/services/holiday-tours/${tour.slug}` },
  };
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = findTour(slug);
  if (!tour) notFound();

  const flightPackages = packagesFor(tour.slug);
  const cheapestFlightPackage = flightPackages
    .filter((p) => p.pricePerPerson)
    .sort((a, b) => a.pricePerPerson! - b.pricePerPerson!)[0];

  const pkg = tour.startingPackage;
  const badge = visaBadge(tour);
  const enquiry = pkg
    ? `Hi GTT, I'm interested in the ${pkg.name} package for ${tour.destination}.`
    : `Hi GTT, I'd like to plan a trip to ${tour.destination}.`;

  const facts = pkg
    ? [
        { Icon: Moon, label: "Duration", value: `${pkg.days} days / ${pkg.nights} nights` },
        { Icon: Users, label: "Priced for", value: "2 adults, twin sharing" },
        { Icon: Stamp, label: "Visa", value: VISA_LABEL[pkg.visa] },
      ]
    : tour.typical
      ? [
          { Icon: CalendarDays, label: "Length", value: tour.typical.length },
          { Icon: BedDouble, label: "Stay", value: tour.typical.stay },
          { Icon: Wallet, label: "Price", value: "Quoted for your plan" },
        ]
      : [];

  return (
    <>
      <Navbar />
      {tour.priceFrom && <JsonLd data={destinationSchema(tour)} />}
      <main>
        <ServiceHero
          eyebrow="Destination"
          title={`${tour.destination}:`}
          highlight={tour.tagline}
          subtitle={tour.intro}
          image={tour.image.header}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Destinations", href: "/services/holiday-tours" },
            { label: tour.destination },
          ]}
        />

        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
            {/* Highlights + typical trip */}
            <div className="lg:col-span-3">
              <Reveal>
                <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                  Highlights
                </p>
                <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e] mb-6">
                  Why People Love {tour.destination}
                </h2>
              </Reveal>
              <StaggerGroup className="space-y-3 mb-12" stagger={0.08}>
                {tour.highlights.map((h) => (
                  <StaggerItem key={h}>
                    <div className="flex items-start gap-3 font-[family-name:var(--font-body)] text-[#1a1a2e] text-base">
                      <Star size={18} className="text-[#c9a227] shrink-0 mt-0.5" fill="#c9a227" />
                      {h}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              {tour.bestTime && (
                <Reveal>
                  <div className="flex items-start gap-3 rounded-2xl bg-[#c9a227]/10 border border-[#c9a227]/25 px-5 py-4 mb-8">
                    <Sun size={20} className="text-[#c9a227] shrink-0 mt-0.5" />
                    <p className="font-[family-name:var(--font-body)] text-[#1a1a2e] text-sm leading-relaxed">
                      <span className="font-bold">Best time to go: </span>
                      {tour.bestTime}
                    </p>
                  </div>
                </Reveal>
              )}

              <Reveal>
                <div className="rounded-3xl border border-[#e8e0d0] bg-[#faf7f0] p-7 sm:p-8">
                  <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-2">
                    {pkg ? "Our Starting Package" : "How We Plan It"}
                  </p>
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1a1a2e] mb-1">
                    {pkg ? pkg.name : `Your ${tour.destination} Trip`}
                  </h3>
                  <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm mb-6">
                    {pkg
                      ? "A ready-made starting point. Keep it as it is, or change anything to suit you."
                      : "Every trip is built from your dates, budget and the places you want to see."}
                  </p>
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {facts.map(({ Icon, label, value }) => (
                      <div key={label}>
                        <dt className="flex items-center gap-1.5 font-[family-name:var(--font-body)] text-[#6b9e2b] text-xs font-bold uppercase tracking-widest mb-1">
                          <Icon size={13} /> {label}
                        </dt>
                        <dd className="font-[family-name:var(--font-body)] text-[#1a1a2e] text-sm font-bold">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  {pkg && (
                    <div className="mt-6">
                      <p className="flex items-center gap-1.5 font-[family-name:var(--font-body)] text-[#6b9e2b] text-xs font-bold uppercase tracking-widest mb-2">
                        <BedDouble size={13} /> Stay
                      </p>
                      <ul className="space-y-1.5">
                        {pkg.stay.map((line) => (
                          <li key={line} className="font-[family-name:var(--font-body)] text-[#1a1a2e] text-sm">
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <p className="mt-6 pt-5 border-t border-[#e8e0d0] flex items-start gap-2 font-[family-name:var(--font-body)] text-[#5a5a5a] text-sm">
                    <SlidersHorizontal size={16} className="text-[#c9a227] shrink-0 mt-0.5" />
                    Cities, number of nights, hotels and tours can all be changed to suit your plans and budget.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Price card */}
            <Reveal delay={0.1} className="lg:col-span-2">
              <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0d2016] rounded-3xl p-8 border-2 border-[#c9a227]/30 shadow-xl lg:sticky lg:top-28">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <p className="font-[family-name:var(--font-body)] text-[#c9a227] text-xs font-bold uppercase tracking-widest">
                    {tour.destination} trips
                  </p>
                  {badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#6b9e2b]/20 border border-[#6b9e2b]/40 px-2.5 py-1 font-[family-name:var(--font-body)] text-[11px] font-bold text-[#a8d46a]">
                      <Stamp size={11} /> {badge}
                    </span>
                  )}
                </div>
                <PriceTag priceFrom={tour.priceFrom} tone="dark" showForTwo showNote={Boolean(tour.priceFrom)} />
                <a
                  href={whatsappLink(enquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="destination_price_card"
                  className="mt-6 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1faa53] text-white font-[family-name:var(--font-body)] font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
                >
                  <FaWhatsapp size={18} /> {pkg ? "Ask about this package" : `Plan my ${tour.destination} trip`}
                </a>

                {cheapestFlightPackage && (
                  <Link
                    href={`/packages/${cheapestFlightPackage.slug}`}
                    className="group mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#c9a227]/40 bg-white/5 hover:bg-white/10 px-4 py-3 transition-colors"
                  >
                    <span className="font-[family-name:var(--font-body)] text-sm text-white/80">
                      <span className="flex items-center gap-1.5 text-[#e8c84a] font-bold text-xs uppercase tracking-widest mb-0.5">
                        <Plane size={12} /> With flights
                      </span>
                      Packages from {formatPKR(cheapestFlightPackage.pricePerPerson!)}
                    </span>
                    <ArrowRight size={16} className="text-[#e8c84a] group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="pb-20 lg:pb-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {pkg ? (
              <IncludedLists inclusions={pkg.included} exclusions={pkg.notIncluded} includedTitle="Included in This Package" />
            ) : (
              tour.typical && (
                <IncludedLists inclusions={tour.typical.included} exclusions={tour.typical.notIncluded} includedTitle="Usually Included" />
              )
            )}
            {pkg && pkg.visa !== "not-included" && (
              <p className="mt-4 font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs">
                Visa approval is decided solely by the embassy or immigration authority.
              </p>
            )}
            {pkg?.note && (
              <p className="mt-6 flex items-start gap-2 rounded-2xl border border-[#e8e0d0] bg-white px-5 py-4 font-[family-name:var(--font-body)] text-[#5a5a5a] text-sm">
                <Info size={16} className="text-[#c9a227] shrink-0 mt-0.5" />
                {pkg.note}
              </p>
            )}
          </div>
        </section>

        {flightPackages.length > 0 && (
          <section className="py-20 lg:py-24 bg-[#faf7f0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="mb-10">
                <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                  Ready to Book
                </p>
                <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e]">
                  {tour.destination} Packages with Flights
                </h2>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {flightPackages.map((pkg) => (
                  <FlightPackageCard key={pkg.slug} pkg={pkg} />
                ))}
              </div>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs mt-6 max-w-3xl">{FLIGHT_PACKAGE_DISCLAIMER}</p>
            </div>
          </section>
        )}

        <ServiceCTA
          heading={`Ready for ${tour.destination}?`}
          subheading="Tell us your dates, departure city and how many are travelling. We'll put together a trip that fits."
          whatsappText={enquiry}
        />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
