import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import TourCard from "@/components/TourCard";
import { TOURS } from "@/data/tours";
import { LAND_PRICE_NOTE } from "@/lib/site";

export default function PopularPackages() {
  return (
    <section aria-label="Destinations" className="py-20 lg:py-28 bg-[#faf7f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
              Destinations
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e]">
              Where Would You Like to Go?
            </h2>
          </div>
          <Link
            href="/services/holiday-tours"
            className="group inline-flex items-center gap-1.5 text-[#1a1a2e] hover:text-[#c9a227] font-[family-name:var(--font-body)] font-bold text-sm transition-colors"
          >
            All destinations
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.06}>
          {TOURS.map((tour) => (
            <StaggerItem key={tour.slug} className="h-full">
              <TourCard tour={tour} variant="compact" />
            </StaggerItem>
          ))}
        </StaggerGroup>
        <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs mt-6">{LAND_PRICE_NOTE}</p>
      </div>
    </section>
  );
}
