import { Info } from "lucide-react";
import { formatPKR, LAND_PRICE_NOTE } from "@/lib/site";

interface PriceTagProps {
  /** Per person on twin sharing. */
  priceFrom: number | null;
  tone?: "light" | "dark";
  /** Also show the total for two travellers. */
  showForTwo?: boolean;
  showNote?: boolean;
}

// A destination's starting land price: a starting point, not a fixed package.
export default function PriceTag({ priceFrom, tone = "light", showForTwo = false, showNote = false }: PriceTagProps) {
  const muted = tone === "dark" ? "text-white/60" : "text-[#7a7a7a]";
  const strong = tone === "dark" ? "text-white" : "text-[#1a1a2e]";

  return (
    <div className="font-[family-name:var(--font-body)]">
      {priceFrom ? (
        <>
          <p className={`text-xs ${muted}`}>
            Starting from{" "}
            <span className={`font-[family-name:var(--font-heading)] text-xl font-bold ${strong}`}>
              {formatPKR(priceFrom)}
            </span>{" "}
            per person
          </p>
          {showForTwo && (
            <p className={`text-sm mt-1 ${strong}`}>
              {formatPKR(priceFrom * 2)} <span className={muted}>for two, twin sharing</span>
            </p>
          )}
        </>
      ) : (
        <p className={`text-sm font-bold ${strong}`}>Ask for today&apos;s price</p>
      )}
      <p className={`text-[11px] mt-0.5 ${muted}`}>Land only · flights quoted separately</p>
      {showNote && (
        <p className={`mt-3 flex items-start gap-1.5 text-xs ${muted}`}>
          <Info size={13} className="shrink-0 mt-0.5" />
          {LAND_PRICE_NOTE}
        </p>
      )}
    </div>
  );
}
