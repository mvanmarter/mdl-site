import { Fraunces, Inter } from "next/font/google";
import "./v1.css";

// The original (v1) site keeps its own Tailwind styles and fonts so it still
// renders at /v1 after the main page moved to the Vector CMO design.
const sans = Inter({ variable: "--font-sans", subsets: ["latin"] });
const display = Fraunces({ variable: "--font-display", subsets: ["latin"] });

export default function V1Layout({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="executive" className={`${sans.variable} ${display.variable} min-h-full antialiased`}>
      {children}
    </div>
  );
}
