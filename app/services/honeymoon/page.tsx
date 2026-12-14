import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import ServiceCTA from "@/components/ServiceCTA";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import TourCard from "@/components/TourCard";
import MediaFrame from "@/components/MediaFrame";
import Faq from "@/components/Faq";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { HONEYMOON_TOURS } from "@/data/tours";
import PackageGrid from "@/components/PackageGrid";
import { packagesIn } from "@/data/packages";
import {
  HONEYMOON_CUSTOMISE,
  HONEYMOON_PROMISES,
  HONEYMOON_STEPS,
  HONEYMOON_FAQS,
} from "@/data/honeymoon";
import { ICONS } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Honeymoon Packages from Pakistan: Maldives, Turkey, Thailand & More",
  description:
    "Honeymoon packages from Pakistan with return air tickets to the Maldives, Thailand and Azerbaijan, plus tailor-made honeymoons to Turkey, Indonesia, Malaysia and Sri Lanka. Hotels, private transfers and tours included.",
  alternates: { canonical: "/services/honeymoon" },
};

// Honeymoon gallery (H2 still + M1, M3, M4). M2 is skipped here because the header (S2) is also a floating breakfast.
const GALLERY: { src: string | null; alt: string; placeholder: string }[] = [
  { src: "/media/hero/honeymoon-mobile.webp", alt: "Couple holding hands on an overwater jetty at sunset", placeholder: "from-[#2a1630] via-[#4a2a3a] to-[#8a5a3a]" },
  { src: "/media/honeymoon/candlelit-dinner.webp", alt: "Candlelit dinner for two on the beach", placeholder: "from-[#2a1630] via-[#4a2a3a] to-[#8a5a3a]" },
  { src: "/media/honeymoon/mehndi-hands.webp", alt: "Bride's hands with mehndi and bangles on a yacht railing", placeholder: "from-[#3a1f1a] via-[#7a3a2a] to-[#c9a227]/70" },
  { src: "/media/honeymoon/old-town-walk.webp", alt: "Couple walking hand in hand through an old town at night", placeholder: "from-[#14142a] via-[#2a2a4a] to-[#5a4a2a]" },
];


export default function HoneymoonPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServiceHero
          eyebrow="Honeymoon Packages"
          title="Your First Journey Together,"
          highlight="Made Unforgettable"
          subtitle="Private villas, candlelit dinners and island escapes, planned around your wedding dates and handled end to end, so the only thing you plan is what to wear."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Honeymoon" }]}
          image="/media/honeymoon/header.webp"
        />

        <PackageGrid
          packages={packagesIn("honeymoon")}
          eyebrow="Ready-to-Book Honeymoons"
          title="Honeymoon Packages"
          subtitle="Flights, hotels, transfers and tours in one price for the two of you. Pick one and we'll confirm it for your dates."
          align="center"
        />

        {/* Destinations */}
        <section className="py-20 lg:py-24 bg-[#faf7f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-12">
              <p className="text-[#c26a6a] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                Tailor-Made Honeymoons
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
                Where Will Your Story Begin?
              </h2>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg max-w-2xl mx-auto">
                Seven places couples from Pakistan love. Want something
                different? We&apos;ll tailor your honeymoon to your dates, budget
                and the trip you have in mind.
              </p>
            </Reveal>

            <StaggerGroup className="flex flex-wrap justify-center gap-6" stagger={0.1}>
              {HONEYMOON_TOURS.map((tour) => (
                <StaggerItem key={tour.slug} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]">
                  <TourCard tour={tour} variant="honeymoon" />
                </StaggerItem>
              ))}
            </StaggerGroup>

            <p className="text-center font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm mt-8">
              Every honeymoon is priced to your plan. Share your dates and a rough budget, and we&apos;ll send you options.
            </p>
          </div>
        </section>

        {/* Promises */}
        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal x={-30} y={0}>
              <div className="grid grid-cols-2 gap-4">
                {GALLERY.map((g, i) => (
                  <MediaFrame
                    key={g.alt}
                    src={g.src}
                    alt={g.alt}
                    aspect="aspect-[4/5]"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    placeholder={g.placeholder}
                    className={`rounded-2xl ${i % 2 === 1 ? "translate-y-8" : ""}`}
                  />
                ))}
              </div>
            </Reveal>

            <Reveal x={30} y={0}>
              <p className="text-[#c26a6a] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                Why Couples Choose Us
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e] mb-8 leading-tight">
                Romantic, Private, and <span className="text-[#c9a227]">Planned Your Way</span>
              </h2>
              <div className="space-y-6">
                {HONEYMOON_PROMISES.map((p) => {
                  const Icon = ICONS[p.icon];
                  return (
                    <div key={p.title} className="flex gap-4">
                      <div className="w-11 h-11 shrink-0 rounded-full bg-[#c26a6a]/10 flex items-center justify-center">
                        {Icon && <Icon size={20} className="text-[#c26a6a]" strokeWidth={1.75} />}
                      </div>
                      <div>
                      <h3 className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-lg mb-1">
                        {p.title}
                      </h3>
                      <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm leading-relaxed">
                        {p.text}
                      </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Customisation */}
        <section className="py-20 lg:py-24 bg-[#1a1a2e] relative overflow-hidden">
          <div className="absolute -top-20 right-0 w-96 h-96 bg-[#c26a6a]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-12">
              <p className="text-[#e8c84a] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
                Tailor-Made
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Built Around the Two of You
              </h2>
              <p className="font-[family-name:var(--font-body)] text-white/60 text-base sm:text-lg max-w-2xl mx-auto">
                No fixed templates. Every honeymoon we plan starts from your
                requirements, and almost everything about it can be shaped.
              </p>
            </Reveal>
            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HONEYMOON_CUSTOMISE.map((c) => {
                const Icon = ICONS[c.icon];
                return (
                  <StaggerItem key={c.title}>
                    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                      {Icon && <Icon size={24} className="text-[#e8c84a] mb-4" strokeWidth={1.5} />}
                      <h3 className="font-[family-name:var(--font-heading)] font-bold text-white text-lg mb-1.5">{c.title}</h3>
                      <p className="font-[family-name:var(--font-body)] text-white/60 text-sm leading-relaxed">{c.text}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
            <p className="text-center font-[family-name:var(--font-body)] text-white/70 text-base mt-10">
              Have something specific in mind? Tell us, and if it&apos;s possible, we&apos;ll plan it.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="py-20 lg:py-24 bg-[#faf7f0]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-12">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e]">
                From &ldquo;Qubool Hai&rdquo; to Take-off
              </h2>
            </Reveal>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HONEYMOON_STEPS.map((s, i) => (
                <li key={s.title} className="relative bg-white rounded-2xl p-6 border border-[#e8e0d0]">
                  <span className="font-[family-name:var(--font-display)] text-5xl font-semibold text-[#c9a227]/40 leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-lg mt-3 mb-1.5">{s.title}</h3>
                  <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Faq items={HONEYMOON_FAQS} title="Honeymoon Questions, Answered" />

        <ServiceCTA
          heading="Let's Plan Your Honeymoon"
          subheading="Send us your destination, dates and a rough budget. We'll put together a plan for you to review."
          whatsappText="Hi GTT, we're planning our honeymoon and would love some options."
        />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
