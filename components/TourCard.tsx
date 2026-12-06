import Link from "next/link";
import { ArrowRight, Stamp } from "lucide-react";
import { visaBadge, type Tour } from "@/data/tours";
import MediaFrame from "@/components/MediaFrame";
import PriceTag from "@/components/PriceTag";

const PLACEHOLDERS: Record<string, string> = {
  azerbaijan: "from-[#1a1a2e] via-[#2b2a4a] to-[#5a3a1e]",
  malaysia: "from-[#0f2030] via-[#1d3a4a] to-[#2a4a2a]",
  thailand: "from-[#0b2a3a] via-[#0f4a5a] to-[#2a5a4a]",
  indonesia: "from-[#13261a] via-[#2a4a2a] to-[#5a4a1e]",
  maldives: "from-[#0b2a3a] via-[#0f5a6a] to-[#3a8a8a]",
  "sri-lanka": "from-[#10261a] via-[#1d4a2a] to-[#3a5a2a]",
  turkey: "from-[#2a1a1a] via-[#5a3a2a] to-[#c9a227]/60",
  uzbekistan: "from-[#0f2030] via-[#1d4a5a] to-[#c9a227]/50",
  china: "from-[#2a1414] via-[#4a2a1e] to-[#5a4a2a]",
};

export default function TourCard({
  tour,
  variant = "holiday",
}: {
  tour: Tour;
  /** compact: image, name and price only (homepage grid) */
  variant?: "holiday" | "honeymoon" | "compact";
}) {
  const honeymoon = variant === "honeymoon";
  const blurb = honeymoon && tour.honeymoon ? tour.honeymoon.pitch : tour.summary;
  // Honeymoons are priced to each couple's plan, so honeymoon cards show no price or badge.
  const badge = honeymoon ? null : visaBadge(tour);

  return (
    <Link
      href={`/services/holiday-tours/${tour.slug}`}
      className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-[#e8e0d0] hover:border-[#c9a227] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
    >
      <MediaFrame
        src={tour.image.card}
        alt={tour.destination}
        aspect="aspect-[4/3]"
        placeholder={PLACEHOLDERS[tour.slug]}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
        {badge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 font-[family-name:var(--font-body)] text-[11px] font-bold text-[#3d6b12] shadow-sm">
            <Stamp size={11} /> {badge}
          </span>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-white">
            {tour.destination}
          </h3>
        </div>
      </MediaFrame>

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        {variant !== "compact" && (
          <p className="font-[family-name:var(--font-body)] text-[#5a5a5a] text-sm leading-relaxed mb-5 flex-1">
            {blurb}
          </p>
        )}
        <div className="flex items-end justify-between gap-3 pt-4 border-t border-[#f0e9dc]">
          {honeymoon ? (
            <p className="font-[family-name:var(--font-body)] text-sm font-bold text-[#1a1a2e]">
              Tailor-made
              <span className="block text-[11px] font-normal text-[#7a7a7a] mt-0.5">Priced to your plan</span>
            </p>
          ) : (
            <PriceTag priceFrom={tour.priceFrom} />
          )}
          <span className="inline-flex items-center gap-1 text-[#c9a227] font-[family-name:var(--font-body)] font-bold text-sm whitespace-nowrap">
            View
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
