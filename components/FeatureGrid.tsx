import { StaggerGroup, StaggerItem } from "@/components/Motion";
import { ICONS } from "@/lib/icons";

// Icon cards used on service pages. Icons are names from lib/icons.ts.
export default function FeatureGrid({ items }: { items: { icon: string; title: string; text: string }[] }) {
  return (
    <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map(({ icon, title, text }) => {
        const Icon = ICONS[icon];
        return (
          <StaggerItem key={title}>
            <div className="group h-full bg-white rounded-2xl p-6 shadow-sm border border-[#e8e0d0] hover:shadow-xl hover:border-[#c9a227] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#c9a227] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              <div className="w-12 h-12 rounded-full bg-[#6b9e2b]/10 flex items-center justify-center mb-5 group-hover:bg-[#6b9e2b]/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                {Icon && <Icon size={22} className="text-[#6b9e2b]" strokeWidth={1.75} />}
              </div>
              <h3 className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-lg mb-2 group-hover:text-[#c9a227] transition-colors duration-300">
                {title}
              </h3>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm leading-relaxed">{text}</p>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
