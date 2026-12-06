import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { Reveal } from "@/components/Motion";
import MediaFrame from "@/components/MediaFrame";
import { HONEYMOON_TOURS } from "@/data/tours";

const HIGHLIGHTS = [
  "Private transfers and tours, never group buses",
  "Destinations, hotels and experiences tailored to you",
  "Visa guidance for both of you",
  "Dates planned around your Walima",
];

export default function HoneymoonSpotlight() {
  const destinations = HONEYMOON_TOURS;

  return (
    <section aria-label="Honeymoon packages" className="py-20 lg:py-28 bg-[#fbf3f0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Visual: M3 large, M1 + M2 small */}
        <Reveal x={-30} y={0} className="order-2 lg:order-1">
          <div className="grid grid-cols-5 gap-4">
            <MediaFrame
              src="/media/honeymoon/mehndi-hands.webp"
              alt="Bride's hands with mehndi and gold bangles held by her husband on a yacht"
              aspect="aspect-[3/4]"
              sizes="(min-width: 1024px) 30vw, 60vw"
              placeholder="from-[#2a1630] via-[#5a2a3a] to-[#c9a227]/70"
              className="col-span-3 rounded-3xl"
            />
            <div className="col-span-2 flex flex-col gap-4 pt-10">
              <MediaFrame
                src="/media/honeymoon/candlelit-dinner.webp"
                alt="Candlelit dinner for two on the beach"
                aspect="aspect-square"
                sizes="(min-width: 1024px) 20vw, 40vw"
                placeholder="from-[#3a1f1a] via-[#7a3a2a] to-[#e8a070]/60"
                className="rounded-3xl"
              />
              <MediaFrame
                src="/media/honeymoon/floating-breakfast.webp"
                alt="Floating breakfast in a villa pool"
                aspect="aspect-square"
                sizes="(min-width: 1024px) 20vw, 40vw"
                placeholder="from-[#0f3a3a] via-[#1d5a4a] to-[#c9a227]/50"
                className="rounded-3xl"
              />
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal x={30} y={0} className="order-1 lg:order-2">
          <p className="flex items-center gap-2 text-[#c26a6a] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
            <Heart size={14} fill="currentColor" /> Honeymoon Packages
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-5 leading-tight">
            Begin Your Forever <span className="text-[#c9a227]">Somewhere Beautiful</span>
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base leading-relaxed mb-7">
            After months of wedding planning, your honeymoon should be the easy
            part. Tell us your dates and what you love, and we&apos;ll handle the
            rest: hotels, transfers, tours and the little surprises.
          </p>
          <ul className="space-y-3 mb-8">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-center gap-3 font-[family-name:var(--font-body)] text-[#1a1a2e] text-sm">
                <Heart size={15} className="text-[#c26a6a] shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mb-9">
            {destinations.map((d) => (
              <Link
                key={d.slug}
                href={`/services/holiday-tours/${d.slug}`}
                className="px-4 py-1.5 rounded-full border border-[#e8d5cc] bg-white text-[#1a1a2e] text-sm font-[family-name:var(--font-body)] hover:border-[#c9a227] hover:text-[#c9a227] transition-colors"
              >
                {d.destination}
              </Link>
            ))}
          </div>

          <Link
            href="/services/honeymoon"
            className="group inline-flex items-center gap-2 bg-[#1a1a2e] hover:bg-[#2a2a4a] text-white font-[family-name:var(--font-body)] font-bold text-sm px-7 py-3.5 rounded-full transition-colors"
          >
            Explore Honeymoon Packages
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
