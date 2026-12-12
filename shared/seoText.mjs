/**
 * Shared document titles, descriptions, canonicals, and merchant-listing facts.
 * Curated titles are keyword-led and at most 60 characters.
 * Curated descriptions are 140–160 characters.
 * Titles and descriptions taken from Shopify SEO fields are published as written
 * when they fit the slightly wider merchant-SEO bounds.
 * Shipping rate and transit time are not published, so they are not invented.
 */
import shopifyCollections from '../client/src/data/shopifyCollections.json' with { type: 'json' };

import { getBoothGuide } from './boothFilterGuides.mjs';

export const REVALIDATE_SECONDS = 86400;
export const BRAND_SUFFIX = ' | PFS Filters';

export const CANONICAL_OVERRIDES = {
  '/accudraft-paint-booth-filters': '/shop-by-booth/accudraft',
  '/shop-by-booth/global-finishing-solutions': '/gfs-paint-booth-filters',
  '/shop-by-booth-type': '/shop-by-booth',
  '/filter-compatibility': '/filter-finder',
  '/category/pre-filters': '/prefilters',
};

export const NOINDEX_PATHS = new Set([
  '/auth',
  '/thank-you',
  '/submit-review',
  '/dashboard',
  '/filter-database',
  '/shop-by-booth-type',
  '/category/pre-filters',
  '/404',
]);

const PRODUCT_TITLES = {
  '20x20x2-22-gram-fiberglass-paint-arrestor-pads-50-cs': '20x20 Paint Booth Filters | 22-Gram',
  '20x20-paint-arrestor-holding-grids-w-tips-each': '20x20 Paint Arrestor Holding Grids | PFS Filters',
  '20x20-paint-pockets-paint-arrestor-30-cs': 'Paint Pockets Arrestor Media | PFS Filters',
  '20x100x2-22-gram-fiberglass-exhaust-roll-1-cs': '22-Gram Paint Booth Filter Roll | PFS Filters',
  'pleated-air-filters-merv-10': 'Pleated MERV 10 Intake Filters | PFS Filters',
  '20x20x2-15-gram-fiberglass-paint-arrestor-pads-50-cs': '20x20 Spray Booth Filters | 15-Gram',
  '36x100-15-gram-fiberglass-paint-arrestor-roll-1-cs': '15-Gram Paint Booth Filter Roll | PFS Filters',
  '300-series-tacky-filter-panel': '300 Series Tacky Intake Filters | PFS Filters',
  '5kr1-series-premium-intake': '5KR1 Series Premium Intake | PFS Filters',
  'aerospace-neshap-319-5-pocket-bag-filter-merv-14-15': 'Aerospace NESHAP 319 Filter Bags | PFS Filters',
  'ceiling-diffusion-media': 'Ceiling Diffusion Media | PFS Filters',
  'swiss-flow-downdraft-ceiling-diffusion-media-600g-ultra-premium': 'Swiss Flow Downdraft Ceiling Media | PFS',
  'accordion-style-paint-arrestors': 'Andreae Accordion Paint Arrestors | PFS Filters',
  '23-25-x-47-x-8-6-pocket-bag-filter-4-cs': '6-Pocket Bag Filter 23.25x47x8 | PFS Filters',
  'silver-membership': 'Silver Membership | PFS Filters',
  'gold-membership': 'Gold Membership | PFS Filters',
  'bronze-membership': 'Bronze Membership | PFS Filters',
  'platinum-membership': 'Platinum Membership | PFS Filters',
  'pfs-vitra': 'PFS VITRA Booth Glass Coating | PFS Filters',
  'pfs-vanguard-complete-booth-protection-kit': 'PFS VANGUARD Booth Protection Kit | PFS Filters',
  'pfs-paint-booth-absorbent-mat-roll-32x50': 'PFS Absorbent Mat Roll 32x50 | PFS Filters',
  'koch-biomax-hepa-9999-23-375x23-375x11-5': 'Koch BioMAX HEPA 99.99% Filter | PFS Filters',
  'koch-spraystop-stk10-61x90-roll': 'Koch STK-10 Paint Booth Filter Roll | PFS Filters',
  'parker-loadtech-merv14-20x20x4-single-header-case-3': 'Parker LoadTECH MERV 14 20x20x4 | PFS Filters',
  'afc-2-pocket-blue-poly-exhaust-cube-20x20x15-no-header-case-6': 'AFC Blue Poly Exhaust Cube 20x20 | PFS Filters',
  '20x20x12-neshap-319-final-stage-5-pocket-bag-filter-6-cs': 'NESHAP 319 20x20x12 5-Pocket Bag | PFS',
};

const PRODUCT_DESCRIPTIONS = {
  '20x100x2-22-gram-fiberglass-exhaust-roll-1-cs': '22-gram paint booth filter roll for exhaust banks. Widths and lengths are on the product page. Confirm the filter wall opening before you order.',
  '36x100-15-gram-fiberglass-paint-arrestor-roll-1-cs': '15-gram paint booth filter roll for exhaust banks. Widths and lengths are on the product page. Confirm the filter wall opening before you order.',
  'koch-spraystop-stk10-61x90-roll': 'Koch SprayStop STK-10 paint booth filter roll, 61 inches by 90 feet. Confirm the exhaust stage and the installed width before ordering from PFS.',
  'swiss-flow-downdraft-ceiling-diffusion-media-600g-ultra-premium': 'Swiss Flow 600G downdraft ceiling diffusion media. Cut sizes and master rolls are on this page. Measure the ceiling grid before you order from PFS.',
  '20x20x2-22-gram-fiberglass-paint-arrestor-pads-50-cs': '20x20 paint booth filters in 22-gram fiberglass pads, plus the other sizes on this page. Confirm the exhaust opening before you order from PFS.',
  '20x20x2-15-gram-fiberglass-paint-arrestor-pads-50-cs': '20x20 spray booth filters in 15-gram fiberglass pads, plus the other sizes on this page. Confirm the exhaust opening before you order from PFS.',
  '300-series-tacky-filter-panel': '300 Series tacky intake filters in 20x20, 20x25, and 24x24 panels, plus 20x50 and 20x72 link panels and a 20x48 single frame. Confirm the inlet.',
  '20x20x12-neshap-319-final-stage-5-pocket-bag-filter-6-cs': 'NESHAP 319 final-stage bag, 20 x 20 x 12 in, 5 pockets, 6 per case. SKU PFSF-N35P202012-6. Confirm the housing size before you order from PFS.',
};

const BLOG_TITLES = {
  'how-often-change-paint-booth-filters': 'How Often to Change Booth Filters | PFS Filters',
  'fiberglass-vs-tacky-panel-filters': 'Fiberglass vs Tacky Panel Filters | PFS Filters',
  'paint-booth-maintenance-checklist': 'Paint Booth Filter Maintenance | PFS Filters',
  'aerospace-paint-booth-compliance-method-319': 'EPA Method 319 Filter Guide | PFS Filters',
  'clogged-paint-booth-filters': 'What Clogged Booth Filters Do | PFS Filters',
  'how-to-choose-booth-filters': 'How to Choose Booth Filters | PFS Filters',
  'booth-filter-maintenance-checklist': 'Booth Filter Maintenance List | PFS Filters',
};

export const filterRotationSteps = [
  {
    step: '01',
    title: 'We review the booth',
    text: 'The starting point is the booth model, each filter stage, the coatings you run, and how many hours the booth actually sprays. That review picks the media and shows which stage loads first.',
  },
  {
    step: '02',
    title: 'We set the cadence',
    text: 'The replacement rhythm follows your spray load. A heavy primer week is not treated the same as a light color week, and exhaust is not put on the same clock as intake.',
  },
  {
    step: '03',
    title: 'Media ships ahead of the change',
    text: 'Replacement filters leave on that cadence, so the shop is not placing a rush order after the bank is already packed. You still confirm the media before the first shipment.',
  },
  {
    step: '04',
    title: 'The change can ride with service',
    text: 'When a preventive maintenance visit is already on the calendar, the filter swap can be scheduled with it. Production staff are not left to pull a loaded bank in the middle of a job.',
  },
];

export const filterRotationFaqs = [
  {
    question: 'How does the PFS Filter Rotation Program work?',
    answer: 'PFS reviews the booth model, the filter stages in use, and how heavily the booth is sprayed. From that, a replacement cadence is set, media ships on that cadence, and the change can be lined up with a maintenance visit.',
  },
  {
    question: 'What do shops get from a filter rotation schedule?',
    answer: 'Media arrives before the bank is packed solid, which keeps a busy week from being spent on a rush order. A shop with several booths can keep every stage on one schedule and one point of contact. The price is quoted for the media you actually use.',
  },
  {
    question: 'Is filter rotation the same as Subscribe and Save?',
    answer: 'No. Subscribe and Save is the monthly option shown on eligible product pages in the shop. The rotation program is a scheduled supply for the stages on your booth, arranged with PFS. They are separate.',
  },
  {
    question: 'What should I send to start the program?',
    answer: 'Send the booth make and model, each filter position, the measured size, about how long a set lasts today, and a clear photo of the installed media. PFS will confirm the media before the first shipment.',
  },
  {
    question: 'Where are PFS booth filter types described?',
    answer: 'The booth manufacturer lists exhaust, intake, ceiling, paint-arrest, carbon, and OEM kit types at https://pfsspraybooths.com/parts/filters/. This store ships the replacement media and can quote a rotation schedule.',
  },
];

export function breadcrumbNodes(path, leafName) {
  const normalized = path === '/' ? '/' : String(path || '/').replace(/\/$/, '');
  if (normalized === '/') return [];
  const items = [{ name: 'Home', path: '/' }];
  if (normalized.startsWith('/product/')) items.push({ name: 'Shop', path: '/shop' });
  else if (normalized.startsWith('/category/')) items.push({ name: 'Filter Types', path: '/shop-by-filter-type' });
  else if (normalized.startsWith('/shop-by-booth/')) items.push({ name: 'Booth Brands', path: '/shop-by-booth' });
  else if (normalized.startsWith('/blog/')) items.push({ name: 'Guides', path: '/blog' });
  else if (normalized.startsWith('/california/')) items.push({ name: 'California', path: '/california/north-bay-paint-booth-filters' });
  else if (normalized.startsWith('/industries/')) items.push({ name: 'Paint Booth Filters', path: '/paint-booth-filters' });
  else if (normalized.startsWith('/consumables/')) items.push({ name: 'Consumables', path: '/consumables' });
  else if (normalized.startsWith('/filter-part-numbers')) items.push({ name: 'Shop', path: '/shop' });
  items.push({ name: leafName || 'PFS Filters', path: normalized });
  return items;
}

export const ROUTE_SEO = {
  '/': {
    title: 'Filters for Every Booth Brand | PFS Filters',
    description: 'Shop filters by category: exhaust, intake, ceiling, rolls, and pads. PFS Filters in Santa Rosa ships stocked media, typically in 1–2 business days.',
  },
  '/shop': {
    title: 'Paint Shop Filters & Booth Media | PFS Filters',
    description: 'Paint shop filters for intake, exhaust, ceiling, and rolls. Compare fiberglass, tacky panels, and ceiling media, then confirm the booth stage and size.',
  },
  '/paint-booth-filters': {
    title: 'Paint Booth Filters: Intake, Ceiling & Exhaust | PFS Filters',
    description: 'Paint booth filters are intake, ceiling, and exhaust media. Paint booth filter walls are the exhaust bank. Match the stage and size before you order.',
  },
  '/spray-booth-filters': {
    title: 'Spray Booth Filters | PFS Filters',
    description: 'Spray booth filters from PFS Filters in Santa Rosa: intake, ceiling, exhaust arrestors, and rolls. Match the stage and the measured opening before you order.',
  },
  '/georgia/spray-booth-filters': {
    title: 'Georgia Spray Booth Filter Shipping | PFS',
    description: 'PFS Filters ships spray booth filters to Georgia from 1400 Airport Blvd, Santa Rosa, CA 95403. Same U.S. catalog. No Georgia storefront. Call 855-496-7969.',
  },
  '/andreae-paint-booth-filters': {
    title: 'Andreae Filters | Andrea Paint Booth Filters',
    description: 'Andreae filters and Andrea filters for paint booths: AF213, AF223, AF413, and AF423 pads, plus AF813, AF923, AF113, and AF123 rolls. Confirm the frame.',
  },
  '/exhaust-filters': {
    title: 'Paint Booth Exhaust Filters: Pads & Rolls',
    description: 'Exhaust filters and paint arrestors: 15- and 22-gram pads and rolls, Paint Pockets, and Andreae sizes. A custom arrestor is not listed. Confirm the frame.',
  },
  '/intake-filters': {
    title: '20x20 Paint Booth Intake Filters | PFS Filters',
    description: '20x20 paint booth intake filters: 300 Series tacky panels, 5KR1 panels, and MERV 10 20x20x2 pleats. Confirm the opening. Unlisted sizes call 855-496-7969.',
  },
  '/ceiling-filters': {
    title: 'Ceiling Diffusion Media for Booths | PFS',
    description: 'Ceiling diffusion media for downdraft paint booths: L560 and Swiss Flow 600G blankets in the sizes on each product page. Measure the ceiling grid.',
  },
  '/prefilters': {
    title: 'Paint Booth Prefilters Guide | PFS Filters',
    description: 'Paint booth prefilters are first-stage media used only where the booth calls for them. The catalog has no separate pre-filter collection; confirm the stage.',
  },
  '/neshap-compliant-paint-booth-filters': {
    title: 'NESHAP 6H Paint Booth Filters | PFS Filters',
    description: 'NESHAP 6H paint booth filter guide for Subpart HHHHHH and Method 319. A filter alone does not make a facility compliant. Review the catalog media.',
  },
  '/garmat-paint-booth-filters': {
    title: 'Garmat Paint Booth Parts: Filters | PFS',
    description: 'Garmat paint booth parts in this catalog are replacement intake and exhaust filters, not booth hardware. Confirm the model and the measured size.',
  },
  '/accudraft-paint-booth-filters': {
    title: 'Accudraft Filter Stage Guide | PFS Filters',
    description: 'Accudraft filter stage notes for Titan, Italia, MX, and prep models. The booth-brand guide is the canonical page. Confirm the installed filter before ordering.',
  },
  '/gfs-paint-booth-filters': {
    title: 'GFS Paint Booth Filters | PFS Filters',
    description: 'GFS paint booth filters for Global Finishing Solutions booths. Confirm the model, filter position, and measured size, then compare current catalog media.',
  },
  '/col-met-paint-booth-filters': {
    title: 'Col-Met Paint Booth Filters | PFS Filters',
    description: 'Col-Met paint booth filters and prep-station guidance. Confirm the model, stage, and dimensions, then review intake, ceiling, and exhaust catalog media.',
  },
  '/pfs-spray-booth-filters': {
    title: 'PFS Spray Booth Filters | PFS Filters',
    description: 'PFS spray booth filters from the same Santa Rosa team that builds the booths. Send the model, serial or tag, stage, and dimensions for a fitment review.',
  },
  '/california/north-bay-paint-booth-filters': {
    title: 'North Bay Paint Booth Filters | PFS Filters',
    description: 'North Bay paint booth filters from PFS Filters in Santa Rosa for Sonoma County, Marin, and Petaluma shops. Confirm stage and dimensions before ordering.',
  },
  '/california/bay-area-paint-booth-filters': {
    title: 'Bay Area Paint Booth Filters | PFS Filters',
    description: 'Bay Area paint booth filters for San Jose, the Peninsula, and the East Bay. Order from the PFS catalog and confirm the booth stage and actual size.',
  },
  '/california/sacramento-paint-booth-filters': {
    title: 'Sacramento Paint Booth Filters | PFS Filters',
    description: 'Sacramento paint booth filters for Capital Region fleet and refinish shops. Browse the PFS catalog, then confirm the booth model, stage, and dimensions.',
  },
  '/california/carb-paint-booth-filter-compliance': {
    title: 'California Paint Booth Filter Rules | PFS Filters',
    description: 'California paint booth filter guide covering how permits, air districts, and product records relate to filter selection. A filter alone is not compliance.',
  },
  '/california/napa-valley-paint-booth-filters': {
    title: 'Napa Valley Paint Booth Filters | PFS Filters',
    description: 'Napa Valley paint booth filters for winery, agricultural, and collision finishing. Confirm the booth stage and measured size before ordering from PFS.',
  },
  '/california/central-valley-paint-booth-filters': {
    title: 'Central Valley Paint Booth Filters | PFS Filters',
    description: 'Central Valley paint booth filters for Fresno agricultural, trucking, and industrial shops. Confirm the filter stage and dimensions before you order.',
  },
  '/california/bakersfield-paint-booth-filters': {
    title: 'Bakersfield Paint Booth Filters | PFS Filters',
    description: 'Bakersfield paint booth filters for Kern County energy, fleet, and collision work. Review catalog media, then confirm the stage and actual dimensions.',
  },
  '/california/san-diego-paint-booth-filters': {
    title: 'San Diego Paint Booth Filters | PFS Filters',
    description: 'San Diego paint booth filters for aerospace, marine, and automotive finishing. Confirm the booth model, filter stage, and measured size before ordering.',
  },
  '/california/los-angeles-paint-booth-filters': {
    title: 'Los Angeles Paint Booth Filters | PFS Filters',
    description: 'Los Angeles paint booth filters for collision, fleet, and fabrication shops. Browse the PFS catalog and confirm the stage and dimensions before ordering.',
  },
  '/filter-finder': {
    title: 'Paint Booth Filter Finder | PFS Filters',
    description: 'Paint booth filter finder by airflow, brand, model, stage, and size. Use it to narrow catalog options, then verify the installed filter before ordering.',
  },
  '/shop-by-size': {
    title: '20x20 Paint Booth Filters | PFS Filters',
    description: '20x20 paint booth filters and 20x20 spray booth filters, with 20x25 and 24x24 options, rolls, and blankets. Unlisted sizes call 855-496-7969.',
  },
  '/shop-by-type': {
    title: 'Shop by Type: Pads, Rolls & Cubes | PFS Filters',
    description: 'Shop filters by type: pads, rolls, cubes, intake filters, and ceiling media. For the full stage guide, use the paint booth filters hub first.',
  },
  '/shop-by-filter-type': {
    title: 'Shop Filters by Type | PFS Filters',
    description: 'Shop filters by type: fiberglass arrestors, ceiling media, tacky panels, pleated filters, and rolls. Confirm the stage and the size before you order.',
  },
  '/shop-by-booth': {
    title: 'Paint Booth Filters by Brand | PFS Filters',
    description: 'Paint booth filters by brand for Accudraft, Garmat, GFS, Col-Met, and other booth makers. Confirm the model, stage, and dimensions before you order.',
  },
  '/shop-by-booth-type': {
    title: 'Filters by Booth Airflow Type | PFS Filters',
    description: 'Filters by booth airflow type illustrate downdraft, crossdraft, and prep layouts. Brand and model still decide the filter. Start from the booth-brand index.',
    noindex: true,
    canonical: '/shop-by-booth',
  },
  '/brands': {
    title: 'Paint Booth Filter Brands | PFS Filters',
    description: 'Paint booth filter brands in the PFS catalog, including media lines sold for intake and exhaust stages. Confirm the product record and dimensions before ordering.',
  },
  '/faq': {
    title: 'Paint Booth Filter FAQ | PFS Filters',
    description: 'Paint booth filter FAQ on sizing, intake versus exhaust, replacement signs, shipping, returns, and subscriptions. Answers use the current PFS catalog and policies.',
  },
  '/blog': {
    title: 'Paint Booth Filter Guides | PFS Filters',
    description: 'Paint booth filter guides on replacement timing, intake versus exhaust media, maintenance records, and EPA Method 319. Confirm the booth manual before you act.',
  },
  '/why-choose-us': {
    title: 'Why Shops Choose PFS Filters | PFS Filters',
    description: 'Why shops choose PFS Filters: catalog transparency, fitment review, and support from the PFS Spray Booths team at 1400 Airport Blvd in Santa Rosa, California.',
  },
  '/contact': {
    title: 'Contact PFS Filters | Filter Help',
    description: 'Contact PFS Filters at 855-496-7969 for paint booth filter fitment, bulk quotes, or a size that is not listed. Send the booth model, stage, and dimensions.',
  },
  '/returns': {
    title: 'Returns and Refunds Policy | PFS Filters',
    description: 'Returns of unopened packages are accepted within five business days. Refunds deduct shipping costs and a 25% restocking fee. Opened packages are not returnable.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | PFS Filters',
    description: 'Privacy policy for PFS Filters covering information collected for orders, accounts, and site use, and how that information is used to process paint booth filter orders.',
  },
  '/terms-of-service': {
    title: 'Terms of Service | PFS Filters',
    description: 'Terms of service for PFS Filters orders, Subscribe and Save, shipping estimates, returns, and product guidance. Stocked orders typically process in 1–2 business days.',
  },
  '/memberships': {
    title: 'Paint Booth Filter Memberships | PFS Filters',
    description: 'Paint booth filter memberships from PFS Filters. Plan price, discount, and included tools are shown on this page. Confirm the current offer before you subscribe.',
  },
  '/downdraft-booth-filters': {
    title: 'Downdraft & Side Downdraft Filters | PFS',
    description: 'Downdraft and side-downdraft paint booth filters: ceiling diffusion media, then floor, pit, or side-wall exhaust. Match the stage and the measured opening.',
  },
  '/crossdraft-booth-filters': {
    title: 'Crossdraft Paint Booth Filters | PFS',
    description: 'Crossdraft paint booth filters: intake filters at the doors or front wall, then exhaust pads or rolls on the rear filter wall. Confirm each measured opening.',
  },
  '/portable-paint-booth-filters': {
    title: 'Mobile & Portable Paint Booth Filters | PFS',
    description: 'Mobile and portable paint booth filters: stocked 20x20 and 20x25 pads, tacky panels, and rolls. No portable booth kit. Call 855-496-7969 if unsure.',
  },
  '/best-paint-booth-filter-suppliers': {
    title: 'Choose a Paint Booth Filter Supplier | PFS',
    description: 'How to choose a paint booth filter supplier in the US: catalog media, a booth-brand directory, shipping from Santa Rosa, and quotes by phone. Not a ranking.',
  },
  '/guides/paint-booth-filter-size': {
    title: 'Determine the Paint Booth Filter Size | PFS',
    description: 'How to determine the size filter for a paint booth: name the stage, measure the opening, and match a catalog variant. A nominal size is not a substitute.',
  },
  '/guides/how-to-measure-paint-booth-filters': {
    title: 'How to Measure a Paint Booth Filter Opening | PFS',
    description: 'How to measure a paint booth filter opening: width, height, and depth, then compare with the variant title. A nominal size is not the measurement.',
  },
  '/guides/paint-booth-filter-changeout': {
    title: 'Paint Booth Filter Changeout Guide | PFS',
    description: 'Paint booth filter changeout: when to change intake, ceiling, and exhaust media, using pressure readings and the installed label. No universal interval.',
  },
  '/bulk-paint-booth-filters': {
    title: 'Bulk Paint Booth Filter Orders | PFS',
    description: 'Bulk paint booth filter orders for lines and multi-site shops. Case and roll prices are on the product pages. Volume pricing and payment terms are by phone.',
  },
  '/filter-rotation-program': {
    title: 'PFS Filter Rotation Program | PFS Filters',
    description: 'The PFS Filter Rotation Program sets a booth filter cadence from your spray load and ships media on that schedule. Request a quote to enroll a shop or fleet.',
  },
  '/consumables': {
    title: 'Paint Booth Consumables | PFS Filters',
    description: 'Paint booth consumables from PFS Filters, including the absorbent mat roll, PFS VITRA glass coating, and the VANGUARD kit. Confirm the product page before ordering.',
  },
  '/consumables/pfs-vitra': {
    title: 'PFS VITRA Glass Shield Coating | PFS Filters',
    description: 'PFS VITRA is a washable glass shield coating for paint booth windows. Details and price are on the product page. Confirm the current listing before you order.',
  },
  '/consumables/pfs-vanguard': {
    title: 'PFS VANGUARD Booth Kit | PFS Filters',
    description: 'PFS VANGUARD is a booth protection kit with booth coating and glass shield coating. Review the product page for what is included and the current price.',
  },
  '/aerospace': {
    title: 'Aerospace Paint Booth Filters | PFS Filters',
    description: 'Aerospace paint booth filters in the catalog include NESHAP 319 panels and bags, HEPA-XFP bags, CG100 bags, and related media. Confirm the tested configuration.',
  },
  '/industries/aerospace-paint-booth-filters': {
    title: 'Aerospace MRO Paint Booth Filters | PFS Filters',
    description: 'Aerospace MRO paint booth filters and multi-stage exhaust notes. Method 319 evidence applies only to the tested media and installation, not every facility.',
  },
  '/industries/automotive-paint-booth-filters': {
    title: 'Automotive Paint Booth Filters & Spray Booth Filters | PFS',
    description: 'Automotive paint booth filters and spray booth filters for auto body shops. Stocked tacky panels, ceiling blankets, and exhaust pads. Confirm the stage.',
  },
  '/industries/industrial-paint-booth-filters': {
    title: 'Industrial Paint Booth Filters | PFS Filters',
    description: 'Industrial paint booth filters for manufacturing and open-face booths. Stocked fiberglass, Andreae, Paint Pockets, and polyester media. Measure first.',
  },
  '/industries/truck-and-fleet-paint-booth-filters': {
    title: 'Truck and Fleet Paint Booth Filters | PFS',
    description: 'Truck and fleet paint booth filters with recorded Blowtherm sizes, plus stocked large rolls and blankets. Non-stocked sizes are quote-only. Measure first.',
  },
  '/industries/woodworking-paint-booth-filters': {
    title: 'Woodworking Paint Booth Filters | PFS Filters',
    description: 'Woodworking paint booth filters for furniture and cabinet finishing: stocked fiberglass, Andreae, Paint Pockets, and intake or ceiling media. Confirm the stage.',
  },
  '/industries/prep-station-filters': {
    title: 'Prep Station Filters | PFS Filters',
    description: 'Prep station filters from the PFS directory: stocked Paint Pockets 20x25 for the recorded GFS prep row. Other recorded sizes are quote-only. No changeout kits.',
  },
  '/industries/marine-paint-booth-filters': {
    title: 'Marine Paint Booth Filters | PFS Filters',
    description: 'Marine paint booth filters for large liquid booths. Stocked exhaust rolls, arrestors, and ceiling blankets. Measure first. No gelcoat test claim.',
  },
  '/filter-scanner': {
    title: 'Paint Booth Filter Photo Review | PFS Filters',
    description: 'Paint booth filter photo review can narrow catalog candidates. It does not prove fitment. Confirm the stage, label, and actual dimensions before you order.',
  },
  '/guides/paint-booth-filters-by-shop-type': {
    title: 'Paint Booth Filters by Shop Type | PFS',
    description: 'Paint booth filters by shop type for auto body, truck and fleet, industrial, woodworking, and aerospace. Match stage and opening. No universal kit.',
  },
  '/guides/afc-booth-filters': {
    title: 'AFC Booth Filters Cross Reference | PFS',
    description: 'AFC booth filters in the PFS catalog: the 20x20x15 blue polyester cube, number C2PPEB202015-6. Other 20x20 media is listed by size only. Call if unsure.',
  },
  '/filter-part-numbers': {
    title: 'Filter Part Number Cross Reference | PFS Filters',
    description: 'Filter part number cross reference for SKUs and Andreae, Parker, Koch, and AFC numbers in the PFS catalog. fil-epp-2020-w is not in the current catalog.',
  },
  '/auth': {
    title: 'Sign In | PFS Filters',
    description: 'Sign in to a PFS Filters account to review orders and membership details. Account pages are not indexed. Call 855-496-7969 if you need help with an order.',
    noindex: true,
  },
  '/thank-you': {
    title: 'Thank You | PFS Filters',
    description: 'Thank you for contacting PFS Filters. This confirmation page is not indexed. Call 855-496-7969 if you need to add booth model, stage, or dimension details.',
    noindex: true,
  },
  '/submit-review': {
    title: 'Submit a Review | PFS Filters',
    description: 'Submit a review of PFS Filters. This form is not indexed, and unpublished reviews are not used as ratings on product pages. Call 855-496-7969 with order questions.',
    noindex: true,
  },
  '/dashboard': {
    title: 'Account Dashboard | PFS Filters',
    description: 'Account dashboard for PFS Filters memberships and orders. This page is not indexed. Call 855-496-7969 if you cannot access an order or subscription.',
    noindex: true,
  },
  '/filter-database': {
    title: 'Filter Database | PFS Filters',
    description: 'Internal filter database for PFS Filters account tools. This page is not indexed. Customers can browse the public catalog or call 855-496-7969 for fitment help.',
    noindex: true,
  },
  '/404': {
    title: 'Page Not Found | PFS Filters',
    description: 'Page not found on PFS Filters. Browse paint booth filters by type, size, or booth brand, or call 855-496-7969 so the team can review the filter you need.',
    noindex: true,
  },
};

const CATEGORY_SEO = {
  'fiberglass-arrestors': {
    title: 'Paint Arrestor Pads | Paint Arrestors | PFS',
    description: 'Paint arrestor pads and paint arrestor filters: 15-gram and 22-gram fiberglass pads in the listed sizes. A customized paint-shop arrestor is not a catalog item.',
  },
  'tacky-panels': {
    title: '300 Series Tacky Intake Filters | PFS',
    description: '300 Series tacky intake filters and 5KR1 tacky panels in the catalog. Confirm the inlet opening and link or single-frame style before you order.',
  },
  'ceiling-blankets': {
    title: 'Ceiling Diffusion Media Filters | PFS',
    description: 'Ceiling diffusion media for downdraft booths, including L560 and Swiss Flow 600G sizes listed on the product pages. Measure the ceiling grid first.',
  },
  'roll-media': {
    title: 'Paint Booth Filter Rolls | Exhaust | PFS',
    description: 'Exhaust filter rolls and paint booth filter rolls: fiberglass and Paint Pockets widths in the catalog. Confirm the stage and the roll length first.',
  },
  'merv-filters': {
    title: 'MERV Rated Paint Booth Filters | PFS Filters',
    description: 'MERV rated paint booth filters in the catalog include MERV 10 pleats and a Parker LoadTECH MERV 14 cell. Confirm the required rating and housing size first.',
  },
  'polyester-media': {
    title: 'Polyester Paint Booth Media | PFS Filters',
    description: 'Polyester paint booth media in the catalog includes the AFC blue poly exhaust cube and Koch SprayStop STK-10 roll. Confirm the stage and dimensions first.',
  },
  'aerospace-neshap-filters': {
    title: 'NESHAP Filters for Paint Booths | PFS',
    description: 'NESHAP filters in the PFS catalog: 319 panels and bags, HEPA-XFP bags, CG100 bags, ME/PT panels, an SFR blanket, and a CPA roll. Not a compliance claim.',
  },
  'pre-filters': {
    title: 'Paint Booth Pre-Filter Guide | PFS Filters',
    description: 'Paint booth pre-filter guidance: this catalog has no products tagged as pre-filters. Use a documented intake stage only where the booth specifies it.',
    noindex: true,
  },
  'activated-carbon-media': {
    title: 'Paint Booth Carbon Filters | PFS Filters',
    description: 'Paint booth carbon filters are not a stocked catalog item. Activated carbon VOC media is quoted from the housing size and airflow. No part number is listed.',
  },
  'paint-arrest-systems': {
    title: 'Paint Arrest Systems | PFS Filters',
    description: 'Paint arrest systems stack overspray media for heavy spray loads. Catalog arrestors are sold separately. Request a quote for a multi-stage exhaust set.',
    noindex: true,
  },
  'pfs-oem-replacement-kits': {
    title: 'PFS OEM Replacement Kits | PFS Filters',
    description: 'OEM replacement kits match intake, ceiling, and exhaust media to a PFS booth. Kits are quoted from the model and tag. No kit prices or part numbers are listed.',
    noindex: true,
  },
  'powder-booth-filters': {
    title: 'Powder Booth Filters | PFS Filters',
    description: 'Three-stage panels and pulse-jet cartridges for powder booths. None are stocked with prices or part numbers. Send the model and size to request a quote.',
    noindex: true,
  },
};

export function isBlockedProductHandle(handle = '') {
  return handle === 'test' || handle === 'platinum';
}

export function isMembershipHandle(handle = '') {
  return handle.endsWith('-membership');
}

export function productTitle(handle, fallbackTitle = '') {
  if (PRODUCT_TITLES[handle]) return PRODUCT_TITLES[handle];
  const stem = String(fallbackTitle)
    .replace(/\s+\|\s+PFS Filters$/i, '')
    .replace(/[—–]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
  const full = `${stem}${BRAND_SUFFIX}`;
  if (full.length <= 60) return full;
  const max = 60 - BRAND_SUFFIX.length;
  let cut = stem.slice(0, max).replace(/\s+\S*$/, '').replace(/[,:\-]\s*$/, '').trim();
  if (cut.length < 12) cut = stem.slice(0, max).trim();
  return `${cut}${BRAND_SUFFIX}`;
}

export function blogTitle(slug, fallbackTitle = '') {
  if (BLOG_TITLES[slug]) return BLOG_TITLES[slug];
  return productTitle(slug, fallbackTitle);
}

export function brandGuideTitle(name, slug) {
  if (slug === 'global-finishing-solutions') return 'GFS Booth Model Filter Guide | PFS Filters';
  if (slug === 'accudraft') return 'Accudraft Paint Booth Filters | PFS Filters';
  if (slug === 'garmat-usa') return 'Garmat USA Booth Filter Guide | PFS Filters';
  if (slug === 'col-met') return 'Col-Met Booth Model Filters | PFS Filters';
  if (slug === 'pfs-spray-booths') return 'PFS Booth Model Filter Guide | PFS Filters';
  const options = [
    `${name} Paint Booth Filters | PFS Filters`,
    `${name} Booth Filters | PFS Filters`,
    `${name} Filters | PFS Filters`,
  ];
  return options.find((title) => title.length <= 60) || productTitle(slug, `${name} Filters`);
}

export function brandGuideDescription(name, slug = '') {
  const guide = slug ? getBoothGuide(slug) : null;
  if (guide?.metaDescription) return guide.metaDescription;
  return fitDescription(
    `${name} paint booth filter guide. Review the models and stages listed here, then confirm the installed filter label and actual dimensions before ordering from PFS.`,
  );
}

export function categorySeo(slug) {
  if (slug === 'aerospace-neshap-filters' && CATEGORY_SEO[slug]) return CATEGORY_SEO[slug];
  const live = shopifyCollections[slug];
  if (live?.seoTitle && live?.seoDescription) {
    return {
      title: live.seoTitle,
      description: live.seoDescription,
      fromShopify: true,
    };
  }
  return CATEGORY_SEO[slug] || null;
}

function shopifyMetaText(value, max) {
  const clean = stripMarkdown(value);
  if (!clean) return '';
  if (clean.length <= max) return clean;
  return clean.slice(0, max).replace(/\s+\S*$/, '').trim();
}

function stripMarkdown(value = '') {
  return String(value).replace(/[*_`#]/g, '').replace(/\s+/g, ' ').trim();
}

export function fitDescription(input) {
  let text = stripMarkdown(input);
  const pads = [
    ' Confirm the current product page before ordering.',
    ' Call PFS Filters at 855-496-7969.',
  ];
  let padIndex = 0;
  while (text.length < 140 && padIndex < pads.length) {
    const pad = pads[padIndex];
    padIndex += 1;
    if (text.length + pad.length <= 160) text += pad;
    else text = `${text}${pad}`.slice(0, 160).replace(/\s+\S*$/, '').trim();
  }
  if (text.length > 160) {
    const sliced = text.slice(0, 160);
    const space = sliced.lastIndexOf(' ');
    text = (space >= 140 ? sliced.slice(0, space) : sliced).trim();
  }
  if (text.length < 140) {
    text = `${text} Santa Rosa, CA.`.replace(/\s+/g, ' ').trim();
  }
  if (text.length > 160) text = text.slice(0, 160).replace(/\s+\S*$/, '').trim();
  return text;
}

export function productDescription(title, description) {
  const clean = stripMarkdown(description);
  const lead = clean ? `${title}. ${clean}` : `Shop ${title} from PFS Filters.`;
  return fitDescription(lead);
}

export const paintBoothFilterFaqs = [
  {
    question: 'How fast do filters ship?',
    answer: 'Stocked items typically process in 1–2 business days. Custom, specialty, freight, and backordered items may require additional time; confirm the current product page or contact PFS Filters for an order-specific estimate.',
  },
  {
    question: 'What is Subscribe & Save?',
    answer: 'Eligible products can be purchased on a monthly Shopify subscription with 5% off. The subscription terms must be shown and confirmed at checkout, and customers can manage eligible subscriptions through the Shopify account portal.',
  },
  {
    question: 'How do I know which filter fits my booth?',
    answer: 'Confirm the booth manufacturer and model, filter position, and actual dimensions. Browse by filter type or booth brand, then contact PFS Filters when a part number or fitment detail needs review.',
  },
  {
    question: 'What is a paint booth filter wall?',
    answer: 'A paint booth filter wall is the exhaust bank on a crossdraft or semi-downdraft booth. Shops also call it an exhaust filter wall or a paint arrestor wall. Pads or rolls load into that frame. It is not the ceiling grid on a downdraft booth and it is not the intake door. Measure the opening and match the pad or roll on the product page. A 20x20 holding grid is sold separately from the media.',
  },
  {
    question: 'Which paint booth filter types can I order?',
    answer: 'The catalog lists intake filters such as tacky panels, pleats, and bags; exhaust filters such as fiberglass pads, rolls, Paint Pockets, and accordion arrestors; ceiling diffusion blankets; and roll media. Order the stage the booth uses, then the measured size.',
  },
  {
    question: 'Where do I order a paint booth filter roll?',
    answer: 'Paint booth filter rolls are listed with roll media, including 15-gram and 22-gram fiberglass rolls. Open the product page and choose the width and length that match the filter wall. A pad of the same gram weight is a different product from the roll.',
  },
  {
    question: 'Do you cover all booth brands or just PFS?',
    answer: 'PFS Filters provides catalog and replacement guidance for PFS and multiple major booth brands, including Garmat, Accudraft, GFS, Col-Met, and Blowtherm. Compatibility depends on the booth model, stage, and dimensions.',
  },
  {
    question: 'How often should I replace exhaust filters?',
    answer: 'There is no universal replacement interval. Follow the booth and filter manufacturer instructions, differential-pressure or manometer readings, operating conditions, coating load, and documented visual inspections.',
  },
  {
    question: 'Does buying a filter make a booth CARB or OSHA compliant?',
    answer: 'No filter by itself makes a facility compliant. Compliance depends on the complete booth, ventilation, operating conditions, coating process, maintenance, permits, and applicable rules. Request product documentation and consult a qualified professional for your facility.',
  },
  {
    question: 'Can I order in bulk?',
    answer: 'Yes. Bulk pricing available. Call 855-496-7969 to discuss pricing for your facility\'s volume.',
  },
];

export function merchantReturnPolicy() {
  return {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: 'US',
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 5,
    returnMethod: 'https://schema.org/ReturnByMail',
    // Google merchant listings accept FreeReturn, ReturnFeesCustomerResponsibility,
    // or ReturnShippingFees. RestockingFees is not one of those values.
    // The published policy has the customer mail the unopened package back, so
    // return shipping is the customer's responsibility. The 25% restocking fee
    // is a separate percentage on the refund.
    returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
    restockingFee: 25,
    merchantReturnLink: 'https://www.pfsfilters.com/returns',
  };
}

export function offerShippingDetails() {
  return {
    '@type': 'OfferShippingDetails',
    shippingDestination: {
      '@type': 'DefinedRegion',
      addressCountry: 'US',
    },
    // Terms: prices do not include shipping or freight, and checkout calculates
    // the charge. A value of 0 would be read as free shipping, which is not
    // the default offer. $40.76 is the UPS Ground quote checkout returned for
    // one stocked 22-gram pad case to New York, NY 10001, with a service
    // description of 4 business days. It is a representative US ground rate,
    // not a flat catalog price. Other items, quantities, and freight quotes differ.
    // Do not put a description on MonetaryAmount. Google drops shippingDetails
    // when shippingRate includes properties outside value, maxValue, and currency.
    shippingRate: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: '40.76',
    },
    deliveryTime: {
      '@type': 'ShippingDeliveryTime',
      handlingTime: {
        '@type': 'QuantitativeValue',
        minValue: 1,
        maxValue: 2,
        unitCode: 'DAY',
      },
      transitTime: {
        '@type': 'QuantitativeValue',
        minValue: 1,
        maxValue: 4,
        unitCode: 'DAY',
      },
    },
  };
}

export function priceValidUntil(from = new Date()) {
  const date = new Date(from.getTime());
  date.setUTCFullYear(date.getUTCFullYear() + 1);
  return date.toISOString().slice(0, 10);
}

export function normalizeOfferPrice(amount) {
  if (amount == null || String(amount).trim() === '') return '';
  const numeric = Number(amount);
  if (!Number.isFinite(numeric) || numeric < 0) return '';
  return numeric.toFixed(2);
}

export function schemaSkuFromVariant(variant, handle = '') {
  const sku = String(variant?.sku || '').trim();
  if (sku) return sku;
  const variantId = String(variant?.id || '').split('/').pop();
  if (variantId && variantId !== 'undefined') return variantId;
  return String(handle || '').trim();
}

export function lowestPriceVariant(product) {
  const variants = product?.variants?.edges?.map((edge) => edge?.node).filter(Boolean) || [];
  if (!variants.length) return null;
  return variants.reduce((best, variant) => {
    const price = Number(variant?.price?.amount);
    const bestPrice = Number(best?.price?.amount);
    if (!Number.isFinite(bestPrice)) return variant;
    if (!Number.isFinite(price)) return best;
    return price < bestPrice ? variant : best;
  }, variants[0]);
}

// Date the committed Shopify snapshot prices were last updated (git).
export const CATALOG_PRICE_VALID_FROM = '2026-11-10';

export function isFreightProduct(product) {
  return /ltl|less than truckload|freight,\s*we.?ll contact you/i.test(`${product?.title || ''} ${product?.description || ''}`);
}

export function productOffer({ price, currency = 'USD', availability, url, priceValidUntil: until, validFrom, description, includeShipping = true } = {}) {
  const offer = {
    '@type': 'Offer',
    price: normalizeOfferPrice(price),
    priceCurrency: currency || 'USD',
    availability: availability || 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/NewCondition',
    url,
    validFrom: validFrom || CATALOG_PRICE_VALID_FROM,
    priceValidUntil: until || priceValidUntil(),
    seller: { '@type': 'Organization', name: 'PFS Filters' },
    hasMerchantReturnPolicy: merchantReturnPolicy(),
  };
  const text = String(description || '').replace(/\s+/g, ' ').trim();
  if (text) offer.description = text;
  if (includeShipping) offer.shippingDetails = offerShippingDetails();
  return offer;
}

export function resolveRouteSeo(path, extras = {}) {
  const normalized = path === '/' ? '/' : String(path || '/').replace(/\/$/, '');
  const preset = ROUTE_SEO[normalized];
  const handle = normalized.startsWith('/product/') ? normalized.slice('/product/'.length) : '';
  const blogSlug = normalized.startsWith('/blog/') ? normalized.slice('/blog/'.length) : '';
  const categorySlug = normalized.startsWith('/category/') ? normalized.slice('/category/'.length) : '';
  const brandSlug = normalized.startsWith('/shop-by-booth/') ? normalized.slice('/shop-by-booth/'.length) : '';

  let title = preset?.title || extras.title || 'PFS Filters';
  let description = preset?.description || extras.description || '';
  let noindex = Boolean(preset?.noindex || extras.noindex || NOINDEX_PATHS.has(normalized));
  let canonical = preset?.canonical || CANONICAL_OVERRIDES[normalized] || normalized;
  let shopifySeo = false;

  if (handle) {
    if (isBlockedProductHandle(handle) || isMembershipHandle(handle)) noindex = true;
    const curated = Boolean(PRODUCT_TITLES[handle]);
    const shopifyTitle = !curated ? shopifyMetaText(extras.seoTitle || '', 70) : '';
    const shopifyDescription = !curated ? shopifyMetaText(extras.seoDescription || '', 160) : '';
    if (shopifyTitle) {
      title = shopifyTitle;
      shopifySeo = true;
    } else {
      title = productTitle(handle, extras.seoTitle || extras.productTitle || extras.title || handle);
    }
    if (PRODUCT_DESCRIPTIONS[handle]) {
      description = PRODUCT_DESCRIPTIONS[handle];
    } else if (shopifyDescription && shopifyDescription.length >= 50) {
      description = shopifyDescription;
      shopifySeo = true;
    } else {
      description = productDescription(extras.productTitle || title, extras.description || description);
    }
  } else if (blogSlug && blogSlug !== '') {
    title = blogTitle(blogSlug, extras.title || blogSlug);
    description = fitDescription(extras.description || description);
  } else if (categorySlug) {
    const category = categorySeo(categorySlug);
    if (category) {
      if (category.fromShopify) {
        const shopifyTitle = shopifyMetaText(category.title, 70);
        const shopifyDescription = shopifyMetaText(category.description, 160);
        title = shopifyTitle || productTitle(categorySlug, category.title);
        description = shopifyDescription.length >= 50
          ? shopifyDescription
          : fitDescription(category.description);
        shopifySeo = true;
      } else {
        title = category.title;
        description = fitDescription(category.description);
      }
      if (category.noindex) noindex = true;
    } else {
      title = productTitle(categorySlug, extras.title || categorySlug);
      description = fitDescription(extras.description || description);
    }
  } else if (brandSlug) {
    title = brandGuideTitle(extras.brandName || brandSlug, brandSlug);
    description = brandGuideDescription(extras.brandName || brandSlug, brandSlug);
  } else if (!preset) {
    title = productTitle(normalized, extras.title || 'PFS Filters');
    description = fitDescription(extras.description || description || 'Paint booth filters from PFS Filters.');
  } else {
    description = fitDescription(description);
  }

  if (isBlockedProductHandle(handle)) noindex = true;

  return {
    path: normalized,
    title,
    description,
    noindex,
    canonical,
    shopifySeo,
  };
}

export function packCountFromTitle(title = '') {
  const text = String(title);
  const match = text.match(/(\d+)\s*\/\s*(?:CS|Bag)\b/i)
    || text.match(/\bcase of\s+(\d+)\b/i)
    || text.match(/\b(\d+)\s*per case\b/i);
  const count = match ? Number(match[1]) : 0;
  return Number.isInteger(count) && count >= 2 ? count : 0;
}

export function catalogSpecRows(product, details) {
  const node = product?.node || product || {};
  const rows = catalogAdditionalProperties(node).map((item) => ({ name: item.name, value: item.value }));
  const variants = (node.variants?.edges || []).map((edge) => edge?.node).filter(Boolean);
  const skus = [...new Set(variants.map((variant) => String(variant.sku || '').trim()).filter(Boolean))];
  if (skus.length) rows.push({ name: 'SKU', value: skus.join('; ') });
  const parts = vendorPartNumbers(node, details);
  if (parts.length) rows.push({ name: 'Vendor part number', value: parts.join('; ') });
  const priced = [];
  for (const variant of variants) {
    const amount = Number(variant.price?.amount);
    if (!Number.isFinite(amount)) continue;
    const label = variant.title && variant.title.toLowerCase() !== 'default title' ? variant.title : (node.title || 'Catalog option');
    const pack = packCountFromTitle(label);
    priced.push({
      label,
      casePrice: `$${amount.toFixed(2)}`,
      piece: pack ? `$${(amount / pack).toFixed(2)} (${pack} in the variant title)` : '',
    });
  }
  if (priced.length) rows.push({ name: 'Price per case', value: priced.map((row) => `${row.label}: ${row.casePrice}`).join('; ') });
  const pieces = priced.filter((row) => row.piece);
  if (pieces.length) rows.push({ name: 'Price per piece', value: pieces.map((row) => `${row.label}: ${row.piece}`).join('; ') });
  return rows;
}

function propertyValue(name, value) {
  return { '@type': 'PropertyValue', name, value: String(value) };
}

/**
 * Merchant identifiers and specs copied from catalog fields.
 * mpn is set only from a variant SKU or an explicit vendor part number.
 * No GTIN, review, or rating is created.
 */
export function catalogAdditionalProperties(product) {
  const node = product?.node || product || {};
  const variantTitles = (node.variants?.edges || [])
    .map((edge) => String(edge?.node?.title || '').trim())
    .filter((title) => title && title.toLowerCase() !== 'default title');
  const tags = (node.tags || []).map((tag) => String(tag));
  const haystack = [node.title, node.productType, node.description, ...tags, ...variantTitles]
    .filter(Boolean)
    .join('\n');
  const properties = [];
  const gram = haystack.match(/\b(\d{1,3})\s*-?\s*gram\b/i);
  if (gram) properties.push(propertyValue('Gram weight', `${gram[1]} gram`));
  const mervs = [...new Set([...haystack.matchAll(/\bMERV\s*-?\s*(\d{1,2})\b/gi)].map((match) => match[1]))];
  if (mervs.length) properties.push(propertyValue('MERV', mervs.map((value) => `MERV ${value}`).join(', ')));
  const mediaWords = ['fiberglass', 'polyester', 'tacky', 'accordion', 'pleated', 'synthetic', 'carbon', 'HEPA', 'cellulose'];
  const media = mediaWords.filter((word) => new RegExp(`\\b${word}\\b`, 'i').test(haystack));
  if (media.length) properties.push(propertyValue('Media', media.join(', ')));
  if (variantTitles.length) properties.push(propertyValue('Size', variantTitles.join('; ')));
  const packs = [];
  for (const title of variantTitles) {
    const pack = title.match(/(\d+)\s*\/\s*CS\b/i) || title.match(/\b(\d+)\s*per case\b/i);
    if (pack) packs.push(`${title}: ${pack[1]}`);
  }
  for (const tag of tags) {
    if (/\bcase of\s+\d+\b/i.test(tag)) packs.push(tag);
  }
  if (packs.length) properties.push(propertyValue('Pack quantity', [...new Set(packs)].join('; ')));
  return properties;
}

export function vendorPartNumbers(product, details) {
  const node = product?.node || product || {};
  const parts = [];
  for (const item of details?.highlights || []) {
    const label = String(item?.label || '');
    const value = String(item?.value || '').trim();
    if (value && /part/i.test(label) && !/sku/i.test(label)) parts.push(value);
  }
  const description = String(node.description || '');
  const parker = description.match(/\bParker part\s+([0-9]+)/i);
  if (parker) parts.push(parker[1]);
  const afc = description.match(/\bAFC filter number\s+([A-Z0-9-]+)/i);
  if (afc) parts.push(afc[1]);
  return [...new Set(parts)];
}

const GUIDE_EXACT_PATHS = new Set([
  '/paint-booth-filters',
  '/exhaust-filters',
  '/intake-filters',
  '/ceiling-filters',
  '/prefilters',
  '/andreae-paint-booth-filters',
  '/neshap-compliant-paint-booth-filters',
  '/garmat-paint-booth-filters',
  '/accudraft-paint-booth-filters',
  '/gfs-paint-booth-filters',
  '/col-met-paint-booth-filters',
  '/pfs-spray-booth-filters',
  '/filter-rotation-program',
  '/filter-part-numbers',
  '/faq',
  '/blog',
  '/why-choose-us',
  '/spray-booth-filters',
  '/georgia/spray-booth-filters',
]);

export function isGuidePath(pathname = '/') {
  const path = pathname === '/' ? '/' : String(pathname || '/').replace(/\/$/, '') || '/';
  if (path.startsWith('/blog/')) return true;
  if (path.startsWith('/shop-by-booth/')) return true;
  if (path.startsWith('/california/')) return true;
  if (path.startsWith('/category/')) return true;
  if (path.startsWith('/industries/')) return true;
  return GUIDE_EXACT_PATHS.has(path);
}

export function productSchemaExtras(product, details) {
  const node = product?.node || product || {};
  const sku = String(lowestPriceVariant(node)?.sku || '').trim();
  const vendorParts = vendorPartNumbers(node, details);
  const mpn = vendorParts[0] || sku || undefined;
  const category = String(node.productType || '').trim() || undefined;
  const additionalProperty = catalogSpecRows(node, details).map((row) => propertyValue(row.name, row.value));
  return {
    mpn,
    category,
    additionalProperty: additionalProperty.length ? additionalProperty : undefined,
  };
}

function substantiveCatalogDescription(title, description) {
  const raw = stripMarkdown(description);
  const withoutCall = raw
    .replace(/if your size is not listed[\s\S]*$/i, '')
    .replace(/855-496-7969/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return Boolean(withoutCall && withoutCall.toLowerCase() !== String(title || '').trim().toLowerCase() && withoutCall.length >= 50);
}

export function listingDescription(product) {
  const node = product?.node || product || {};
  const title = String(node.title || '').trim();
  const raw = stripMarkdown(node.description || '');
  if (substantiveCatalogDescription(title, raw)) return raw;
  const variants = (node.variants?.edges || [])
    .map((edge) => edge?.node)
    .filter((variant) => variant?.title && variant.title.toLowerCase() !== 'default title');
  const sizes = variants.slice(0, 4).map((variant) => {
    const pack = String(variant.title).match(/(\d+)\s*\/\s*(?:cs|bag)/i);
    const size = String(variant.title).replace(/,?\s*\d+\s*\/\s*(?:cs|bag)/i, '').trim();
    return pack ? `${size}, ${pack[1]} per case` : size;
  });
  const type = String(node.productType || '').trim();
  const sizeText = sizes.length ? sizes.join('; ') : 'listed sizes are on this product page';
  const more = variants.length > 4 ? ` Plus ${variants.length - 4} more listed sizes.` : '';
  const typeText = type ? ` ${type}.` : '';
  return `${title}.${typeText} ${sizeText}.${more}`.replace(/\s+/g, ' ').trim();
}

export function handlesUsingListingFallback(products) {
  return products
    .map((product) => product?.node || product)
    .filter((node) => node?.handle && !substantiveCatalogDescription(node.title, node.description || ''))
    .map((node) => node.handle);
}

export function assertSeoRecord(record) {
  const errors = [];
  const titleLimit = record.shopifySeo ? 70 : 60;
  const descriptionMin = record.shopifySeo ? 50 : 140;
  if (!record.title || record.title.length > titleLimit) {
    errors.push(`${record.path} title (${record.title?.length || 0}): ${record.title}`);
  }
  if (!record.description || record.description.length < descriptionMin || record.description.length > 160) {
    errors.push(`${record.path} description (${record.description?.length || 0}): ${record.description}`);
  }
  return errors;
}
