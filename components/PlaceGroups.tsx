import { MapPin } from "lucide-react";
import { Reveal } from "@/components/Motion";

// Region headings with city chips, e.g. "where we fly" or "popular hotel cities".
export default function PlaceGroups({ groups }: { groups: { region: string; places: string[] }[] }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 ${groups.length === 3 ? "lg:grid-cols-3" : ""} gap-5`}>
      {groups.map((g, i) => (
        <Reveal key={g.region} delay={i * 0.05}>
          <div className="h-full bg-white rounded-2xl border border-[#e8e0d0] p-6">
            <p className="flex items-center gap-1.5 font-[family-name:var(--font-body)] text-[#6b9e2b] text-xs font-bold uppercase tracking-widest mb-4">
              <MapPin size={13} /> {g.region}
            </p>
            <div className="flex flex-wrap gap-2">
              {g.places.map((p) => (
                <span
                  key={p}
                  className="px-3 py-1.5 rounded-full bg-[#faf7f0] border border-[#e8e0d0] font-[family-name:var(--font-body)] text-sm font-bold text-[#1a1a2e]"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
