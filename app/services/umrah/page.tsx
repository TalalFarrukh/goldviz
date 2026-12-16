import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ServiceCTA from "@/components/ServiceCTA";
import UmrahSpotlight from "@/components/UmrahSpotlight";
import UmrahPackageList from "@/components/UmrahPackageList";
import { packagesIn } from "@/data/packages";
import { formatPKR } from "@/lib/site";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import MediaFrame from "@/components/MediaFrame";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import {
  CheckCircle2,
  Users,
  BedDouble,
  Plane,
  MapPinned,
  UserCheck,
} from "lucide-react";

// Re-rendered hourly so departed Umrah groups drop off.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const packages = packagesIn("umrah");
  const lowest = packages.length ? Math.min(...packages.map((p) => p.pricePerPerson!)) : null;
  return {
    title: "Umrah Packages — Custom Family & Group Journeys",
    description: lowest
      ? `Umrah packages from Pakistan from ${formatPKR(lowest)} per person, with Umrah visa, direct flights, hotels near the Haram and transport. Group and custom Umrah with Goldviz Travels & Tours, TAAP registered.`
      : "Tailored Umrah packages from Goldviz Travels & Tours — visa, hotels near Haram, flights and support throughout your journey. Trusted Umrah agent in Pakistan, TAAP registered.",
    alternates: { canonical: "/services/umrah" },
  };
}

const FEATURES = [
  {
    icon: Users,
    title: "Group & Solo Packages",
    text: "From family travel to solo pilgrims — packages built around your needs and pace.",
  },
  {
    icon: CheckCircle2,
    title: "Visa & Documentation",
    text: "Your Umrah visa is part of the package, with every form prepared and checked for you.",
  },
  {
    icon: BedDouble,
    title: "Hotels Near Haram",
    text: "Stays across budgets, all within easy reach of the Haram.",
  },
  {
    icon: Plane,
    title: "Flights & Transfers",
    text: "Return flight bookings and seamless airport-to-hotel transfers.",
  },
  {
    icon: MapPinned,
    title: "Ziyarat Arrangements",
    text: "Visits to sacred sites in Makkah and Madinah — guided, scheduled, included.",
  },
  {
    icon: UserCheck,
    title: "Experienced Group Leaders",
    text: "Group packages travel with an experienced mu'allim — guidance every step.",
  },
];

export default function UmrahPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServiceHero
          image="/media/headers/umrah.webp"
          imageLayout="right"
          eyebrow="Umrah Packages"
          title="Umrah Packages —"
          highlight="Crafted with Care"
          subtitle="Umrah is more than a trip. We handle every detail with the respect it deserves, so you can focus entirely on your ibadah."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Umrah" },
          ]}
        />

        <UmrahPackageList packages={packagesIn("umrah")} />

        <UmrahSpotlight />

        {/* Features grid */}
        <section className="py-20 lg:py-24 bg-[#faf7f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-14">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                What&apos;s Included
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
                A Complete Umrah Experience
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-2xl mx-auto">
                Every package is built around your family, your budget and your
                comfort — no one-size-fits-all.
              </p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <StaggerItem key={title}>
                  <div className="group h-full bg-white rounded-2xl p-6 shadow-sm border border-[#e8e0d0] hover:shadow-xl hover:border-[#c9a227] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#c9a227] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                    <div className="w-12 h-12 rounded-full bg-[#6b9e2b]/10 flex items-center justify-center mb-5 group-hover:bg-[#6b9e2b]/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon size={22} className="text-[#6b9e2b]" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-lg mb-2 group-hover:text-[#c9a227] transition-colors duration-300">
                      {title}
                    </h3>
                    <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm leading-relaxed">
                      {text}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* Care in the details (U2 + U4) */}
        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl mb-10">
              <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                Care in the Details
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e] leading-tight">
                So Your Mind Stays on <span className="text-[#c9a227]">Your Ibadah</span>
              </h2>
            </Reveal>
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <StaggerItem className="md:col-span-2">
                <figure>
                  <MediaFrame
                    src="/media/umrah/prayer-mat.webp"
                    alt="A prayer mat and tasbih in soft morning light"
                    aspect="aspect-[4/5] md:aspect-auto md:h-[440px]"
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="rounded-3xl"
                  />
                  <figcaption className="mt-4 font-[family-name:var(--font-body)] text-[#5a5a5a] text-sm leading-relaxed">
                    <span className="block font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-lg mb-1">Time for what matters</span>
                    Paperwork, check-ins and transfers are handled, so your days are free for prayer and reflection.
                  </figcaption>
                </figure>
              </StaggerItem>
              <StaggerItem className="md:col-span-3">
                <figure>
                  <MediaFrame
                    src="/media/umrah/dates-hospitality.webp"
                    alt="Dates, Arabic coffee and water served on a carved wooden table"
                    aspect="aspect-[16/10] md:aspect-auto md:h-[440px]"
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="rounded-3xl"
                  />
                  <figcaption className="mt-4 font-[family-name:var(--font-body)] text-[#5a5a5a] text-sm leading-relaxed">
                    <span className="block font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-lg mb-1">Looked after like family</span>
                    Comfortable hotels, a team that answers when you call, and extra care for elders travelling with you.
                  </figcaption>
                </figure>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        <ServiceCTA
          heading="Ready to Plan Your Umrah?"
          subheading="Talk to our team for a tailored package. No commitment — just honest guidance."
          whatsappText="Hi GTT, I'd like to enquire about an Umrah package."
        />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
