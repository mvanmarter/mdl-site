// Shared <head> metadata. Next.js merges metadata shallowly, so a page that sets
// `openGraph` replaces the layout's whole object; spread `sharedOpenGraph` to keep it.
export const siteUrl = "https://vectorcmo.com";
export const siteTitle = "Melanie de Leon | Fractional CMO, Vector CMO";
export const siteDescription =
  "Melanie de Leon is a fractional CMO and product and growth executive who helps founders and leadership teams turn emerging technology into revenue.";

export const sharedOpenGraph = {
  type: "website" as const,
  title: siteTitle,
  description: siteDescription,
  siteName: "Vector CMO",
  locale: "en_US",
  images: [
    {
      url: `${siteUrl}/brand/og-image.jpg`,
      width: 1200,
      height: 630,
      alt: "Melanie de Leon, Fractional CMO | Vector CMO",
    },
  ],
};

export const sharedTwitter = {
  card: "summary_large_image" as const,
  images: [`${siteUrl}/brand/og-image.jpg`],
};

// schema.org structured data for the home page (rendered as JSON-LD).
// URLs are absolute on the production domain, as search engines expect.
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#melanie`,
      name: "Melanie de Leon",
      jobTitle: "Fractional CMO & Product Strategy Advisor",
      description: siteDescription,
      url: `${siteUrl}/`,
      image: `${siteUrl}/images/photos/hero-headshot-4x5.jpg`,
      worksFor: { "@id": `${siteUrl}/#vectorcmo` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Los Angeles",
        addressRegion: "CA",
        addressCountry: "US",
      },
      sameAs: ["https://www.linkedin.com/in/melaniedeleon/"],
      knowsAbout: [
        "Product marketing",
        "Positioning",
        "Brand strategy",
        "Customer experience",
        "Product-led growth",
        "Lifecycle marketing",
        "Go-to-market strategy",
        "Growth analytics",
        "Marketing technology",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#vectorcmo`,
      name: "Vector CMO",
      url: `${siteUrl}/`,
      slogan: "Turning insight into growth",
      description: "Fractional CMO and product strategy advisory for founders and leadership teams.",
      logo: `${siteUrl}/brand/vector-cmo-lockup.svg`,
      areaServed: "US",
      employee: { "@id": `${siteUrl}/#melanie` },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      url: `${siteUrl}/`,
      name: "Vector CMO",
      publisher: { "@id": `${siteUrl}/#vectorcmo` },
    },
  ],
};
