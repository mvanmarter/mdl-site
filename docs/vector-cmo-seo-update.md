# Vector CMO: SEO update

Paste this into Claude Code with: "Apply this SEO update to the site." It's written against the starter kit's `index.html`. If your markup differs, apply the intent.

## 1. Replace the title, description and social tags in `<head>`

Replace the existing `<title>`, `description`, `og:*` and `twitter:card` tags with the block below. Keep the favicon, font and stylesheet links as they are.

```html
<title>Melanie de Leon | Fractional CMO, Vector CMO</title>
<meta name="description" content="Melanie de Leon is a fractional CMO and product and growth executive who helps founders and leadership teams turn emerging technology into revenue.">
<link rel="canonical" href="https://vectorcmo.com/">
<meta property="og:type" content="website">
<meta property="og:url" content="https://vectorcmo.com/">
<meta property="og:title" content="Melanie de Leon | Fractional CMO, Vector CMO">
<meta property="og:site_name" content="Vector CMO">
<meta property="og:locale" content="en_US">
<meta property="og:description" content="Melanie de Leon is a fractional CMO and product and growth executive who helps founders and leadership teams turn emerging technology into revenue.">
<!-- TODO: add a 1200x630 share image at assets/brand/og-image.jpg, then uncomment -->
<!-- <meta property="og:image" content="https://vectorcmo.com/assets/brand/og-image.jpg"> -->
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index, follow">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://vectorcmo.com/#melanie",
      "name": "Melanie de Leon",
      "jobTitle": "Fractional CMO & Product Strategy Advisor",
      "description": "Melanie de Leon is a fractional CMO and product and growth executive who helps founders and leadership teams turn emerging technology into revenue.",
      "url": "https://vectorcmo.com/",
      "image": "https://vectorcmo.com/assets/photos/hero-headshot-4x5.jpg",
      "worksFor": {
        "@id": "https://vectorcmo.com/#vectorcmo"
      },
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Los Angeles",
        "addressRegion": "CA",
        "addressCountry": "US"
      },
      "sameAs": [
        "https://www.linkedin.com/in/melaniedeleon/"
      ],
      "knowsAbout": [
        "Product marketing",
        "Positioning",
        "Brand strategy",
        "Customer experience",
        "Product-led growth",
        "Lifecycle marketing",
        "Go-to-market strategy",
        "Growth analytics",
        "Marketing technology"
      ]
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://vectorcmo.com/#vectorcmo",
      "name": "Vector CMO",
      "url": "https://vectorcmo.com/",
      "slogan": "Turning insight into growth",
      "description": "Fractional CMO and product strategy advisory for founders and leadership teams.",
      "logo": "https://vectorcmo.com/assets/brand/vector-cmo-lockup.svg",
      "areaServed": "US",
      "employee": {
        "@id": "https://vectorcmo.com/#melanie"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://vectorcmo.com/#site",
      "url": "https://vectorcmo.com/",
      "name": "Vector CMO",
      "publisher": {
        "@id": "https://vectorcmo.com/#vectorcmo"
      }
    }
  ]
}
</script>
```

## 2. Page structure

- Wrap everything between `</header>` and `<footer>` in `<main id="main">…</main>`.
- Point the skip link at it: `<a class="skip" href="#main">Skip to content</a>`.

## 3. Images: no layout shift, faster first paint

Hero photo:
```html
<img src="assets/photos/hero-headshot-4x5.jpg" alt="Melanie de Leon, fractional CMO" width="1000" height="1250" fetchpriority="high">
```
About photo:
```html
<img src="assets/photos/about-half-body-mirrored.jpg" alt="Melanie de Leon in a navy blazer" width="1000" height="1275" loading="lazy" decoding="async">
```
Logos: add `loading="lazy" decoding="async"` to each `<img>` in the logo grid.

Add this CSS. Without it, the width and height attributes stretch the photos:
```css
.photo img{height:auto}
```

## 4. Add two files at the site root

`robots.txt`
```
User-agent: *
Allow: /

Sitemap: https://vectorcmo.com/sitemap.xml
```

`sitemap.xml`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://vectorcmo.com/</loc></url>
</urlset>
```

## 5. After launch

1. Add vectorcmo.com to Google Search Console and submit `sitemap.xml`.
2. Check the structured data at https://search.google.com/test/rich-results
3. Have melaniedeleon.com, and the http and www versions, 301-redirect to `https://vectorcmo.com/`.
4. Once the 1200×630 share image exists, uncomment the `og:image` tag.
