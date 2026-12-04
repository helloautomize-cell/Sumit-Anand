import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Consent from "@/components/Consent";

const display = Playfair_Display({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--f-display", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-body", display: "swap" });
const base = process.env.NEXT_PUBLIC_BASE ?? "";

export const metadata: Metadata = {
  title: "Dr. Sumit Anand | Knee and Hip Replacement Surgeon, Gurugram",
  description: "Knee and hip replacement, revision surgery and sports injury care by Dr. Sumit Anand, MS (Ortho), FACS, at Apollo Spectra Hospital, Sector 82, Gurugram.",
  icons: { icon: `${base}/images/favicon.png` },
};
export const viewport: Viewport = { themeColor: "#F6F7F9", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>{children}<Consent /></body>
    </html>
  );
}
