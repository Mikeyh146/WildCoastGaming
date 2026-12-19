// Wild Coast Gaming settings. Change them here and the website and bookings follow.
globalThis.SITE_CONFIG = {
  // Times use the 24-hour clock. null means closed.
  hours: {
    monday:    null,
    tuesday:   ['14:00', '22:30'],
    wednesday: ['14:00', '22:30'],
    thursday:  ['14:00', '22:30'],
    friday:    ['14:00', '22:30'],
    saturday:  ['14:00', '22:30'],
    sunday:    null,
  },

  // One-off changes, which override the days above (year-month-day).
  specialDates: {
    '2027-01-02': ['12:00', '17:00'],
    '2026-12-25': null,
  },

  hoursNote: 'Times and days may vary, especially on event days, so check our social media.',
  ageRules: 'Under-12s must be accompanied by an adult.',
  parking: 'Castle Lake car park (paid), directly behind the shop.',
  address: '42 High Street, Haverfordwest, Pembrokeshire',
  phone: '01437 723333',
  email: 'info@wildcoastgaming.co.uk',
  siteUrl: 'https://wildcoastgaming.co.uk',

  // Tables in the shop
  tables: { large: 6, small: 7 },
  peoplePerTable: 6,

  // Connections. These are PUBLIC keys: never put secret keys here.
  shopDomain: 'wildcoastgaming-store.myshopify.com',
  storefrontToken: '13bcb5408df60214e3f560bc1b7525c5',
  shopMenuHandle: 'shop-menu', // the menu in Shopify (Online Store → Navigation) that builds the category bar
  shopApiVersion: '2026-04',
  supabaseUrl: 'https://fdtpeojeykmhdawfkbug.supabase.co',
  supabaseKey: 'sb_publishable_FAVsFAXNmFJWpsf917tetQ_rcPn9qvw',

  instagram: 'https://www.instagram.com/wildcoastgaming/',
  facebook: 'https://www.facebook.com/profile.php?id=61578535055608',
};
