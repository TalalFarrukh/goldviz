import Link from "next/link";
import { ArrowRight, CalendarDays, Heart, Moon, Plane, Stamp } from "lucide-react";
import type { TravelPackage } from "@/data/packages";
import { CATEGORY_LABELS, formatDate, upcomingDepartures } from "@/data/packages";
import MediaFrame from "@/components/MediaFrame";
import QuickIncludes from "@/components/QuickIncludes";
import { formatPKR } from "@/lib/site";

export default function PackageCard({ pkg }: { pkg: TravelPackage }) {
  const price = pkg.pricePerPerson!;
  const departures = upcomingDepartures(pkg);
  return (
    <Link
      href={`/packages/${pkg.slug}`}
      className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-[#e8e0d0] hover:border-[#c9a227] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
    >
      <MediaFrame src={pkg.image.src} alt={pkg.image.alt} aspect="aspect-[16/10]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/10" />
        <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 bg-white/95 text-[#1a1a2e] text-[11px] font-[family-name:var(--font-body)] font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">
            {pkg.category === "honeymoon" && <Heart size={12} className="text-[#c26a6a]" fill="#c26a6a" />}
            {pkg.category === "umrah" && <Moon size={12} className="text-[#c9a227]" fill="#c9a227" />}
            {CATEGORY_LABELS[pkg.category]}
          </span>
          {pkg.includesFlights && (
            <span className="inline-flex items-center gap-1.5 bg-[#c9a227] text-[#1a1a2e] text-[11px] font-[family-name:var(--font-body)] font-bold px-3 py-1.5 rounded-full">
              <Plane size={12} /> Flights included
            </span>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-white/85 text-xs font-[family-name:var(--font-body)] font-bold uppercase tracking-widest mb-1">
            {pkg.days} days · {pkg.nights} nights
          </p>
          <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">{pkg.title}</h3>
        </div>
      </MediaFrame>

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        {pkg.visaBadge && (
          <p className="inline-flex self-start items-center gap-1.5 text-[#6b9e2b] text-[11px] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest mb-3">
            <Stamp size={12} /> {pkg.visaBadge}
          </p>
        )}
        {pkg.umrah && departures.length > 0 && (
          <div className="mb-4 space-y-1.5 font-[family-name:var(--font-body)] text-sm text-[#1a1a2e]">
            <p className="flex items-center gap-2">
              <Plane size={14} className="text-[#c9a227] shrink-0" />
              <span>
                <strong>From {pkg.umrah.departureCity}</strong>
                <span className="text-[#7a7a7a]"> · {pkg.umrah.directFlights ? "direct flights" : pkg.umrah.airline}</span>
              </span>
            </p>
            <p className="flex items-center gap-2">
              <CalendarDays size={14} className="text-[#c9a227] shrink-0" />
              <span>
                <strong>
                  {departures.length} {departures.length === 1 ? "departure" : "departures"}
                </strong>
                <span className="text-[#7a7a7a]">
                  {" "}
                  · {formatDate(departures[0].depart, { day: "numeric", month: "short" })}
                  {departures.length > 1 && ` to ${formatDate(departures[departures.length - 1].depart, { day: "numeric", month: "short" })}`}
                </span>
              </span>
            </p>
          </div>
        )}
        <p className="font-[family-name:var(--font-body)] text-[#5a5a5a] text-sm leading-relaxed mb-5">{pkg.summary}</p>
        <div className="mt-auto">
          <div className="pb-5">
            <QuickIncludes items={pkg.quickIncludes} />
          </div>
          <div className="flex items-end justify-between gap-3 pt-4 border-t border-[#f0e9dc] font-[family-name:var(--font-body)]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#c9a227]">
                {pkg.priceFrom ? "Per person from" : "Price per person"}
              </p>
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1a1a2e] leading-tight">
                {formatPKR(price)}
              </p>
              <p className="text-[11px] text-[#7a7a7a]">
                {pkg.priceBasis}
                {pkg.showForTwo && <> · {formatPKR(price * 2)} for two</>}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[#c9a227] font-bold text-sm whitespace-nowrap">
              View
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
