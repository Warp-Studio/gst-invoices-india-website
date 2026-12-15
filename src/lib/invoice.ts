// Calculations and checks for the free GST invoice generator. Pure functions: no DOM, no storage.
import { calculateGst, checkGstin, round2, stateCodes } from './gst';

/** A GST rate in percent, or "apparel": 5% up to ₹2,500 per piece before GST, 18% above. */
export type RateChoice = number | 'apparel';

export type LineInput = {
  description: string;
  hsn: string;
  qty: number;
  unit: string;
  price: number;
  /** "10%" for a percentage of the line, or a rupee amount like "150". Empty for none. */
  discount: string;
  rate: RateChoice;
};

export type InvoiceInput = {
  docType: 'tax' | 'supply';
  priceMode: 'exclusive' | 'inclusive';
  sellerState: string;
  /** A state code, or "export" for a customer outside India. */
  placeOfSupply: string;
  exportMode: 'lut' | 'igst';
  reverseCharge: boolean;
  lines: LineInput[];
  shipping: { amount: number; rate: number | 'max' };
  roundOff: boolean;
};

export type LineResult = {
  description: string;
  hsn: string;
  qty: number;
  unit: string;
  price: number;
  gross: number;
  discount: number;
  taxable: number;
  rate: number;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
  isShipping?: boolean;
  /** Set when the ₹2,500 rule picked the rate. */
  apparel?: { perPiece: number; awkward: boolean };
};

export type HsnRow = {
  hsn: string;
  rate: number;
  qty: number;
  unit: string;
  taxable: number;
  cgst: number;
  sgst: number;
  igst: number;
};

export type InvoiceResult = {
  lines: LineResult[];
  hsn: HsnRow[];
  interState: boolean;
  isExport: boolean;
  stateTaxLabel: 'SGST' | 'UTGST';
  taxable: number;
  cgst: number;
  sgst: number;
  igst: number;
  tax: number;
  discount: number;
  roundOff: number;
  /** What the customer pays you. Under reverse charge this excludes GST. */
  grandTotal: number;
};

// Union territories without their own legislature charge UTGST in place of SGST.
const utgstCodes = new Set(['04', '25', '26', '31', '35', '38']);

export const APPAREL_LIMIT = 2500;

export function parseDiscount(input: string, gross: number): number {
  const s = input.trim().replace(/[,₹\s]/g, '');
  if (!s) return 0;
  const pct = s.endsWith('%');
  const n = Number(pct ? s.slice(0, -1) : s);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return round2(Math.min(gross, pct ? (gross * n) / 100 : n));
}

/** Picks 5% or 18% from the value of one piece; `net` is the line value after discount. */
export function apparelRate(net: number, qty: number, inclusive: boolean) {
  const perPiece = qty > 0 ? net / qty : net;
  const beforeGst = inclusive ? perPiece / 1.05 : perPiece;
  const rate = beforeGst <= APPAREL_LIMIT ? 5 : 18;
  // A GST-inclusive price between ₹2,625 and ₹2,950 is over ₹2,500 at 5% but under it at 18%.
  const awkward = inclusive && perPiece > APPAREL_LIMIT * 1.05 && perPiece <= APPAREL_LIMIT * 1.18;
  return { rate, perPiece: round2(beforeGst), awkward };
}

export function computeInvoice(input: InvoiceInput): InvoiceResult {
  const isExport = input.placeOfSupply === 'export';
  const interState = isExport || input.placeOfSupply !== input.sellerState;
  const inclusive = input.priceMode === 'inclusive';
  const noTax = input.docType === 'supply' || (isExport && input.exportMode === 'lut');

  const one = (l: LineInput, isShipping = false): LineResult => {
    const gross = round2(l.qty * l.price);
    const discount = parseDiscount(l.discount, gross);
    const net = round2(gross - discount);
    let rate = 0;
    let apparel: LineResult['apparel'];
    if (l.rate === 'apparel') {
      const a = apparelRate(net, l.qty, inclusive);
      rate = a.rate;
      apparel = { perPiece: a.perPiece, awkward: a.awkward };
    } else {
      rate = l.rate;
    }
    if (noTax) rate = 0;
    const g = calculateGst(net, rate, inclusive, interState);
    return {
      description: l.description,
      hsn: l.hsn.trim(),
      qty: l.qty,
      unit: l.unit,
      price: l.price,
      gross,
      discount,
      taxable: g.taxable,
      rate,
      cgst: g.cgst,
      sgst: g.sgst,
      igst: g.igst,
      total: g.total,
      isShipping,
      apparel,
    };
  };

  const lines = input.lines.filter((l) => l.description.trim() || l.price > 0).map((l) => one(l));

  if (input.shipping.amount > 0) {
    const maxRate = lines.reduce((m, l) => Math.max(m, l.rate), 0);
    const rate = input.shipping.rate === 'max' ? maxRate : input.shipping.rate;
    lines.push(
      one({ description: 'Shipping charges', hsn: '', qty: 1, unit: '', price: input.shipping.amount, discount: '', rate }, true),
    );
  }

  const sum = (k: 'taxable' | 'cgst' | 'sgst' | 'igst' | 'discount') => round2(lines.reduce((s, l) => s + l[k], 0));
  const taxable = sum('taxable');
  const cgst = sum('cgst');
  const sgst = sum('sgst');
  const igst = sum('igst');
  const tax = round2(cgst + sgst + igst);
  const beforeRound = round2(taxable + (input.reverseCharge ? 0 : tax));
  const roundOff = input.roundOff ? round2(Math.round(beforeRound) - beforeRound) : 0;

  // HSN summary: one row per HSN code and rate. Shipping is folded into the main item's code when there's one.
  const hsnMap = new Map<string, HsnRow>();
  const mainHsn = lines.find((l) => !l.isShipping && l.hsn)?.hsn ?? '';
  for (const l of lines) {
    const hsn = l.isShipping ? mainHsn : l.hsn;
    const key = `${hsn}|${l.rate}`;
    const row = hsnMap.get(key) ?? { hsn, rate: l.rate, qty: 0, unit: l.unit, taxable: 0, cgst: 0, sgst: 0, igst: 0 };
    if (!l.isShipping) row.qty += l.qty;
    row.unit ||= l.unit;
    row.taxable = round2(row.taxable + l.taxable);
    row.cgst = round2(row.cgst + l.cgst);
    row.sgst = round2(row.sgst + l.sgst);
    row.igst = round2(row.igst + l.igst);
    hsnMap.set(key, row);
  }

  return {
    lines,
    hsn: [...hsnMap.values()],
    interState,
    isExport,
    stateTaxLabel: utgstCodes.has(input.sellerState) ? 'UTGST' : 'SGST',
    taxable,
    cgst,
    sgst,
    igst,
    tax,
    discount: sum('discount'),
    roundOff,
    grandTotal: round2(beforeRound + roundOff),
  };
}

// ---------- Amount in words (Indian numbering: thousand, lakh, crore) ----------

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve',
  'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function belowHundred(n: number) {
  return n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]}${n % 10 ? ` ${ONES[n % 10]}` : ''}`;
}

function indianWords(n: number): string {
  if (n === 0) return '';
  const parts: string[] = [];
  const crore = Math.floor(n / 1e7);
  const lakh = Math.floor((n % 1e7) / 1e5);
  const thousand = Math.floor((n % 1e5) / 1e3);
  const hundred = Math.floor((n % 1e3) / 100);
  const rest = n % 100;
  if (crore) parts.push(`${indianWords(crore)} Crore`);
  if (lakh) parts.push(`${belowHundred(lakh)} Lakh`);
  if (thousand) parts.push(`${belowHundred(thousand)} Thousand`);
  if (hundred) parts.push(`${ONES[hundred]} Hundred`);
  if (rest) parts.push(belowHundred(rest));
  return parts.join(' ');
}

export function amountInWords(amount: number): string {
  const negative = amount < 0;
  const abs = Math.abs(round2(amount));
  const rupees = Math.floor(abs);
  const paise = Math.round((abs - rupees) * 100);
  const r = rupees ? `Rupees ${indianWords(rupees)}` : 'Rupees Zero';
  const p = paise ? ` and ${belowHundred(paise)} Paise` : '';
  return `${negative ? 'Minus ' : ''}${r}${p} Only`;
}

// ---------- Invoice numbers ----------

/** Financial year label for a date, e.g. 2026-12-15 -> "26-27". */
export function financialYear(date: Date) {
  const y = date.getMonth() >= 3 ? date.getFullYear() : date.getFullYear() - 1;
  return `${String(y % 100).padStart(2, '0')}-${String((y + 1) % 100).padStart(2, '0')}`;
}

/** "INV/26-27/0042" -> "INV/26-27/0043". Keeps zero padding. */
export function nextInvoiceNumber(current: string) {
  const m = current.match(/^(.*?)(\d+)(\D*)$/);
  if (!m) return current ? `${current}-1` : '';
  const [, head, digits, tail] = m;
  const next = String(Number(digits) + 1).padStart(digits.length, '0');
  return `${head}${next}${tail}`;
}

// ---------- Compliance checks ----------

export type Check = { level: 'error' | 'warn' | 'info'; text: string };

export type CheckInput = {
  invoice: InvoiceInput;
  result: InvoiceResult;
  sellerName: string;
  sellerAddress: string;
  sellerGstin: string;
  invoiceNumber: string;
  invoiceDate: string;
  buyerName: string;
  buyerAddress: string;
  buyerGstin: string;
  turnover: 'upto5' | 'above5';
  hasSignature: boolean;
};

export function checkInvoice(c: CheckInput): Check[] {
  const out: Check[] = [];
  const { invoice: inv, result: res } = c;
  const isB2B = Boolean(c.buyerGstin.trim());
  const isTax = inv.docType === 'tax';

  // Seller
  if (!c.sellerName.trim() || !c.sellerAddress.trim()) out.push({ level: 'error', text: 'Add your business name and address.' });
  if (!c.sellerGstin.trim()) {
    if (isTax) out.push({ level: 'error', text: 'Add your GSTIN. A tax invoice must show it.' });
  } else {
    const g = checkGstin(c.sellerGstin);
    if (!g.valid) out.push({ level: 'error', text: `Your GSTIN doesn't look right: ${g.errors[0]}` });
    else if (g.gstin.slice(0, 2) !== inv.sellerState)
      out.push({ level: 'error', text: `Your GSTIN is registered in ${g.state}, but your state is set to ${stateCodes[inv.sellerState] ?? 'something else'}.` });
  }

  // Invoice number and date
  const num = c.invoiceNumber.trim();
  if (!num) out.push({ level: 'error', text: 'Add an invoice number.' });
  else {
    if (num.length > 16) out.push({ level: 'error', text: `Invoice numbers can be at most 16 characters. This one has ${num.length}.` });
    if (!/^[A-Za-z0-9/-]+$/.test(num))
      out.push({ level: 'error', text: 'Invoice numbers can only use letters, digits, hyphens (-) and slashes (/).' });
  }
  if (!c.invoiceDate) out.push({ level: 'error', text: 'Add the invoice date.' });

  // Buyer
  if (isB2B) {
    const g = checkGstin(c.buyerGstin);
    if (!g.valid) out.push({ level: 'error', text: `The customer's GSTIN doesn't look right: ${g.errors[0]}` });
    if (!c.buyerName.trim() || !c.buyerAddress.trim())
      out.push({ level: 'error', text: "For a B2B invoice, add the customer's registered name and address." });
  } else if (res.grandTotal >= 50000 && (!c.buyerName.trim() || !c.buyerAddress.trim())) {
    out.push({ level: 'error', text: "Invoices of ₹50,000 or more to unregistered customers must show the customer's name and address." });
  }

  // Items
  const items = res.lines.filter((l) => !l.isShipping);
  if (items.length === 0) out.push({ level: 'error', text: 'Add at least one item.' });
  const needDigits = c.turnover === 'above5' ? 6 : isB2B ? 4 : 0;
  const missingHsn = items.filter((l) => !l.hsn);
  if (missingHsn.length) {
    out.push({
      level: needDigits ? 'error' : 'warn',
      text: needDigits
        ? `Add an HSN or SAC code to every item (at least ${needDigits} digits).`
        : 'Add an HSN or SAC code to every item. Optional on B2C invoices below ₹5 crore turnover, but your GSTR-1 HSN summary needs it.',
    });
  } else if (needDigits && items.some((l) => l.hsn.replace(/\D/g, '').length < needDigits)) {
    out.push({ level: 'error', text: `HSN codes need at least ${needDigits} digits on this invoice.` });
  }
  if (items.some((l) => l.apparel?.awkward))
    out.push({
      level: 'warn',
      text: 'An item priced between ₹2,625 and ₹2,950 including GST sits in the grey zone of the ₹2,500 rule. This generator treats it as 18%. Agree the approach with your CA.',
    });

  // Reporting and scheme notes
  if (inv.docType === 'supply')
    out.push({ level: 'info', text: 'Bill of supply: no GST is charged. Use it for exempt goods, or if you are in the composition scheme.' });
  if (res.isExport && inv.exportMode === 'lut')
    out.push({ level: 'info', text: 'Export under LUT: no IGST is charged. Make sure your Letter of Undertaking for this financial year is filed on the GST portal.' });
  if (!isB2B && res.interState && !res.isExport && res.grandTotal > 100000)
    out.push({ level: 'info', text: 'Inter-state sale to a consumer above ₹1 lakh: report it invoice by invoice in GSTR-1 Table 5 (B2C Large).' });
  if (isB2B && c.turnover === 'above5')
    out.push({ level: 'warn', text: 'Above ₹5 crore turnover, B2B invoices need e-invoicing (an IRN and QR code from the e-invoice portal). This generator does not create IRNs.' });
  if (inv.reverseCharge)
    out.push({ level: 'info', text: 'Reverse charge: the customer pays this GST to the government, so it is not added to the amount payable to you.' });
  if (!c.hasSignature) out.push({ level: 'info', text: 'Add a signature image, or sign the printed invoice.' });

  return out;
}

// ---------- UPI ----------

/** A UPI ID (VPA) looks like name@bank: letters, digits, dots, hyphens and underscores before the @. */
export function isValidUpiId(vpa: string) {
  return /^[A-Za-z0-9._-]{2,256}@[A-Za-z][A-Za-z0-9.-]{1,64}$/.test(vpa.trim());
}

/**
 * The link a UPI QR code holds. Any UPI app (GPay, PhonePe, Paytm, BHIM) opens it with the payee,
 * amount and note filled in.
 */
export function upiPayUri(p: { vpa: string; name: string; amount: number; note?: string }) {
  const params = [
    ['pa', p.vpa.trim()],
    ['pn', p.name.trim().slice(0, 50) || p.vpa.trim()],
    ['am', p.amount.toFixed(2)],
    ['cu', 'INR'],
    ...(p.note ? [['tn', p.note.trim().slice(0, 50)]] : []),
  ];
  // The UPI ID goes in as-is: some apps don't read an encoded @ (%40), and its characters are URL-safe.
  return `upi://pay?${params.map(([k, v]) => `${k}=${k === 'pa' ? v : encodeURIComponent(v)}`).join('&')}`;
}
