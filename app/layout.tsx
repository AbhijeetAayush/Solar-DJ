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
    "M/s Mitra Constructions measures the roof before promising the sun. Rooftop solar and electrical work for West Bengal households. WBSEDCL and PM Surya Ghar enlisted vendor.",
  applicationName: "Mitra Constructions",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Mitra Constructions",
    description:
      "Rooftop solar and electrical work in West Bengal. The roof is measured before anything is promised.",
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
      <body className={commissioner.className}>{children}</body>
    </html>
  );
}
