# Vector CMO: all site updates (December 2026)

Paste this whole file into Claude Code with: "Apply all of these updates to the site."

It covers every change since launch, in one pass:

- **Parts 1–4:** design and copy changes Melanie approved. They're shown in the clickable prototype she shared, which is the visual reference.
- **Part 5:** fixes to the live site found during the launch and indexing check. The contact form is already done.
- **Part 6:** settings you change in dashboards rather than code.

Notes for Claude Code:

- The site is Next.js on GitHub Pages, and assets live under `/images/` and `/brand/`.
- The snippets use the class names from the design starter kit (`.sec`, `.head`, `.xi`, `.xn` and so on). Where the site's names differ, map them to the equivalent elements and keep the intent.
- Don't change any copy except Part 3.

---

## Part 1: Brand line motif


It adds the two diagonal lines from the LinkedIn banner, kept subtle, to three section backgrounds: Hero, Expertise and Contact. One line is a thick orange slash with the V's arrow notch at the top, and the other is a thin charcoal slash. This part changes nothing else: no copy, layout or spacing.

The approved reference is the clickable prototype Melanie shared. Match it.

### 1. Add a `LineMotif` component

Each instance needs its own gradient IDs, because duplicate SVG IDs on one page break the gradients. `useId` takes care of that.

```tsx
// components/LineMotif.tsx
import { useId } from 'react';

export function LineMotif({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`motif ${className}`} aria-hidden="true" focusable="false"
         viewBox="320 0 580 396" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`mg${id}`} x1="320" y1="396" x2="767" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FE5607" stopOpacity="0" />
          <stop offset=".55" stopColor="#FE5607" stopOpacity=".7" />
          <stop offset="1" stopColor="#FE5607" />
        </linearGradient>
        <linearGradient id={`mc${id}`} x1="430" y1="396" x2="839" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2A2826" stopOpacity="0" />
          <stop offset="1" stopColor="#2A2826" />
        </linearGradient>
      </defs>
      {/* orange slash with the V's arrow notch at the top */}
      <polygon fill={`url(#mg${id})`} points="320,396 380,396 767,0 661.2,0 634,46 662,46" />
      {/* thin charcoal slash */}
      <polygon fill={`url(#mc${id})`} opacity=".8" points="430,396 452,396 839,0 817,0" />
    </svg>
  );
}
```

If the site doesn't use TypeScript, drop the type annotation.

### 2. Place it in the three sections

The structure below follows the starter kit: `section > .wrap.sec > .head + content`. Add the classes shown and keep the rest of each section as it is.

**Hero:** the motif is the first child of the section.
```tsx
<section id="top" className="bg-light has-motif">
  <LineMotif className="motif-hero" />
  <div className="wrap hero">…</div>
</section>
```

**Expertise:** the motif goes inside the heading block, wrapped in a clip. That way the lines fade out exactly at the divider above the first row of items (01 and 02) at every screen width.
```tsx
<section id="expertise" className="bg-warm has-motif">
  <div className="wrap sec">
    <div className="head head-motif">
      <div className="mclip" aria-hidden="true"><LineMotif className="motif-exp" /></div>
      {/* eyebrow, h2, intro as before */}
    </div>
    <div className="exp">…</div>
  </div>
</section>
```

**Contact:** the motif is the first child of the section.
```tsx
<section id="contact" className="bg-warm has-motif">
  <LineMotif className="motif-contact" />
  <div className="wrap sec">…</div>
</section>
```

### 3. Add the CSS

```css
/* brand line motif (from the LinkedIn banner) */
.has-motif{position:relative;overflow:hidden}
.has-motif>.wrap{position:relative;z-index:1}
.motif{position:absolute;z-index:0;pointer-events:none;height:auto;opacity:.22}
.motif-hero{width:900px;right:-150px;top:-20px}
.motif-exp{width:560px;right:-150px;top:-6px}
.motif-contact{width:560px;left:-150px;bottom:-30px}

/* Expertise: clip from the section top to the first divider, then fade */
.head-motif{position:relative}
.mclip{position:absolute;z-index:-1;pointer-events:none;overflow:hidden;
  top:calc(-1*clamp(48px,5.6vw,80px)); /* = section top padding (.sec) */
  bottom:-44px;                       /* = .head margin-bottom, so it ends at the divider */
  left:50%;width:100vw;margin-left:-50vw; /* full-bleed so the lines reach the right edge */
  -webkit-mask-image:linear-gradient(to bottom,#000 35%,transparent 100%);
  mask-image:linear-gradient(to bottom,#000 35%,transparent 100%)}

/* tablet and phone: a smaller pair in each section's top-right corner, arrow tip visible */
@media (max-width:900px){
  .motif-hero{width:400px;right:-90px;top:-4px;bottom:auto}
  .motif-exp{width:340px;right:-70px;top:-4px}
  .motif-contact{width:340px;left:auto;right:-70px;top:-4px;bottom:auto}
}
```

If the site's section padding or `.head` margin differ from the starter kit, update the two commented values in `.mclip` to match. Otherwise the Expertise fade won't land on the divider.

### 4. Check

- At 1440, 1024, 768 and 390px, there should be no horizontal scroll. `overflow:hidden` on `.has-motif` handles this.
- **Hero:** the lines pass behind the photo, and the arrow notch shows above its top-right corner.
- **Expertise:** the arrow notch shows in the top-right corner, and the lines are fully faded by the divider above "Brand, Creative & Content". On phones that divider is the one above item 01.
- **Contact:** the lines rise from the bottom-left on desktop and sit in the top-right corner on phones.
- Text stays fully readable over the lines, and the lines never block clicks.

---

## Part 2: Expertise icons


In the Expertise section, replace the orange numbers (01–08) with orange line icons. The icon sits where the number was, in the same 52px column. Copy, order and layout stay the same. The 01–05 numbers in **Results stay** as they are. The clickable prototype Melanie shared shows the approved version.

### 1. Icons

All eight icons are 24×24 line drawings with a 1.5px round stroke, drawn at 34px. They use `currentColor`, so CSS sets the color. Standalone SVG files are also in the `icons/` folder Melanie can share.

```tsx
// components/ExpertiseIcon.tsx
const ICONS = [
  { /* 1. Product Marketing & Positioning (target) */ paths: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/>' },
  { /* 2. Brand, Creative & Content (pen nib) */ paths: '<path d="M14.5 3.5l6 6-9.5 9.5-6.5 1.5 1.5-6.5z"/><path d="M5 19l5.2-5.2"/><circle cx="11.6" cy="12.4" r="1.6"/><path d="M12.5 5.5l6 6"/>' },
  { /* 3. Customer Experience & UX (cursor on a screen) */ paths: '<rect x="2.5" y="3.5" width="19" height="14" rx="2"/><path d="M2.5 7.5h19"/><path d="M11 9.8l6.6 2.6-2.8 1 2 2.8-1.3.9-2-2.8-2.5 1.8z"/>' },
  { /* 4. Product-Led Growth & Lifecycle (loop with a check) */ paths: '<path d="M20 12a8 8 0 0 1-13.7 5.6"/><path d="M4 12a8 8 0 0 1 13.7-5.6"/><path d="M18 2.8v3.8h-3.8"/><path d="M6 21.2v-3.8h3.8"/><path d="M10 12l1.6 1.6L14.5 10.5"/>' },
  { /* 5. Omnichannel GTM (megaphone) */ paths: '<path d="M3.5 10v4h3l7 4.5v-13l-7 4.5z"/><path d="M17 9a4.2 4.2 0 0 1 0 6"/><path d="M19.6 6.4a8 8 0 0 1 0 11.2"/><path d="M6.5 14l1.5 5.5h2.5L9.5 15.6"/>' },
  { /* 6. Growth Analytics & MarTech (rising chart) */ paths: '<path d="M3.5 20.5h17"/><path d="M6 20.5v-5M10.5 20.5v-8M15 20.5v-6M19.5 20.5v-11"/><path d="M4 11.5l5-5 4 3 6.5-6"/><path d="M16 3.5h3.5V7"/>' },
  { /* 7. 0→1 Launches & Transformation (rocket) */ paths: '<path d="M14.5 3.5c3 0 6 .2 6 .2s.2 3-.1 6c-.6 3.8-4.6 7.2-7.4 8.8l-5.5-5.5c1.6-2.8 5-6.8 7-9.5z"/><circle cx="15.2" cy="8.8" r="1.7"/><path d="M7.5 13l-3.5-.2 2.6-3.3 4.2-.2"/><path d="M11 16.5l.2 3.5 3.3-2.6.2-4.2"/><path d="M5.5 16.5c-1.5 1-2 4-2 4s3-.5 4-2"/>' },
  { /* 8. Team Leadership & Scale (team) */ paths: '<circle cx="12" cy="7.5" r="3.2"/><path d="M5.5 20.5c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><circle cx="4.8" cy="9.8" r="2.2"/><path d="M1.5 18c.2-2.4 1.6-4 3.5-4.3"/><circle cx="19.2" cy="9.8" r="2.2"/><path d="M22.5 18c-.2-2.4-1.6-4-3.5-4.3"/>' },
];

export function ExpertiseIcon({ index }: { index: number }) {
  return (
    <span className="xicon">
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor"
           strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
           dangerouslySetInnerHTML={{ __html: ICONS[index].paths }} />
    </span>
  );
}
```

The order matches the Expertise items. The icons are decorative (`aria-hidden`), because each heading already names the area.

### 2. Use it

Replace the number span in each Expertise item:

```tsx
// before
<span className="xn">{String(i + 1).padStart(2, '0')}</span>
// after
<ExpertiseIcon index={i} />
```

### 3. CSS

```css
.xicon{color:var(--orange);display:flex;padding-top:1px}
.xicon svg{display:block}
```

Keep the existing `.xn` rule, because Results still uses its own `.cn` numbers. If `.xn` isn't used anywhere else, it can be removed.

### 4. Check

- Each icon lines up with the top of its heading, in the same column the number used.
- The icons are orange `#FE5607` and look crisp at 1x and 2x.
- At 390px the icon sits to the left of each stacked item, just as the number did.

---

## Part 3: Copy edits (About and Results)

In the About section's first paragraph, change one word:

- Before: "I've spent my career on both sides: helping **decide** what a team ships, then building the engine that makes it grow."
- After: "I've spent my career on both sides: helping **steer** what a team ships, then building the engine that makes it grow."

In Results, change the third case title:

- Before: "Kareo: onboarding that **lifted** adoption"
- After: "Kareo: onboarding that **increased** adoption"

Change no other copy.

---

## Part 4: Tighter section spacing

This brings the space between sections down about 15%. On desktop that's 96px to 80px top and bottom.

```css
.sec{padding-top:clamp(48px,5.6vw,80px);padding-bottom:clamp(48px,5.6vw,80px)}
.hero{padding-top:clamp(44px,5.6vw,80px);padding-bottom:clamp(44px,5.2vw,72px)}
.proof{padding-top:56px;padding-bottom:56px}
```

Only these padding values change, so keep the other properties in those rules.

Part 1 already uses the new `.mclip` value.

---

## Part 5: Live-site fixes (from the launch check)

### 5a. Social share image (og:image)
There's no share image yet, so LinkedIn and Slack previews show no picture.

1. Add a 1200×630 JPG at `public/brand/og-image.jpg`. Until Melanie supplies a designed one, build it from existing assets: beige `#F3EEE7` background, the hero headshot on the right, and the Vector CMO lockup with the tagline on the left.
2. Add the metadata. In Next.js App Router, that's `metadata.openGraph.images` and `metadata.twitter`:
```ts
openGraph: { images: [{ url: 'https://vectorcmo.com/brand/og-image.jpg', width: 1200, height: 630, alt: 'Melanie de Leon, Fractional CMO | Vector CMO' }] },
twitter: { card: 'summary_large_image', images: ['https://vectorcmo.com/brand/og-image.jpg'] },
```
3. After you deploy, refresh the preview at linkedin.com/post-inspector.

### 5b. `/favicon.ico` returns 404
The SVG icon works in modern browsers, but some crawlers and older browsers request `/favicon.ico`. Generate a 32×32 and 48×48 `.ico` from the orange V mark (`/brand/vector-cmo-v-mark.svg`) and put it at `public/favicon.ico`. Keep the existing SVG icon link.

### 5c. Contact form: done
Formspree is set up and submissions reach Melanie's inbox. Leave it as it is.

### 5d. Optional polish
- Add `<lastmod>` to `sitemap.xml`, and update it when the page changes.
- Give the photos explicit `width` and `height` (or use `next/image`) to avoid layout shift. The hero photo is 1000×1250, so it gets `priority`. The About photo is 1000×1275, so it can lazy-load.

---

## Part 6: Settings (dashboards, not code)

- [ ] **GitHub, repo Settings › Pages.** The custom domain should read `vectorcmo.com` with a green DNS check, and **Enforce HTTPS** should be ticked. Confirm that `http://`, `www.` and `http://www.` all 301-redirect to `https://vectorcmo.com/`.
- [ ] **Google Search Console TXT record.** Melanie adds vectorcmo.com as a *Domain* property and gets a TXT value. Add it in Squarespace Domains: open the domain, then DNS › DNS settings › Custom records, with type TXT, host `@` and that value. Then she clicks Verify and submits `https://vectorcmo.com/sitemap.xml`.
- [ ] **melaniedeleon.com** isn't registered yet. Once Melanie buys it, set it to 301-redirect to `https://vectorcmo.com/`.
