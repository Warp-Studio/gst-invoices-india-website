// Single source of truth for facts shown on the site.
// Keep pricing, rating and review counts in sync with the Shopify App Store listing.

export const site = {
  name: 'GST Invoices India',
  url: 'https://gstinvoicesindia.com',
  tagline: 'Flawless GST invoices for your Shopify store, every single time.',
  description:
    'Automatically generate, email and WhatsApp GST-compliant invoices for every Shopify order. HSN codes, CGST/SGST/IGST, credit notes and GSTR-1 reports, handled. Free plan available.',
  appStoreUrl: 'https://apps.shopify.com/gst-invoice-india-1',
  reviewsUrl: 'https://apps.shopify.com/gst-invoice-india-1/reviews',
  email: 'warpstudio.io@gmail.com',
  // Optional: set to a number in international format without "+" (e.g. '919876543210') to show WhatsApp links.
  whatsapp: '',
  // Optional: a Cal.com / Calendly / Google Calendar booking link for the free support call.
  bookingUrl: '',
  company: {
    name: 'Warp Studio',
    url: 'https://www.warpstudio.io',
    location: 'Dharamshala, Himachal Pradesh, India',
  },
  rating: {
    value: 4.9,
    count: 52,
    fiveStar: 50,
  },
  launched: 'September 2025',
};

// Appends attribution so installs from this site show up in the Shopify Partner Dashboard.
export function installUrl(placement: string) {
  const params = new URLSearchParams({
    utm_source: 'gstinvoicesindia.com',
    utm_medium: 'website',
    utm_content: placement,
  });
  return `${site.appStoreUrl}?${params}`;
}

export type Plan = {
  name: string;
  monthly: number;
  yearly: number | null;
  yearlySaving?: string;
  orders: string;
  blurb: string;
  features: string[];
  highlight?: boolean;
};

const coreFeatures = [
  'Generate invoices',
  'Automatically email invoices',
  'Customizable templates',
  'Custom invoice numbering',
];

export const plans: Plan[] = [
  {
    name: 'Free',
    monthly: 0,
    yearly: null,
    orders: 'Up to 50 orders / month',
    blurb: 'For new stores getting started with GST compliance.',
    features: coreFeatures,
  },
  {
    name: 'Founders',
    monthly: 4.99,
    yearly: 39.99,
    yearlySaving: 'Save 33%',
    orders: '51–500 orders / month',
    blurb: 'For growing stores that need automation and clean reports.',
    features: coreFeatures,
    highlight: true,
  },
  {
    name: 'Growth',
    monthly: 9.99,
    yearly: 99.99,
    yearlySaving: 'Save 17%',
    orders: '501–3,000 orders / month',
    blurb: 'For high-volume merchants and distributors.',
    features: coreFeatures,
  },
  {
    name: 'Pro',
    monthly: 29.99,
    yearly: 299.99,
    yearlySaving: 'Save 17%',
    orders: '3,001+ orders / month',
    blurb: 'For large brands that want a direct line to the team.',
    features: [...coreFeatures, 'Priority WhatsApp and call support'],
  },
];

export type Review = {
  store: string;
  date: string;
  usage: string;
  text: string;
  featured?: boolean;
};

// From the Shopify App Store, edited only for capitalization and punctuation ("…" marks a trimmed quote).
// 50 of the 52 reviews are 5 stars; the 4- and 3-star reviews are rating-only, as are others not listed here.
export const reviews: Review[] = [
  {
    store: 'Antica Designs',
    date: 'December 2026',
    usage: '9 days using the app',
    text: 'As a new startup navigating GST compliance and invoicing for the first time, GST Invoice India has been a game-changer for us! The app is extremely user-friendly and automates everything from GST-compliant invoice generation to email sharing. One standout feature is its ability to handle multiple products with different GST rates in a single invoice, something we struggled to find in other apps. The pricing is also among the best in India. What impressed us most was the exceptional customer support. The developer personally joined a Google Meet and walked us through every feature, making the entire experience seamless. Highly recommended, especially for new startups!',
    featured: true,
  },
  {
    store: 'Guilt & Class',
    date: 'June 2026',
    usage: '12 days using the app',
    text: 'Great overall experience. Previously we were using Swipe invoices but we faced issues in terms of item wise discount allocation and credit notes for partial refunds. This app does exactly what is the need of the hour. Kudos to the developer Arihant who takes out time to discuss specific requirements and makes changes as per your requirements. Couldn’t have asked for a better app. We are a forever customer now.',
    featured: true,
  },
  {
    store: 'SOVAINE',
    date: 'December 2026',
    usage: '4 months using the app',
    text: 'I’ve been using this app for my Shopify store, and it has made managing GST invoices so much easier. The customizable invoice templates are a great feature, and I especially like how easily it handles the 5% and 18% GST slabs, which is really helpful for clothing businesses selling products with different GST rates. Simple to use, saves time, and does exactly what you need.',
    featured: true,
  },
  {
    store: 'SLATE HASH',
    date: 'December 2025',
    usage: '4 months using the app',
    text: '10/10 app. Been looking for good invoice app at reasonable price. Finally switched to this app and experience is smooth. Customer support is really helpful and listen to merchant feedback. Plans are well priced, not like other overpriced app. I highly recommend this app to try out.',
  },
  {
    store: 'House of Izabell',
    date: 'September 2026',
    usage: 'About 1 hour using the app',
    text: '…What I really liked is that Shopify orders can be used directly to generate GST invoices. I also receive some orders through WhatsApp, and the option to prepare those orders in a CSV file and upload them makes the invoicing process much easier. Another feature I found very useful is the ability to bulk update GST rates and HSN codes for products instead of doing everything manually.',
  },
  {
    store: 'Your Dream Shelf',
    date: 'October 2026',
    usage: 'About 2 months using the app',
    text: 'Just the app we were looking for to generate GST invoices and reports for GST filing. The interface is very easy and smooth. Had some suggestions and they patiently listened to it and introduced them as well. Highly recommend to the small businesses!',
  },
  {
    store: 'Rude Clothing',
    date: 'July 2026',
    usage: '30 days using the app',
    text: 'We have been using this app for 3 months and so far we are very much satisfied with the service overall. Even we are personally in touch with the founder and he is always there to solve the issues! Getting GSTR-1 reports is also really helpful.',
  },
  {
    store: 'The DailyKin',
    date: 'November 2026',
    usage: 'About 16 hours using the app',
    text: 'Useful app, meets all the requirements for generating and managing GST invoices. Ran into an issue related to custom invoice number series. Arihant made sure our query is addressed with a proper resolution. Thanks for the prompt response helping us out on this.',
  },
  {
    store: 'PureSilver.io',
    date: 'October 2026',
    usage: '6 months using the app',
    text: 'If you are an Indian Shopify store owner and are looking for the best accounting app to create digital GST bills with excellent support and for your offline workflow with your CA, this is the best of all! Highly recommended!',
  },
  {
    store: 'Next Mile',
    date: 'October 2026',
    usage: '15 days using the app',
    text: 'Easy to use and does the job. The key thing that stands out is the support. The team is just a message away and answers all questions patiently. It gives you a sense of comfort that a human is just a message away.',
  },
  {
    store: 'The Wink Label',
    date: 'July 2026',
    usage: '6 days using the app',
    text: 'This 5 star is more for the customer service than the app! The app is also amazing but the person behind it is even more impressive. Help is just a WhatsApp message away. Thanks!',
  },
  {
    store: 'Noshly Foods',
    date: 'December 2026',
    usage: 'About 22 hours using the app',
    text: 'The team connected at midnight due to urgency from our side and spent around 2 hours to fulfill our requirement perfectly. That is really great! Thank you very much Arihant!',
  },
];
