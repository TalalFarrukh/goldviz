// Fixed packages WITH flights. These are the ready-made, lowest-priced packages.
// They appear on the site only when `published: true`. With none published,
// every "Packages with Flights" section hides itself.
//
// Departure city and validity are intentionally not shown: the team confirms
// the fare for the customer's city and month at booking (see FLIGHT_PACKAGE_DISCLAIMER).

export interface FlightPackage {
  slug: string;
  /** Must match a slug in data/tours.ts */
  destinationSlug: string;
  title: string;
  nights: number;
  summary: string;
  highlights: string[];
  /** e.g. "4★ hotels or similar" */
  stay: string;
  inclusions: string[];
  exclusions: string[];
  /** Per person, twin sharing, including return economy flights. */
  pricePerPerson: number | null;
  published: boolean;
}

export const FLIGHT_PACKAGES: FlightPackage[] = [
  {
    slug: "maldives-4-nights",
    destinationSlug: "maldives",
    title: "Maldives Getaway",
    nights: 4,
    summary: "Four nights on a resort island with transfers and breakfast, flights included.",
    highlights: ["Resort island stay", "Return speedboat transfers", "Daily breakfast"],
    stay: "Beach villa or similar",
    inclusions: ["Return economy flights", "Resort accommodation", "Daily breakfast", "Speedboat transfers"],
    exclusions: ["Excursions", "Travel insurance", "Personal expenses"],
    pricePerPerson: null,
    published: false,
  },
  {
    slug: "thailand-4-nights",
    destinationSlug: "thailand",
    title: "Bangkok & Pattaya",
    nights: 4,
    summary: "Two nights in Bangkok and two in Pattaya with tours and transfers, flights included.",
    highlights: ["Bangkok city tour", "Coral Island tour", "Private transfers"],
    stay: "4★ hotels or similar",
    inclusions: ["Return economy flights", "Hotel accommodation", "Daily breakfast", "Bangkok city tour", "Coral Island tour", "Private transfers"],
    exclusions: ["Visa fees", "Travel insurance", "Personal expenses"],
    pricePerPerson: null,
    published: false,
  },
  {
    slug: "azerbaijan-4-nights",
    destinationSlug: "azerbaijan",
    title: "Baku & Shahdag",
    nights: 4,
    summary: "Baku city and Absheron tours plus a night in the Shahdag mountains, flights included.",
    highlights: ["City tour (old & new)", "Absheron tour", "Shahdag cable car"],
    stay: "4★ hotels or similar",
    inclusions: ["Return economy flights", "E-visa processing", "Hotel accommodation", "Daily breakfast", "City, Absheron and Shahdag tours", "Airport transfers"],
    exclusions: ["Travel insurance", "Personal expenses", "Meals not specified"],
    pricePerPerson: null,
    published: false,
  },
];

export const PUBLISHED_PACKAGES = FLIGHT_PACKAGES.filter((p) => p.published && p.pricePerPerson);

export function findPackage(slug: string) {
  return PUBLISHED_PACKAGES.find((p) => p.slug === slug);
}

export function packagesFor(destinationSlug: string) {
  return PUBLISHED_PACKAGES.filter((p) => p.destinationSlug === destinationSlug);
}
