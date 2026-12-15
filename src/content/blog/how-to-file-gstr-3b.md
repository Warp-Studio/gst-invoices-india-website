---
title: 'How to file GSTR-3B: a beginner’s guide (with nil returns)'
description: What each GSTR-3B table means for a small online seller, how input tax credit reduces what you pay, how to pay the tax, and how to file a nil return by SMS.
pubDate: 2026-12-15
category: returns
startHere: 6
cta:
  title: Know which number goes in which box
  text: GST Invoices India works out the figures for GSTR-3B from your invoices, credit notes and purchase bills, with a step-by-step filing guide and a reminder before each due date.
---

GSTR-3B is the monthly return where you **summarise your sales, claim credit for GST on your purchases, and pay the tax** that's left. If GSTR-1 is the list of what you sold, GSTR-3B is the bill. This guide continues the example from [how to file GSTR-1](/blog/how-to-file-gstr-1/).

## The basics

- **When:** by the **20th** of the next month. November's GSTR-3B is due on 20 December.
- **Quarterly filers (QRMP):** file GSTR-3B once a quarter, by the 22nd or 24th of the month after the quarter, depending on your state. You still pay tax monthly for the first two months, by the 25th, using challan PMT-06.
- **Every period, even with no sales.** That's a nil return.
- **File GSTR-1 first.** GSTR-3B takes its sales figures from it.
- **Late fee:** ₹50 a day (₹20 for a nil return), up to a cap, plus **18% a year interest** on tax paid late.

## The tables that matter for an online seller

| Table | What it holds | Where the numbers come from |
| --- | --- | --- |
| **3.1(a)** | Your taxable sales and the GST on them | Filled in from GSTR-1 |
| **3.1(c)** | Nil-rated and exempt sales | Filled in from GSTR-1 |
| **3.2** | Inter-state sales to unregistered customers, **state by state** | Filled in from GSTR-1 |
| **4** | Input tax credit (ITC): GST you paid on purchases | Filled in from GSTR-2B, then adjusted by you |
| **5.1** | Interest and late fee | Worked out by the portal |
| **6.1** | Payment of tax | You confirm how it's paid |

Since the July 2025 tax period, the tax figures filled in from GSTR-1 **can't be edited in GSTR-3B**. If your GSTR-1 had a mistake, fix it in **GSTR-1A** before you file GSTR-3B. Get GSTR-1 right and GSTR-3B mostly fills itself.

## A worked example: November

Kabir's phone accessories store in Pune filed GSTR-1 for November with these totals:

| | Taxable value | IGST | CGST | SGST |
| --- | --- | --- | --- | --- |
| Sales (Table 3.1(a)) | ₹4,65,000 | ₹38,700 | ₹22,500 | ₹22,500 |

Table 3.2 shows his inter-state sales to consumers: Karnataka ₹95,000 (IGST ₹17,100) and Delhi ₹1,20,000 (IGST ₹21,600).

### Step 1: work out the credit (Table 4)

In November Kabir bought:

- **Packaging** from a supplier in Pune: ₹20,000 + ₹1,800 CGST + ₹1,800 SGST
- **Product photography** from a studio in Delhi: ₹30,000 + ₹5,400 IGST

Both suppliers filed their GSTR-1 on time, so both bills appear in his GSTR-2B, and he can claim:

| ITC | IGST | CGST | SGST |
| --- | --- | --- | --- |
| Table 4(A)(5): all other ITC | ₹5,400 | ₹1,800 | ₹1,800 |

If a bill is missing from GSTR-2B, you generally can't claim it yet. See [GSTR-2B: why your credit is missing](/blog/gstr-2b-itc-missing/). Some purchases never give credit at all, such as food or gifts. See [input tax credit explained](/blog/input-tax-credit-explained/).

### Step 2: set off the credit against the tax

The portal uses credit in a fixed order. IGST credit goes against IGST first. CGST credit goes against CGST, and SGST credit against SGST.

| | IGST | CGST | SGST | Total |
| --- | --- | --- | --- | --- |
| Tax on sales | ₹38,700 | ₹22,500 | ₹22,500 | ₹83,700 |
| Less: credit | ₹5,400 | ₹1,800 | ₹1,800 | ₹9,000 |
| **Pay in cash** | **₹33,300** | **₹20,700** | **₹20,700** | **₹74,700** |

Without those purchase bills, Kabir would pay ₹83,700. With them, he pays ₹74,700.

### Step 3: pay and file

1. Log in at [gst.gov.in](https://www.gst.gov.in/), go to **Services → Returns → Returns Dashboard**, pick the period, and open **GSTR-3B → Prepare Online**.
2. Answer the opening questions (for example, whether you have inter-state sales or ITC to claim).
3. Check Tables 3.1 and 3.2 against your GSTR-1. Enter or adjust Table 4 to match your purchase records.
4. Click **Save GSTR-3B**, then **Proceed to Payment**. The portal shows what can be paid with credit and what needs cash.
5. If your cash ledger is short, click **Create Challan** and pay by UPI, net banking, card or NEFT/RTGS. The money lands in your **electronic cash ledger**.
6. Back in GSTR-3B, click **Make Payment / Post Credit to Ledger** to use the credit and cash.
7. Tick the declaration and **File GSTR-3B** with EVC (OTP) or a digital signature.

## Filing a nil return

File a nil GSTR-3B when, for the month, you had:

- no sales (including no exempt or nil-rated sales),
- no purchases on which you're claiming credit,
- and no tax to pay, including under reverse charge.

New sellers often have months like this, especially before launch. Nil returns are still compulsory, and missing them builds up late fees.

**On the portal:** on the GSTR-3B page, answer "Yes" to filing a nil return, then file with an OTP.

**By SMS:** send an SMS from the registered mobile number of your authorised signatory to **14409**:

```
NIL 3B <GSTIN> <MMYYYY>
```

For example, `NIL 3B 27ABCDE1234F1Z0 112026` for November 2026. You'll get a code back. Reply with:

```
CNF 3B <code>
```

A nil GSTR-1 works the same way, with `R1` in place of `3B`.

A few conditions for SMS filing: earlier returns must be filed, there should be no unpaid tax or late fee, and there shouldn't be saved draft data for that month on the portal.

## Mistakes we see often

- **Filing GSTR-3B before GSTR-1**, or with a wrong GSTR-1. The sales figures come from GSTR-1, so fix GSTR-1 first, using GSTR-1A.
- **Claiming credit that isn't in GSTR-2B**, which leads to notices.
- **Claiming blocked credit**, such as staff meals, gifts or a car.
- **Leaving Table 3.2 blank** when you have inter-state consumer sales.
- **Not paying suppliers within 180 days.** Credit you claimed has to be reversed. See [Rule 37: pay your suppliers within 180 days](/blog/rule-37-pay-suppliers-180-days/).
- **Skipping quiet months.** File the nil return.

## Checklist

- [ ] GSTR-1 for the month filed and correct (use GSTR-1A if not)
- [ ] Table 3.1 and 3.2 match your sales
- [ ] Table 4 matches your purchase bills that appear in GSTR-2B
- [ ] Blocked credit and late-paid bills handled
- [ ] Tax paid from credit and cash, return filed by the 20th
