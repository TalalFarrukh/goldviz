// Single source of truth for business details. Update here, not in components.

export const SITE = {
  name: "Goldviz Travels & Tours",
  shortName: "GTT",
  // Must match the domain the host serves (www redirects to this one).
  url: "https://goldviztravels.com",
  tagline: "Where Comfort Meets True Care.",
  phone: "+92-302-0438715",
  phoneDisplay: "+92 302 0438715",
  phoneHref: "tel:+923020438715",
  whatsappNumber: "923020438715",
  email: "travel@goldviz.com.pk",
  address: {
    street: "First Floor, Mubarak Market, Gate 1 Bedian Road, near Askari XI",
    city: "Lahore",
    region: "Punjab",
    postalCode: "54792",
  },
  hours: {
    // Matches openingHours in lib/schema.tsx.
    office: "Mon–Sat, 9am–6pm",
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61568150724674",
    instagram: "https://www.instagram.com/GoldvizTravels",
  },
  gaId: "G-GX3LLBJP46",
} as const;

export const DEFAULT_WA_TEXT =
  "Hi GTT, I'd like to enquire about your services.";

export function whatsappLink(text: string = DEFAULT_WA_TEXT) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

// One-line address for display, e.g. in the footer.
export const ADDRESS_LINE = `${SITE.address.street}, ${SITE.address.city} ${SITE.address.postalCode}`;

// Opens the office location in Google Maps.
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `Mubarak Market, Gate 1 Bedian Road, Askari XI, ${SITE.address.city} ${SITE.address.postalCode}, Pakistan`
)}`;

export function absoluteUrl(path = "/") {
  return new URL(path, SITE.url).toString();
}

// Shown wherever a destination's starting land price appears.
export const LAND_PRICE_NOTE =
  "Starting prices are per person on twin sharing and cover hotels, transfers, tours and, for most destinations, the visa. Flights are quoted separately, and every trip can be tailored.";

// Shown on every package that includes flights.
export const FLIGHT_PACKAGE_DISCLAIMER =
  "Price per person on twin sharing, including return economy flights. All packages are subject to availability. The final price is confirmed at the time of booking based on your departure city and travel dates.";

export function formatPKR(amount: number) {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}
