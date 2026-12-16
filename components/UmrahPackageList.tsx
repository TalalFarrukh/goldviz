"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/Motion";
import PackageCard from "@/components/PackageCard";
import type { TravelPackage } from "@/data/packages";
import { UMRAH_PACKAGE_DISCLAIMER } from "@/lib/site";

// Umrah packages on the Umrah page, with departure-city chips.
// Ads can link straight to a city: /services/umrah?from=islamabad#packages
export default function UmrahPackageList({ packages }: { packages: TravelPackage[] }) {
  const cities = [...new Set(packages.map((p) => p.umrah!.departureCity))];
  const [city, setCity] = useState<string | null>(null);

  useEffect(() => {
    const from = new URLSearchParams(window.location.search).get("from");
    const match = cities.find((c) => c.toLowerCase() === from?.toLowerCase());
    if (match) setCity(match);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (packages.length === 0) return null;
  const shown = city ? packages.filter((p) => p.umrah!.departureCity === city) : packages;

  const chip = (label: string, value: string | null) => (
    <button
      key={label}
      type="button"
      aria-pressed={city === value}
      onClick={() => setCity(value)}
      className={`shrink-0 px-4 py-2 rounded-full border text-sm font-[family-name:var(--font-body)] font-bold transition-colors ${
        city === value ? "bg-[#1a1a2e] border-[#1a1a2e] text-white" : "bg-white border-[#e8e0d0] hover:border-[#c9a227] text-[#1a1a2e]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <section id="packages" className="py-20 lg:py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 max-w-2xl">
          <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
            Ready to Book
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-3">
            Umrah Packages
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg">
            Group departures with Umrah visa, direct return flights, hotels and transport. Pick your date, hotels and room type.
          </p>
        </Reveal>

        {cities.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1 mb-8" role="group" aria-label="Departure city">
            {chip("All departures", null)}
            {cities.map((c) => chip(`From ${c}`, c))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>

        <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs mt-6 max-w-3xl">{UMRAH_PACKAGE_DISCLAIMER}</p>
      </div>
    </section>
  );
}
