import type { Metadata } from "next";
import { Header } from "@/components/vector/header";
import { homeJsonLd, sharedOpenGraph } from "@/lib/site-metadata";
import { Results } from "@/components/vector/results";
import {
  About,
  Brands,
  Contact,
  Expertise,
  Footer,
  Hero,
  Proof,
  Testimonials,
  Work,
} from "@/components/vector/sections";

// Canonical + og:url only for the home page, so /v1 isn't marked as a copy of it.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...sharedOpenGraph, url: "/" },
  robots: { index: true, follow: true },
};

export default function Home() {
  return (
    <div className="s">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Proof />
        <Brands />
        <About />
        <Expertise />
        <Results />
        <Testimonials />
        <Work />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
