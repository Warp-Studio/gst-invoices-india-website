export const categories = {
  basics: {
    label: 'GST basics',
    blurb: 'Registration, CGST, SGST and IGST, and the words you’ll keep running into.',
  },
  invoices: {
    label: 'Invoices and credit notes',
    blurb: 'What goes on a GST invoice, HSN codes, rates, refunds and B2B customers.',
  },
  returns: {
    label: 'Filing returns',
    blurb: 'GSTR-1 and GSTR-3B, step by step, including nil returns.',
  },
  'input-tax-credit': {
    label: 'Input tax credit',
    blurb: 'Claiming back the GST you pay on purchases, and keeping that credit.',
  },
} as const;

export type CategoryId = keyof typeof categories;
export const categoryIds = Object.keys(categories) as [CategoryId, ...CategoryId[]];

export const author = {
  name: 'Arihant',
  role: 'founder of GST Invoices India',
};
