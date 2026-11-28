/**
 * Real job photos for the home page "Recent jobs" gallery (client-supplied, 2026-11-27).
 * Files live in public/images/jobs/: <name>.webp (1600×1200, lightbox) + <name>-sm.webp (800×600, grid).
 * All cropped to 4:3 so the grid is uniform. Only use the client's own photos — never stock —
 * and keep captions to what the photo shows (no invented towns or job details).
 * Edits made: house number blurred + finger cropped (crew photo); competitor's truck cropped out (modern home).
 */
export interface JobPhoto {
  src: string;
  thumb?: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

const p = (name: string, alt: string, caption: string): JobPhoto => ({
  src: `/images/jobs/${name}.webp`,
  thumb: `/images/jobs/${name}-sm.webp`,
  alt,
  caption,
  width: 1600,
  height: 1200,
});

export const jobPhotos: JobPhoto[] = [
  p('office-cubicle-move', 'Mighty Movers crew reassembling office cubicles', 'Office cubicle move'),
  p('moving-day-truck', 'Moving truck parked outside a two-story home on moving day', 'Residential move'),
  p('furniture-wrapped', 'Tall furniture piece blanket-wrapped and shrink-wrapped for transport', 'Furniture wrapped for transport'),
  p('storage-unit-organized', 'Storage unit loaded with shelving, boxes, and a grill, packed and organized', 'Storage unit, packed and organized'),
  p('residential-move-rain', 'Two-story brick home on a rainy moving day', 'Residential move'),
  p('crew-residential-move', 'Mighty Movers crew walking out to the truck at a home', 'Crew on a residential move'),
  p('furniture-stored', 'Mattress and furniture wrapped and stored in a storage unit', 'Furniture wrapped for storage'),
  p('modern-home-move', 'Modern two-story white home on moving day', 'Residential move'),
];
