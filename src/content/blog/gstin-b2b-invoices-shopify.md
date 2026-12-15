---
title: 'Selling to businesses on Shopify: collecting your customer’s GSTIN'
description: Why B2B customers need their GSTIN on your invoice, how to collect it at checkout, how to check it's valid, and how B2B sales are reported in GSTR-1.
pubDate: 2026-12-15
category: invoices
cta:
  title: B2B invoices without the back-and-forth
  text: GST Invoices India picks up your customer's GSTIN from checkout, looks up their registered name and address on the GST portal, and reports the invoice in the B2B section of your GSTR-1.
---

Cafés buy your coffee. Offices order your notebooks. Boutiques buy your jewellery to resell. When a business buys from your Shopify store, there's one detail that matters to them more than anything else on your invoice: **their GSTIN**.

## Why the GSTIN matters to your customer

A GST-registered business can claim back the GST it pays on purchases. That's **input tax credit**. But only if:

1. your invoice shows **their GSTIN**, and
2. you report that invoice in your **GSTR-1** with their GSTIN, so it reaches their GSTR-2B.

Say a café in your state buys ₹50,000 of coffee from you plus ₹2,500 GST (5%). With their GSTIN on the invoice, they get that ₹2,500 back as credit. Without it, it's a ₹2,500 cost to them. Business buyers notice, and they come back to sellers who get it right.

## B2B vs B2C, in one table

| | B2C (consumer) | B2B (business with a GSTIN) |
| --- | --- | --- |
| Buyer's GSTIN on invoice | No | **Yes** |
| GSTR-1 table | 7 (summary) or 5 (large inter-state) | **4A: invoice by invoice** |
| Buyer can claim credit | No | **Yes** |
| HSN on invoice (turnover up to ₹5 crore) | Optional | **4 digits required** |

The GST rate and the CGST, SGST or IGST split are the same either way. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained/).

## How to collect the GSTIN on Shopify

Shopify's standard checkout doesn't have a dedicated GSTIN field, so stores use one of these:

- **The "Company" field at checkout.** Turn it on in Shopify settings and ask business buyers to enter their GSTIN there. It's simple but easy for buyers to fill wrongly.
- **A checkout app** that adds a GSTIN field.
- **A field on the cart page**, so the buyer enters it before checkout.

Whichever you use, tell buyers on product and cart pages: "Buying for a business? Add your GSTIN to get a GST invoice with input tax credit."

## Checking the GSTIN is valid

A GSTIN has 15 characters, and its structure tells you a lot:

| Characters | Meaning | Example: 27ABCDE1234F1Z0 |
| --- | --- | --- |
| 1–2 | State code | 27 = Maharashtra |
| 3–12 | The business's PAN | ABCDE1234F |
| 13 | Registration number under that PAN | 1 |
| 14 | Usually "Z" | Z |
| 15 | Check digit | 0 |

A typo in one character usually breaks the check digit. Our free [GSTIN checker](/gstin-checker/) validates the format and check digit and tells you the state.

For the **legal name and address**, and to confirm the registration is active, search the GSTIN on the GST portal under **Search Taxpayer**. Use the registered name and address on the invoice, not a nickname or brand name the buyer typed at checkout.

## The state on the GSTIN vs the delivery address

For goods, the place of supply is generally **where the goods are delivered**. Usually that's the buyer's registered state, but not always. A company registered in Maharashtra might have stock delivered to its Bengaluru office. If the business has a GSTIN registered in the delivery state, use that one. If you see a mismatch, ask the buyer, and check with your CA if it happens often.

## Reporting B2B sales in GSTR-1

Each B2B invoice goes in **Table 4A** of GSTR-1, one by one, with the buyer's GSTIN, invoice number, date, value, place of supply, rate and tax. See [how to file GSTR-1](/blog/how-to-file-gstr-1/).

**File on time.** Your buyer can only claim the credit once your GSTR-1 is filed and the invoice reaches their GSTR-2B. Business buyers notice which suppliers are late.

B2B refunds and returns need a credit note in **Table 9B** with the buyer's GSTIN. See [credit notes](/blog/credit-notes-for-returns-and-refunds/).

## What if the buyer gives their GSTIN after the invoice?

- **Not yet reported in GSTR-1?** Update the invoice's buyer details with the GSTIN and their registered name and address, then report it as B2B.
- **Already reported as B2C?** The correction goes through an amendment in a later GSTR-1, or GSTR-1A if you haven't filed that month's GSTR-3B yet. Talk to your CA, and make GSTIN collection at checkout clearer for next time.

## Bigger businesses: e-invoicing

If your annual turnover has crossed **₹5 crore** in any year since 2017-18, B2B invoices must be registered on the government's e-invoice portal to get an IRN and QR code. GST Invoices India doesn't generate IRNs, so you'd need an e-invoicing tool for those invoices. Most small Shopify stores are well below this.

## Quotes for business buyers

Business buyers often want a quote before they order. A **GST estimate** shows the price, GST rate and tax split upfront, so their accounts team can approve it. Once they confirm, turn it into an order and a GST invoice. For a quick one-off B2B invoice outside Shopify, the free [GST invoice generator](/gst-invoice-generator/) validates the buyer's GSTIN and fills in their state.

## Checklist

- [ ] A clear place for buyers to enter their GSTIN
- [ ] GSTIN format and check digit valid
- [ ] Registered legal name and address on the invoice
- [ ] Place of supply set from the delivery state
- [ ] HSN code on the invoice (at least 4 digits)
- [ ] Reported in GSTR-1 Table 4A, on time
