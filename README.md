# MA Home Costs Pro

Deploy-ready Massachusetts home-cost calculator site.

## Added in this version

- Full Massachusetts municipality property tax dataset scaffold in `src/data/maTaxRates.js`
- SEO meta tags and JSON-LD WebApplication schema in `index.html`
- Vercel serverless mortgage-rate API at `api/mortgage-rate.js`
- Live mortgage-rate fallback if no API key is configured

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. Push this folder to GitHub.
2. Import the repo into Vercel.
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`
6. Optional: add an environment variable named `FRED_API_KEY`.

## Live mortgage-rate API

This project uses a Vercel serverless function:

`/api/mortgage-rate`

Without `FRED_API_KEY`, it returns a fallback rate. With `FRED_API_KEY`, it fetches the latest FRED `MORTGAGE30US` observation.

## Data notes

- Property tax rates are stored as dollars per $1,000 of assessed value.
- The dataset is intended to mirror MA DOR municipal residential property-tax-rate structure.
- Mashpee is included as unavailable because the prior source snapshot did not report a rate.

## Important disclaimer

This website provides educational estimates only. It is not financial, mortgage, legal, or tax advice.

## SEO additions in this version

- Historical trends section removed
- FAQ section added
- FAQPage schema added
- BreadcrumbList schema added
- `robots.txt` added
- `sitemap.xml` added
- Internal links added for future town landing pages

Before deploying publicly, replace `https://example.com` with your real domain.
