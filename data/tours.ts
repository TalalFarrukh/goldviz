// Destinations we offer. Every trip is tailor-made.
//
// Destinations with a `startingPackage` show a real land package (from the
// Goldviz land tour sheet) and its per-person price. It is a starting point the
// customer can change, not a fixed product. Never put hotel names, vendor
// costs or travel dates here: those stay internal.
//
// Destinations without one (Sri Lanka, Uzbekistan, China for now) show
// "Ask for today's price" and a general picture of how we plan the trip.
// Their content is a DRAFT to be corrected by the Goldviz team.
//
// Fixed packages with flights live separately in data/packages.ts.

export type VisaStatus = "included" | "on-arrival" | "not-included";

export interface StartingPackage {
  /** e.g. "Baku City Break". Shown on the country page only, never on cards or menus. */
  name: string;
  days: number;
  nights: number;
  /** Hotel by star rating and area. No hotel names. */
  stay: string[];
  included: string[];
  notIncluded: string[];
  visa: VisaStatus;
  /** Extra line under the included/not included lists. */
  note?: string;
}

export interface Tour {
  slug: string;
  /** The country name. Cards and menus name destinations by country only. */
  destination: string;
  tagline: string;
  /** Short, place-name-free line for cards. */
  summary: string;
  intro: string;
  /** Experiences and places, shown as "Highlights". */
  highlights: string[];
  /** Season advice. No specific dates. */
  bestTime?: string;
  startingPackage?: StartingPackage;
  /** General picture for destinations without a starting package. */
  typical?: {
    length: string;
    stay: string;
    included: string[];
    notIncluded: string[];
  };
  /** Per person on twin sharing, in PKR (no flights). null = "Ask for today's price". */
  priceFrom: number | null;
  /** Present = offered for honeymoons too. */
  honeymoon?: { pitch: string };
  image: { card: string | null; header: string | null };
}

const BREAKFAST = "Daily breakfast";

export const TOURS: Tour[] = [
  {
    slug: "thailand",
    destination: "Thailand",
    tagline: "Beaches, islands and city lights",
    summary: "Beaches, islands, temples and buzzing city life. An easy favourite for families and first-time travellers.",
    intro:
      "Beach days and island trips in Pattaya, then Bangkok's temples, markets and skyline. Thailand packs coastal calm and city energy into one easy trip.",
    highlights: [
      "Coral Island by speedboat, with lunch",
      "Two nights by the beach in central Pattaya",
      "Two nights in Bangkok for temples, markets and shopping",
      "Private transfers the whole way",
    ],
    bestTime:
      "The cool, dry season from November to February brings sunny beach days in Pattaya and comfortable city weather in Bangkok.",
    startingPackage: {
      name: "Pattaya & Bangkok",
      days: 5,
      nights: 4,
      stay: [
        "4★ hotel in central Pattaya, double room with breakfast (2 nights)",
        "4★ hotel in Bangkok, double room with breakfast (2 nights)",
      ],
      included: [
        "Private transfers: Bangkok airport – Pattaya – Bangkok hotel – airport",
        "Coral Island tour by speedboat, with lunch",
        "Thailand visa",
        BREAKFAST,
      ],
      notIncluded: ["Air tickets (quoted separately)", "Lunches and dinners, except the tour lunch"],
      visa: "included",
    },
    priceFrom: 62500,
    honeymoon: {
      pitch: "Beach days, island boat trips and city nights, shaped around the two of you.",
    },
    image: { card: "/media/destinations/thailand.webp", header: "/media/destinations/thailand.webp" },
  },
  {
    slug: "azerbaijan",
    destination: "Azerbaijan",
    tagline: "Old-world charm meets the Flame Towers",
    summary: "Old-world charm, modern skylines and the Caspian shore. A city break with real character.",
    intro:
      "Ancient walls, the Flame Towers and evening walks by the Caspian Sea. Baku blends old-world charm with bold modern design.",
    highlights: [
      "Baku's walled Old City, a UNESCO World Heritage Site",
      "Full-day private tour of old and modern Baku",
      "The Flame Towers and the Caspian Sea boulevard",
      "Stay inside the Old City, steps from its lanes and cafés",
    ],
    bestTime:
      "Spring brings mild 15–20°C days, green parks and clear views over the Caspian. Ideal weather for walking the Old City.",
    startingPackage: {
      name: "Baku City Break",
      days: 5,
      nights: 4,
      stay: ["4★ hotel in Baku's Old City, double room with breakfast (4 nights)"],
      included: [
        "Private airport transfers (arrival and departure)",
        "Full-day private Old & Modern Baku city tour",
        "Azerbaijan e-visa",
        BREAKFAST,
      ],
      notIncluded: ["Air tickets (quoted separately)", "Entrance tickets on the city tour", "Lunches and dinners"],
      visa: "included",
    },
    priceFrom: 54000,
    honeymoon: {
      pitch: "Old-world streets, sea sunsets and mountain views. Romantic in every season.",
    },
    image: { card: "/media/destinations/azerbaijan.webp", header: "/media/destinations/azerbaijan.webp" },
  },
  {
    slug: "malaysia",
    destination: "Malaysia",
    tagline: "Skylines, highlands and island beaches",
    summary: "Modern cities, cool highlands and island beaches. Comfortable, easy travel for all ages.",
    intro:
      "Kuala Lumpur's skyline and shopping, a day in the cool Genting Highlands, then island time on Langkawi. Malaysia is comfortable, varied and easy.",
    highlights: [
      "Full-day private Genting Highlands tour via Batu Caves",
      "Two-way cable car ride at Genting",
      "Three nights in Bukit Bintang, Kuala Lumpur's shopping district",
      "Two nights at a resort on Langkawi island",
    ],
    bestTime:
      "Langkawi's dry season runs from December to April, with blue skies and calm seas. Kuala Lumpur is pleasant all year.",
    startingPackage: {
      name: "Kuala Lumpur & Langkawi",
      days: 6,
      nights: 5,
      stay: [
        "4★ hotel in Bukit Bintang, Kuala Lumpur, with breakfast (3 nights)",
        "4★ resort in Langkawi, with breakfast (2 nights)",
      ],
      included: [
        "Private transfers in Kuala Lumpur: airport – hotel – airport",
        "Private transfers in Langkawi: airport – hotel – airport",
        "Full-day private Genting Highlands tour via Batu Caves, with 2-way cable car",
        "Malaysia visa",
        BREAKFAST,
      ],
      notIncluded: [
        "International air tickets (quoted separately)",
        "Domestic flights Kuala Lumpur – Langkawi – Kuala Lumpur",
        "Lunches and dinners",
      ],
      visa: "included",
    },
    priceFrom: 96000,
    honeymoon: {
      pitch: "City lights, cool highland air and easy, comfortable travel. A relaxed first trip together.",
    },
    image: { card: "/media/destinations/malaysia.webp", header: "/media/destinations/malaysia.webp" },
  },
  {
    slug: "maldives",
    destination: "Maldives",
    tagline: "Turquoise lagoons and island life",
    summary: "Clear lagoons, white sand and calm blue sea. Made for slowing down.",
    intro:
      "Clear water, white sand and sandbanks in the middle of the sea. Our starting package is based on Maafushi island, close to Malé, and resort or overwater villa stays can be arranged.",
    highlights: [
      "Snorkelling at three spots in one day",
      "Dolphin watching and lunch on a sandbank",
      "A sea-view room on Maafushi island",
      "Resort and overwater villa stays to suit your budget",
    ],
    bestTime:
      "The dry season, roughly December to April, brings calm turquoise sea, sunshine and the best snorkelling visibility.",
    startingPackage: {
      name: "Maafushi Island Escape",
      days: 5,
      nights: 4,
      stay: ["3★ hotel on Maafushi island, deluxe sea-view double room with breakfast (4 nights)"],
      included: [
        "Shared speedboat transfers: airport – Maafushi – airport",
        "Full-day adventure trip: 3-point snorkelling, dolphin watching and a sandbank lunch",
        "Visa: free on arrival for Pakistani passport holders",
        BREAKFAST,
      ],
      notIncluded: ["Air tickets (quoted separately)", "Lunches and dinners, except the tour lunch"],
      visa: "on-arrival",
    },
    priceFrom: 65500,
    honeymoon: {
      pitch: "Your own villa over the water, quiet beaches and sunsets for two. The classic honeymoon.",
    },
    image: { card: "/media/destinations/maldives.webp", header: "/media/destinations/maldives.webp" },
  },
  {
    slug: "indonesia",
    destination: "Indonesia",
    tagline: "An island escape, your way",
    summary: "Rice terraces, temples, waterfalls and beaches. An island escape for every kind of traveller.",
    intro:
      "Rice terraces, waterfalls and volcano views inland, then beach evenings in Kuta. Bali is built for honeymoons, family escapes and quiet adventures alike.",
    highlights: [
      "Full-day private Ubud & Kintamani tour",
      "Rice terraces, a waterfall and views of Mt. Batur",
      "Five nights in Kuta, close to the beach",
      "Private airport transfers",
    ],
    bestTime:
      "Bali's dry season starts around late April: sunny days, lush rice terraces after the rains, and fewer crowds than mid-year.",
    startingPackage: {
      name: "Bali Island Highlights",
      days: 6,
      nights: 5,
      stay: ["4★ hotel in Kuta, double room with breakfast (5 nights)"],
      included: [
        "Private airport transfers (arrival and departure)",
        "Full-day private Ubud & Kintamani tour: rice terraces, waterfall and Mt. Batur views",
        "Indonesia visa",
        BREAKFAST,
      ],
      notIncluded: ["Air tickets (quoted separately)", "Lunches and dinners"],
      visa: "included",
    },
    priceFrom: 80500,
    honeymoon: {
      pitch: "Rice terraces, private pool villas and beach nights. One of our most-loved honeymoons.",
    },
    image: { card: "/media/destinations/indonesia.webp", header: "/media/destinations/indonesia.webp" },
  },
  {
    slug: "sri-lanka",
    destination: "Sri Lanka",
    tagline: "Tea hills, temples and golden beaches",
    summary: "Tea-covered hills, ancient temples and golden beaches. Green, relaxed and full of variety.",
    intro:
      "Misty tea country, ancient temples and palm-lined beaches, all a short flight from Pakistan. Sri Lanka is green, relaxed and full of variety.",
    highlights: [
      "The Temple of the Tooth in Kandy",
      "Tea plantations and waterfalls in the hill country",
      "Scenic train rides through the mountains",
      "Quiet, palm-lined beaches on the coast",
    ],
    typical: {
      length: "Planned around your dates",
      stay: "3★ to 5★, to suit your budget",
      included: ["Hotels with breakfast", "Private car with driver", "Sightseeing you choose", "Visa guidance"],
      notIncluded: ["Air tickets (quoted separately)", "Entrance fees", "Personal expenses"],
    },
    priceFrom: null,
    honeymoon: {
      pitch: "Scenic train rides, tea estates and quiet beaches. Romantic without the crowds.",
    },
    image: { card: "/media/destinations/sri-lanka.webp", header: "/media/destinations/sri-lanka.webp" },
  },
  {
    slug: "turkey",
    destination: "Turkey",
    tagline: "Istanbul, between two continents",
    summary: "History, food and dramatic landscapes, from grand mosques to skies full of hot-air balloons.",
    intro:
      "Grand mosques, busy bazaars and the Bosphorus between Europe and Asia. Istanbul is history, food and city life in one trip, and Cappadocia can be added on.",
    highlights: [
      "Half-day Istanbul city tour of the European side, with lunch",
      "A cable car ride and a Bosphorus tour",
      "The old city's grand mosques and the Grand Bazaar",
      "Cappadocia's valleys and balloon flights, easy to add on",
    ],
    bestTime:
      "April is tulip season in Istanbul, with parks in full bloom and pleasant spring weather for exploring the city and the Bosphorus.",
    startingPackage: {
      name: "Istanbul City Break",
      days: 5,
      nights: 4,
      stay: ["4★ hotel in Istanbul, double room with breakfast (4 nights)"],
      included: [
        "Private transfers: Istanbul airport – hotel – airport",
        "Half-day Istanbul city tour (European side) with lunch, cable car and Bosphorus tour",
        BREAKFAST,
      ],
      notIncluded: ["Air tickets (quoted separately)", "Turkey visa", "Lunches and dinners, except the tour lunch"],
      visa: "not-included",
      note: "Turkey visa: applicants attend the embassy appointment in person. We can help prepare your visa file for PKR 25,000 per person.",
    },
    priceFrom: 71500,
    honeymoon: {
      pitch: "Waterfront evenings and sunrise balloon rides. Unforgettable for two.",
    },
    image: { card: "/media/destinations/turkey.webp", header: "/media/destinations/turkey.webp" },
  },
  {
    slug: "uzbekistan",
    destination: "Uzbekistan",
    tagline: "The cities of the Silk Road",
    summary: "Turquoise domes, grand madrasas and centuries of Islamic heritage on the old Silk Road.",
    intro:
      "Turquoise domes, grand madrasas and centuries of Islamic heritage. Uzbekistan's Silk Road cities are some of the most beautiful in the Muslim world.",
    highlights: [
      "Registan square and Shah-i-Zinda in Samarkand",
      "Imam al-Bukhari Memorial Complex",
      "The old city of Bukhara",
      "High-speed trains between the cities",
    ],
    typical: {
      length: "Planned around your dates",
      stay: "3★ to 5★, to suit your budget",
      included: ["Hotels with breakfast", "Guided city tours", "Airport transfers", "Visa guidance"],
      notIncluded: ["Air tickets (quoted separately)", "Entrance fees", "Personal expenses"],
    },
    priceFrom: null,
    image: { card: "/media/destinations/uzbekistan.webp", header: "/media/destinations/uzbekistan.webp" },
  },
  {
    slug: "china",
    destination: "China",
    tagline: "The Great Wall to the Shanghai skyline",
    summary: "Ancient wonders, futuristic cities and bullet trains. Big, fast and unforgettable.",
    intro:
      "Walk the Great Wall, explore the Forbidden City, then ride the bullet train to a glittering skyline. China is big, fast and unforgettable.",
    highlights: [
      "The Great Wall",
      "The Forbidden City and Tiananmen Square",
      "Bullet trains between the big cities",
      "Shanghai's skyline at night",
    ],
    typical: {
      length: "Planned around your dates",
      stay: "3★ to 5★, to suit your budget",
      included: ["Hotels with breakfast", "Guided city tours", "Airport transfers", "Visa guidance"],
      notIncluded: ["Air tickets (quoted separately)", "Visa fees", "Entrance fees", "Personal expenses"],
    },
    priceFrom: null,
    image: { card: "/media/destinations/china.webp", header: "/media/destinations/china.webp" },
  },
];

export const HONEYMOON_TOURS = TOURS.filter((t) => t.honeymoon);

export function findTour(slug: string) {
  return TOURS.find((t) => t.slug === slug);
}

/** Short badge text for the visa status, or null when there is nothing to promote. */
export function visaBadge(tour: Tour): string | null {
  switch (tour.startingPackage?.visa) {
    case "included":
      return "Visa included";
    case "on-arrival":
      return "Free visa on arrival";
    default:
      return null;
  }
}
