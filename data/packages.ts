// Fixed, ready-to-book packages (honeymoon, holiday and, later, Umrah).
// Each published package gets its own page at /packages/<slug>, built to be a
// Google Ads landing page, and is listed on:
//   - /packages (all packages, grouped by category)
//   - its section page (Honeymoon page, or the destination's country page)
//   - the homepage, if `featured`
// A package appears only when `published: true` and it has a price.
//
// Keep prices and inclusions exactly as on the package creative: ads must show
// the same price as the landing page. No travel dates: the team confirms the
// final price for the customer's departure city and dates at booking.

export type PackageCategory = "honeymoon" | "holiday" | "umrah";

export const CATEGORY_LABELS: Record<PackageCategory, string> = {
  honeymoon: "Honeymoon",
  holiday: "Holidays",
  umrah: "Umrah",
};

/** Section page each category belongs to (breadcrumbs, "see also" links). */
export const CATEGORY_PAGES: Record<PackageCategory, string> = {
  honeymoon: "/services/honeymoon",
  holiday: "/services/holiday-tours",
  umrah: "/services/umrah",
};

export type QuickInclude = "flights" | "visa" | "hotel" | "transfers" | "tours" | "breakfast";

export interface PackageFeature {
  /** Short label, e.g. "Breakfast" */
  label: string;
  /** e.g. "Included daily" */
  value: string;
  /** Icon name from lib/icons.ts */
  icon: string;
}

export interface TravelPackage {
  slug: string;
  category: PackageCategory;
  /** Country name shown on cards. Cards are named by country, not city. */
  destination: string;
  /** Slug in data/tours.ts, for holiday and honeymoon packages. */
  destinationSlug?: string;
  title: string;
  days: number;
  nights: number;
  summary: string;
  /** The at-a-glance row from the package creative. */
  features: PackageFeature[];
  inclusions: string[];
  exclusions: string[];
  includesFlights: boolean;
  /** Icon row on cards and the package page, in this order. */
  quickIncludes: QuickInclude[];
  /** Shown as a badge, e.g. "Visa included", "Free visa on arrival". */
  visaBadge?: string;
  /** Show the "visa decided by the embassy" line under the lists. */
  visaInvolved: boolean;
  pricePerPerson: number | null;
  /** e.g. "double sharing" */
  priceBasis: string;
  /** Also show the total for two people. */
  showForTwo: boolean;
  image: { src: string; alt: string };
  featured: boolean;
  published: boolean;
}

export const PACKAGES: TravelPackage[] = [
  {
    slug: "azerbaijan-honeymoon-5-days",
    category: "honeymoon",
    destination: "Azerbaijan",
    destinationSlug: "azerbaijan",
    title: "Azerbaijan Honeymoon",
    days: 5,
    nights: 4,
    summary:
      "Four nights in Baku's Old City, a private full-day tour of old and modern Baku, return air tickets, e-visa and private transfers.",
    features: [
      { label: "4 nights", value: "Old City hotel, double room", icon: "BedDouble" },
      { label: "Breakfast", value: "Included daily", icon: "Coffee" },
      { label: "Full-day tour", value: "Private: Old City & modern Baku", icon: "Compass" },
      { label: "Transfers", value: "Private, arrival & departure", icon: "Car" },
      { label: "E-visa", value: "Included", icon: "Stamp" },
    ],
    inclusions: [
      "Return air tickets",
      "Azerbaijan e-visa",
      "4 nights in an Old City hotel, double room",
      "Daily breakfast",
      "Private full-day tour of the Old City and modern Baku",
      "Private airport transfers on arrival and departure",
    ],
    exclusions: ["Lunches and dinners", "Travel insurance (available separately)", "Personal expenses"],
    includesFlights: true,
    quickIncludes: ["flights", "visa", "hotel", "transfers", "tours"],
    visaBadge: "E-visa included",
    visaInvolved: true,
    pricePerPerson: 250000,
    priceBasis: "double sharing",
    showForTwo: true,
    image: { src: "/media/packages/azerbaijan-honeymoon.webp", alt: "A couple walking hand in hand through a lantern-lit lane of Baku's Old City, the Flame Towers in the distance" },
    featured: true,
    published: true,
  },
  {
    slug: "thailand-honeymoon-5-days",
    category: "honeymoon",
    destination: "Thailand",
    destinationSlug: "thailand",
    title: "Thailand Honeymoon",
    days: 5,
    nights: 4,
    summary:
      "Two nights in Pattaya and two in Bangkok in 4-star pool-view rooms, a Coral Island speedboat trip with lunch, return air tickets, visa and private transfers.",
    features: [
      { label: "Pattaya", value: "2 nights, 4-star, pool view double", icon: "BedDouble" },
      { label: "Bangkok", value: "2 nights, 4-star, pool view double", icon: "Building2" },
      { label: "Transfers", value: "Private: airport, Pattaya, Bangkok, airport", icon: "Car" },
      { label: "Coral Island", value: "Speedboat trip with lunch", icon: "Ship" },
      { label: "Also included", value: "Daily breakfast & visa", icon: "Stamp" },
    ],
    inclusions: [
      "Return air tickets",
      "Thailand visa",
      "2 nights in Pattaya, 4-star hotel, pool view double room",
      "2 nights in Bangkok, 4-star hotel, pool view double room",
      "Daily breakfast",
      "Coral Island speedboat trip with lunch",
      "Private transfers: airport to Pattaya, Pattaya to Bangkok, Bangkok to airport",
    ],
    exclusions: ["Lunches and dinners, except the Coral Island lunch", "Travel insurance (available separately)", "Personal expenses"],
    includesFlights: true,
    quickIncludes: ["flights", "visa", "hotel", "transfers", "tours"],
    visaBadge: "Visa included",
    visaInvolved: true,
    pricePerPerson: 285000,
    priceBasis: "double sharing",
    showForTwo: true,
    image: { src: "/media/packages/thailand-honeymoon.webp", alt: "A couple walking hand in hand along a white sand island beach near Pattaya, a speedboat moored in the turquoise water" },
    featured: true,
    published: true,
  },
  {
    slug: "maldives-honeymoon-5-days",
    category: "honeymoon",
    destination: "Maldives",
    destinationSlug: "maldives",
    title: "Maldives Honeymoon",
    days: 5,
    nights: 4,
    summary:
      "Four nights at a beachfront 3-star hotel in a pool-view double room, a full-day snorkelling, dolphin and sandbank trip with lunch, return air tickets and speedboat transfers.",
    features: [
      { label: "4 nights", value: "Beachfront 3-star, pool view double", icon: "BedDouble" },
      { label: "Breakfast", value: "Included daily", icon: "Coffee" },
      { label: "Full-day trip", value: "Snorkel at 3 spots, dolphins & sandbank, lunch", icon: "Ship" },
      { label: "Transfers", value: "Speedboat airport transfers", icon: "Car" },
      { label: "Visa", value: "Free on arrival", icon: "Stamp" },
    ],
    inclusions: [
      "Return air tickets",
      "4 nights at a beachfront 3-star hotel, pool view double room",
      "Daily breakfast",
      "Full-day trip: snorkelling at 3 spots, dolphin watching and a sandbank, with lunch",
      "Speedboat airport transfers",
    ],
    exclusions: ["Lunches and dinners, except on the full-day trip", "Travel insurance (available separately)", "Personal expenses"],
    includesFlights: true,
    quickIncludes: ["flights", "hotel", "transfers", "tours", "breakfast"],
    visaBadge: "Free visa on arrival",
    visaInvolved: true,
    pricePerPerson: 300000,
    priceBasis: "double sharing",
    showForTwo: true,
    image: { src: "/media/packages/maldives-honeymoon.webp", alt: "A couple walking beside a beachfront hotel pool in the Maldives at sunset" },
    featured: true,
    published: true,
  },
];

export const PUBLISHED_PACKAGES = PACKAGES.filter((p) => p.published && p.pricePerPerson);

export const FEATURED_PACKAGES = PUBLISHED_PACKAGES.filter((p) => p.featured);

export const PACKAGE_CATEGORIES = (Object.keys(CATEGORY_LABELS) as PackageCategory[]).filter((c) =>
  PUBLISHED_PACKAGES.some((p) => p.category === c)
);

export function findPackage(slug: string) {
  return PUBLISHED_PACKAGES.find((p) => p.slug === slug);
}

/** Holiday packages for a destination's country page. Honeymoon packages stay on the Honeymoon page. */
export function holidayPackagesFor(destinationSlug: string) {
  return PUBLISHED_PACKAGES.filter((p) => p.category === "holiday" && p.destinationSlug === destinationSlug);
}

export function packagesIn(category: PackageCategory) {
  return PUBLISHED_PACKAGES.filter((p) => p.category === category);
}

/** Related packages for the bottom of a package page. */
export function relatedPackages(pkg: TravelPackage, limit = 3) {
  return PUBLISHED_PACKAGES.filter((p) => p.slug !== pkg.slug)
    .sort((a, b) => Number(b.category === pkg.category) - Number(a.category === pkg.category))
    .slice(0, limit);
}

export function packageWhatsAppText(pkg: TravelPackage) {
  return `Hi GTT, I'm interested in the ${pkg.title} package (${pkg.days} days / ${pkg.nights} nights).\nDeparture city: \nTravel month: \nNumber of travellers: `;
}
