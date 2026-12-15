---
title: 'How to file GSTR-1 for a Shopify store: a step-by-step guide'
description: What goes in each GSTR-1 table for an online store (B2B, B2C large, B2C others, credit notes, HSN summary and documents issued), with a worked month of sales.
pubDate: 2026-12-15
category: returns
startHere: 5
cta:
  title: Your GSTR-1, worked out from your invoices
  text: GST Invoices India builds your GSTR-1 report in Excel (B2B, B2C large and small, credit notes, HSN summary and more) and walks you through which number goes in which box on the GST portal.
---

GSTR-1 is the return where you tell the government **what you sold** in a month. It's usually the first return new sellers file, and it looks more intimidating than it is. This guide explains each part that matters for a Shopify store, then walks through a real month.

## The basics

- **What it is:** a statement of your sales (outward supplies), invoice by invoice for some sales and summarised for others.
- **Who files it:** every regular GST-registered business, every period, **even with no sales**. That's a nil return.
- **When:** by the **11th** of the next month. November's GSTR-1 is due on 11 December.
- **Quarterly option:** businesses with turnover up to ₹5 crore can join the QRMP scheme and file GSTR-1 quarterly (by the 13th after the quarter). They can use the optional Invoice Furnishing Facility (IFF) in the first two months, so B2B customers get their credit sooner.
- **Why it matters beyond you:** your B2B customers can only claim credit for the GST you charged them once you report the invoice in GSTR-1.
- **Late fee:** charged for each day you're late (₹50 a day, or ₹20 for a nil return, up to a cap).

GSTR-1 reports sales; it doesn't pay tax. You pay in **GSTR-3B**, due on the 20th. See [how to file GSTR-3B](/blog/how-to-file-gstr-3b/).

## The tables a Shopify store uses

GSTR-1 has many tables, but most online stores only need these:

| Table | What goes in it | Detail level |
| --- | --- | --- |
| **4A: B2B** | Sales to customers with a GSTIN | Invoice by invoice, with their GSTIN |
| **5: B2C (Large)** | Sales to another state, to customers without a GSTIN, where the invoice value is **more than ₹1 lakh** | Invoice by invoice |
| **7: B2C (Others)** | All other consumer sales: within your state, and to other states up to ₹1 lakh | Summarised by state and GST rate |
| **9B: Credit notes (registered)** | Credit notes on B2B invoices | Note by note |
| **9B: Credit notes (unregistered)** | Credit notes on B2C (Large) invoices and exports | Note by note |
| **6A: Exports** | Sales to customers outside India | Invoice by invoice |
| **12: HSN summary** | Sales grouped by HSN code, on separate B2B and B2C tabs | Summary |
| **13: Documents issued** | Ranges of invoice and credit note numbers, with counts of cancelled ones | Summary |

Credit notes for ordinary B2C sales don't have their own table. You **subtract them from Table 7** for the state and rate concerned.

## A worked example: November

Kabir runs a phone accessories store (chargers, cables, earphones) registered in **Pune, Maharashtra**. All his products are taxed at 18%. In November 2026:

1. **Consumer orders within Maharashtra:** ₹2,36,000 including GST
2. **Consumer orders to Karnataka:** ₹1,18,000 including GST
3. **One consumer order to Delhi:** a bulk order of earphones for a family event, ₹1,41,600 including GST
4. **One business order** to a co-working space in Mumbai with a GSTIN: ₹59,000 including GST
5. **Two returns** from Karnataka customers, refunded: ₹5,900 including GST in total
6. Two orders cancelled before dispatch, with their invoices marked cancelled

Here's where each one goes.

### Table 4A: B2B

The co-working space's order, with its GSTIN, invoice number and date:

| Taxable value | CGST | SGST |
| --- | --- | --- |
| ₹50,000 | ₹4,500 | ₹4,500 |

It's in Maharashtra, like Kabir, so it's CGST + SGST. The co-working space will see this invoice in its GSTR-2B and can claim ₹9,000 of credit.

### Table 5: B2C (Large)

The Delhi order is inter-state, to a consumer, and over ₹1 lakh, so it's reported individually:

| Place of supply | Taxable value | IGST |
| --- | --- | --- |
| Delhi | ₹1,20,000 | ₹21,600 |

### Table 7: B2C (Others)

Everything else for consumers, grouped by state and rate, **after subtracting the Karnataka returns** (₹5,000 taxable, ₹900 IGST):

| Place of supply | Rate | Taxable value | IGST | CGST | SGST |
| --- | --- | --- | --- | --- | --- |
| Maharashtra | 18% | ₹2,00,000 | | ₹18,000 | ₹18,000 |
| Karnataka | 18% | ₹95,000 | ₹17,100 | | |

### Table 12: HSN summary

Kabir's sales grouped by HSN code, entered on **two tabs**. The B2B tab has the co-working space's order. The B2C tab has the rest (consumer sales net of returns). To keep the example simple, say everything is under one HSN code: then each tab has one row with the quantity, taxable value and tax. Pick the HSN code from the dropdown. See [HSN codes for Shopify products](/blog/hsn-codes-for-shopify-products/).

### Table 13: Documents issued

| Document | From | To | Total | Cancelled | Net |
| --- | --- | --- | --- | --- | --- |
| Invoices for outward supply | INV/26-27/0801 | INV/26-27/0960 | 160 | 2 | 158 |
| Credit notes | CN/26-27/0011 | CN/26-27/0012 | 2 | 0 | 2 |

### Kabir's November totals

| | Taxable value | IGST | CGST | SGST |
| --- | --- | --- | --- | --- |
| Total | ₹4,65,000 | ₹38,700 | ₹22,500 | ₹22,500 |

These are the figures that will appear in his GSTR-3B.

## Filing it on the GST portal

1. Log in at [gst.gov.in](https://www.gst.gov.in/) and go to **Services → Returns → Returns Dashboard**.
2. Choose the **financial year** and **period** (for example, November 2026), then **Search**.
3. In the GSTR-1 box, click **Prepare Online**.
4. Open each tile you need (4A, 5, 7, 9B, 12, 13) and add your records. Save each one.
5. Click **Generate GSTR-1 Summary** and wait a minute.
6. Click **Preview** and check the totals against your own records.
7. Tick the declaration, choose the authorised signatory, and **File Statement** with an EVC (OTP) or digital signature.

You'll get an ARN (acknowledgement number) once it's filed. Keep a copy of the filed return.

## Made a mistake after filing?

You can't edit a filed GSTR-1. You have two ways to fix it:

- **GSTR-1A:** after filing GSTR-1 and **before** filing that month's GSTR-3B, you can add or correct records for the same month in GSTR-1A. Use this route whenever you can, because GSTR-3B takes its tax figures from GSTR-1 and GSTR-1A, and you can't change them in GSTR-3B itself.
- **Amendment tables** in a later month's GSTR-1 (9A, 9C, 10), for corrections found later.

## Filing a nil GSTR-1

No sales and no credit notes in the month? File a nil GSTR-1, either on the portal (tick "File Nil GSTR-1" on the dashboard) or by SMS. See [filing a nil return](/blog/how-to-file-gstr-3b/#filing-a-nil-return).

## Mistakes we see often

- **Putting a ₹1.2 lakh inter-state consumer order in Table 7.** Above ₹1 lakh, it belongs in Table 5.
- **Forgetting to subtract B2C returns** from Table 7.
- **Missing a customer's GSTIN**, so a B2B sale ends up in B2C and the buyer can't claim credit. See [collecting GSTINs from B2B customers](/blog/gstin-b2b-invoices-shopify/).
- **Wrong place of supply**, which puts tax in the wrong state.
- **HSN summary totals that don't match** the other tables.
- **Filing late in a quiet month.** Nil returns are still due.

## Checklist before you click "File"

- [ ] All Shopify orders and offline sales for the month are invoiced
- [ ] B2B invoices have the buyer's GSTIN (Table 4A)
- [ ] Inter-state B2C invoices over ₹1 lakh are in Table 5
- [ ] B2C sales are summarised by state and rate, net of credit notes (Table 7)
- [ ] B2B credit notes are in 9B
- [ ] HSN summary filled on both the B2B and B2C tabs
- [ ] Invoice and credit note ranges in Table 13
- [ ] Totals match your sales report
