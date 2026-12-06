import type { Metadata } from "next";
import Script from "next/script";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Lato,
} from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import ContactTracker from "@/components/ContactTracker";
import WhatsAppFloat from "@/components/WhatsAppFloat";


const cormorantDisplay = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-display",
});

const playfairHeading = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-heading",
});

const latoBody = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default:
      "Goldviz Travels & Tours | Umrah, Honeymoon & Holiday Packages from Pakistan",
    template: "%s | Goldviz Travels & Tours",
  },
  description:
    "TAAP registered, LCCI affiliated travel agency in Pakistan. Umrah packages, tailor-made honeymoons and holidays to Thailand, Turkey, the Maldives, Indonesia, Malaysia, Azerbaijan, Sri Lanka, Uzbekistan and China, plus visa consultancy, air tickets, hotel bookings and travel insurance. Authorized agent for FlyJinnah.",
  keywords: [
    "Umrah packages Pakistan",
    "honeymoon packages from Pakistan",
    "Maldives honeymoon package from Pakistan",
    "Bali honeymoon package",
    "Thailand tour package from Pakistan",
    "Turkey tour package from Pakistan",
    "Baku tour package",
    "Malaysia tour package",
    "Sri Lanka tour package",
    "Uzbekistan tour package",
    "China tour package from Pakistan",
    "holiday packages Pakistan",
    "visa consultant Pakistan",
    "Schengen visa consultant Pakistan",
    "travel agency Lahore",
    "travel agency Pakistan",
    "TAAP registered travel agent",
    "FlyJinnah authorized agent",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  verification: {
    other: {
      "facebook-domain-verification": "q2q3h8ubco97drcj7561315irtlbhw",
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE.url,
    siteName: SITE.name,
    title: "Goldviz Travels & Tours | Umrah, Honeymoon & Holidays",
    description:
      "Umrah packages, honeymoon escapes, holiday tours and visa consultancy — planned end to end by a TAAP registered agency. Where Comfort Meets True Care.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Goldviz Travels & Tours | Umrah, Honeymoon & Holidays",
    description:
      "Umrah, honeymoon and holiday packages, visa consultancy and tickets — TAAP registered, authorized FlyJinnah agent.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-PK"
      className={`${cormorantDisplay.variable} ${playfairHeading.variable} ${latoBody.variable}`}
    >
      <body className="antialiased">
        {children}
        <WhatsAppFloat />
        <ContactTracker />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${SITE.gaId}');
          `}
        </Script>
      </body>
    </html>
  );
}
