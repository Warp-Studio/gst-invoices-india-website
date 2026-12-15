---
title: 'HSN codes for Shopify products: how to find and set them'
description: What an HSN code is, how many digits your invoices and GSTR-1 need, how to find the right code for each product, and the mistakes to avoid.
pubDate: 2026-12-15
category: invoices
startHere: 4
cta:
  title: Set HSN codes once, for every product
  text: In GST Invoices India, give each product an HSN code and GST rate, or set a default for a collection or your whole shop, and bulk update them in one go. Every invoice and your GSTR-1 HSN summary use them.
---

Every GST invoice needs an **HSN code** for each product, and your monthly GSTR-1 includes an HSN summary. The code tells the tax department what you're selling, and it's the main thing that decides your GST rate. This guide explains how HSN codes work and how to find yours.

## What is an HSN code?

HSN stands for **Harmonised System of Nomenclature**, an international system for classifying goods used by more than 200 countries. India uses an 8-digit version. Each pair of digits narrows it down:

| Digits | Level | Example: cotton T-shirt |
| --- | --- | --- |
| 2 | Chapter | **61**: knitted or crocheted apparel |
| 4 | Heading | **6109**: T-shirts, singlets and vests, knitted |
| 6 | Sub-heading | **6109 10**: of cotton |
| 8 | Tariff item | **6109 10 00** |

Services use **SAC** (Services Accounting Code) instead. SAC codes start with 99. For example, 9983 covers many professional and technical services.

## How many digits you need

It depends on your **aggregate annual turnover** (all sales under your PAN in the previous financial year):

| Annual turnover | On invoices | In GSTR-1 HSN summary (Table 12) |
| --- | --- | --- |
| Up to ₹5 crore | 4 digits on B2B invoices; optional on B2C invoices | 4 digits |
| Above ₹5 crore | 6 digits on all invoices | 6 digits |

Two practical notes:

- **You can use more digits than the minimum.** Many sellers put the full 8-digit code on invoices. It's more precise and avoids confusion when one 4-digit heading has items at different rates.
- **Put the code on B2C invoices too**, even if it's optional for you. Your GSTR-1 HSN summary needs a code for every sale anyway, including B2C, which has its own tab in Table 12.

On the GST portal, you now pick HSN codes in Table 12 from a dropdown, so the codes on your invoices must be real HSN codes.

## How to find the right HSN code

1. **Start with what the product is made of and what it's for.** HSN classifies by material and use. A cotton T-shirt and a polyester T-shirt can sit under different sub-headings.
2. **Search the official lists.** Use the **HSN search** on the GST portal ([services.gst.gov.in](https://services.gst.gov.in/services/searchhsnsac)) or the GST rate finder on the CBIC website ([cbic-gst.gov.in](https://cbic-gst.gov.in/gst-goods-services-rates.html)). Search by keyword, then read the chapter and heading descriptions.
3. **Check your suppliers' invoices.** If you resell or lightly finish goods, your supplier's HSN code is a strong clue. Don't copy it blindly, though: if you turn fabric into kurtas, your product is no longer fabric.
4. **Check what similar sellers use**, then confirm against the official description.
5. **When in doubt, ask a CA.** Classification disputes are one of the most common GST issues, and a wrong code can mean the wrong rate.

## Common HSN headings for online stores

These are headings, not final answers. Check the full code and the current rate for your exact product.

| Product | Typical HSN heading |
| --- | --- |
| T-shirts, knitted | 6109 |
| Women's suits, dresses, skirts (woven) | 6204 |
| Men's shirts (woven) | 6205 |
| Bed linen, table linen | 6302 |
| Handbags, wallets | 4202 |
| Footwear | 6401 to 6405 |
| Gold or silver jewellery | 7113 |
| Imitation jewellery | 7117 |
| Beauty and skincare products | 3304 |
| Soaps | 3401 |
| Candles | 3406 |
| Ceramic tableware | 6911 or 6912 |
| Tea | 0902 |
| Printed books | 4901 |

## HSN codes and GST rates

Since 22 September 2025, most goods are taxed at **5%** or **18%**, with **40%** for a small group of luxury and "sin" goods. A few items have special rates (gold and silver jewellery is 3%), and some are exempt.

The rate is linked to the HSN code, but **for some products the rate also depends on the price**. The best-known case is clothing: 5% up to ₹2,500 a piece, 18% above. See [GST on clothing](/blog/gst-on-clothing/).

Rates changed widely in September 2025, so if you set up your products before then, check every rate again.

## Setting HSN codes in your store

Shopify has a "Harmonized System code" field in product settings, but it's meant for customs on international shipments, and Shopify's order confirmations don't show it as a GST invoice would.

In GST Invoices India you set an HSN code and GST rate:

- **per product**, for exact control;
- **per collection**, so that, say, every item in "Kurtas" gets the same code;
- or as a **shop-wide default**, for stores that sell one kind of product.

You can bulk update codes and rates across products, and set a lower rate below a price threshold for categories like clothing.

For a one-off invoice outside Shopify, the free [GST invoice generator](/gst-invoice-generator/) takes an HSN code on each line and builds the HSN summary for you.

## Common mistakes

- **One code for everything.** A store selling mugs, candles and cushion covers needs three different codes.
- **Using the code for the raw material** instead of the finished product.
- **Rates not updated after September 2025.** Many products moved from 12% to 5%, or from 28% to 18%.
- **Codes on invoices that don't match GSTR-1.** Your HSN summary should add up to your sales, so the codes must be on every invoice.
- **Guessing.** A five-minute check on the official list beats a notice from the department.

## Summary

- HSN codes classify goods; SAC codes classify services.
- Up to ₹5 crore turnover: at least 4 digits. Above ₹5 crore: 6 digits.
- Find codes on the GST portal or CBIC rate finder, and confirm tricky ones with a CA.
- The code drives the rate, but for some products (like clothing) the price matters too.
