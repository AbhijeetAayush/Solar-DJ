import type { Metadata, Viewport } from "next";
import { Commissioner } from "next/font/google";
import { firm } from "@/lib/firm";
import "./globals.css";

const commissioner = Commissioner({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-commissioner",
});

export const metadata: Metadata = {
  title: "M/s Mitra Construction — rooftop solar and electrical work in West Bengal",
  description:
    "M/s Mitra Construction, Mukherjee Para, Barasat. The solar roof, the plant, and the wiring for houses in West Bengal. Ask for Dwijen Das. WBSEDCL and PM Surya Ghar enlisted vendor 504187.",
  applicationName: firm.name,
  robots: { index: true, follow: true },
  openGraph: {
    title: firm.name,
    description:
      "The roof, the plant, and the wiring, from one firm in Barasat. Ask M/s Mitra Construction to the house.",
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#12110f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={commissioner.variable}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/photos/hero-phone.webp"
          type="image/webp"
          media="(max-width: 899px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/photos/hero-wide.webp"
          type="image/webp"
          media="(min-width: 900px)"
          fetchPriority="high"
        />
      </head>
      <body className={commissioner.className}>
        {children}
      </body>
    </html>
  );
}
