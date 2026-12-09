import type { Metadata } from "next";
import { asset, contact } from "@/lib/vector-content";
import { sharedOpenGraph, sharedTwitter } from "@/lib/site-metadata";

// TEMPORARY "Coming soon" page while the site is offline (December 2026).
// To bring the full site back, restore this file, public/sitemap.xml and the
// README note from the commit before this one (see README "Site status").

const title = "Vector CMO | Coming soon";
const description = "Vector CMO, the fractional CMO practice of Melanie de Leon. The site is being updated and will be back soon.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { ...sharedOpenGraph, url: "/", title, description },
  twitter: { ...sharedTwitter, title, description },
  // Keep the placeholder out of search results while the site is down.
  robots: { index: false, follow: false },
};

export default function Home() {
  return (
    <main className="soon">
      <div className="soon-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="soon-logo"
          src={asset("/brand/vector-cmo-lockup.svg")}
          alt="Vector CMO. Turning insight into growth"
          width={320}
          height={176}
        />
        <h1 className="soon-title">Coming soon…</h1>
        <p className="soon-text">We&rsquo;re making a few updates. Please check back in a day or two.</p>
        <p className="soon-contact">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span aria-hidden="true"> · </span>
          <a href={contact.linkedin} rel="noopener">LinkedIn</a>
        </p>
      </div>
    </main>
  );
}
