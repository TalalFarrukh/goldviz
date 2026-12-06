import Link from "next/link";
import { ArrowRight, Plane, Moon } from "lucide-react";
import type { FlightPackage } from "@/data/packages";
import { findTour } from "@/data/tours";
import MediaFrame from "@/components/MediaFrame";
import { formatPKR } from "@/lib/site";

export default function FlightPackageCard({ pkg }: { pkg: FlightPackage }) {
  const tour = findTour(pkg.destinationSlug);

  return (
    <Link
      href={`/packages/${pkg.slug}`}
      className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-[#e8e0d0] hover:border-[#c9a227] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
    >
      <MediaFrame src={tour?.image.card ?? null} alt={pkg.title} aspect="aspect-[16/10]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-[#c9a227] text-[#1a1a2e] text-xs font-[family-name:var(--font-body)] font-bold px-3 py-1.5 rounded-full">
          <Plane size={13} /> Flights included
        </span>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-white/80 text-xs font-[family-name:var(--font-body)] font-bold uppercase tracking-widest mb-1">
            {tour?.destination}
          </p>
          <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">{pkg.title}</h3>
        </div>
      </MediaFrame>

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <p className="flex items-center gap-1.5 text-[#6b9e2b] text-xs font-[family-name:var(--font-body)] font-bold uppercase tracking-widest mb-2">
          <Moon size={12} /> {pkg.nights} nights · {pkg.stay}
        </p>
        <p className="font-[family-name:var(--font-body)] text-[#5a5a5a] text-sm leading-relaxed mb-5 flex-1">{pkg.summary}</p>
        <div className="flex items-end justify-between gap-3 pt-4 border-t border-[#f0e9dc]">
          <div className="font-[family-name:var(--font-body)]">
            <p className="text-xs text-[#7a7a7a]">
              From{" "}
              <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#1a1a2e]">
                {pkg.pricePerPerson ? formatPKR(pkg.pricePerPerson) : "—"}
              </span>{" "}
              per person
            </p>
            <p className="text-[11px] text-[#7a7a7a] mt-0.5">Flights included · subject to availability</p>
          </div>
          <span className="inline-flex items-center gap-1 text-[#c9a227] font-[family-name:var(--font-body)] font-bold text-sm whitespace-nowrap">
            View
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
