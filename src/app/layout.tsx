import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import RevealObserver from "@/components/layout/RevealObserver";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = `${site.name} — 24/7 Gym, Snooker & Games in H-13 Islamabad`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  alternates: { canonical: "/" },
  description: site.description,
  keywords: [
    "gym in H-13 Islamabad",
    "Club X gym",
    "24/7 gym Islamabad",
    "NUST gym",
    "personal trainer Islamabad",
    "snooker H-13",
    "ladies gym timing Islamabad",
  ],
  openGraph: {
    title,
    description: site.description,
    type: "website",
    locale: "en_PK",
    siteName: site.name,
  },
  robots: { index: true, follow: true },
};

/**
 * Business details for Google (schema.org). Kept to what the site already
 * states: address, phone, 24/7 hours and the club's social profiles.
 */
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["SportsActivityLocation", "HealthClub"],
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: "+923398940004",
  email: site.email,
  image: `${site.url}/opengraph-image.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "B1 & B2, U Tower, Plot No. 02, Opposite NUST Gate 2",
    addressLocality: "Islamabad",
    addressRegion: "Islamabad Capital Territory",
    addressCountry: "PK",
  },
  areaServed: "H-13, Islamabad",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  sameAs: [site.socials.instagram, site.socials.facebook],
};

export const viewport: Viewport = {
  themeColor: "#050506",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The inline script below adds a class to <html> before hydration.
    <html lang="en" className={`${anton.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/*
          Flags JS before first paint so scroll-reveal elements can start hidden
          without a flash. Without JS the rule never applies and content shows.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js-ready')`,
          }}
        />
      </head>
      <body className="min-h-screen bg-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ScrollProgress />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <RevealObserver />
      </body>
    </html>
  );
}
