export interface VisaCountry {
  name: string;
  flag: string;
  notes?: string;
  /** Links to the holiday destination page when we also run tours there. */
  holidaySlug?: string;
}

export const VISA_PURPOSES = ["Visit", "Work", "Study", "Family"];

export const SCHENGEN_COUNTRIES: VisaCountry[] = [
  { name: "France", flag: "🇫🇷" },
  { name: "Germany", flag: "🇩🇪" },
  { name: "Italy", flag: "🇮🇹", notes: "Visit & Study visa" },
  { name: "Spain", flag: "🇪🇸" },
  { name: "Switzerland", flag: "🇨🇭" },
  { name: "Netherlands", flag: "🇳🇱" },
  { name: "Belgium", flag: "🇧🇪" },
  { name: "Austria", flag: "🇦🇹" },
  { name: "Greece", flag: "🇬🇷" },
];

// Notes describe the usual route for Pakistani passport holders. Rules change,
// so keep them general and check before updating.
export const OTHER_VISA_COUNTRIES: VisaCountry[] = [
  { name: "Thailand", flag: "🇹🇭", notes: "Tourist e-visa", holidaySlug: "thailand" },
  { name: "Malaysia", flag: "🇲🇾", notes: "Tourist eVisa", holidaySlug: "malaysia" },
  { name: "Indonesia", flag: "🇮🇩", notes: "Tourist e-visa", holidaySlug: "indonesia" },
  { name: "Maldives", flag: "🇲🇻", notes: "Free visa on arrival", holidaySlug: "maldives" },
  { name: "Sri Lanka", flag: "🇱🇰", notes: "Online ETA", holidaySlug: "sri-lanka" },
  { name: "China", flag: "🇨🇳", notes: "Tourist visa", holidaySlug: "china" },
  { name: "Japan", flag: "🇯🇵", notes: "Tourist visa" },
  { name: "Uzbekistan", flag: "🇺🇿", notes: "Tourist e-visa", holidaySlug: "uzbekistan" },
  { name: "Azerbaijan", flag: "🇦🇿", notes: "Tourist e-visa", holidaySlug: "azerbaijan" },
  { name: "Turkey", flag: "🇹🇷", notes: "Embassy appointment in person", holidaySlug: "turkey" },
  { name: "Qatar", flag: "🇶🇦", notes: "Qatar Visa Center (QVC) process" },
];

// Goldviz are visa consultants: we advise and help prepare. We never promise a
// visa, an appointment date or a processing time, and we never present
// ourselves as an embassy, a visa issuer or an official appointment provider.

export const CONSULTANCY_SERVICES = [
  {
    icon: "Compass",
    title: "Requirement assessment",
    text: "Which visa fits your purpose, what the embassy asks for, and an honest view of your file before you apply.",
  },
  {
    icon: "ClipboardList",
    title: "Document checklist",
    text: "A clear, personal list of every document you need, so nothing is missed on the day.",
  },
  {
    icon: "FileText",
    title: "File preparation and review",
    text: "Help with forms, cover letters and supporting papers, with a full review before you submit.",
  },
  {
    icon: "CalendarCheck",
    title: "Embassy appointment guidance",
    text: "How and where to book your embassy appointment through the official system, what to bring and what to expect.",
  },
  {
    icon: "MessagesSquare",
    title: "Interview preparation",
    text: "Practice on common questions, so you walk into your interview calm and prepared.",
  },
  {
    icon: "Ticket",
    title: "Travel bookings for your file",
    text: "Flight reservations, hotel bookings and Schengen-compliant travel insurance, if your application needs them.",
  },
];

export const VISA_DISCLAIMER =
  "Goldviz Travels & Tours provides visa consultancy only. We are not an embassy, a visa-issuing authority or a provider of embassy appointments. Every visa decision is made solely by the relevant embassy or consulate, and embassy appointment availability is set by the embassy or its official service provider, so we cannot guarantee a visa, an embassy appointment date or a processing time.";

export const VISA_FAQS = [
  {
    q: "Do you guarantee visa approval?",
    a: "No one can honestly guarantee a visa. The decision is made only by the embassy or consulate. What we do is help you understand the requirements, prepare a complete file and get ready for your embassy appointment, so your application is as strong as it can be.",
  },
  {
    q: "Can you book my embassy appointment?",
    a: "Embassy appointments are made through the embassy's official system or its official service provider. We guide you through the process, explain your options and help you have everything ready for the day.",
  },
  {
    q: "Which visas can you help with?",
    a: "We advise on Schengen visas for countries such as France, Germany, Italy, Spain and Switzerland, and destinations across Asia and the Middle East, including Thailand, Malaysia, Indonesia, Sri Lanka, China, Japan, Uzbekistan, Azerbaijan, Turkey and Qatar. If your destination isn't listed, ask us.",
  },
  {
    q: "Do your holiday packages include the visa?",
    a: "Many of our holiday and Umrah packages include the visa cost, and each package page says so. The visa decision itself always rests with the embassy or immigration authority.",
  },
];
