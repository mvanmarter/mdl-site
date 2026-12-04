# Still to do

Open items for the Vector CMO site, collected from recent work. Check items off as they're done.

## Before launch

- [ ] **Remove the `/mdl-site` path prefix for the custom domain.**
  `next.config.ts` sets `basePath: "/mdl-site"` whenever `GITHUB_PAGES=true`, so every link, image and icon in the build starts with `/mdl-site/`. If the site will be served from `https://vectorcmo.com/` itself, remove that prefix (or make it depend on a separate setting), or links will break. `robots.txt` and `sitemap.xml` only work once they're at the domain root.
- [ ] **Add a 1200×630 share image** as `app/opengraph-image.jpg`. Next.js will add the `og:image` tag on its own. Until then, link previews on LinkedIn, Slack, etc. show no image.
- [ ] **Confirm the contact form delivers.** It posts to Formspree (form ID `xljnrwwl`, set in `components/vector/contact-form.tsx`). Send a test from the live site, then check:
  - the form's submissions in the Formspree dashboard
  - your spam or junk folder (and quarantine, if you use Outlook 365)
  - Formspree **Account → Linked emails**: verify the address if it shows **PENDING**
- [ ] **Restrict the Formspree form to your domain** in its settings, so others can't post to the endpoint. If you test from `localhost` afterwards, submissions may be refused.
- [x] **Upgrade Next.js.** Done: upgraded from 16.4.0 to 16.4.6 (`next` and `eslint-config-next`), which fixes every Next.js advisory `npm audit` reported. 16.5.0 is the newest stable release, if you want the next minor version later.

## After launch (from `docs/vector-cmo-seo-update.md`)

- [ ] Add vectorcmo.com to [Google Search Console](https://search.google.com/search-console) and submit `https://vectorcmo.com/sitemap.xml`.
- [ ] Check the structured data (JSON-LD) with the [Rich Results Test](https://search.google.com/test/rich-results) or the [Schema Markup Validator](https://validator.schema.org/).
- [ ] Set up 301 redirects so melaniedeleon.com, and the http and www versions of vectorcmo.com, all go to `https://vectorcmo.com/`.

## Optional

- [x] **Hide `/v1` from search engines.** Done: `app/v1/layout.tsx` sets `robots: { index: false, follow: false }`, so `/v1` carries a `noindex, nofollow` tag. Don't also add `Disallow: /v1` to `robots.txt`, or search engines can't see the tag. If `/v1` ever shows up in Google, use **Removals** in Search Console.
- [x] **Delete `app/favicon.ico`.** Done: the default Next.js icon is gone. The site uses `public/brand/favicon.svg`, set in `app/layout.tsx`.

## Where things live

| What | File |
| --- | --- |
| Title, description, Open Graph values, JSON-LD | `lib/site-metadata.ts` |
| Site-wide metadata, icons, theme color | `app/layout.tsx` |
| Home-page canonical, robots, JSON-LD output, skip link | `app/page.tsx` |
| Favicon and Apple touch icon | `public/brand/` |
| `robots.txt`, `sitemap.xml` | `public/` |
| Contact form (Formspree) | `components/vector/contact-form.tsx` |
| Old site (kept for reference, noindex) | `app/v1/`, `components/v1/`, `lib/v1/` |
