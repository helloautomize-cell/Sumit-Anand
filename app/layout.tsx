import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Consent from "@/components/Consent";
import GaLoader from "@/components/GaLoader";
import { DesktopQuickActions } from "@/components/DesktopQuickActions";
import { jsonLd, sitewideGraph } from "@/lib/schema";
import { IS_INDEXABLE, SITE_URL } from "@/lib/seo";
import { site } from "@/lib/site";
import { LeadClicks } from "@/components/LeadClicks";

const display = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-500-600.woff2", weight: "500 600", style: "normal" },
    { path: "./fonts/playfair-display-italic-latin-500-600.woff2", weight: "500 600", style: "italic" },
  ],
  variable: "--f-display",
  display: "swap",
});
const body = localFont({
  src: "./fonts/inter-latin-400-600.woff2",
  weight: "400 600",
  variable: "--f-body",
  display: "swap",
});
const title = "Dr. Sumit Anand | Knee and Hip Replacement Surgeon, Gurugram";
const description = "Knee and hip replacement, revision surgery and sports injury care by Dr. Sumit Anand, MS (Ortho), FACS, at Miracle Apollo Spectra, Gurugram.";
const ogImage = "/images/miracles-apollo-spectra-exterior-day.webp";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: site.name,
  creator: site.name,
  publisher: site.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title,
    description,
    images: [{ url: ogImage, width: 1400, height: 933, alt: "Miracle Apollo Spectra, Gurugram" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
  robots: IS_INDEXABLE
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
};
export const viewport: Viewport = { themeColor: "#F6F7F9", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
          <defs>
            {[0, 1, 2].map((n) => (
              <filter key={n} id={`hi-r${n}`} x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed={n + 2} />
                <feDisplacementMap in="SourceGraphic" scale="1.7" />
              </filter>
            ))}
          </defs>
        </svg>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(sitewideGraph()) }} />
        {children}
        <DesktopQuickActions />
        <Consent />
        <GaLoader />
        <LeadClicks />
      </body>
    </html>
  );
}
