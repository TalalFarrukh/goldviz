import { CheckCircle2, XCircle } from "lucide-react";
import { Reveal } from "@/components/Motion";

export default function IncludedLists({
  inclusions,
  exclusions,
  includedTitle = "Included",
}: {
  inclusions: string[];
  exclusions: string[];
  includedTitle?: string;
}) {
  return (
    <div className={`grid grid-cols-1 gap-6 ${exclusions.length > 0 ? "md:grid-cols-2" : "max-w-2xl mx-auto"}`}>
      <Reveal x={-20} y={0} className="bg-[#6b9e2b]/5 rounded-3xl p-8 border border-[#6b9e2b]/20">
        <h3 className="flex items-center gap-3 font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-xl mb-5">
          <CheckCircle2 size={22} className="text-[#6b9e2b]" strokeWidth={2} />
          {includedTitle}
        </h3>
        <ul className="space-y-2.5">
          {inclusions.map((item) => (
            <li key={item} className="flex items-start gap-2.5 font-[family-name:var(--font-body)] text-[#1a1a2e] text-sm">
              <CheckCircle2 size={16} className="text-[#6b9e2b] shrink-0 mt-0.5" strokeWidth={2} />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
      {exclusions.length > 0 && (
      <Reveal x={20} y={0} delay={0.1} className="bg-[#faf7f0] rounded-3xl p-8 border border-[#e8e0d0]">
        <h3 className="flex items-center gap-3 font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-xl mb-5">
          <XCircle size={22} className="text-[#7a7a7a]" strokeWidth={2} />
          Not Included
        </h3>
        <ul className="space-y-2.5">
          {exclusions.map((item) => (
            <li key={item} className="flex items-start gap-2.5 font-[family-name:var(--font-body)] text-[#1a1a2e] text-sm">
              <XCircle size={16} className="text-[#7a7a7a] shrink-0 mt-0.5" strokeWidth={2} />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
      )}
    </div>
  );
}
