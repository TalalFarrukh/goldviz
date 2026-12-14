import { Plane, Stamp, BedDouble, Car, Compass, Coffee, type LucideIcon } from "lucide-react";
import type { QuickInclude } from "@/data/packages";

const ITEMS: Record<QuickInclude, { label: string; Icon: LucideIcon }> = {
  flights: { label: "Return tickets", Icon: Plane },
  visa: { label: "Visa", Icon: Stamp },
  hotel: { label: "Hotel", Icon: BedDouble },
  transfers: { label: "Transfers", Icon: Car },
  tours: { label: "Tours", Icon: Compass },
  breakfast: { label: "Breakfast", Icon: Coffee },
};

// Icon row of what a package includes (matches the package creatives).
export default function QuickIncludes({
  items,
  tone = "light",
  size = "sm",
}: {
  items: QuickInclude[];
  tone?: "light" | "dark";
  size?: "sm" | "md";
}) {
  const md = size === "md";
  return (
    <ul className={`grid gap-2 ${md ? "grid-cols-5 gap-3" : "grid-cols-5"}`} aria-label="Included in this package">
      {items.map((key) => {
        const { label, Icon } = ITEMS[key];
        return (
          <li key={key} className="flex flex-col items-center text-center gap-1.5">
            <span
              className={`flex items-center justify-center rounded-full ${md ? "w-11 h-11" : "w-9 h-9"} ${
                tone === "dark" ? "bg-white/10 text-[#e8c84a]" : "bg-[#c9a227]/10 text-[#b08d1e]"
              }`}
            >
              <Icon size={md ? 19 : 16} strokeWidth={1.75} />
            </span>
            <span
              className={`font-[family-name:var(--font-body)] font-bold uppercase tracking-wide leading-tight ${
                md ? "text-[10px] sm:text-[11px]" : "text-[9px]"
              } ${tone === "dark" ? "text-white/70" : "text-[#5a5a5a]"}`}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
