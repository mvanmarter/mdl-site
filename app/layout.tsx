import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { sharedOpenGraph, sharedTwitter, siteDescription, siteTitle, siteUrl } from "@/lib/site-metadata";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["500", "600"] });

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  // Absolute base for canonical / Open Graph URLs (the live custom domain).
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  openGraph: sharedOpenGraph,
  twitter: sharedTwitter,
  // Brand icons live in public/brand. BASE_PATH is "/mdl-site" on GitHub Pages builds.
  icons: {
    icon: { url: `${BASE_PATH}/brand/favicon.svg`, type: "image/svg+xml" },
    apple: { url: `${BASE_PATH}/brand/apple-touch-icon.png`, sizes: "180x180" },
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#FFFFFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Font variables go on <html> so the :root tokens in globals.css (--sans,
    // --display) can resolve them; set on <body> they'd be out of scope.
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla's
          cz-shortcut-listen) add attributes to <body> before React hydrates. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
