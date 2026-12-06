import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import FlightPackageCard from "@/components/FlightPackageCard";
import { PUBLISHED_PACKAGES } from "@/data/packages";
import { FLIGHT_PACKAGE_DISCLAIMER } from "@/lib/site";

// "Packages with Flights" section. Renders nothing until a package is published.
export default function FlightPackages({ tone = "cream" }: { tone?: "cream" | "white" }) {
  if (PUBLISHED_PACKAGES.length === 0) return null;

  return (
    <section
      id="packages-with-flights"
      aria-label="Packages with flights"
      className={`py-20 lg:py-24 ${tone === "white" ? "bg-white" : "bg-[#faf7f0]"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10">
          <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-3">
            Ready to Book
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-3">
            Packages with Flights
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-base max-w-2xl">
            Complete packages with return flights, hotels, transfers and tours. Pick one and we&apos;ll confirm the price for your dates.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.1}>
          {PUBLISHED_PACKAGES.map((pkg) => (
            <StaggerItem key={pkg.slug} className="h-full">
              <FlightPackageCard pkg={pkg} />
            </StaggerItem>
          ))}
        </StaggerGroup>
        <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs mt-6 max-w-3xl">
          {FLIGHT_PACKAGE_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}
