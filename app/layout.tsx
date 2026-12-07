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
    "TAAP registered travel agency in Lahore for Umrah packages, honeymoons and holidays from Pakistan, plus visa consultancy, air tickets, hotel bookings and travel insurance.",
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

  // Only site-wide Open Graph fields here. Page-specific title, description and
  // URL must not be set at this level, or every page would share the homepage's
  // preview; social sites fall back to each page's own <title> and description.
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: SITE.name,
  },

  twitter: {
    card: "summary_large_image",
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
