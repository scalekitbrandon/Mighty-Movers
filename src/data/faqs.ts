import { site } from './business';

/**
 * Site-wide FAQs. Shown on the homepage (first 6) and /faqs/ (all), and emitted
 * as FAQPage schema word for word. Only confirmed facts or general moving advice.
 * CLIENT TO REVIEW before launch — especially pricing factors and the video quote turnaround.
 */
export interface Faq { question: string; answer: string }

export const faqs: Faq[] = [
  {
    question: 'How much does it cost to hire a moving company in Houston?',
    answer:
      'Every move is priced on what is actually moving: the size of the home, the distance, access at both ends (stairs, elevators, parking), any packing, and the date. Weekends and month-end dates are the busiest. We put your quote in writing before moving day, so you know the plan and the price up front.',
  },
  {
    question: 'Are you licensed and insured?',
    answer: `Yes. Mighty Movers Logistics is a federally licensed carrier (USDOT #${site.credentials.usdot}, MC #${site.credentials.mc}) and is bonded and insured.`,
  },
  {
    question: 'How does a video quote work?',
    answer:
      'Fill out a short form, then record a quick walkthrough of each room on your phone and send it to us. We see exactly what is moving without an in-home visit, and send your quote back fast.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We are based on the Northwest Freeway in Houston and serve the whole Greater Houston area — including Cypress, Katy, Spring, The Woodlands, Sugar Land, Pearland, and Kingwood — plus long-distance moves across Texas and out of state.',
  },
  {
    question: 'Do you offer packing services?',
    answer:
      'Yes. We offer full-service or partial packing. Fragile items, furniture, and electronics are wrapped and protected, and boxes are labeled by room so unpacking goes faster.',
  },
  {
    question: 'How far ahead should I book my move?',
    answer:
      'Two to four weeks ahead is a good rule, and earlier for weekends, month-end dates, and the summer months, which fill first across Houston.',
  },
  {
    question: "What if my move-out and move-in dates don't line up?",
    answer:
      'We offer short- and long-term storage, so your belongings have a safe place to wait between homes, during a remodel, or while an office transitions.',
  },
  {
    question: 'Can you just load or unload my truck or container?',
    answer:
      'Yes. If you have rented a truck or a portable container, our crew can load it, unload it, or both, so you only pay for the labor you need.',
  },
  {
    question: "What items can't go on the moving truck?",
    answer:
      'Hazardous materials such as gasoline, propane, paint, and household chemicals cannot be loaded. Drain fuel from mowers and power equipment beforehand, and keep valuables, medications, and important documents with you.',
  },
  {
    question: 'Do you handle commercial and office moves?',
    answer:
      'Yes. We handle office and commercial relocations, multi-stop deliveries, and recurring logistics. We are MBE certified and registered in SAM.gov for government work.',
  },
];
