import { Reveal } from "@/components/Motion";

// Numbered "how it works" steps, used on service pages.
export default function StepList({
  title,
  steps,
  className = "bg-[#faf7f0]",
}: {
  title: string;
  steps: { title: string; text: string }[];
  className?: string;
}) {
  const cols = steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <section className={`py-20 lg:py-24 ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e]">{title}</h2>
        </Reveal>
        <ol className={`grid grid-cols-1 sm:grid-cols-2 ${cols} gap-6`}>
          {steps.map((s, i) => (
            <li key={s.title} className="relative bg-white rounded-2xl p-6 border border-[#e8e0d0]">
              <span className="font-[family-name:var(--font-display)] text-5xl font-semibold text-[#c9a227]/40 leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-lg mt-3 mb-1.5">{s.title}</h3>
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
