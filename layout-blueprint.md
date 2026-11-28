# Layout Blueprint — Mighty Movers Logistics

**Reference:** https://mackeyservicestx.com/ (homepage, captured 2026-11-25 via headless Chrome, 1440px desktop + 390px mobile)
**Scope:** structure, layout, component patterns. Fonts are user-specified (see below).
**Not carried over:** colors, imagery, copy, logos. Colors come from the client (see `site.brief.json` → brand.colors).

---

## Fonts (user-specified, 2026-11-25)

Changed from the reference site's fonts to the ones used on affordableairservices.com:

| Role | Family | Weights |
|---|---|---|
| Headings, display numbers, buttons, card titles | **Archivo** (Google Fonts) | 500, 600, 700, 800 |
| Body, nav, chips, eyebrow labels, footer | **Montserrat** (Google Fonts) | 400, 500, 600, 700 |

---|---|---|---|
| Headings, display numbers, buttons, card titles | **Bricolage Grotesque** (Google Fonts, `opsz 12..96`) | 500, 600, 700, 800 | Tight tracking (~-0.02em), line-height ~1.05–1.1 |
| Body, nav, chips, eyebrow labels, footer | **Inter** | 400, 500, 600, 700 | Eyebrows: 11–12px, 700, uppercase, letter-spacing ~0.2em |

Load via Google Fonts with `display=swap`; preload the 700 heading weight.

---

## Phase 1 — Page-level overview

- **Max content width:** ~1200px (content spans x=120→1320 at 1440 viewport).
- **Horizontal padding:** ~120px effective at 1440 (container centered); 20–24px on mobile.
- **Section separation:** alternating background — light (white / faint dotted-grid pattern) ↔ dark (near-black with a faint square grid + a brand-color radial glow in the bottom-right corner). Full-bleed brand-color bands used twice (announcement strip, assessment CTA).
- **Visual rhythm:** structured, airy. Section padding ~112–128px top/bottom desktop, ~64–80px mobile.
- **Base unit:** 8px grid.
- **Signature motifs (reproduce these — they define the look):**
  1. **Notched corner** — buttons, cards, map frame and CTA tiles have the top-right corner clipped at 45° (`clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)`). Size ~12–20px depending on element.
  2. **Section header rule** — every section heading sits under a full-width 1px hairline with a short (~56px × 3px) brand-color bar overlaying its left end.
  3. **Eyebrow label** — small "×" (or icon) glyph + spaced uppercase label above every H2.
  4. **Index numbers** — cards/list items carry a small "01 / 02 / 03" index in the brand color.
  5. **Square buttons** — no border-radius anywhere; corners are square or notched.

---

## Phase 2 — Section-by-section (homepage)

### S1 — Utility bar
- Full-bleed, dark, ~36px tall. Single row, space-between.
- Left: shield icon + license numbers · star icon + rating/review count. Right: short promo link (brand color, uppercase, small) + phone (bold, white).
- Mobile: left cluster hidden; promo + "Call Us" remain.
- **Mighty Movers:** USDOT/MC numbers + "4.9★ · Meritly Top-Rated 2026" left; "Free Virtual Survey" link + office phone right.
- Component: **new `UtilityBar.astro`**

### S2 — Header / main nav
- Light gray surface, ~84px tall, not overlaid on hero. Sticky on scroll (assume yes).
- Left logo (~180px wide). Center: 4 dropdown nav items with chevrons (Services, Service Areas, Resources, Company). Right: three notched buttons side-by-side — primary (brand fill, "Schedule"), secondary (black fill, icon + label), tertiary (dark brand fill, phone icon + number).
- Mobile: logo + one CTA + hamburger → full-screen drawer.
- **Mighty Movers:** Services · Service Areas · Resources (Blog, Moving Guide, FAQs) · Company (About, Careers, Contact). Buttons: "Get a Free Estimate" / "Virtual Survey" / phone.
- Component: existing `Header.astro` → **extend** with dropdowns + 3-button cluster + mobile drawer (`client:` not required; use `<details>` or a tiny inline script).

### S3 — Hero (full-bleed photo)
- Full-bleed background photo with heavy dark overlay (~70%) and bottom fade to darker. Height ~770px. **Everything centered.**
- Elements in order:
  | # | Element | Notes |
  |---|---|---|
  | 1 | Eyebrow | "+" glyph, brand color, spaced uppercase |
  | 2 | H1 | Largest type on site (~64px), 2 lines; 2nd line has a brand-color highlight bar behind the lower third of the text |
  | 3 | Live status | green dot + "Open now — …" (small, white) |
  | 4 | **3 quick-action tiles** | Row of 3 equal notched tiles, brand fill, icon + uppercase label + black square arrow box on the right |
  | 5 | **3 trust cards** | Row of 3 dark translucent cards: icon/logo block left + bold title + 1–2 line text |
  | 6 | 2 CTA buttons | White notched "Call (phone)" + dark brand notched "Schedule" |
  | 7 | Support line | centered muted paragraph, max ~660px |
- Gaps: ~24px between tile row / card row / CTAs.
- Mobile: tiles and cards stack full-width; H1 ~36px.
- **Mighty Movers:** tiles = "Free Estimate" / "Virtual Survey" / "Book a Move"; trust cards = "4.9★ Meritly Top-Rated" / "USDOT & MC Licensed · Bonded & Insured" / "MBE Certified".
- Component: **new `HeroCentered.astro`** (+ `ActionTile.astro`, `TrustCard.astro`)

### S4 — Announcement strip
- Full-bleed brand-color band, ~80px. Left: bold 2-line message (heading font). Right: black notched button with arrow.
- Mobile: stacks, centered.
- **Mighty Movers:** optional — seasonal promo / "Book your move 2 weeks out" message. Make the section toggleable.
- Component: **new `AnnouncementBand.astro`**

### S5 — Partner / credential logo rail
- Full-bleed dark band, ~115px. Left label "PROUD … " + one featured logo on a white tile, divider, then a horizontal row of logos on white tiles.
- Mobile: horizontal scroll / marquee.
- **Mighty Movers:** credential rail — USDOT, FMCSA, MBE, BusinessRate Best of 2026, Meritly, Google. Only use badges the client actually holds.
- Component: **new `LogoRail.astro`**

### S6 — Featured services (3 image cards)
- Light bg. Section header (rule + eyebrow + H2 left; "ALL SERVICES ›" link right, baseline-aligned).
- 3-column grid, gap ~24px. Each card: tall photo (~480px) with dark bottom gradient; overlaid at the bottom: brand-color square icon tile, index number (top-right of text area), title (white, bold), 2-line description, "EXPLORE ›" link. Top-right corner notched.
- Mobile: single column.
- **Mighty Movers:** Residential Moving / Commercial & Office / Long-Distance (Texas).
- Component: **new `ImageServiceCard.astro`** inside `SectionHeader` + grid.

### S7 — Signature offer band
- Dark band with grid texture + brand-color glow bottom-right. 3 columns: giant display figure (~110px, brand color) with a 2-line small caption beside it · eyebrow + H3 + paragraph · stacked 2 buttons (brand notched primary, translucent dark phone button).
- Mobile: stacks.
- **Mighty Movers:** "5-Stage" (Systems Over Hustle™) or "Free Virtual Survey" as the display figure. Don't invent prices.
- Component: **new `OfferBand.astro`**

### S8 — Services ledger (full directory)
- Light bg. Section header + right link "FULL DIRECTORY ›".
- 3-col grid of text-only items, row gap ~48px. Each item: top hairline (2px gray), title (brand-dark, heading font) with index number right-aligned, 3-line description, "VIEW SERVICE ›" link.
- Mobile: single column.
- **Mighty Movers:** all 8 services (Residential, Commercial, Estate, Long-Distance, Packing, Storage, Load/Unload, Logistics & Delivery).
- Component: **new `ServiceLedger.astro`** (data from `services` collection).

### S9 — Seasonal / timely guidance (dark, 2-col)
- Dark textured band. Section header (light variant). 
- Left column (~55%): lead paragraph (large, ~19px) + row of 3 stat blocks (each: short accent bar over hairline, big brand-color number/word, 2-line uppercase caption).
- Right column (~45%): small uppercase label, then a stack of 4 notched dark-translucent link cards (bold title + 1–2 line text + chevron right), then a phone note line.
- Mobile: stacks.
- **Mighty Movers:** "Peak moving season" — e.g., summer/month-end/lease-end timing; stats = real facts only (e.g., "5 stages", "33 reviews", "4.9★"); link cards → Moving checklist, Packing guide, Virtual survey, Storage.
- Component: **new `StatBlock.astro`**, **new `LinkCardStack.astro`**; section = `GuidanceSplit.astro`.

### S10 — Interactive explorer (signature interactive)
- Light bg with faint dotted pattern. Header (eyebrow + H2 + intro paragraph, left-aligned, max ~680px).
- 2-col: left = dark notched panel with line-art illustration and clickable hotspots, plus a wrap of chip buttons below (active chip filled brand color); right = white bordered detail panel (icon tile + title, paragraph, divider, labeled bulleted list with square brand bullets, bottom row: dark notched button + phone link).
- Below: centered single line + inline link.
- Interactivity: chip/hotspot selects → swaps detail panel. **Needs a small island** (vanilla `<script>` is enough — no framework).
- **Mighty Movers adaptation:** "Room-by-room move planner" — house illustration with zones (Kitchen, Living Room, Bedrooms, Garage, Office, Specialty/Piano, Storage). Detail = what we pack/protect there + prep checklist + link to Packing service. Alternatively "Your move in 5 stages" explorer using Assess/Plan/Execute/Document/Review. **Decision for review gate.**
- Component: **new `ZoneExplorer.astro`**

### S11 — Plans / program band (dark, 2-col)
- Dark textured band. Left: 2 large badge graphics. Right: eyebrow + H2 + paragraph + 2×3 checklist grid (thumb-up icons) + brand notched button + small brand-color footnote line.
- **Mighty Movers:** "Business & recurring logistics" — commercial accounts, multi-stop delivery, storage. Left graphics = credential badges (MBE, USDOT) or a crew photo.
- Component: **new `ProgramSplit.astro`**

### S12 — Coverage / service areas
- White bg. 2-col: left = notched map image with a dark notched label tab overlapping its bottom-right ("Based in …" + pin icon); right = eyebrow + H2 + paragraph + wrap of bordered town chips, final chip filled dark ("+N more") + "SEE EVERY SERVICE AREA ›" link.
- Mobile: map above, chips wrap.
- **Mighty Movers:** "Based in Northwest Houston" — towns from `astro-seo-architecture`.
- Component: **new `CoverageMap.astro`**, **new `Chip.astro`** (or extend `Badge.astro`).

### S13 — Process / "the way" (3 steps)
- White bg. Section header. 3 columns, each with a left vertical brand accent line; light-tint square icon tile, "01 Title" (index in lighter brand tone), paragraph.
- Below, divided by a hairline: inline row "OUR CORE VALUES" + 4 icon+label items.
- **Mighty Movers:** fits naturally — but use the client's 5 stages (Assess · Plan · Execute · Document · Review) → render as 5 columns desktop / 2-3 tablet / 1 mobile, or 3 + note. Values row = "Licensed · Bonded · Insured · MBE Certified".
- Component: **new `ProcessSteps.astro`**, **new `ValuesRow.astro`**

### S14 — Reviews
- Light dotted bg. Section header. 3-col grid of review cards (thin border, notched top-right): quote glyph (brand), review text (clamped with "READ MORE"), divider, reviewer name + 5 stars right. Below, centered: brand notched "Read More Reviews ›" + outline "Leave Us a Review".
- **Mighty Movers:** real reviews only (Google/Meritly) — never invented. Collection: `testimonials` with source URL.
- Component: existing `Card.astro` → **new `ReviewCard.astro`** variant.

### S15 — Assessment / tool CTA band
- Full-bleed brand-color gradient band. Left: circular score gauge graphic; middle: eyebrow + H2 + paragraph; right: black notched button.
- **Mighty Movers:** "Get your moving estimate in 2 minutes" → links to estimate form / Calendly. Gauge → replace with an icon or a "2 MIN" ring.
- Component: **new `ToolCtaBand.astro`**

### S16 — Final CTA (photo)
- Full-bleed photo with heavy dark overlay. Left-aligned: eyebrow, H2, paragraph, 2 buttons (brand phone + white "Request"), muted line of hours + license numbers. Bottom edge: 4px brand-color line.
- Component: **new `PhotoCta.astro`**

### S17 — Footer
- Dark textured. 4 columns: (1) logo, short blurb, social icon squares, "LICENSED & ACCREDITED" stacked bordered credential rows, badge images; (2) "QUICK LINKS" two sub-columns; (3) "OUR SERVICES" list; (4) "GET IN TOUCH" icon rows (phone, email, address, hours). Column headings small, brand color, bold.
- Bottom bar: hairline, © line left, legal links right. Then ScaleKit credit (mandatory, starter-kit standard).
- Mobile: 1 column, quick links stay 2-col.
- Component: existing `Footer.astro` → **extend** (keep the ScaleKit credit as-is).

---

## Phase 3 — Component inventory

| Component | Sections | Starter kit status |
|---|---|---|
| Button (notched variants: primary, dark, white, outline, ghost-dark) | 2,3,4,7,10,11,14,15,16 | existing `Button.astro` → add `notch` + variants |
| Badge / Chip | 12 | existing `Badge.astro` → add chip variant |
| Card | 14 | existing `Card.astro` → base for ReviewCard |
| Header (dropdowns, 3 CTAs, drawer) | 2 | existing `Header.astro` → extend |
| Footer (4-col + credentials) | 17 | existing `Footer.astro` → extend |
| SectionHeader (rule + eyebrow + H2 + right link, light/dark) | 6,8,9,10,12,13,14 | **new** |
| UtilityBar | 1 | **new** |
| HeroCentered + ActionTile + TrustCard | 3 | **new** |
| AnnouncementBand | 4 | **new** |
| LogoRail | 5 | **new** |
| ImageServiceCard | 6 | **new** |
| OfferBand | 7 | **new** |
| ServiceLedger | 8 | **new** |
| StatBlock, LinkCardStack (GuidanceSplit) | 9 | **new** |
| ZoneExplorer | 10 | **new** (vanilla script island) |
| ProgramSplit | 11 | **new** |
| CoverageMap | 12 | **new** |
| ProcessSteps, ValuesRow | 13 | **new** |
| ReviewCard | 14 | **new** |
| ToolCtaBand | 15 | **new** |
| PhotoCta | 16 | **new** |
| DarkSection wrapper (grid texture + corner glow) | 5,7,9,11,17 | **new** (utility class or wrapper) |

**Backport candidates for `_starter-kit`:** SectionHeader, notched Button variant, DarkSection wrapper, UtilityBar, ReviewCard, CoverageMap, ProcessSteps, PhotoCta — these are generic local-service patterns.

---

## Phase 4 — Build notes

- **Notch:** implement once as a CSS utility (`.notch`, `.notch-sm`, `.notch-lg`) via `clip-path`; borders on notched cards need a pseudo-element trick (clip-path cuts borders) — use an inset box-shadow or an SVG border.
- **Dark section texture:** `background-image` of two 1px linear-gradient grids (~48px cells, ~4% opacity) + a `radial-gradient` brand glow anchored bottom-right.
- **Light dotted texture:** `radial-gradient(circle, rgba(0,0,0,.08) 1px, transparent 1px)` 24px.
- **Hero H1 highlight:** inline span with a `linear-gradient` background on the lower ~35%.
- **Interactivity:** mobile nav drawer, nav dropdowns, ZoneExplorer, review "read more" — all vanilla `<script>`; no React needed. Logo rail scroll on mobile = CSS overflow, no JS.
- **Collections implied:** `services` (title, slug, index, short, icon, image, featured), `serviceAreas` (town, slug, county, featured), `testimonials` (name, text, rating, source, url), `zones` (explorer data), `faqs`, `blog`.
- **Inner pages** (not captured here, built from the same kit): service page, service-area page, about, contact/estimate, careers, blog index/post — compose from SectionHeader + the blocks above; astro-strategy assigns layouts.
