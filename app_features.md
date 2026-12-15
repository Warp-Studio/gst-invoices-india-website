# GST Invoices India: what the app does (brief for blog writers)

Read this before writing a blog post for gstinvoicesindia.com. It says what the app can and can't do, how to
explain GST to our readers, and a few worked examples to build on. Facts as of December 2026.

## Who reads the blog

Indian Shopify merchants, many of them new to GST: a small D2C brand, a home business that just got a
GSTIN, someone filing their first return without an accountant. They know their products and their
Shopify admin. They don't know what GSTR-2B is.

How to write for them:
- Plain English, short sentences. Explain every term the first time it appears ("input tax credit (ITC):
  the GST you paid on your purchases, which you can subtract from the GST you owe").
- Work through an example with rupee amounts, step by step. A merchant should be able to follow the
  numbers with a calculator.
- Say what to do, in order, and where in the app or on the GST portal.
- Sentence case for headings. Indian number format: ₹1,18,000.
- For edge cases, tell them to check with a chartered accountant (CA). Never present a blog post as tax
  advice.

## The app in one paragraph

GST Invoices India is a Shopify app that makes GST-compliant invoices for every order, credit notes for
refunds, and the monthly GST reports a merchant needs to file GSTR-1 and GSTR-3B. It works out CGST, SGST
and IGST from the customer's state, uses the HSN code and GST rate of each product, and keeps invoice
numbers in order across the financial year. It also handles orders taken outside Shopify, B2B customers
with a GSTIN, and (new) purchase bills, so merchants can see the GST credit they can claim.

## What the app does

**Invoices**
- An invoice for every Shopify order, made automatically or when the merchant chooses. Invoice numbers
  follow the merchant's own format and reset each financial year.
- CGST + SGST for customers in the merchant's state, IGST for other states, worked out per line.
- HSN or SAC code and GST rate per product, with shop-wide or per-collection defaults, and a lower GST
  rate below a price threshold (for example clothing priced up to ₹2,500 at 5%).
- Templates: Retail (the default), Professional (with colour choice), Bone, Pet, Botanical, and Thermal
  for receipt and 4 × 6 label printers. Logo, signature, MRP and discount display options, product images,
  barcodes, and a UPI QR code with bank details on unpaid invoices.
- A cancelled order's invoice is marked CANCELLED.
- Edit an invoice's buyer details, items, HSN or GST rate when needed.
- Export orders (with or without paying IGST) and cash-on-delivery fees are handled.

**Credit notes**
- A credit note for each refund, numbered in its own series, with the tax reversed.

**B2B customers**
- Picks up the buyer's GSTIN from checkout (the company field, popular checkout apps, or a box on the cart),
  and looks up the business's registered name and address on the GST portal.
- B2B invoices show the buyer's GSTIN and go in the B2B section of GSTR-1.

**Orders outside Shopify ("offline orders")**
- Create invoices for sales made in person, on WhatsApp, or on other channels, one at a time or by CSV
  import, with credit notes for their refunds. They're included in the GST reports.

**Other documents**
- Packing slips. GST estimates (quotes) from Shopify draft orders.

**Sending invoices**
- Email from the app, or from the merchant's own mailbox. WhatsApp, from the merchant's own WhatsApp
  Business number. A download link for customers, and links to add to Shopify's order emails.

**GST reports and filing**
- GSTR-1 report in Excel (B2B, B2C large and small, credit notes, HSN summary, exports and more), worked
  out from invoices and credit notes.
- A step-by-step filing guide for GSTR-1 and GSTR-3B: which number goes in which box on the GST portal,
  with nil-return steps.
- Monthly report emails, and a reminder on the app's Home page when returns are due.
- Invoice exports for accounting software (Zoho).

**Purchases (new, December 2026)**
- Record suppliers' bills: vendor (GSTIN looked up on the GST portal), items, HSN, GST rate.
- The app works out the input tax credit and fills GSTR-3B Table 4 for the month, including blocked
  credit and bills that can't be claimed (wrong place of supply, or past the deadline).
- Tracks unpaid bills and due dates, and applies Rule 37 automatically (credit reversed on bills unpaid
  after 180 days, claimed again once paid).
- Shows whether a vendor has filed their GSTR-1, so the merchant knows if a bill will reach their GSTR-2B.
- Purchase register download in Excel. Free on every plan.

## What the app doesn't do (never claim these)

- E-invoicing (IRN and QR from the government's e-invoice portal) and e-way bills.
- Filing returns for the merchant. The app prepares the numbers; the merchant (or their CA) files on the
  GST portal.
- Uploading a JSON file to the portal: don't promise "upload-ready files". Say "ready to file with the guide".
- GSTR-2B import or matching, GSTR-9 (annual return), reverse charge entries, quarterly (QRMP) filing guide.
  These are planned, not built.
- More than one GSTIN per store, Tally integration, Shopify POS.
- Don't quote plan prices or order limits in posts. Link to the app's listing instead.

## GST explained the way we explain it (worked examples)

Use these as the base for posts. Check dates and thresholds against the latest CBIC notifications before
publishing.

**CGST + SGST or IGST?** It depends on where the goods go (the place of supply), compared with the seller's
state. A Jaipur seller ships a ₹1,180 table lamp (₹1,000 + 18% GST) to Jaipur: ₹90 CGST + ₹90 SGST.
Shipped to Pune: ₹180 IGST. Same total; different split.

**The monthly returns.** GSTR-1 lists your sales (due the 11th of the next month). GSTR-3B is the summary
where you pay the tax (due the 20th). Quarterly filers (QRMP) have different dates.

**Input tax credit (ITC).** The GST you paid on business purchases is subtracted from the GST you
collected. Example: you collected ₹50,000 GST on sales in November and paid ₹18,000 GST on packaging bills.
You pay ₹32,000 in cash, not ₹50,000.

**Why a bill must be in GSTR-2B.** Your supplier lists your bill in their GSTR-1. It then appears in your
GSTR-2B, a statement made on the 14th each month, and you can only claim credit that's in it. A bill
dated 28 November that the supplier files on 16 December shows up in December's 2B, so you claim it in
December's GSTR-3B.

**Blocked credit.** Some purchases never give credit even with a proper bill: food and drinks, cars,
gifts, personal use (section 17(5)). They're shown in Table 4(A)(5) and taken back out in 4(B)(1).

**The deadline to claim (section 16(4)).** Credit for a bill must be claimed by 30 November after the end
of the bill's financial year (or the annual return, if filed earlier). For monthly filers that means
October's GSTR-3B at the latest: a bill from August 2026 (FY 2026-27) must be claimed by October 2027's
return.

**Rule 37: pay your suppliers within 180 days.** A packaging bill dated 1 January 2026 for ₹1,18,000
(₹18,000 GST). You claim ₹18,000 in January. Still unpaid at the end of June, so you reverse ₹18,000 in
July's GSTR-3B (Table 4(B)(2)). You pay on 5 September, so you claim it again in September (4(A)(5), also
shown in 4(D)(1)).

**Credit notes.** When a customer returns an order, a credit note reduces the sale and the GST on it in
the month of the refund, instead of editing the old invoice.

**B2B vs B2C.** A sale to a business with a GSTIN is B2B: it's reported invoice by invoice with their GSTIN,
and they can claim the GST you charged. Without a GSTIN on the invoice, they can't.

## Post ideas that lead to the app

- How to file your first GSTR-1 for a Shopify store → GST reports + filing guide.
- CGST, SGST and IGST: which one applies to your order → invoices.
- HSN codes for Shopify products: how to find and set them → products page.
- Input tax credit for small online sellers, with examples → Purchases.
- What is GSTR-2B, and why your credit is missing → Purchases (vendor filing status).
- Rule 37: why paying suppliers late costs you GST → Purchases.
- Credit notes for returns and refunds → credit notes.
- Selling to businesses: collecting your customer's GSTIN → B2B.
- Invoicing orders you take on WhatsApp or at a market → offline orders.
- Nil GST returns: when you can file one → filing guide.
