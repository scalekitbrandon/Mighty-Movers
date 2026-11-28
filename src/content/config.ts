import { defineCollection, z } from 'astro:content';

const services = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    /** One-line card blurb (featured image cards). */
    short: z.string(),
    /** 2–3 sentence ledger description. */
    summary: z.string(),
    icon: z.enum(['home', 'building', 'crown', 'route', 'box', 'warehouse', 'dolly', 'truck']),
    featured: z.boolean().default(false),
    image: z.string().optional(),
    seoTitle: z.string().max(60),
    seoDescription: z.string().max(155),
    h1: z.string(),
    intro: z.string(),
    includes: z.array(z.string()),
    goodFor: z.array(z.string()),
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })),
    /** Houston-specific section — real local detail, not filler. */
    local: z.object({ eyebrow: z.string(), title: z.string(), paragraphs: z.array(z.string()) }),
    /** What drives the price of this service. No invented prices. */
    pricing: z.object({ intro: z.string(), factors: z.array(z.object({ title: z.string(), text: z.string() })) }),
    /** What to expect on moving day, step by step. */
    dayOf: z.array(z.object({ title: z.string(), text: z.string() })),
    /** Names of testimonials (src/content/testimonials) most relevant to this service. */
    reviews: z.array(z.string()).default([]),
  }),
});

/** Real reviews only — copied word for word from Google / Meritly with the source URL. Never invent. */
const testimonials = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    quote: z.string(),
    rating: z.number().min(1).max(5),
    source: z.enum(['Google', 'Meritly', 'Facebook', 'Yelp']),
    url: z.string().url().optional(),
    date: z.string().optional(),
    service: z.string().optional(),
    /** Display order (lower first). */
    order: z.number().default(99),
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.date(),
    heroImage: z.string().optional(),
  }),
});

/**
 * Town pages at /service-areas/<slug>/. Real local detail only — every page must clear the
 * 70% originality gate (scripts/check-uniqueness.mjs). CLIENT TO REVIEW local claims.
 */
const towns = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    county: z.string(),
    region: z.enum(['inner', 'northwest', 'north', 'northeast', 'west', 'southwest', 'south', 'east']),
    lat: z.number(),
    lon: z.number(),
    seoTitle: z.string().max(60),
    seoDescription: z.string().max(155),
    h1: z.string(),
    intro: z.array(z.string()),
    local: z.object({ title: z.string(), paragraphs: z.array(z.string()) }),
    areas: z.object({ label: z.string(), list: z.array(z.string()) }),
    gettingThere: z.string(),
    popularServices: z.array(z.string()),
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })),
    nearby: z.array(z.string()),
  }),
});

export const collections = { services, testimonials, blog, towns };
