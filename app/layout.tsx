import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["500", "600"] });

export const metadata: Metadata = {
  title: "Melanie de Leon · Vector CMO — Fractional CMO, Product & Growth Executive",
  description:
    "Melanie de Leon helps founders and leadership teams translate emerging technology into revenue: positioning, go-to-market strategy and product-led growth. $0 to eight-figure revenue.",
  openGraph: {
    title: "Melanie de Leon · Vector CMO",
    description: "Direction for what you build. Momentum for how it scales.",
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Font variables go on <html> so the :root tokens in globals.css (--sans,
    // --display) can resolve them; set on <body> they'd be out of scope.
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
