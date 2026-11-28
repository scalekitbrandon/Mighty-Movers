import type { IconName } from '../components/Icon.astro';

/** Systems Over Hustle™ — the client's 5 stages. Descriptions: CLIENT TO REVIEW. */
export const processSteps: { title: string; text: string; icon: IconName }[] = [
  { icon: 'search', title: 'Assess', text: 'A walkthrough, in person or by video, to see exactly what is moving and what access looks like at both ends.' },
  { icon: 'list', title: 'Plan', text: 'A written plan and quote — crew, truck, timing, and packing — agreed before moving day.' },
  { icon: 'truck', title: 'Execute', text: 'The crew arrives with the plan in hand. Furniture protected, load ordered, you kept updated.' },
  { icon: 'file', title: 'Document', text: 'Inventory and condition recorded, so there is a clear record of what moved and how it arrived.' },
  { icon: 'refresh', title: 'Review', text: 'We walk the finished job with you and follow up after — every move sharpens the next one.' },
];
