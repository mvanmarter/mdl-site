import { Navbar } from "@/components/v1/site/navbar";
import { Hero } from "@/components/v1/site/hero";
import {
  About,
  BrandStrip,
  Education,
  Experience,
  Expertise,
  Impact,
  Testimonials,
} from "@/components/v1/site/sections";
import { Contact, Footer } from "@/components/v1/site/contact";

export default function HomeV1() {
  return (
    <div className="flex min-h-full flex-col bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BrandStrip />
        <About />
        <Expertise />
        <Impact />
        <Experience />
        <Testimonials />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
