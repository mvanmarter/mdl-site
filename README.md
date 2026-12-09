# Vector CMO: Melanie de Leon's one-page site

A one-page marketing site for **Melanie de Leon, fractional CMO**, under her consultancy brand **Vector CMO** ("Turning insight into growth").

- **Live site:** https://vectorcmo.com
- **Repo:** https://github.com/mvanmarter/mdl-site
- **Hosting:** GitHub Pages, deployed by GitHub Actions on every push to `main`
- **Domain:** `vectorcmo.com`, registered with Squarespace Domains
- **Contact form:** Formspree

Page order: skip link → sticky header → Hero → Proof (metrics) → Brands (logo strip) → About → Expertise → Results (case studies) → Testimonials → Work with me → Contact → Footer.

The original v1 site (navy/teal executive design) is kept at `/v1` for reference and is hidden from search engines.

## Site status: temporarily offline ("Coming soon")

As of December 9, 2026, the home page shows a temporary "Coming soon…" page for a day or two. While it is up:

- `app/page.tsx` renders the placeholder (styles at the end of `app/globals.css`, under `.soon`). It carries `noindex, nofollow`, and no JSON-LD.
- `public/sitemap.xml` lists no URLs.
- All section components and copy (`components/vector/`, `lib/vector-content.ts`) are unchanged, just unused.
- `/v1` and the design pages are still served (they were already `noindex`).

**To bring the full site back:** restore `app/page.tsx` and `public/sitemap.xml` from commit `efa1891` (`git checkout efa1891 -- app/page.tsx public/sitemap.xml`), set the sitemap's `<lastmod>` to the relaunch date, remove the `.soon` styles and this section, and push. Then in Google Search Console, use **URL Inspection → Request indexing** on `https://vectorcmo.com/` and resubmit the sitemap.

## Tech stack

| Layer      | Choice                                                                                      | Version (`package.json`)  |
| ---------- | ------------------------------------------------------------------------------------------- | ------------------------- |
| Framework  | Next.js App Router, static export (`output: "export"`) for GitHub Pages                     | `16.4.6`                  |
| UI         | React                                                                                       | `19.3.0`                  |
| Language   | TypeScript                                                                                  | `^5`                      |
| Styling    | Plain CSS in `app/globals.css` (Vector CMO design tokens in `:root`)                        | —                         |
| Fonts      | `next/font/google`: Inter (body, `--font-inter`) + Montserrat (headings, `--font-montserrat`) | built into Next           |
| Forms      | `@formspree/react` (`useForm`, `ValidationError`)                                           | `^3.0.0`                  |
| Lint       | ESLint + `eslint-config-next`                                                               | `eslint ^9`, `16.4.6`     |

The `/v1` page still uses Tailwind CSS v4, `class-variance-authority`, `clsx`, `tailwind-merge` and `lucide-react`. Those dependencies stay for it.

Node: any Node 20+ works locally. The deploy workflow uses Node 22.

## File map

### Main site (Vector CMO)

| What                                                       | File                                                   |
| ---------------------------------------------------------- | ------------------------------------------------------ |
| **All page copy** (proof stats, logos, about, expertise, case studies, testimonials, work options, contact reasons) | `lib/vector-content.ts`  |
| Title, description, Open Graph/Twitter values, JSON-LD     | `lib/site-metadata.ts`                                 |
| Site-wide metadata, fonts, icons, theme color              | `app/layout.tsx`                                       |
| Home page: section order, canonical, robots, JSON-LD output, skip link | `app/page.tsx`                             |
| All styles and color tokens (`--ink`, `--orange`, `--warm`, …) | `app/globals.css`                                  |
| Sections (Hero, Proof, Brands, About, Expertise, Testimonials, Work, Contact, Footer) | `components/vector/sections.tsx` |
| Results: collapsible case studies (all start collapsed)    | `components/vector/results.tsx`                        |
| Sticky header and nav                                      | `components/vector/header.tsx`                         |
| Vector CMO logo                                            | `components/vector/logo.tsx`                           |
| Brand line motif (orange and charcoal diagonals in Hero, Expertise, Contact) | `components/vector/line-motif.tsx`   |
| Expertise icons                                            | `components/vector/expertise-icon.tsx`                 |
| Contact form (Formspree)                                   | `components/vector/contact-form.tsx`                   |
| Photos                                                     | `public/images/photos/`                                |
| Client logos                                               | `public/logos/`                                        |
| Brand assets: favicon, Apple touch icon, share image, lockups | `public/brand/`                                     |
| `favicon.ico`, `robots.txt`, `sitemap.xml`                 | `public/`                                              |

To edit text, change `lib/vector-content.ts`. Components only handle layout. Use the `asset()` helper from that file for any path under `public/`, so images follow `NEXT_PUBLIC_BASE_PATH`.

### Old site and design references

| What                                                        | Where                                           |
| ----------------------------------------------------------- | ----------------------------------------------- |
| Original v1 site, served at `/v1` (`noindex, nofollow`)     | `app/v1/`, `components/v1/`, `lib/v1/`          |
| v1 theming notes                                            | `THEMING.md`                                    |
| 36 early design explorations (3 sets of 12), linked from the v1 footer | `public/design/designs1–3.html` and subfolders |
| Design inspiration sites                                    | `reference/`, `docs/design-examples.md`         |
| Approved December 2026 design and copy updates              | `design/2026-12-04/vector-cmo-site-updates-all.md` |
| Open to-do items                                            | `docs/still-to-do.md`                           |

## Recent updates (December 2026)

- **Redesign:** the home page was rebuilt from the Vector CMO high-fidelity design. The old site moved to `/v1`.
- **Fonts:** Inter and Montserrat load on `<html>`, so the `:root` tokens in `globals.css` can use them.
- **Design updates (Dec 4):** brand line motif in the Hero, Expertise and Contact sections; new Expertise icons; about 15% tighter section spacing; two copy edits ("steer" in About, "increased" in the third case title).
- **Results:** every case study now starts collapsed. Each opens with "Read the story +".
- **Accessibility:** a skip link to `#main`, and clearer focus styles for keyboard (Tab) navigation.
- **SEO and sharing:** title, description, canonical URL, Open Graph and Twitter tags, a 1200×630 share image (`public/brand/og-image.jpg`), schema.org JSON-LD (Person, ProfessionalService, WebSite), `robots.txt` and `sitemap.xml`. All absolute URLs use `https://vectorcmo.com` (`siteUrl` in `lib/site-metadata.ts`).
- **Icons:** `public/brand/favicon.svg`, `public/brand/apple-touch-icon.png` and `public/favicon.ico` (for crawlers and older browsers). The default Next.js favicon was removed.
- **Kept out of search:** `/v1` has a `noindex, nofollow` robots tag, and all 36 design pages carry `<meta name="robots" content="noindex, nofollow">`. The v1 footer's links to them use `rel="nofollow noopener"`. Don't add `Disallow` rules for these to `robots.txt`, or crawlers can't see the noindex tag.
- **Contact form:** now sends through Formspree (see below).
- **Next.js:** upgraded from 16.4.0 to 16.4.6, which fixes the Next.js advisories `npm audit` reported.
- **Custom domain:** `basePath` changed from `/mdl-site` to `""` so the site serves from the root of vectorcmo.com.

## Run locally

Prerequisites: Node 20+ and npm.

```bash
git clone https://github.com/mvanmarter/mdl-site.git
cd mdl-site
npm install
npm run dev      # http://localhost:3000
```

Other commands:

```bash
npm run build    # production build
npm run start    # serve the production build (e.g. npm run start -- -p 3107)
npm run lint     # eslint
```

To build exactly what GitHub Pages serves (static files in `out/`):

```bash
GITHUB_PAGES=true npm run build      # bash
$env:GITHUB_PAGES="true"; npm run build   # PowerShell
```

## Hosting: GitHub Pages

The site is hosted on GitHub Pages from https://github.com/mvanmarter/mdl-site.

### How deploys work

`.github/workflows/deploy.yml` runs on every push to `main`, and can also be run by hand (**Actions → Deploy to GitHub Pages → Run workflow**). It:

1. Checks out the repo and sets up Node 22 with the npm cache.
2. Runs `npm ci`, then `npm run build` with `GITHUB_PAGES=true`.
3. Uploads `./out` as the Pages artifact and deploys it with `actions/deploy-pages`.

In the repo's **Settings → Pages**, the source is **GitHub Actions**. No `CNAME` file is needed with an Actions deploy, because the custom domain is set in the Pages settings.

### Build settings (`next.config.ts`)

`GITHUB_PAGES=true` switches the build into static-export mode:

- `output: "export"` writes static HTML to `./out`.
- `images: { unoptimized: true }`, because Pages can't run Next's image optimizer.
- `cacheComponents` and `partialPrefetching` are turned off, because Partial Prerendering can't run in static export mode.
- `basePath` is set from one constant and exposed as `NEXT_PUBLIC_BASE_PATH`. The favicon links, photos, logos and design links all read it.

Local runs don't set `GITHUB_PAGES`, so they use the normal Next.js server build.

### `basePath` and the custom domain

| Where the site is served                     | `basePath` in `next.config.ts` |
| -------------------------------------------- | ------------------------------ |
| `https://vectorcmo.com/` (current)           | `""`                           |
| `https://mvanmarter.github.io/mdl-site/`     | `"/mdl-site"`                  |

These must match the Pages settings. With the custom domain set, the site needs `""`. Without it, the site lives at `mvanmarter.github.io/mdl-site/` and needs `"/mdl-site"`; otherwise the page loads without CSS, JavaScript or images. To fall back to the github.io address, remove vectorcmo.com from **Settings → Pages → Custom domain** and set `basePath` back to `"/mdl-site"`.

## Domain: vectorcmo.com (Squarespace Domains)

- **Registrar:** Squarespace Domains II LLC ([domains.squarespace.com](https://domains.squarespace.com/))
- **Manage DNS:** https://account.squarespace.com/domains/managed/vectorcmo.com/website (**Domains → vectorcmo.com → DNS**)

### Pointing the domain at GitHub Pages

Do these in order. GitHub warns that setting DNS before adding the domain in GitHub could let someone else host a site on it.

1. **Add the domain in GitHub:** repo **Settings → Pages → Custom domain**, enter `vectorcmo.com`, **Save**.
2. **Update DNS in Squarespace:** remove the "Squarespace Defaults" records that point to the "Coming Soon" page (leave any MX/TXT email records), then add these custom records:

   | Host | Type  | Data                    |
   | ---- | ----- | ----------------------- |
   | @    | A     | 185.199.108.153         |
   | @    | A     | 185.199.109.153         |
   | @    | A     | 185.199.110.153         |
   | @    | A     | 185.199.111.153         |
   | @    | AAAA  | 2606:50c0:8000::153     |
   | @    | AAAA  | 2606:50c0:8001::153     |
   | @    | AAAA  | 2606:50c0:8002::153     |
   | @    | AAAA  | 2606:50c0:8003::153     |
   | www  | CNAME | mvanmarter.github.io    |

   The AAAA records are optional but recommended. The `www` CNAME uses the GitHub username only, with no repo name. With both apex and `www` in place, GitHub redirects between them. Don't add a wildcard (`*`) record.
3. **Push the `basePath` change** (`""`) to `main` so Actions redeploys.
4. **Enforce HTTPS:** once **Settings → Pages** shows a green "DNS check successful", tick **Enforce HTTPS**. DNS usually updates in minutes but can take up to 24 hours, and so can the HTTPS option.

Check the records with `dig vectorcmo.com +short`. It should list the four `185.199.x.153` addresses.

**Optional:** verify the domain under your GitHub profile's **Settings → Pages → Add a domain**. GitHub gives a TXT record to add in Squarespace, which locks the domain to your account.

Full notes: `docs/github-pages-config.md` and `docs/domain-name-info.md`. Source: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Contact form: Formspree

GitHub Pages only serves static files, so the contact form posts straight from the browser to [Formspree](https://formspree.io/).

- **Endpoint:** `https://formspree.io/f/xljnrwwl`
- **Form ID:** `xljnrwwl`, set as `FORMSPREE_ID` in `components/vector/contact-form.tsx`
- **Library:** `@formspree/react` handles submit state, field errors and the success message ("Thanks! Your note is on its way…", with a "Send another note" button).
- **Fields:** `name` and `email` (required), `company`, `why` (radio chips from `contactReasons` in `lib/vector-content.ts`) and `message`. A hidden `_subject` field sets the notification email's subject to "Website inquiry (Vector CMO)", and Formspree uses `email` as the Reply-To.

Submissions arrive in Melanie's inbox and in the Formspree dashboard. If one goes missing, check:

- the form's submissions in the Formspree dashboard
- the spam or junk folder (and quarantine, in Outlook 365)
- Formspree **Account → Linked emails**: verify the address if it shows **PENDING**

Recommended: restrict the form to the vectorcmo.com domain in its Formspree settings, so others can't post to the endpoint. After that, tests from `localhost` may be refused.

## Open items

See `docs/still-to-do.md` and Part 6 of `design/2026-12-04/vector-cmo-site-updates-all.md`. The main ones:

- Confirm `http://`, `www.` and `http://www.` all redirect to `https://vectorcmo.com/`, with **Enforce HTTPS** on.
- Add vectorcmo.com to [Google Search Console](https://search.google.com/search-console) as a Domain property (TXT record in Squarespace DNS), then submit `https://vectorcmo.com/sitemap.xml`.
- Check the JSON-LD with the [Rich Results Test](https://search.google.com/test/rich-results), and refresh link previews at linkedin.com/post-inspector.
- Restrict the Formspree form to the domain.
- If melaniedeleon.com is registered, 301-redirect it to `https://vectorcmo.com/`.
- Update `<lastmod>` in `public/sitemap.xml` when the page changes.
