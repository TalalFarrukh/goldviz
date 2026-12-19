import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight, Heart, Plane, Stamp, Info, Phone, ArrowRight, ArrowDown, CalendarDays, Moon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import IncludedLists from "@/components/IncludedLists";
import QuickIncludes from "@/components/QuickIncludes";
import StepList from "@/components/StepList";
import PackageGrid from "@/components/PackageGrid";
import UmrahRates from "@/components/UmrahRates";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import {
  PUBLISHED_PACKAGES,
  CATEGORY_LABELS,
  CATEGORY_PAGES,
  findPackage,
  relatedPackages,
  packageWhatsAppText,
  upcomingDepartures,
  umrahRouteText,
  type TravelPackage,
} from "@/data/packages";
import { ICONS } from "@/lib/icons";
import { JsonLd, packageSchema } from "@/lib/schema";
import { PACKAGE_DISCLAIMER, UMRAH_PACKAGE_DISCLAIMER, SITE, formatPKR, whatsappLink } from "@/lib/site";

// A package page is a Google Ads landing page: price and the WhatsApp button
// are above the fold on every screen size, and a sticky bar keeps them in
// reach on phones. Keep the price identical to the ad and the creative.

export const dynamicParams = false;
// Re-rendered hourly so departed Umrah groups drop off.
export const revalidate = 3600;

export function generateStaticParams() {
  return PUBLISHED_PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pkg = findPackage(slug);
  if (!pkg) return { title: "Package Not Found" };
  const price = formatPKR(pkg.pricePerPerson!);
  if (pkg.umrah) {
    const departed = upcomingDepartures(pkg).length === 0;
    return {
      title: `${pkg.title} Package from ${pkg.umrah.departureCity}: ${pkg.days} Days, from ${price}`,
      description: `${pkg.days}-day Umrah package from ${pkg.umrah.departureCity}, from ${price} per person. ${pkg.umrah.stays
        .map((s) => `${s.nights} nights ${s.city}`)
        .join(", ")}, ${pkg.umrah.directFlights ? "direct " : ""}${pkg.umrah.airline} flights, Umrah visa, hotels and transport. Book on WhatsApp.`,
      alternates: { canonical: `/packages/${pkg.slug}` },
      ...(departed && { robots: { index: false } }),
    };
  }
  return {
    title: `${pkg.title} Package from Pakistan: ${pkg.days} Days, ${price}`,
    description: `${pkg.days} days / ${pkg.nights} nights from ${price} per person (${pkg.priceBasis})${
      pkg.includesFlights ? " with return air tickets" : ""
    }. ${pkg.summary}`,
    alternates: { canonical: `/packages/${pkg.slug}` },
  };
}

const UMRAH_BOOKING_STEPS = [
  { title: "Pick your date and room", text: "Choose a departure, then tap the price for your hotels and room type. WhatsApp opens with your choice filled in." },
  { title: "Confirm your seats", text: "Send us passport copies for everyone travelling. We confirm your seats and the booking." },
  { title: "We handle the rest", text: "Umrah visa, flights, hotels and transport are arranged. You get every document on WhatsApp." },
];

const BOOKING_STEPS = [
  { title: "Message us", text: "Tap the WhatsApp button and tell us your departure city, travel month and number of travellers." },
  { title: "Get your confirmed price", text: "We check flights and hotel availability for your dates and confirm the final price." },
  { title: "Book and pack", text: "Confirm, and we handle the bookings and paperwork. You get everything on WhatsApp." },
];

function PriceCard({ pkg, enquiry }: { pkg: TravelPackage; enquiry: string }) {
  const price = pkg.pricePerPerson!;
  return (
    <div className="bg-[#1a1a2e]/90 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-[#c9a227]/40 shadow-2xl">
      <p className="font-[family-name:var(--font-body)] text-[#e8c84a] text-[11px] font-bold uppercase tracking-widest mb-1">
        {pkg.priceFrom ? "Price per person from" : "Price per person"}
      </p>
      <p className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-bold text-white leading-none">
        {formatPKR(price)}
      </p>
      <p className="font-[family-name:var(--font-body)] text-white/70 text-sm mt-2">
        {pkg.priceBasis}
        {pkg.showForTwo && (
          <>
            {" "}· <span className="text-white font-bold">{formatPKR(price * 2)}</span> for two
          </>
        )}
      </p>

      <div className="my-6 py-5 border-y border-white/10">
        <QuickIncludes items={pkg.quickIncludes} tone="dark" size="md" />
      </div>

      <a
        href={enquiry}
        target="_blank"
        rel="noopener noreferrer"
        data-track="package_price_card"
        className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1faa53] text-white font-[family-name:var(--font-body)] font-bold text-base px-6 py-4 rounded-full transition-colors"
      >
        <FaWhatsapp size={20} /> Book on WhatsApp
      </a>
      <a
        href={SITE.phoneHref}
        data-track="package_price_card"
        className="mt-3 flex items-center justify-center gap-2 border border-white/25 hover:border-white/60 text-white font-[family-name:var(--font-body)] font-bold text-sm px-6 py-3 rounded-full transition-colors"
      >
        <Phone size={16} /> Call {SITE.phoneDisplay}
      </a>
      {pkg.umrah && (
        <a
          href="#rates"
          className="mt-4 flex items-center justify-center gap-1.5 text-[#e8c84a] hover:text-white font-[family-name:var(--font-body)] font-bold text-sm transition-colors"
        >
          See dates and hotel rates <ArrowDown size={15} />
        </a>
      )}
      <p className="mt-5 flex items-start gap-2 font-[family-name:var(--font-body)] text-white/50 text-[11px] leading-relaxed">
        <Info size={13} className="shrink-0 mt-0.5" />
        {pkg.umrah ? UMRAH_PACKAGE_DISCLAIMER : PACKAGE_DISCLAIMER}
      </p>
    </div>
  );
}

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pkg = findPackage(slug);
  if (!pkg) notFound();

  const enquiry = whatsappLink(packageWhatsAppText(pkg));
  const categoryLabel = CATEGORY_LABELS[pkg.category];
  const tailorMadeHref = pkg.destinationSlug ? `/services/holiday-tours/${pkg.destinationSlug}` : CATEGORY_PAGES[pkg.category];
  const related = relatedPackages(pkg);
  const umrah = pkg.umrah;
  const departures = upcomingDepartures(pkg);
  const departed = Boolean(umrah) && departures.length === 0;

  return (
    <>
      <JsonLd data={packageSchema(pkg)} />
      <Navbar />
      <main className="pb-20 lg:pb-0">
        {/* Hero: title on the left, price card on the right (stacked on phones) */}
        <section className="relative bg-[#1a1a2e] pt-28 lg:pt-36 pb-12 lg:pb-20 overflow-hidden">
          <Image src={pkg.image.src} alt={pkg.image.alt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/80 via-[#1a1a2e]/55 to-[#1a1a2e]/95 lg:bg-gradient-to-r lg:from-[#1a1a2e]/90 lg:via-[#1a1a2e]/60 lg:to-[#1a1a2e]/30" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap items-center gap-1.5 text-white/60 text-xs font-[family-name:var(--font-body)]">
                  <li><Link href="/" className="hover:text-white">Home</Link></li>
                  <li><ChevronRight size={12} /></li>
                  <li><Link href="/packages" className="hover:text-white">Packages</Link></li>
                  <li><ChevronRight size={12} /></li>
                  <li className="text-white">{pkg.title}</li>
                </ol>
              </nav>

              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[11px] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                  {pkg.category === "honeymoon" && <Heart size={12} className="text-[#f2a5a5]" fill="#f2a5a5" />}
                  {pkg.category === "umrah" && <Moon size={12} className="text-[#e8c84a]" fill="#e8c84a" />}
                  {categoryLabel} package
                </span>
                {pkg.includesFlights && (
                  <span className="inline-flex items-center gap-1.5 bg-[#c9a227] text-[#1a1a2e] text-[11px] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                    <Plane size={12} /> Flights included
                  </span>
                )}
                {pkg.visaBadge && (
                  <span className="inline-flex items-center gap-1.5 bg-[#6b9e2b] text-white text-[11px] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                    <Stamp size={12} /> {pkg.visaBadge}
                  </span>
                )}
              </div>

              <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-3">
                {pkg.title}
              </h1>
              <p className="flex items-center gap-2 font-[family-name:var(--font-body)] text-[#e8c84a] text-sm sm:text-base font-bold uppercase tracking-[0.2em] mb-5">
                <CalendarDays size={18} /> {pkg.days} days · {pkg.nights} nights
              </p>
              {umrah && (
                <div className="mb-5 space-y-3">
                  <ol className="flex flex-wrap items-center gap-2" aria-label="Nights in each city">
                    {umrah.stays.map((st, i) => (
                      <li key={i} className="flex items-center gap-2">
                        {i > 0 && <span className="text-[#e8c84a] font-bold" aria-hidden>{umrah.staysInOrder ? "→" : "+"}</span>}
                        <span className="border border-[#c9a227]/70 text-white rounded-full px-3.5 py-1.5 font-[family-name:var(--font-body)] text-sm">
                          <strong className="text-[#e8c84a]">{st.nights} nights</strong> {st.city}
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-[family-name:var(--font-body)] text-white text-sm">
                    <Plane size={15} className="text-[#e8c84a]" />
                    <span className="font-bold">{umrahRouteText(umrah)}</span>
                    <span className="text-white/60">
                      {umrah.airline}
                      {umrah.directFlights && " · Direct flights"}
                    </span>
                  </p>
                </div>
              )}
              <p className="font-[family-name:var(--font-body)] text-white/80 text-base sm:text-lg leading-relaxed max-w-xl">
                {pkg.summary}
              </p>
            </div>

            <div className="lg:col-span-5">
              <PriceCard pkg={pkg} enquiry={enquiry} />
            </div>
          </div>
        </section>

        {umrah &&
          (departed ? (
            <section id="rates" className="py-16 bg-[#faf7f0]">
              <div className="max-w-3xl mx-auto px-4 text-center font-[family-name:var(--font-body)]">
                <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#1a1a2e] mb-3">These Groups Have Departed</h2>
                <p className="text-[#7a7a7a] mb-6">Every departure for this package has now left. See our current Umrah packages, or ask us for the next group.</p>
                <Link href="/services/umrah#packages" className="inline-flex items-center gap-2 bg-[#1a1a2e] text-white font-bold text-sm px-6 py-3 rounded-full">
                  Current Umrah packages <ArrowRight size={15} />
                </Link>
              </div>
            </section>
          ) : (
            <UmrahRates pkg={pkg} departures={departures} />
          ))}

        {/* At a glance */}
        {pkg.features.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#faf7f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-10">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                At a Glance
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e]">
                Your {pkg.days} Days, Sorted
              </h2>
            </Reveal>
            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" stagger={0.06}>
              {pkg.features.map(({ label, value, icon }) => {
                const Icon = ICONS[icon];
                return (
                  <StaggerItem key={label} className="h-full">
                    <div className="h-full bg-white rounded-2xl p-5 border border-[#e8e0d0] flex lg:flex-col items-start gap-4 lg:gap-3">
                      <span className="w-11 h-11 shrink-0 rounded-full bg-[#c9a227]/10 flex items-center justify-center">
                        {Icon && <Icon size={20} className="text-[#c9a227]" strokeWidth={1.75} />}
                      </span>
                      <div>
                        <p className="font-[family-name:var(--font-body)] text-[#c9a227] text-[11px] font-bold uppercase tracking-widest mb-1">
                          {label}
                        </p>
                        <p className="font-[family-name:var(--font-heading)] text-[#1a1a2e] text-base font-bold leading-snug">{value}</p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>
        )}

        {/* Included / not included */}
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <IncludedLists inclusions={pkg.inclusions} exclusions={pkg.exclusions} includedTitle="Included in This Package" />
            {pkg.visaInvolved && (
              <p className={`mt-4 font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs ${umrah ? "text-center" : ""}`}>
                {umrah
                  ? "Umrah visa approval is decided solely by the Saudi authorities."
                  : "Visa approval is decided solely by the embassy or immigration authority."}
              </p>
            )}
            <p className="mt-8 text-center font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm">
              Want different dates, hotels or nights?{" "}
              <Link href={tailorMadeHref} className="text-[#c9a227] font-bold hover:underline">
                {umrah ? "Ask us for a custom Umrah package" : `Plan a tailor-made ${pkg.destination} trip`}
              </Link>
              .
            </p>
          </div>
        </section>

        <StepList title="How Booking Works" steps={umrah ? UMRAH_BOOKING_STEPS : BOOKING_STEPS} />

        <PackageGrid
          packages={related}
          eyebrow="You Might Also Like"
          title="More Packages"
          allLink={{ href: "/packages", label: "See all packages" }}
        />
      </main>

      {/* Phones: price and booking always in reach (replaces the floating WhatsApp button here) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#e8e0d0] shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <div className="font-[family-name:var(--font-body)] leading-tight">
            <p className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#1a1a2e]">{formatPKR(pkg.pricePerPerson!)}</p>
            <p className="text-[11px] text-[#7a7a7a]">
              {pkg.priceFrom ? "from, " : ""}per person · {pkg.priceBasis}
            </p>
          </div>
          <a
            href={enquiry}
            target="_blank"
            rel="noopener noreferrer"
            data-track="package_sticky_bar"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1faa53] text-white font-[family-name:var(--font-body)] font-bold text-sm px-5 py-3 rounded-full transition-colors"
          >
            <FaWhatsapp size={18} /> Book now <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <Footer />
      <ScrollToTopButton />
    </>
  );
}
