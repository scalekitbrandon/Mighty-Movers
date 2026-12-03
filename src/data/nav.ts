export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const nav: NavItem[] = [
  {
    label: 'Services',
    href: '/services/',
    children: [
      { label: 'Residential Moving', href: '/services/residential-moving/' },
      { label: 'Commercial & Office Moving', href: '/services/commercial-moving/' },
      { label: 'Private Estate Moving', href: '/services/private-estate-moving/' },
      { label: 'Long-Distance Moving', href: '/services/long-distance-moving/' },
      { label: 'Packing & Protection', href: '/services/packing/' },
      { label: 'Storage Solutions', href: '/services/storage/' },
      { label: 'Loading & Unloading', href: '/services/loading-unloading/' },
      { label: 'Logistics & Delivery', href: '/services/logistics-delivery/' },
      { label: 'All Services', href: '/services/' },
    ],
  },
  {
    label: 'Service Areas',
    href: '/service-areas/',
    children: [
      { label: 'Houston', href: '/service-areas/houston/' },
      { label: 'Cypress', href: '/service-areas/cypress/' },
      { label: 'Katy', href: '/service-areas/katy/' },
      { label: 'Spring', href: '/service-areas/spring/' },
      { label: 'The Woodlands', href: '/service-areas/the-woodlands/' },
      { label: 'Sugar Land', href: '/service-areas/sugar-land/' },
      { label: 'Pearland', href: '/service-areas/pearland/' },
      { label: 'Memorial Villages', href: '/service-areas/memorial-villages/' },
      { label: 'All Service Areas', href: '/service-areas/' },
    ],
  },
  {
    label: 'Resources',
    href: '/moving-checklist/',
    children: [
      { label: 'Moving Checklist', href: '/moving-checklist/' },
      { label: 'FAQs', href: '/faqs/' },
      { label: 'Free Quote', href: '/free-quote/' },
      { label: 'Video Quote', href: '/video-quote/' },
    ],
  },
  {
    label: 'Company',
    href: '/about/',
    children: [
      { label: 'About Us', href: '/about/' },
      { label: 'Our Process', href: '/about/#process' },
      { label: 'Career Opportunities', href: '/careers/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
];
