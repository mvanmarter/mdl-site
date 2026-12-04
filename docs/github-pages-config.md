# Pointing vectorcmo.com to GitHub Pages

Dec 3, 2026 · @Marc

vectorcmo.com (registrar: Squarespace Domains) gets pointed at the existing GitHub Pages site in three steps, in this order: add the domain in GitHub, update DNS in Squarespace, then enforce HTTPS. GitHub warns that setting up DNS before adding the domain in GitHub could let someone else host a site on your domain.

## 1. Add the custom domain in GitHub

In the site's repo, go to **Settings → Pages → Custom domain**, enter `vectorcmo.com`, and click **Save**.

## 2. Update DNS in Squarespace

Go to account.squarespace.com → **Domains → vectorcmo.com → DNS**.

First, remove Squarespace's default records: the ones that point to the "Coming Soon" page, usually in a "Squarespace Defaults" group. Leave any email (MX/TXT) records alone if you use email on this domain.

Then add these custom records:

| Host | Type | Data |
| --- | --- | --- |
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| @ | AAAA | 2606:50c0:8000::153 |
| @ | AAAA | 2606:50c0:8001::153 |
| @ | AAAA | 2606:50c0:8002::153 |
| @ | AAAA | 2606:50c0:8003::153 |
| www | CNAME | mvanmarter.github.io |

The AAAA records are optional but good to include. For the www record, use your GitHub username only, with no repo name. With both the apex and www records in place, GitHub Pages redirects between them automatically. Don't add a wildcard (`*`) record.

## 3. Wait, then turn on HTTPS

DNS changes usually take a few minutes to update, and occasionally up to 24 hours. Once GitHub's Pages settings page shows a green "DNS check successful," tick **Enforce HTTPS**. That option can take up to 24 hours to appear.

To check the records yourself, run `dig vectorcmo.com +short`. You should see the four 185.199.x.153 addresses.

## 4. Next.js basePath change (mdl-site)

The site (repo mvanmarter/mdl-site, Next.js 16.4, static export deployed by GitHub Actions) is built to live under `/mdl-site`. On vectorcmo.com it is served from the root, so the Pages build needs one line changed in `next.config.ts`.

Change this:

```ts
const basePath = isPages ? "/mdl-site" : "";
```

to this:

```ts
const basePath = "";
```

- **Nothing else changes.** The headshot, brand logos and design links read `NEXT_PUBLIC_BASE_PATH`, so they follow the new value. No `CNAME` file is needed with an Actions deploy.
- **Local runs are unaffected.** `GITHUB_PAGES` isn't set locally, so `basePath` is already `""` there. The other `isPages` settings (static export, unoptimized images, prerendering flags) keep working as before.
- **Make it together with the custom domain.** With the custom domain set, the site needs `""`. Without it, the site lives at `mvanmarter.github.io/mdl-site/` and needs `"/mdl-site"`. Pushing the change early breaks the github.io version, and leaving it out once the domain is live loads the page without CSS, JavaScript or images.

**Cutover order when ready:**

1. Save vectorcmo.com under **Settings → Pages → Custom domain**.
2. Add the DNS records in Squarespace (step 2).
3. Push the `basePath` change to `main` so Actions redeploys.
4. Enforce HTTPS once the DNS check passes (step 3).

**Not ready yet:** Remove vectorcmo.com from the Custom domain field to bring `mvanmarter.github.io/mdl-site/` back, and leave `next.config.ts` as is.

## Watch-outs

- **Optional domain verification:** In your GitHub profile, go to **Settings → Pages → Add a domain** and add vectorcmo.com. GitHub gives you a TXT record to add in Squarespace, which locks the domain to your account.

## Sources

- [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) (GitHub Docs)
