# gstinvoicesindia.com

Marketing site for [GST Invoices India](https://apps.shopify.com/gst-invoice-india-1), the Shopify app by Warp Studio.

Built with [Astro](https://astro.build) as a fully static site: plain HTML and CSS, with a little JavaScript only for the pricing toggle, mobile menu and the free tools.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Landing page: hero, features, how it works, pricing, reviews, FAQ |
| `/gst-calculator/` | Free GST calculator (add/remove GST, CGST/SGST/IGST split) |
| `/gstin-checker/` | Free GSTIN validator (format, check digit, state, PAN) |
| `/gst-invoice-generator/` | Free GST invoice generator: runs in the browser, prints to PDF, remembers business details in `localStorage` (logic in `src/lib/invoice.ts`) |
| `/privacy/` | Privacy policy |
| `/blog/` | GST guides for Shopify sellers, grouped by topic, with a "Start here" path |
| `/blog/<post>/` | A blog post (from `src/content/blog/<post>.md`) |
| `/blog/rss.xml` | RSS feed of the blog |

## Develop

Requires Node 22.12 or newer (see `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serve the built site
```

## Editing content

Most facts live in one file, [`src/data/site.ts`](src/data/site.ts):

- `site`: email, App Store URL, rating and review count, optional WhatsApp number and booking link (the WhatsApp footer link only appears once `whatsapp` is set)
- `plans`: pricing, which must match the Shopify listing (billing is in USD)
- `reviews`: quotes shown on the home page, taken from the App Store

Feature copy, FAQ and "how it works" steps are at the top of [`src/pages/index.astro`](src/pages/index.astro). Feature screenshots are in `src/assets/features/` (cropped from the App Store listing images).

Every "Install" button links to the App Store with `utm_source=gstinvoicesindia.com` and a `utm_content` naming the button, so installs from this site show up in the Shopify Partner Dashboard traffic reports.

## Writing blog posts

Posts are Markdown files in [`src/content/blog/`](src/content/blog/). The file name becomes the URL (`gst-on-clothing.md` → `/blog/gst-on-clothing/`), so pick it for the search term people use. Read [`app_features.md`](app_features.md) first: it covers the audience, tone, and what the app can and can't do.

Front matter (checked at build time by [`src/content.config.ts`](src/content.config.ts)):

```yaml
title: 'How to file GSTR-1 for a Shopify store: a step-by-step guide'
description: Shown in Google results, 170 characters at most.
pubDate: 2026-12-15
updatedDate: 2027-04-01   # optional: set it when you re-check the facts
category: returns         # basics | invoices | returns | input-tax-credit (labels in src/data/blog.ts)
startHere: 5              # optional: position in the blog index's "Start here" list
cta:                      # the install box at the end of the post
  title: Your GSTR-1, worked out from your invoices
  text: One or two sentences tying the post to the app feature it's about.
draft: true               # optional: shown in `npm run dev`, left out of the build
```

Use `##` for sections (they make the "On this page" list), link other posts as `/blog/<post>/` with the trailing slash, and put tips or caveats in a `>` blockquote. Every post ends with a "not tax advice" note automatically.

GST rules change often. When rates, thresholds or due dates change, search `src/content/blog/` for the old figure and update every post that uses it, with a new `updatedDate`.

## Deploy on Vercel

1. Import this repo in Vercel. It detects Astro automatically; no settings needed.
2. In the project, go to **Settings → Domains** and add `gstinvoicesindia.com` and `www.gstinvoicesindia.com` (redirect `www` to the apex, or the other way round).
3. The domain's DNS is on Cloudflare. Add the records Vercel shows you, and set each one to **DNS only** (grey cloud). If you leave them proxied (orange cloud), you'll get an endless redirect loop, which is what's currently happening on `warpstudio.io`.
