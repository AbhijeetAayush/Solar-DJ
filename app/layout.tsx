import type { Metadata, Viewport } from "next";
import { Commissioner } from "next/font/google";
import "./globals.css";

const commissioner = Commissioner({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-commissioner",
});

export const metadata: Metadata = {
  title: "Mitra Constructions — rooftop solar and electrical work in West Bengal",
  description:
    "Mitra Constructions fits rooftop solar and the wiring for houses in West Bengal. Ask for a visit. WBSEDCL and PM Surya Ghar enlisted vendor.",
  applicationName: "Mitra Constructions",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Mitra Constructions",
    description:
      "Rooftop solar and electrical work for houses in West Bengal. Ask Mitra Constructions to the house.",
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
