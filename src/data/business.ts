// Single source of truth for the business. Every page's JSON-LD, plus the
// footer NAP, should read from here so name/phone/address/hours can never
// disagree between pages.
//
// Rules (ScaleKit schema standard):
// - Never fabricate. A field that isn't confirmed by the client stays
//   undefined — the schema builder drops empty fields automatically.
// - `address` only for a real public storefront/office. Service-area
//   businesses with no public address leave it out and rely on `areaServed`.
// - `geo` comes from the Google Business Profile pin, never a guess.
// - `reviews` / `aggregateRating` only from real reviews that are SHOWN on
//   the page that sets `showReviews: true` (check-schema enforces this).
// - `type` is the most specific schema.org LocalBusiness subtype
//   (MovingCompany, Plumber, Psychologist, HomeAndConstructionBusiness,
//   ProfessionalService, ...) and is the same on every page.

export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export const EVERY_DAY: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export interface Place {
  /** Defaults to City. */
  type?: 'City' | 'State' | 'AdministrativeArea' | 'Country';
  name: string;
  /** State the city sits in, e.g. "NJ" or "New Jersey". */
  containedIn?: string;
}

export interface Hours {
  days: DayOfWeek[];
  /** 24h "HH:MM". 24/7 = opens "00:00", closes "23:59". */
  opens: string;
  closes: string;
}

export interface ContactPointInfo {
  telephone?: string;
  email?: string;
  /** e.g. "customer service", "sales", "emergency". */
  contactType: string;
  availableLanguage?: string[];
  areaServed?: string[];
}

export interface ServiceInfo {
  name: string;
  /** Path of the service's own page, e.g. "/water-damage-restoration/". */
  path: string;
  description?: string;
  serviceType?: string;
  /** Only if the client publishes a price. */
  price?: string;
  priceCurrency?: string;
}

export interface PersonInfo {
  /** Used for the @id: /#person-<slug>. */
  slug: string;
  name: string;
  jobTitle?: string;
  honorificSuffix?: string;
  description?: string;
  image?: string;
  /** Path of the person's bio page, if any. */
  path?: string;
  sameAs?: string[];
  alumniOf?: string[];
  knowsAbout?: string[];
  founder?: boolean;
}

export interface ReviewInfo {
  author: string;
  rating: number;
  body: string;
  /** YYYY-MM-DD */
  datePublished?: string;
  /** e.g. "Google". */
  source?: string;
}

export interface Business {
  type: string;
  name: string;
  legalName?: string;
  alternateName?: string[];
  description?: string;
  telephone?: string;
  email?: string;
  /** Absolute or root-relative path. */
  logo?: string;
  image?: string[];
  priceRange?: string;
  foundingDate?: string;
  address?: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode?: string;
    addressCountry?: string;
  };
  geo?: { latitude: number; longitude: number };
  /** Google Maps link for the GBP listing. */
  hasMap?: string;
  hours?: Hours[];
  areaServed?: Place[];
  /** GBP, Facebook, Yelp, BBB, Instagram, LinkedIn, industry directories. */
  sameAs?: string[];
  contactPoints?: ContactPointInfo[];
  /** License numbers, DOT/MC numbers, etc. */
  identifiers?: { name: string; value: string }[];
  knowsAbout?: string[];
  parentOrganization?: { name: string; url?: string };
  services?: ServiceInfo[];
  people?: PersonInfo[];
  reviews?: ReviewInfo[];
  /** Overall rating as displayed on the site (e.g. GBP totals). */
  aggregateRating?: { ratingValue: number; reviewCount: number; source?: string };
}

/** Client's social profiles (supplied 2026-12-07). TikTok/YouTube need the @handle form; LinkedIn is the company page. */
const socials = [
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/mightymoverslogistics' },
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/mightymoverslogistics/' },
  { key: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@mightymoverslogistics' },
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/mighty-movers-logistics-llc' },
  { key: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@mightymoverslogistics' },
  { key: 'pinterest', label: 'Pinterest', href: 'https://www.pinterest.com/mightymoverslogistics/' },
];

export const business: Business = {
  type: 'MovingCompany',
  name: 'Mighty Movers Logistics',
  legalName: 'Mighty Movers Logistics LLC',
  description:
    'Houston moving and logistics company — residential, commercial, private estate, and long-distance moves across Texas and out of state, plus packing, storage, loading and delivery.',
  telephone: '+1-346-422-8091',
  email: 'deshaun@mightymoverslogistics.com',
  logo: '/images/logo.png',
  image: [],
  address: {
    streetAddress: '10303 Northwest Fwy Ste 536',
    addressLocality: 'Houston',
    addressRegion: 'TX',
    postalCode: '77092',
    addressCountry: 'US',
  },
  geo: undefined, // TODO: from Google Business Profile pin
  hasMap: 'https://www.google.com/maps?cid=2935599341693423202',
  hours: undefined, // TODO: confirm with client
  areaServed: [
    'Houston', 'Cypress', 'Katy', 'Spring', 'Tomball', 'Jersey Village', 'The Woodlands', 'Sugar Land',
    'Pearland', 'Humble', 'Kingwood', 'Atascocita', 'Bellaire', 'West University Place', 'Missouri City',
    'Pasadena', 'Conroe', 'Richmond', 'Fulshear', 'Cinco Ranch',
  ].map((name) => ({ name, containedIn: 'TX' })),
  sameAs: ['https://www.google.com/maps?cid=2935599341693423202', ...socials.map((x) => x.href)],
  contactPoints: [
    { telephone: '+1-346-422-8091', contactType: 'customer service', areaServed: ['US-TX'] },
  ],
  identifiers: [
    { name: 'USDOT', value: '4213478' },
    { name: 'MC', value: '1805535' },
    { name: 'SAM UEI', value: 'GRMHXL2TK1D3' },
  ],
  knowsAbout: ['Residential moving', 'Commercial moving', 'Long-distance moving', 'Packing', 'Storage', 'Logistics'],
  services: [
    { name: 'Residential Moving', path: '/services/residential-moving/', description: "Homes, apartments, and townhomes across Houston and the suburbs. We assess what's moving, plan the load, and keep you updated from first box to last piece placed." },
    { name: 'Commercial & Office Moving', path: '/services/commercial-moving/', description: "Office and commercial relocations coordinated around your operating hours. Furniture, files, and equipment moved on a plan your team can actually follow." },
    { name: 'Long-Distance Moving', path: '/services/long-distance-moving/', description: "Moving from Houston to Austin, Dallas\u2013Fort Worth, San Antonio, or anywhere else in Texas. One crew, one plan, and clear communication from pickup to delivery." },
    { name: 'Private Estate Moving', path: '/services/private-estate-moving/', description: "Larger homes, fine furnishings, and collections that need extra care. Discreet crews and a documented inventory so nothing is left to memory." },
    { name: 'Packing & Protection', path: '/services/packing/', description: "Full-service or partial packing. Fragile items, furniture, and electronics wrapped and protected \u2014 labeled by room so unpacking goes fast." },
    { name: 'Storage Solutions', path: '/services/storage/', description: "Closing dates don't line up? Store your belongings short- or long-term between homes, during a remodel, or while your office transitions." },
    { name: 'Loading & Unloading', path: '/services/loading-unloading/', description: "Rented a truck or a portable container? Our crew loads it tight and safe \u2014 or unloads it at the other end \u2014 so you only pay for the labor you need." },
    { name: 'Logistics & Delivery', path: '/services/logistics-delivery/', description: "Furniture deliveries, multi-stop routes, and recurring business logistics. Pickup, transport, and placement handled with the same process as a full move." },
  ],
  people: [{ slug: 'deshaun-whitfield', name: 'Deshaun Whitfield', jobTitle: 'Founder', founder: true }],
  reviews: [],
  aggregateRating: undefined,
};

/** Display-only contact + CTA data used by header/hero/footer. */
export const site = {
  // Single site-wide phone number (client request 2026-11-25)
  phone: { label: '(346) 422-8091', href: 'tel:+13464228091' },
  /**
   * Google Business Profile link for visitors (client-supplied share link, 2026-11-27):
   * reviews buttons, hero badge, directions, footer, contact page.
   * Schema keeps the canonical CID URL (business.hasMap / sameAs) since short links redirect.
   */
  googleHref: 'https://maps.app.goo.gl/ReoHMoAViAkyVoZN9',
  /** Google Maps embed of the business listing (client-supplied 2026-11-27). */
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d221641.74797765448!2d-95.5821405465484!3d29.773237035490848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640c5c4ad11d975%3A0x28bd580c3c81ce62!2sMighty%20Movers%20Logistics!5e0!3m2!1sen!2sus!4v1795805742279!5m2!1sen!2sus',
  quoteHref: '/free-quote/',
  videoQuoteHref: '/video-quote/',
  credentials: { usdot: '4213478', mc: '1805535' },
  socials,
  rating: { value: '4.9', count: 33, source: 'Meritly', award: 'Top-Rated Moving Company 2026' },
  /**
   * Google Business Profile rating, shown in the hero badge. Leave null until confirmed
   * from the GBP — the badge then reads "5-star Google reviews" with no number.
   */
  google: { rating: null as string | null, count: null as number | null },
};

/**
 * Lead forms. FORMS_LIVE = false keeps every form in preview mode (shows a notice,
 * sends nothing). Set LEAD_WEBHOOK to the client's GHL inbound webhook URL and flip
 * FORMS_LIVE to true to go live. Live since 2026-11-28 (GHL inbound webhook).
 */
export const FORMS_LIVE = true;
export const LEAD_WEBHOOK = 'https://services.leadconnectorhq.com/hooks/iPx4cjPAZB2Z4SBqET1X/webhook-trigger/FdYOvskzbuB6u4jFJjjH';
/**
 * Client's Base44 CRM: public URL of its receiveWebsiteLead backend function.
 * Empty = not connected yet (leads go to GHL only). Paste the URL to send every lead to both.
 */
export const BASE44_LEAD_URL = '';
/** Every endpoint a lead is sent to. The form succeeds if at least one accepts it. */
export const LEAD_ENDPOINTS = [LEAD_WEBHOOK, BASE44_LEAD_URL].filter(Boolean);
