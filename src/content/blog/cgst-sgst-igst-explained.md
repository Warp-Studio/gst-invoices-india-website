---
title: 'CGST, SGST and IGST explained: which one applies to your order?'
description: How to tell whether an order gets CGST and SGST or IGST, with worked examples in rupees for Indian Shopify sellers.
pubDate: 2026-12-15
category: basics
startHere: 2
cta:
  title: The right GST split on every order, automatically
  text: GST Invoices India reads each order's shipping address and works out CGST and SGST or IGST line by line, using each product's HSN code and GST rate.
---

Every GST invoice you issue shows the tax in one of two ways: **CGST + SGST**, or **IGST**. The total tax is the same either way. What changes is which government gets it, and getting it wrong is a headache to fix. The rule itself is simple.

## The rule in one line

Compare **your state** (where you're registered) with the **place of supply** (for a normal Shopify order, the state on the shipping address):

| The order goes to… | You charge | Who gets the tax |
| --- | --- | --- |
| The same state as you | CGST + SGST (half each) | Central and your state government |
| A different state | IGST (the full rate) | Central government, which then shares it with the destination state |

- **CGST**: Central GST
- **SGST**: State GST (in some union territories it's called **UTGST**, and works the same way)
- **IGST**: Integrated GST, for sales between states

## A worked example

Rohan runs a home décor store registered in **Jaipur, Rajasthan**. He sells a table lamp for ₹1,000 plus 18% GST, so the customer pays ₹1,180.

**Order 1: shipped to Jaipur (same state).** The 18% splits into two halves:

| | Amount |
| --- | --- |
| Taxable value | ₹1,000 |
| CGST @ 9% | ₹90 |
| SGST @ 9% | ₹90 |
| **Total** | **₹1,180** |

**Order 2: shipped to Pune, Maharashtra (different state).** The full 18% is IGST:

| | Amount |
| --- | --- |
| Taxable value | ₹1,000 |
| IGST @ 18% | ₹180 |
| **Total** | **₹1,180** |

The customer pays the same. Only the split on the invoice changes.

## Working backwards from a GST-inclusive price

Most Indian Shopify stores show prices including GST. To find the tax inside a price:

**Taxable value = price ÷ (1 + rate)**

For the ₹1,180 lamp at 18%: ₹1,180 ÷ 1.18 = ₹1,000. The GST is ₹1,180 − ₹1,000 = ₹180.

For a ₹1,050 kurta at 5%: ₹1,050 ÷ 1.05 = ₹1,000, so GST is ₹50. Within your state that's ₹25 CGST + ₹25 SGST. To another state it's ₹50 IGST.

Our free [GST calculator](/gst-calculator/) does this for any price and rate, and the free [GST invoice generator](/gst-invoice-generator/) does it line by line on a whole invoice, picking CGST + SGST or IGST from the customer's state.

## Orders with several products

The split is decided **per order** (by the shipping state), but the tax is worked out **per line**, because different products can have different rates. Say Rohan's customer in Jaipur buys:

| Item | Taxable value | Rate | CGST | SGST |
| --- | --- | --- | --- | --- |
| Table lamp | ₹1,000 | 18% | ₹90 | ₹90 |
| Cotton cushion cover | ₹400 | 5% | ₹10 | ₹10 |
| **Total** | **₹1,400** | | **₹100** | **₹100** |

The invoice total is ₹1,600. If the same order went to Pune, it would be ₹180 + ₹20 = ₹200 IGST.

## What about shipping charges?

If you charge the customer for delivery, that charge is generally part of the sale. It's taxed with the goods, normally at the rate of the main item in the order. It follows the same split: CGST + SGST within your state, IGST outside it. When an order mixes rates, ask your CA how to treat shipping. Practice varies.

## Special cases

**Exports.** Sales to customers outside India are "zero-rated". With a Letter of Undertaking (LUT) filed on the GST portal, you export without charging IGST. Without one, you charge IGST and claim a refund.

**Union territories.** For Chandigarh, Ladakh, Lakshadweep, the Andaman and Nicobar Islands, and Dadra and Nagar Haveli and Daman and Diu, the state half is called UTGST instead of SGST. Delhi, Puducherry and Jammu and Kashmir use SGST.

**Business customers.** For a B2B order, the place of supply for goods is still generally where they're delivered. Put the buyer's GSTIN on the invoice: see [collecting GSTINs from B2B customers](/blog/gstin-b2b-invoices-shopify/).

**Gift orders and different billing and shipping states.** These can get technical. Most online sellers use the shipping address for consumer orders. If a large share of your orders are like this, confirm the approach with a CA.

## What happens if you charge the wrong one?

If you charge IGST on an order that should have had CGST + SGST (or the other way round), you can't just move the money across. You pay the correct tax and then claim a refund of the wrong one. Avoiding the mistake is much easier than fixing it, which is why it's worth automating.

## Where this shows up in your returns

- In **GSTR-1**, sales to consumers are grouped by place of supply (state) and rate, so the state on each invoice matters. See [how to file GSTR-1](/blog/how-to-file-gstr-1/).
- In **GSTR-3B**, inter-state sales to unregistered customers are listed state by state in Table 3.2. See [how to file GSTR-3B](/blog/how-to-file-gstr-3b/).

## Summary

- Same state: CGST + SGST, half the rate each.
- Different state: IGST at the full rate.
- Decide by the shipping state, and calculate line by line.
- The customer pays the same total either way. Only the split and the paperwork differ.
