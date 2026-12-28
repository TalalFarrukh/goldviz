// Fixed, ready-to-book packages (honeymoon, holiday and, later, Umrah).
// Each published package gets its own page at /packages/<slug>, built to be a
// Google Ads landing page, and is listed on:
//   - /packages (all packages, grouped by category)
//   - its section page (Honeymoon page, or the destination's country page)
//   - the homepage, if `featured`
// A package appears only when `published: true` and it has a price.
//
// Keep prices and inclusions exactly as on the package creative: ads must show
// the same price as the landing page.
//
// Honeymoon and holiday packages have no travel dates: the team confirms the
// final price for the customer's departure city and dates at booking.
// Umrah packages are fixed groups with dates, hotel options and room-type
// prices (the `umrah` field). A departure disappears from the site on its
// departure day, and the package disappears once its last departure has left.

export type PackageCategory = "honeymoon" | "holiday" | "umrah";

/** In menu order; also the order of sections on /packages and cards on the homepage. */
export const CATEGORY_LABELS: Record<PackageCategory, string> = {
  umrah: "Umrah",
  honeymoon: "Honeymoon",
  holiday: "Holidays",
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

export type RoomType = "sharing" | "quad" | "triple" | "double";

export const ROOM_LABELS: Record<RoomType, string> = {
  sharing: "Sharing",
  quad: "Quad",
  triple: "Triple",
  double: "Double",
};

export interface UmrahHotel {
  name: string;
  /** Distance to the Haram, e.g. "900 m". Leave out if the hotel runs a shuttle instead. */
  distance?: string;
  /** e.g. "Shuttle", "4-star, shuttle service", "Bab Salam side" */
  note?: string;
}

export interface UmrahHotelOption {
  makkah: UmrahHotel;
  madinah: UmrahHotel;
  /** Per person, PKR. null = not available for this option. */
  prices: Record<RoomType, number | null>;
}

export interface UmrahDeparture {
  /** e.g. "Group 1" */
  label?: string;
  /** YYYY-MM-DD */
  depart: string;
  /** YYYY-MM-DD */
  return: string;
}

export interface UmrahDetails {
  departureCity: string;
  /** e.g. ["Lahore", "Jeddah", "Lahore"]. Leave empty if the creative doesn't give the airports. */
  route: string[];
  airline: string;
  directFlights: boolean;
  /** Nights per city. `inOrder` when the creative gives the order (shown with arrows). */
  stays: { city: "Makkah" | "Madinah"; nights: number }[];
  staysInOrder: boolean;
  departures: UmrahDeparture[];
  options: UmrahHotelOption[];
  notes?: string[];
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
  /** Price is the lowest of several options ("from"). */
  priceFrom?: boolean;
  /** Also show the total for two people. */
  showForTwo: boolean;
  image: { src: string; alt: string };
  featured: boolean;
  published: boolean;
  umrah?: UmrahDetails;
}

const ROOM_TYPES = Object.keys(ROOM_LABELS) as RoomType[];

const UMRAH_INCLUDES: QuickInclude[] = ["visa", "flights", "hotel", "transfers"];

/** Builds an Umrah package from the creative's details; the "from" price is the lowest rate. */
function umrahPackage(p: {
  slug: string;
  title: string;
  days: number;
  nights: number;
  summary: string;
  umrah: UmrahDetails;
  image: { src: string; alt: string };
  featured?: boolean;
  published?: boolean;
}): TravelPackage {
  const { umrah } = p;
  const prices = umrah.options.flatMap((o) => ROOM_TYPES.map((r) => o.prices[r])).filter((n): n is number => n !== null);
  const nightsText = umrah.stays.map((s) => `${s.nights} nights ${s.city}`);
  const flight = `${umrah.airline}${umrah.directFlights ? ", direct" : ""}`;
  return {
    slug: p.slug,
    category: "umrah",
    destination: "Saudi Arabia",
    title: p.title,
    days: p.days,
    nights: p.nights,
    summary: p.summary,
    // The package page shows the stays, route and rates instead.
    features: [],
    inclusions: [
      "Umrah visa",
      umrah.route.length > 0
        ? `Return air tickets: ${umrah.route.join(" – ")}, ${flight}`
        : `Return air tickets from ${umrah.departureCity}, ${flight}`,
      `Hotels: ${nightsText.join(", ")}`,
      "Transport",
      ...(umrah.notes ?? []),
    ],
    exclusions: [],
    includesFlights: true,
    quickIncludes: UMRAH_INCLUDES,
    visaBadge: "Umrah visa included",
    visaInvolved: true,
    pricePerPerson: Math.min(...prices),
    priceBasis: "sharing room",
    priceFrom: true,
    showForTwo: false,
    image: p.image,
    featured: p.featured ?? true,
    published: p.published ?? true,
    umrah,
  };
}

const prices = (sharing: number | null, quad: number, triple: number, double: number) => ({ sharing, quad, triple, double });

export const PACKAGES: TravelPackage[] = [
  umrahPackage({
    slug: "ramadan-last-ashra-eid-umrah-2027",
    title: "Ramadan Last Ashra + Eid Umrah",
    days: 21,
    nights: 20,
    summary:
      "Spend the last ten nights of Ramadan and Eid in the holy cities: 7 nights in Makkah, 8 in Madinah and 5 back in Makkah, with direct flights from Lahore, Umrah visa, hotels and transport.",
    umrah: {
      departureCity: "Lahore",
      route: ["Lahore", "Jeddah", "Lahore"],
      airline: "Saudi Arabian Airlines",
      directFlights: true,
      stays: [
        { city: "Makkah", nights: 7 },
        { city: "Madinah", nights: 8 },
        { city: "Makkah", nights: 5 },
      ],
      staysInOrder: true,
      departures: [
        { label: "Group 1", depart: "2027-02-20", return: "2027-03-12" },
        { label: "Group 2", depart: "2027-02-21", return: "2027-03-13" },
      ],
      options: [
        {
          makkah: { name: "Abraj Al Kiswa", distance: "900 m", note: "4-star, shuttle service" },
          madinah: { name: "Jiwar Al Munawra", distance: "350 m" },
          prices: prices(null, 377000, 417000, 498000),
        },
        {
          makkah: { name: "Abraj Al Kiswa", distance: "900 m", note: "4-star, shuttle service" },
          madinah: { name: "Al Safeer Sakni 1", distance: "450 m", note: "Bab Salam side" },
          prices: prices(356000, 377000, 418000, 500000),
        },
        {
          makkah: { name: "Abraj Al Kiswa", distance: "900 m", note: "4-star, shuttle service" },
          madinah: { name: "Al Safeer Sakni", distance: "750 m" },
          prices: prices(348000, 365000, 402000, 477000),
        },
      ],
      notes: ["Food voucher as per ministry instructions"],
    },
    image: { src: "/media/packages/umrah-ramadan.webp", alt: "The Kaaba at night, the floodlit Masjid al-Haram courtyard filled with pilgrims" },
  }),
  umrahPackage({
    slug: "shaban-ramadan-umrah-karachi-2027",
    title: "Shaban + Ramadan Umrah",
    days: 21,
    nights: 20,
    summary:
      "5 nights in Makkah, 10 in Madinah and 5 back in Makkah, from the end of Shaban into the start of Ramadan, with direct flights from Karachi, Umrah visa, hotels and transport. Six hotel options to suit your budget.",
    umrah: {
      departureCity: "Karachi",
      route: ["Karachi", "Jeddah", "Karachi"],
      airline: "Saudi Arabian Airlines",
      directFlights: true,
      stays: [
        { city: "Makkah", nights: 5 },
        { city: "Madinah", nights: 10 },
        { city: "Makkah", nights: 5 },
      ],
      staysInOrder: true,
      departures: [{ depart: "2027-01-27", return: "2027-02-16" }],
      options: [
        { makkah: { name: "Qila Ajyad", note: "Shuttle" }, madinah: { name: "Manazil Marjan", note: "Shuttle" }, prices: prices(265000, 270000, 295000, 340000) },
        { makkah: { name: "Taj Fiddi", distance: "700–800 m" }, madinah: { name: "Diyar Al Safa", distance: "750 m" }, prices: prices(270000, 280000, 305000, 355000) },
        { makkah: { name: "Mella 2", distance: "650–700 m" }, madinah: { name: "Essa Karim", distance: "600 m" }, prices: prices(295000, 305000, 340000, 405000) },
        { makkah: { name: "Diwan Al Bait", distance: "500–600 m" }, madinah: { name: "Manazil Majd", distance: "500–550 m" }, prices: prices(300000, 315000, 350000, 420000) },
        { makkah: { name: "Areej Al Zahbi", distance: "450–500 m" }, madinah: { name: "Burj Mukhtara", distance: "300–400 m" }, prices: prices(330000, 345000, 390000, 480000) },
        { makkah: { name: "Shams Al Zahbi", distance: "350–400 m" }, madinah: { name: "Ergwan Al Madinah", distance: "200–250 m" }, prices: prices(360000, 380000, 440000, 555000) },
      ],
    },
    image: { src: "/media/packages/umrah-shaban-ramadan-karachi.webp", alt: "The Green Dome and minarets of Masjid an-Nabawi in Madinah under a clear blue sky" },
  }),
  umrahPackage({
    slug: "january-umrah-21-days-2027",
    title: "January Umrah, 21 Days",
    days: 21,
    nights: 20,
    summary:
      "10 nights in Makkah and 10 in Madinah, with direct flights from Islamabad, Umrah visa, hotels and transport. Seven hotel options to suit your budget.",
    umrah: {
      departureCity: "Islamabad",
      route: ["Islamabad", "Jeddah", "Islamabad"],
      airline: "Saudi Arabian Airlines",
      directFlights: true,
      stays: [
        { city: "Makkah", nights: 10 },
        { city: "Madinah", nights: 10 },
      ],
      staysInOrder: false,
      departures: [
        { depart: "2027-01-01", return: "2027-01-20" },
        { depart: "2027-01-13", return: "2027-02-02" },
        { depart: "2027-01-14", return: "2027-02-03" },
        { depart: "2027-01-16", return: "2027-02-05" },
      ],
      options: [
        { makkah: { name: "Doorat Al Akhyar", note: "Shuttle" }, madinah: { name: "Fursan Al Ghad / Abdul Hameed", note: "Shuttle" }, prices: prices(281500, 286500, 295000, 311800) },
        { makkah: { name: "Jadda Al Khalil", distance: "1200 m" }, madinah: { name: "Fursan Al Ghad / Abdul Hameed", note: "Shuttle" }, prices: prices(288800, 292200, 302500, 323100) },
        { makkah: { name: "Jadda Al Khalil", distance: "1200 m" }, madinah: { name: "Wisam Al Madina", distance: "900 m" }, prices: prices(297000, 300000, 312000, 338000) },
        { makkah: { name: "Talal Mashad", distance: "750 m" }, madinah: { name: "Diyar Al Hijaz", distance: "800 m" }, prices: prices(305000, 311000, 327000, 359000) },
        { makkah: { name: "Masarat Silver", distance: "650 m" }, madinah: { name: "Afamia Elite Inn", distance: "750 m" }, prices: prices(312000, 317000, 336000, 373000) },
        { makkah: { name: "Masarat Silver", distance: "650 m" }, madinah: { name: "Wisam International", distance: "400 m" }, prices: prices(329000, 334000, 351000, 396000) },
        { makkah: { name: "Buloorat Al Durrah", distance: "500 m" }, madinah: { name: "Wisam International", distance: "400 m" }, prices: prices(337000, 342000, 367000, 419000) },
      ],
    },
    image: { src: "/media/packages/umrah-january-21-days.webp", alt: "The Green Dome and minarets of Masjid an-Nabawi in Madinah in warm evening sun" },
  }),
  umrahPackage({
    slug: "january-umrah-15-days-2027",
    title: "January Umrah, 15 Days",
    days: 15,
    nights: 14,
    summary:
      "7 nights in Makkah and 7 in Madinah, with direct flights from Islamabad, Umrah visa, hotels and transport. Seven hotel options to suit your budget.",
    umrah: {
      departureCity: "Islamabad",
      route: ["Islamabad", "Jeddah", "Islamabad"],
      airline: "Saudi Arabian Airlines",
      directFlights: true,
      stays: [
        { city: "Makkah", nights: 7 },
        { city: "Madinah", nights: 7 },
      ],
      staysInOrder: false,
      departures: [
        { depart: "2027-01-09", return: "2027-01-23" },
        { depart: "2027-01-10", return: "2027-01-24" },
        { depart: "2027-01-12", return: "2027-01-26" },
        { depart: "2027-01-13", return: "2027-01-27" },
        { depart: "2027-01-15", return: "2027-01-29" },
        { depart: "2027-01-17", return: "2027-01-31" },
        { depart: "2027-01-24", return: "2027-02-07" },
      ],
      options: [
        { makkah: { name: "Doorat Al Akhyar", note: "Shuttle" }, madinah: { name: "Fursan Al Ghad / Abdul Hameed", note: "Shuttle" }, prices: prices(275500, 279000, 285000, 297000) },
        { makkah: { name: "Jadda Al Khalil", distance: "1200 m" }, madinah: { name: "Fursan Al Ghad / Abdul Hameed", note: "Shuttle" }, prices: prices(280500, 283000, 290150, 304500) },
        { makkah: { name: "Jadda Al Khalil", distance: "1200 m" }, madinah: { name: "Wisam Al Madina", distance: "900 m" }, prices: prices(286000, 288000, 297000, 315000) },
        { makkah: { name: "Talal Mashad", distance: "750 m" }, madinah: { name: "Diyar Al Hijaz", distance: "800 m" }, prices: prices(292000, 296000, 307000, 330000) },
        { makkah: { name: "Masarat Silver", distance: "650 m" }, madinah: { name: "Afamia Elite Inn", distance: "750 m" }, prices: prices(297000, 301000, 314000, 340000) },
        { makkah: { name: "Masarat Silver", distance: "650 m" }, madinah: { name: "Wisam International", distance: "400 m" }, prices: prices(309000, 315000, 324000, 356000) },
        { makkah: { name: "Buloorat Al Durrah", distance: "500 m" }, madinah: { name: "Wisam International", distance: "400 m" }, prices: prices(314000, 320000, 332000, 367000) },
      ],
    },
    image: { src: "/media/packages/umrah-january-15-days.webp", alt: "Pilgrims in white ihram walking across the courtyard toward the Kaaba" },
  }),
  umrahPackage({
    slug: "welcome-ramadan-umrah-21-days-2027",
    title: "Welcome to Ramadan Umrah, 21 Days",
    days: 21,
    nights: 20,
    summary:
      "4 nights in Makkah, 10 in Madinah and 6 back in Makkah, with direct flights from Islamabad, Umrah visa, hotels and transport. Four hotel options to suit your budget.",
    umrah: {
      departureCity: "Islamabad",
      route: ["Islamabad", "Jeddah", "Islamabad"],
      airline: "Saudi Arabian Airlines",
      directFlights: true,
      stays: [
        { city: "Makkah", nights: 4 },
        { city: "Madinah", nights: 10 },
        { city: "Makkah", nights: 6 },
      ],
      staysInOrder: true,
      departures: [
        { depart: "2027-01-21", return: "2027-02-10" },
      ],
      options: [
        { makkah: { name: "Talal Mashad", distance: "750 m" }, madinah: { name: "Diyar Al Hijaz", distance: "800 m" }, prices: prices(325000, 330000, 350000, 389000) },
        { makkah: { name: "Masarat Silver", distance: "650 m" }, madinah: { name: "Afamia Elite Inn", distance: "750 m" }, prices: prices(333000, 339000, 361000, 405000) },
        { makkah: { name: "Masarat Silver", distance: "650 m" }, madinah: { name: "Wisam International", distance: "400 m" }, prices: prices(350000, 360000, 376000, 428000) },
        { makkah: { name: "Buloorat Al Durrah", distance: "500 m" }, madinah: { name: "Wisam International", distance: "400 m" }, prices: prices(361000, 371000, 393000, 429000) },
      ],
    },
    image: { src: "/media/packages/umrah-welcome-ramadan-21-days.webp", alt: "The giant umbrellas over the marble courtyard of Masjid an-Nabawi in Madinah" },
  }),
  umrahPackage({
    slug: "welcome-ramadan-umrah-15-days-2027",
    title: "Welcome to Ramadan Umrah, 15 Days",
    days: 15,
    nights: 14,
    summary:
      "4 nights in Makkah, 7 in Madinah and 3 back in Makkah, with direct flights from Islamabad, Umrah visa, hotels and transport. Four hotel options to suit your budget.",
    umrah: {
      departureCity: "Islamabad",
      route: ["Islamabad", "Jeddah", "Islamabad"],
      airline: "Saudi Arabian Airlines",
      directFlights: true,
      stays: [
        { city: "Makkah", nights: 4 },
        { city: "Madinah", nights: 7 },
        { city: "Makkah", nights: 3 },
      ],
      staysInOrder: true,
      departures: [
        { depart: "2027-01-26", return: "2027-02-09" },
        { depart: "2027-01-27", return: "2027-02-10" },
        { depart: "2027-01-28", return: "2027-02-11" },
      ],
      options: [
        { makkah: { name: "Talal Mashad", distance: "750 m" }, madinah: { name: "Diyar Al Hijaz", distance: "800 m" }, prices: prices(313000, 318000, 333000, 364000) },
        { makkah: { name: "Masarat Silver", distance: "650 m" }, madinah: { name: "Afamia Elite Inn", distance: "750 m" }, prices: prices(319000, 323000, 340000, 375000) },
        { makkah: { name: "Masarat Silver", distance: "650 m" }, madinah: { name: "Wisam International", distance: "400 m" }, prices: prices(334000, 340000, 355000, 396000) },
        { makkah: { name: "Buloorat Al Durrah", distance: "500 m" }, madinah: { name: "Wisam International", distance: "400 m" }, prices: prices(342000, 350000, 365000, 412000) },
      ],
    },
    image: { src: "/media/packages/umrah-welcome-ramadan-15-days.webp", alt: "The Kaaba at night seen through an arch, with rows of worshippers filling the courtyard" },
  }),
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

/** Every published package; each has a page (static params). Lists use the live helpers below. */
export const PUBLISHED_PACKAGES = PACKAGES.filter((p) => p.published && p.pricePerPerson);

/** Today's date in Pakistan, YYYY-MM-DD. */
export function todayPK() {
  return new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** Umrah departures still to come: a departure is hidden from its departure day. */
/** Route line for an Umrah package: the airports if known, else the departure city. */
export function umrahRouteText(u: UmrahDetails) {
  return u.route.length > 0 ? u.route.join(" – ") : `Return flights from ${u.departureCity}`;
}

/** First upcoming departure date (YYYY-MM-DD), for sorting. */
function nextDeparture(pkg: TravelPackage, today: string) {
  return upcomingDepartures(pkg, today)[0]?.depart ?? "9999";
}

/**
 * Card order within a category: Umrah by soonest departure (groups are
 * time-limited and durations differ, so prices don't compare like for like);
 * everything else by lowest price.
 */
function sortForListing(list: TravelPackage[], today: string) {
  return [...list].sort((a, b) =>
    a.umrah && b.umrah
      ? nextDeparture(a, today).localeCompare(nextDeparture(b, today))
      : a.pricePerPerson! - b.pricePerPerson!
  );
}

export function upcomingDepartures(pkg: TravelPackage, today = todayPK()) {
  return pkg.umrah ? pkg.umrah.departures.filter((d) => d.depart > today) : [];
}

/** A package is listed while it can still be booked (Umrah: a departure is still to come). */
export function isBookable(pkg: TravelPackage, today = todayPK()) {
  return !pkg.umrah || upcomingDepartures(pkg, today).length > 0;
}

export function livePackages() {
  const today = todayPK();
  return PUBLISHED_PACKAGES.filter((p) => isBookable(p, today));
}

/** Most cards per category on the homepage (keeps the 3-column grid in full rows). */
const HOMEPAGE_PER_CATEGORY = 3;

/** Homepage packages: categories in menu order, at most 3 of each. */
export function featuredPackages() {
  const today = todayPK();
  const live = livePackages().filter((p) => p.featured);
  return (Object.keys(CATEGORY_LABELS) as PackageCategory[]).flatMap((c) =>
    sortForListing(
      live.filter((p) => p.category === c),
      today
    ).slice(0, HOMEPAGE_PER_CATEGORY)
  );
}

export function packageCategories() {
  const live = livePackages();
  return (Object.keys(CATEGORY_LABELS) as PackageCategory[]).filter((c) => live.some((p) => p.category === c));
}

export function findPackage(slug: string) {
  return PUBLISHED_PACKAGES.find((p) => p.slug === slug);
}

/** Holiday packages for a destination's country page. Honeymoon packages stay on the Honeymoon page. */
export function holidayPackagesFor(destinationSlug: string) {
  return livePackages().filter((p) => p.category === "holiday" && p.destinationSlug === destinationSlug);
}

export function packagesIn(category: PackageCategory) {
  return sortForListing(
    livePackages().filter((p) => p.category === category),
    todayPK()
  );
}

/** Related packages for the bottom of a package page: same category first. */
export function relatedPackages(pkg: TravelPackage, limit = 3) {
  const order = [pkg.category, ...(Object.keys(CATEGORY_LABELS) as PackageCategory[]).filter((c) => c !== pkg.category)];
  return order
    .flatMap((c) => packagesIn(c))
    .filter((p) => p.slug !== pkg.slug)
    .slice(0, limit);
}

/** "Sat 20 Feb 2027" style date for departures. */
export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });
}

export function packageWhatsAppText(pkg: TravelPackage) {
  if (pkg.umrah) {
    return `Hi GTT, I'm interested in the ${pkg.title} package from ${pkg.umrah.departureCity} (${pkg.days} days).\nHotel option: \nRoom type: \nDeparture date: \nNumber of travellers: `;
  }
  return `Hi GTT, I'm interested in the ${pkg.title} package (${pkg.days} days / ${pkg.nights} nights).\nDeparture city: \nTravel month: \nNumber of travellers: `;
}

/** WhatsApp text for one hotel option and room type on an Umrah package. */
export function umrahOptionWhatsAppText(
  pkg: TravelPackage,
  option: UmrahHotelOption,
  room: RoomType,
  departure?: UmrahDeparture
) {
  const price = option.prices[room];
  return `Hi GTT, I'm interested in the ${pkg.title} package from ${pkg.umrah!.departureCity} (${pkg.days} days).\nHotels: ${option.makkah.name} (Makkah) / ${option.madinah.name} (Madinah)\nRoom: ${ROOM_LABELS[room]}${
    price ? `, PKR ${price.toLocaleString("en-PK")} per person` : ""
  }\nDeparture date: ${departure ? formatDate(departure.depart) : ""}\nNumber of travellers: `;
}
