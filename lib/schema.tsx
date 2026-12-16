import { SITE, absoluteUrl } from "@/lib/site";
import type { Tour } from "@/data/tours";
import type { TravelPackage } from "@/data/packages";

// schema.org TravelAgency markup for the homepage.
export function travelAgencySchema() {
  const offers = [
    ["Umrah Packages", "Custom Umrah journeys for families and groups — visa, hotels near Haram, transfers and ziyarat."],
    ["Honeymoon Packages", "Tailor-made honeymoon packages to the Maldives, Turkey, Thailand, Indonesia, Malaysia, Azerbaijan and Sri Lanka."],
    ["Holiday Tours", "Tailor-made holidays to Thailand, Turkey, the Maldives, Indonesia, Malaysia, Azerbaijan, Sri Lanka, Uzbekistan and China, with land packages from Pakistan."],
    ["Visa Consultancy", "Guidance, document checklists, file review and interview preparation for Schengen and other visa applications."],
    ["Air Tickets", "Domestic and international flight bookings at live fares."],
    ["Hotel Bookings", "Hotel bookings in many countries worldwide, from Makkah and Madinah to Dubai, Istanbul, Southeast Asia and Europe."],
    ["Travel Insurance", "Worldwide, Schengen-compliant and student travel insurance plans."],
  ];

  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.url,
    logo: `${SITE.url}/logo.webp`,
    image: `${SITE.url}/opengraph-image`,
    description:
      "TAAP registered, LCCI affiliated travel agency in Pakistan offering Umrah packages, honeymoon packages, holiday tours, visa consultancy, air tickets, hotel bookings and travel insurance.",
    slogan: SITE.tagline,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: "PK",
    },
    areaServed: { "@type": "Country", name: "Pakistan" },
    priceRange: "$$",
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash, Bank Transfer",
    openingHours: "Mo-Sa 09:00-18:00",
    sameAs: [SITE.social.facebook, SITE.social.instagram],
    memberOf: [
      { "@type": "Organization", name: "Travel Agents Association of Pakistan (TAAP)" },
      { "@type": "Organization", name: "Lahore Chamber of Commerce and Industry (LCCI)" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Travel Services",
      itemListElement: offers.map(([name, description]) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, description },
      })),
    },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// Destination page: lets search engines show the starting price.
export function destinationSchema(tour: Tour) {
  const pkg = tour.startingPackage;
  const url = absoluteUrl(`/services/holiday-tours/${tour.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": ["Product", "TouristTrip"],
    name: `${tour.destination} Tour Package from Pakistan`,
    description: tour.intro,
    image: tour.image.card ? absoluteUrl(tour.image.card) : undefined,
    url,
    brand: { "@type": "Brand", name: SITE.name },
    touristType: tour.honeymoon ? ["Families", "Couples", "Honeymooners"] : ["Families", "Couples"],
    provider: { "@id": `${SITE.url}/#organization` },
    ...(pkg && { additionalProperty: { "@type": "PropertyValue", name: "Duration", value: `${pkg.days} days / ${pkg.nights} nights` } }),
    offers: {
      "@type": "Offer",
      price: tour.priceFrom,
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
      url,
      description: "Starting land price per person on twin sharing. Flights quoted separately.",
      seller: { "@id": `${SITE.url}/#organization` },
    },
  };
}

// schema.org markup for a ready-to-book package page.
export function packageSchema(pkg: TravelPackage) {
  const url = absoluteUrl(`/packages/${pkg.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": ["Product", "TouristTrip"],
    name: `${pkg.title} Package from Pakistan`,
    description: pkg.summary,
    image: absoluteUrl(pkg.image.src),
    url,
    brand: { "@type": "Brand", name: SITE.name },
    touristType: pkg.category === "honeymoon" ? ["Couples", "Honeymooners"] : pkg.category === "umrah" ? ["Pilgrims", "Families"] : ["Families", "Couples"],
    provider: { "@id": `${SITE.url}/#organization` },
    additionalProperty: { "@type": "PropertyValue", name: "Duration", value: `${pkg.days} days / ${pkg.nights} nights` },
    offers: pkg.umrah
      ? {
          "@type": "AggregateOffer",
          lowPrice: pkg.pricePerPerson,
          highPrice: Math.max(...pkg.umrah.options.flatMap((o) => Object.values(o.prices)).filter((n): n is number => n !== null)),
          priceCurrency: "PKR",
          availability: "https://schema.org/LimitedAvailability",
          url,
          description: `Price per person by hotel option and room type, including return air tickets, Umrah visa, hotels and transport. Departing from ${pkg.umrah.departureCity}.`,
          seller: { "@id": `${SITE.url}/#organization` },
        }
      : {
          "@type": "Offer",
          price: pkg.pricePerPerson,
          priceCurrency: "PKR",
          availability: "https://schema.org/InStock",
          url,
          description: `Price per person, ${pkg.priceBasis}${pkg.includesFlights ? ", including return air tickets" : ""}. Subject to availability.`,
          seller: { "@id": `${SITE.url}/#organization` },
        },
  };
}
