import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Consent from "@/components/Consent";
import { jsonLd, sitewideGraph } from "@/lib/schema";
import { IS_INDEXABLE, SITE_URL } from "@/lib/seo";
import { site } from "@/lib/site";

const display = Playfair_Display({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--f-display", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-body", display: "swap" });
const title = "Dr. Sumit Anand | Knee and Hip Replacement Surgeon, Gurugram";
const description = "Knee and hip replacement, revision surgery and sports injury care by Dr. Sumit Anand, MS (Ortho), FACS, at Apollo Spectra Hospital, Sector 82, Gurugram.";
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
    images: [{ url: ogImage, width: 1400, height: 933, alt: "Apollo Spectra Hospital, Sector 82, Gurugram" }],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(sitewideGraph()) }} />
        {children}
        <Consent />
      </body>
    </html>
  );
}
