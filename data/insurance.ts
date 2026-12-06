// Travel insurance content, checked against our insurer's schedule of benefits
// and policy terms. Keep it a faithful summary: no benefit the policy doesn't
// list (e.g. no trip cancellation), no "accepted by embassies" promises, and no
// insurer name or per-tier limits on the page (we quote those on request).
// The insurer has confirmed policies are non-refundable once issued, even on
// visa refusal (the refund wording in their policy terms doesn't apply).
// Icons are names from lib/icons.ts.

export interface InsurancePlan {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export const INSURANCE_PLANS: InsurancePlan[] = [
  {
    id: "worldwide",
    name: "Worldwide Coverage",
    icon: "Globe",
    tagline: "For travel anywhere on the map",
    description:
      "Cover for international trips anywhere in the world, including the USA, Canada and Australia, whether you visit one country or several.",
    highlights: [
      "Medical emergencies & hospitalisation, including COVID-19",
      "A family member flown out if you're hospitalised",
      "Delayed departure & lost checked baggage",
      "24/7 emergency assistance",
    ],
  },
  {
    id: "rest-of-world",
    name: "Rest of World Plan",
    icon: "Earth",
    tagline: "Everywhere except the USA, Canada & Australia",
    description:
      "A lighter plan for holidays, family visits and business trips across Asia, the Middle East and beyond.",
    highlights: [
      "Medical emergencies & hospitalisation, including COVID-19",
      "Emergency transport & repatriation",
      "Delayed departure & lost checked baggage",
      "24/7 emergency assistance",
    ],
  },
  {
    id: "schengen",
    name: "Schengen Travel Plan",
    icon: "Stamp",
    tagline: "Made for Schengen visa applications",
    description:
      "Travel insurance for your Schengen visa file, valid across every Schengen country.",
    highlights: [
      "Medical cover above the €30,000 Schengen minimum",
      "Valid across all Schengen countries",
      "Policy documents for your visa file",
      "Emergency repatriation cover",
    ],
  },
  {
    id: "student",
    name: "Student Travel Plan",
    icon: "GraduationCap",
    tagline: "Designed for students abroad",
    description:
      "Cover for students studying overseas, built around semester travel and longer stays.",
    highlights: [
      "Extended cover, arranged before you travel",
      "Medical & dental emergencies",
      "Family emergency travel cover",
      "Accidental death & permanent disability cover",
    ],
  },
];

export const INSURANCE_BENEFITS = [
  {
    icon: "Stethoscope",
    title: "Medical emergencies",
    text: "Hospital stays, doctors' fees and prescribed medicines if you fall ill or are injured abroad, including COVID-19.",
  },
  {
    icon: "Ambulance",
    title: "Emergency transport home",
    text: "Transfer to a properly equipped hospital, or back home to Pakistan, when your medical condition calls for it.",
  },
  {
    icon: "Smile",
    title: "Emergency dental care",
    text: "Treatment for sudden dental pain and infection while you're away.",
  },
  {
    icon: "Users",
    title: "Family by your side",
    text: "On most plans, if you're in hospital abroad for more than 15 days, travel for one immediate family member to be with you.",
  },
  {
    icon: "Pill",
    title: "Medicines delivered",
    text: "Essential medicines sent to you when you can't get them where you are.",
  },
  {
    icon: "Headset",
    title: "24/7 international helpline",
    text: "Round-the-clock help from an international assistance company, including referrals to local doctors and specialists.",
  },
  {
    icon: "CalendarClock",
    title: "Delayed departure",
    text: "If your flight is delayed by 12 hours or more, extra costs such as a hotel, transport and meals, up to your plan's limit.",
  },
  {
    icon: "Luggage",
    title: "Lost checked baggage",
    text: "Extra compensation, on top of the airline's, if your checked bag is lost in flight for good.",
  },
  {
    icon: "CreditCard",
    title: "Lost credit card",
    text: "An emergency cash advance, up to your plan's limit, if your card is lost or stolen on your trip.",
  },
];

export interface InsuranceNote {
  text: string;
  /** true for a benefit, false for a limit or exclusion. */
  plus: boolean;
}

export const INSURANCE_GOOD_TO_KNOW: InsuranceNote[] = [
  { plus: true, text: "Travellers over 65 can still be covered, at a higher premium that rises with age." },
  { plus: false, text: "Pre-existing and chronic medical conditions are not covered." },
  { plus: false, text: "Trips made to receive medical treatment or a consultation are not covered." },
  { plus: false, text: "Each claim has an excess, starting from USD 100." },
  { plus: false, text: "Once a policy is issued, it can't be refunded, including if your visa is refused." },
  { plus: false, text: "Your trip must start and end in Pakistan. Travel to Afghanistan, Cuba or Israel is not covered." },
];

export const INSURANCE_NOTE =
  "This is a summary. Benefits, limits and exclusions depend on the plan you choose and are set out in full in the insurer's policy wording, which we share with your quote.";

export const INSURANCE_FAQS = [
  {
    q: "Which plan should I choose?",
    a: "Applying for a Schengen visa: the Schengen plan. Studying abroad: the Student plan. Visiting the USA, Canada or Australia: Worldwide. For everywhere else, the Rest of World plan is usually the most economical. Tell us about your trip and we'll help you choose.",
  },
  {
    q: "Is your Schengen insurance suitable for a visa application?",
    a: "Our Schengen plans give medical cover above the €30,000 minimum that Schengen embassies ask for and are valid in every Schengen country. We provide the policy documents for your visa file. The decision on your visa is made by the embassy.",
  },
  {
    q: "Are pre-existing medical conditions covered?",
    a: "No. Conditions you had before the policy started, including chronic illnesses, are not covered. The cover is for sudden illness or injury during your trip.",
  },
  {
    q: "Can my parents over 65 get travel insurance?",
    a: "Yes. Travellers over 65 can be covered at a higher premium that rises with age, and a higher excess applies from age 71. Share their ages and we'll give you a quote.",
  },
  {
    q: "How do I make a claim?",
    a: "In a medical emergency, call the 24/7 international assistance helpline on your policy straight away, before paying for treatment. Other claims should be reported within 60 days of the incident, with your supporting documents. We can guide you through it.",
  },
];
