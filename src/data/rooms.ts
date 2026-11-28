import type { IconName } from '../components/Icon.astro';

/**
 * Room-by-room move planner (blueprint S10). Copy is customer prep advice plus
 * which Mighty Movers service covers it. Client to review before launch.
 * x/y = hotspot position as % of the illustration.
 */
export interface Room {
  id: string;
  label: string;
  icon: IconName;
  x: number;
  y: number;
  intro: string;
  checklist: string[];
  service: { label: string; href: string };
}

export const rooms: Room[] = [
  {
    id: 'kitchen',
    label: 'Kitchen',
    icon: 'box',
    x: 65.8,
    y: 76.7,
    intro:
      'The kitchen holds more small, breakable items per square foot than any other room — and it is usually the last room people start packing. It is also the room where professional packing saves the most time.',
    checklist: [
      'Start using up pantry and freezer food two weeks out',
      'Set aside a first-night box: plates, cups, a pan, coffee',
      'Defrost and dry the fridge the day before the move',
    ],
    service: { label: 'Explore Packing & Protection', href: '/services/packing/' },
  },
  {
    id: 'living',
    label: 'Living Room',
    icon: 'home',
    x: 37.5,
    y: 76.7,
    intro:
      'Sofas, TVs, rugs and shelving — the heavy, awkward pieces that set the pace of a moving day. Planning door clearances and the load order here keeps everything else on schedule.',
    checklist: [
      'Photograph the back of your TV and media setup before unplugging',
      'Measure large pieces against doorways at the new place',
      'Remove wall-mounted TVs, or tell us during your survey',
    ],
    service: { label: 'Explore Residential Moving', href: '/services/residential-moving/' },
  },
  {
    id: 'bedrooms',
    label: 'Bedrooms',
    icon: 'home',
    x: 39.2,
    y: 49.5,
    intro:
      'Beds come apart, mattresses need covers, and closets hold more than anyone expects. Bedrooms are where an accurate inventory matters most for your estimate.',
    checklist: [
      'Pack a suitcase with a week of clothes and essentials',
      'Bag bed-frame hardware and tape it to the frame',
      'Walk every closet during your virtual survey',
    ],
    service: { label: 'Explore Residential Moving', href: '/services/residential-moving/' },
  },
  {
    id: 'office',
    label: 'Home Office',
    icon: 'file',
    x: 67.5,
    y: 49.5,
    intro:
      'Computers, monitors, and paper files — the room you need working again first. Treat it like a small office move: protect the equipment and label every cable.',
    checklist: [
      'Back up computers before anything is unplugged',
      'Keep personal documents and passports with you, not on the truck',
      'Label cables and bag them with the device they belong to',
    ],
    service: { label: 'Explore Commercial & Office Moving', href: '/services/commercial-moving/' },
  },
  {
    id: 'garage',
    label: 'Garage & Yard',
    icon: 'dolly',
    x: 15.8,
    y: 74.3,
    intro:
      'Tools, bikes, yard equipment, and the boxes nobody has opened since the last move. Garages are heavy, dusty, and full of items that need prep before they can ride on a truck.',
    checklist: [
      'Drain gas and oil from mowers and power equipment',
      'Set aside paint, propane, and chemicals — they cannot be loaded',
      'Sort keep, donate, and toss a few weekends ahead',
    ],
    service: { label: 'Explore Loading & Unloading', href: '/services/loading-unloading/' },
  },
  {
    id: 'heirlooms',
    label: 'Heirlooms & Valuables',
    icon: 'crown',
    x: 53.3,
    y: 25.7,
    intro:
      'Artwork, antiques, collections, and the pieces that cannot be replaced. These get documented, wrapped, and placed with extra care — the core of our private estate moves.',
    checklist: [
      'Photograph valuables and note their condition before the move',
      'Point out every high-value item during your survey',
      'Keep jewelry and small valuables with you personally',
    ],
    service: { label: 'Explore Private Estate Moving', href: '/services/private-estate-moving/' },
  },
  {
    id: 'storage',
    label: 'Between Homes',
    icon: 'warehouse',
    x: 92.5,
    y: 71.4,
    intro:
      'Closing dates rarely line up perfectly. When there is a gap between move-out and move-in, your belongings need a safe place to wait.',
    checklist: [
      'Confirm both closing dates as early as you can',
      'Decide what goes to storage and what goes straight to the new home',
      'Keep a list of what is in storage and where',
    ],
    service: { label: 'Explore Storage Solutions', href: '/services/storage/' },
  },
];
