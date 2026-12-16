import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import PackageCard from "@/components/PackageCard";
import type { TravelPackage } from "@/data/packages";
import { PACKAGE_DISCLAIMER, UMRAH_PACKAGE_DISCLAIMER, MIXED_PACKAGE_DISCLAIMER } from "@/lib/site";

function disclaimerFor(packages: TravelPackage[]) {
  const umrah = packages.filter((p) => p.umrah).length;
  if (umrah === 0) return PACKAGE_DISCLAIMER;
  return umrah === packages.length ? UMRAH_PACKAGE_DISCLAIMER : MIXED_PACKAGE_DISCLAIMER;
}

// A section of package cards. Renders nothing when there are no packages.
export default function PackageGrid({
  packages,
  eyebrow = "Ready to Book",
  title,
  subtitle,
  tone = "white",
  align = "left",
  allLink,
  id,
}: {
  packages: TravelPackage[];
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "white" | "cream";
  align?: "left" | "center";
  allLink?: { href: string; label: string };
  id?: string;
}) {
  if (packages.length === 0) return null;
  const center = align === "center";

  return (
    <section id={id} className={`py-20 lg:py-24 scroll-mt-20 ${tone === "white" ? "bg-white" : "bg-[#faf7f0]"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal
          className={`mb-10 flex flex-col gap-4 ${center ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"}`}
        >
          <div className={center ? "max-w-2xl" : "max-w-2xl"}>
            <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
              {eyebrow}
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-3">
              {title}
            </h2>
            {subtitle && (
              <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base sm:text-lg">{subtitle}</p>
            )}
          </div>
          {allLink && !center && (
            <Link
              href={allLink.href}
              className="group inline-flex items-center gap-1.5 shrink-0 font-[family-name:var(--font-body)] font-bold text-sm text-[#1a1a2e] hover:text-[#c9a227] transition-colors"
            >
              {allLink.label}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.1}>
          {packages.map((pkg) => (
            <StaggerItem key={pkg.slug} className="h-full">
              <PackageCard pkg={pkg} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className={`font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs mt-6 ${center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}`}>
          {disclaimerFor(packages)}
        </p>
        {allLink && center && (
          <div className="mt-8 text-center">
            <Link
              href={allLink.href}
              className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-body)] font-bold text-sm text-[#1a1a2e] hover:text-[#c9a227] transition-colors"
            >
              {allLink.label}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
