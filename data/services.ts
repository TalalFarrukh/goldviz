export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  /** Whole card links here. */
  href?: string;
  /** Or: the card shows these links instead (for grouped services). */
  links?: { label: string; href: string }[];
}

export const SERVICES: Service[] = [
  {
    id: "umrah",
    icon: "Moon",
    title: "Umrah Packages",
    description:
      "Custom Umrah journeys tailored for your family and budget — from visa to hotel to flight.",
    href: "/services/umrah",
  },
  {
    id: "honeymoon",
    icon: "Heart",
    title: "Honeymoon Packages",
    description:
      "Tailor-made honeymoons to the Maldives, Turkey, Thailand, Indonesia and more, planned around your dates.",
    href: "/services/honeymoon",
  },
  {
    id: "holiday-tours",
    icon: "Palmtree",
    title: "Holiday Tours",
    description:
      "Nine destinations from Turkey to China, with land packages that include the visa for most countries, tailored to you.",
    href: "/services/holiday-tours",
  },
  {
    id: "flights-hotels",
    icon: "Plane",
    title: "Flights & Hotels",
    description:
      "Domestic and international flights on most major airlines, and hotels in many countries, from Makkah and Dubai to Istanbul and Bali.",
    links: [
      { label: "Flights", href: "/services/air-tickets" },
      { label: "Hotels", href: "/services/hotels" },
    ],
  },
  {
    id: "visa-consultancy",
    icon: "Stamp",
    title: "Visa Consultancy",
    description:
      "Expert guidance for Schengen and other visa applications: requirements, file review and interview preparation.",
    href: "/services/visa-consultancy",
  },
  {
    id: "travel-insurance",
    icon: "ShieldCheck",
    title: "Travel Insurance",
    description:
      "Worldwide, Rest of World, Schengen and student plans, so you travel with peace of mind.",
    href: "/services/travel-insurance",
  },
];
