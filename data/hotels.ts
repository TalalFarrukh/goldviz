// Hotel bookings worldwide. Never promise the lowest rate or availability before booking.

export const HOTEL_TYPES = [
  { icon: "Building2", title: "City and business hotels", text: "Central hotels for short stays, meetings and shopping trips." },
  { icon: "Palmtree", title: "Resorts and villas", text: "Beach resorts, island stays and private pool villas for holidays and honeymoons." },
  { icon: "Moon", title: "Makkah and Madinah", text: "Hotels for Umrah, from walking distance to the Haram to budget-friendly options." },
  { icon: "Users", title: "Family rooms and apartments", text: "Family suites, connecting rooms and serviced apartments for bigger groups." },
  { icon: "CalendarDays", title: "Group bookings", text: "Blocks of rooms for weddings, corporate trips and Umrah groups." },
  { icon: "FileCheck2", title: "Bookings for visa files", text: "Confirmed hotel bookings when your visa application needs them." },
];

export const HOTEL_PROMISES = [
  { icon: "Map", title: "Honest advice on location", text: "We tell you what's nearby and how easy it is to get around, so you don't pick a hotel on photos alone." },
  { icon: "Search", title: "Options for every budget", text: "From comfortable 3-star stays to 5-star resorts, with clear prices so you can compare." },
  { icon: "Headset", title: "A real person to talk to", text: "Questions before or during your stay? Message us on WhatsApp." },
];

export const HOTEL_REGIONS = [
  { region: "Saudi Arabia & Middle East", places: ["Makkah", "Madinah", "Jeddah", "Dubai", "Abu Dhabi", "Doha"] },
  { region: "Asia", places: ["Bangkok", "Pattaya", "Kuala Lumpur", "Bali", "Maldives", "Colombo", "Baku", "Tashkent"] },
  { region: "Turkey & Europe", places: ["Istanbul", "Cappadocia", "London", "Paris", "Rome", "Barcelona"] },
];

export const HOTEL_STEPS = [
  { title: "Tell us your stay", text: "City, check-in and check-out dates, number of guests and rooms, and a rough budget or star rating." },
  { title: "Compare options", text: "We send you a few hotels that fit, with what each rate includes." },
  { title: "Confirm", text: "Pick one and we book it. You receive your hotel confirmation." },
  { title: "Check in", text: "Arrive and relax. We're on WhatsApp if you need anything." },
];

export const HOTEL_NOTE = "Hotel rates depend on dates and availability and are confirmed at the time of booking.";

export const HOTEL_FAQS = [
  {
    q: "Can you book a hotel without flights or a package?",
    a: "Yes. We book hotels on their own, or together with flights and other services if you need them.",
  },
  {
    q: "Which countries do you book hotels in?",
    a: "Many countries around the world, including Saudi Arabia, the UAE, Turkey, Southeast Asia, Europe and the UK. Tell us your city and we'll find options.",
  },
  {
    q: "Is breakfast included?",
    a: "It depends on the rate. Before you confirm, we tell you exactly what each option includes, such as breakfast, room type and taxes.",
  },
  {
    q: "Can I cancel or change my booking?",
    a: "That depends on the rate. Some can be cancelled free of charge until a set date, while non-refundable rates are usually cheaper. We explain the terms before you book.",
  },
  {
    q: "Can you book hotels near the Haram for Umrah?",
    a: "Yes. We book hotels in Makkah and Madinah at different distances from the Haram and for different budgets, on their own or as part of an Umrah package.",
  },
];
