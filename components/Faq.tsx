import { Plus } from "lucide-react";
import { JsonLd } from "@/lib/schema";

interface FaqItem {
  q: string;
  a: string;
}

// Accessible, JS-free accordion plus FAQPage structured data.
export default function Faq({ items, title = "Frequently Asked Questions" }: { items: FaqItem[]; title?: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section className="py-20 lg:py-24 bg-white">
      <JsonLd data={schema} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e] text-center mb-10">
          {title}
        </h2>
        <div className="divide-y divide-[#e8e0d0] border-y border-[#e8e0d0]">
          {items.map(({ q, a }) => (
            <details key={q} className="group py-5">
              <summary className="flex items-start justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-lg">{q}</span>
                <Plus
                  size={20}
                  className="shrink-0 mt-1 text-[#c9a227] transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="mt-3 font-[family-name:var(--font-body)] text-[#5a5a5a] text-base leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
