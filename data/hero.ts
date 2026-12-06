// Homepage hero tracks. Media paths are null until the Flow assets land
// (see docs/asset-prompts.md: H1 / H2 / H3). Fill them in and the hero
// switches from the gradient placeholder to the video automatically.

export interface HeroMedia {
  /** 16:9 MP4, ~8s loop, muted */
  videoDesktop: string | null;
  /** 9:16 MP4 for phones */
  videoMobile: string | null;
  /** 16:9 first frame, shown while video loads and for reduced motion */
  posterDesktop: string | null;
  /** 9:16 first frame for phones */
  posterMobile: string | null;
}

export interface HeroTrack {
  id: "umrah" | "honeymoon" | "holidays";
  tab: string;
  /** Shorter label for phones */
  tabShort: string;
  tabHint: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  whatsappText: string;
  /** Placeholder background until media exists */
  gradient: string;
  glow: string;
  media: HeroMedia;
}

export const HERO_TRACKS: HeroTrack[] = [
  {
    id: "umrah",
    tab: "Umrah",
    tabShort: "Umrah",
    tabHint: "Sacred journeys",
    eyebrow: "Umrah Packages",
    title: "A Sacred Journey,",
    highlight: "Handled with Care.",
    subtitle:
      "Visa, hotels near the Haram, transfers and ziyarat, all arranged for your family so you can focus entirely on your ibadah.",
    primary: { label: "Plan My Umrah", href: "/services/umrah" },
    secondary: { label: "Ask on WhatsApp", href: "whatsapp" },
    whatsappText: "Hi GTT, I'd like to enquire about an Umrah package.",
    gradient: "from-[#0d1120] via-[#132018] to-[#0d2016]",
    glow: "bg-[#c9a227]/15",
    media: {
      videoDesktop: "/media/hero/umrah-desktop.mp4",
      videoMobile: "/media/hero/umrah-mobile.mp4",
      posterDesktop: "/media/hero/umrah-desktop.webp",
      posterMobile: "/media/hero/umrah-mobile.webp",
    },
  },
  {
    id: "honeymoon",
    tab: "Honeymoon",
    tabShort: "Honeymoon",
    tabHint: "Just the two of you",
    eyebrow: "Honeymoon Packages",
    title: "Begin Forever",
    highlight: "Somewhere Beautiful.",
    subtitle:
      "Tailor-made honeymoons to the Maldives, Turkey, Thailand, Indonesia and more, planned around your dates and the two of you.",
    primary: { label: "Plan Our Honeymoon", href: "/services/honeymoon" },
    secondary: { label: "Ask on WhatsApp", href: "whatsapp" },
    whatsappText: "Hi GTT, we're planning our honeymoon and would love some options.",
    gradient: "from-[#140d1c] via-[#2a1630] to-[#3a1f2a]",
    glow: "bg-[#e8a0a0]/15",
    media: {
      videoDesktop: "/media/hero/honeymoon-desktop.mp4",
      videoMobile: "/media/hero/honeymoon-mobile.mp4",
      posterDesktop: "/media/hero/honeymoon-desktop.webp",
      posterMobile: "/media/hero/honeymoon-mobile.webp",
    },
  },
  {
    id: "holidays",
    tab: "Holidays & More",
    tabShort: "Holidays",
    tabHint: "Tours · flights · hotels",
    eyebrow: "Holidays · Visa Consultancy · Flights",
    title: "The World,",
    highlight: "Without the Hassle.",
    subtitle:
      "Holiday packages, visa consultancy, air tickets, hotels and travel insurance. One trusted team for the whole trip.",
    primary: { label: "Explore Holidays", href: "/services/holiday-tours" },
    secondary: { label: "Visa Consultancy", href: "/services/visa-consultancy" },
    whatsappText: "Hi GTT, I'd like to enquire about a holiday.",
    gradient: "from-[#0b1424] via-[#0f2638] to-[#0d2a2a]",
    glow: "bg-[#3a9bd5]/15",
    media: {
      videoDesktop: "/media/hero/holidays-desktop.mp4",
      videoMobile: "/media/hero/holidays-mobile.mp4",
      posterDesktop: "/media/hero/holidays-desktop.webp",
      posterMobile: "/media/hero/holidays-mobile.webp",
    },
  },
];
