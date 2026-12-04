import { Header } from "@/components/vector/header";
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

export default function Home() {
  return (
    <div className="s">
      <Header />
      <main>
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
