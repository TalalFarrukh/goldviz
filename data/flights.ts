// Air tickets. Never promise the cheapest fare, a seat or a price before issue.

export const FLIGHT_FEATURES = [
  { icon: "PlaneTakeoff", title: "Domestic & international", text: "One-way, return and multi-city tickets on most major airlines, from airports across Pakistan." },
  { icon: "Search", title: "Fares compared for you", text: "We compare airlines, routes and timings to find the right fare for your trip and budget." },
  { icon: "Users", title: "Group bookings", text: "Families, corporate teams and Umrah groups, booked together on one itinerary." },
  { icon: "CalendarClock", title: "Urgent travel", text: "Need to fly soon? Message us and we'll look for seats on short notice." },
  { icon: "BadgeCheck", title: "Authorized FlyJinnah agent", text: "We are an authorized agent for FlyJinnah, with direct booking and support." },
  { icon: "RefreshCw", title: "Changes and refunds", text: "We take your date changes, cancellations and refund requests to the airline, as your fare rules allow." },
];

export const FLIGHT_REGIONS = [
  { region: "Middle East", places: ["Dubai", "Jeddah", "Madinah", "Riyadh", "Doha", "Muscat"] },
  { region: "Asia", places: ["Bangkok", "Kuala Lumpur", "Bali", "Colombo", "Malé", "Baku", "Tashkent", "Beijing"] },
  { region: "Europe & UK", places: ["Istanbul", "London", "Manchester", "Paris", "Milan", "Barcelona"] },
  { region: "Within Pakistan", places: ["Karachi", "Lahore", "Islamabad", "Peshawar", "Quetta", "Multan", "Skardu"] },
];

export const FLIGHT_STEPS = [
  { title: "Send your route", text: "From and to, your dates and the number of passengers." },
  { title: "Get your options", text: "We send you the best-suited flights with fares, timings and baggage." },
  { title: "Confirm and fly", text: "Approve your choice and we issue your e-ticket." },
];

export const FLIGHT_NOTE = "Fares are subject to availability and are confirmed only when the ticket is issued.";

export const FLIGHT_FAQS = [
  {
    q: "Which airlines do you book?",
    a: "Most major airlines flying to and from Pakistan, for domestic and international routes. We are also an authorized agent for FlyJinnah.",
  },
  {
    q: "Can the fare change after you quote it?",
    a: "Yes. Airline fares change often, so a fare is only confirmed once the ticket is issued. If it changes before then, we tell you straight away.",
  },
  {
    q: "Can you book tickets for a group?",
    a: "Yes. We book families, corporate teams and Umrah groups, and keep everyone on the same itinerary where seats allow.",
  },
  {
    q: "What if I need to change my dates or cancel?",
    a: "Send us your request and we take it to the airline. Change and cancellation charges depend on your fare rules, and we explain them before you book.",
  },
  {
    q: "Can you book a hotel as well?",
    a: "Yes. We book hotels in many countries around the world, on their own or together with your flights.",
  },
];
