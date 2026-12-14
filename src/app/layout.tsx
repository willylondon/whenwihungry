import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

import { getSiteUrl } from "@/lib/site-url";
import { serializeJsonLd } from "@/lib/security/json-ld";
import "@fontsource/anton/latin-400.css";
import "@fontsource/permanent-marker/latin-400.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./edition.css";

// Signboard slab for headlines, a sturdy grotesque for everything else.
const display = localFont({ src: "./fonts/alfa-slab-one-latin-400-normal.woff2", weight: "400", variable: "--font-display" });
const text = localFont({ src: "./fonts/libre-franklin-latin-wght-normal.woff2", weight: "100 900", variable: "--font-text" });

const siteUrl = getSiteUrl();
const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WhenWiHungry | Honest Jamaican Food Reviews",
    template: "%s | WhenWiHungry"
  },
  description:
    "Jamaica's boldest food critic. Real visits, honest verdicts and clear disclosures — Jamaican food reviews with the full story.",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" }
    ],
    apple: [{ url: "/favicon-180.png", sizes: "180x180", type: "image/png" }]
  },
  openGraph: {
    title: "WhenWiHungry | Jamaica's Boldest Food Critic",
    description:
      "Real visits. Honest verdicts. Clearly disclosed hosted meals.",
    url: siteUrl,
    siteName: "WhenWiHungry",
    images: [
      {
        url: "/og/whenwihungry-og.png",
        width: 1200,
        height: 630,
        alt: "WhenWiHungry — Jamaica's boldest food critic",
        type: "image/png"
      }
    ],
    locale: "en_JM",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "WhenWiHungry | Jamaica's Boldest Food Critic",
    description:
      "Real visits. Honest verdicts. Clearly disclosed hosted meals.",
    images: ["/og/whenwihungry-og.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable}`}
    >
      <head />
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                name: "WhenWiHungry",
                url: siteUrl,
                inLanguage: "en-JM",
                publisher: { "@id": `${siteUrl}/#organization` },
                description:
                  "Jamaica's boldest food critic. Real visits and honest Jamaican food reviews, with hosted meals clearly disclosed.",
                potentialAction: {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: `${siteUrl}/browse?q={search_term_string}`
                  },
                  "query-input": "required name=search_term_string"
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": `${siteUrl}/#organization`,
                name: "WhenWiHungry",
                url: siteUrl,
                logo: {
                  "@type": "ImageObject",
                  url: `${siteUrl}/logo.png`
                },
                areaServed: { "@type": "Country", name: "Jamaica" },
                knowsAbout: [
                  "Jamaican Food Reviews",
                  "Jamaican Restaurants",
                  "Jerk Chicken and Jerk Pork",
                  "Jamaican Seafood",
                  "Cook Shops in Jamaica",
                  "Independent Restaurant Criticism"
                ],
                description:
                  "Jamaica's boldest food critic. Honest, independent reviews of Jamaican food spots.",
                sameAs: ["https://www.tiktok.com/@whenwihungry"]
              }
            ])
          }}
        />
        {plausibleDomain && <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />}
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        {/* Cookieless, aggregate visit counts and real-visitor page speed (Vercel). */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
