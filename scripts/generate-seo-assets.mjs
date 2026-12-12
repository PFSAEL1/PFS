#!/usr/bin/env node

import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  REVALIDATE_SECONDS,
  assertSeoRecord,
  isBlockedProductHandle,
  isMembershipHandle,
  lowestPriceVariant,
  paintBoothFilterFaqs,
  productOffer,
  normalizeOfferPrice,
  resolveRouteSeo,
  schemaSkuFromVariant,
  filterRotationFaqs,
  productSchemaExtras,
  listingDescription,
  catalogSpecRows,
  filterRotationSteps,
  isFreightProduct,
  isGuidePath,
} from '../shared/seoText.mjs';
import { getBoothGuide } from '../shared/boothFilterGuides.mjs';
import { georgiaFaqs, sprayBoothFaqs } from '../shared/guideCopy.mjs';
import { industryPages } from '../shared/industryPages.mjs';
import { intake20x20Faqs, intake20x20Table, itemListNode, shopTypeFaqs, shopTypeSections, SHOP_TYPE_PATH, SHOP_TYPE_UPDATED } from '../shared/buyingGuide.mjs';
import { airflowPages, filterFinderCrawlerSections, NATIONAL_LINE } from '../shared/airflowPages.mjs';
import {
  CROSSREF_PAGES,
  afcCrossRefFaqs,
  afcCrossRefSections,
  andreaeFaqs,
  andreaeSections,
  comparisonFaqs,
  comparisonSections,
  crossRefFaqs,
  crossRefSections,
  homepageExpansion,
  measureFaqs,
  measureSections,
  priceParagraphs,
  changeoutFaqs,
  changeoutSections,
  changeoutSteps,
  shippingFaqs,
  shippingSections,
  sizeChartFaqs,
  sizeChartSections,
  sizeChoiceFaqs,
  sizeChoiceSections,
  sizeChoiceSteps,
  supplierFaqs,
  supplierSections,
} from '../shared/catalogGuides.mjs';
import { mainFallbackWordCount, pageCopyHtml, renderLlmsFullTxt, renderLlmsTxt } from './page-copy.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'client', 'public');
const distDir = path.join(root, 'dist', 'public');
const productFile = path.join(root, 'client', 'src', 'data', 'shopifyProductSnapshot.json');
const kochProductDetailsFile = path.join(root, 'client', 'src', 'data', 'kochProductDetails.json');
const faqFile = path.join(root, 'client', 'src', 'data', 'faqData.json');
const blogFile = path.join(root, 'client', 'src', 'lib', 'blogData.ts');
const brandsFile = path.join(root, 'client', 'src', 'data', 'boothBrands.ts');
const origin = 'https://www.pfsfilters.com';
const logoUrl = '/images/brands/pfs-logo-wide-420.webp';
const heroPosterMobile = '/media/pfs-hero-poster-mobile.webp';
const heroPosterDesktop = '/media/pfs-hero-poster-desktop.webp';
const heroPosterPreload = `<link rel="preload" as="image" href="${heroPosterMobile}" imagesrcset="${heroPosterMobile} 960w, ${heroPosterDesktop} 1600w" imagesizes="(max-width: 767px) 100vw, 1600px" type="image/webp" fetchpriority="high" />`;
const logoPreload = `<link rel="preload" as="image" href="${logoUrl}" type="image/webp" fetchpriority="high" />`;
const defaultProductImage = '/images/filters/fiberglass-arrestors.png';
const today = new Date().toISOString().slice(0, 10);
const mode = process.argv[2] || '--source';
const shopProductThumbnails = {
  '20x20x2-22-gram-fiberglass-paint-arrestor-pads-50-cs': { src: '/images/shop-thumbnails/22-gram-fiberglass-pads.webp', width: 480, alt: '22-gram fiberglass paint arrestor pad, yellow and white, 2 in thick, for spray booth exhaust' },
  '20x20-paint-arrestor-holding-grids-w-tips-each': { src: '/images/shop-thumbnails/holding-grid.webp', width: 480 },
  '20x20-paint-pockets-paint-arrestor-30-cs': { src: '/images/shop-thumbnails/paint-pockets.webp', width: 480, alt: 'Paint Pockets paint arrestor media, white face beside the green airflow side, for spray booth exhaust' },
  '20x100x2-22-gram-fiberglass-exhaust-roll-1-cs': { src: '/images/shop-thumbnails/22-gram-fiberglass-roll.webp', width: 480 },
  'pleated-air-filters-merv-10': { src: '/images/shop-thumbnails/merv-10-pleated-filter.jpg', width: 320 },
  '36x100-15-gram-fiberglass-paint-arrestor-roll-1-cs': { src: '/images/shop-thumbnails/15-gram-fiberglass-roll.webp', width: 480 },
  'bronze-membership': { src: '/images/products/membership-bronze-720.png', width: 720 },
  'silver-membership': { src: '/images/products/membership-silver-720.png', width: 720 },
  'gold-membership': { src: '/images/products/membership-gold-720.png', width: 720 },
  'platinum-membership': { src: '/images/products/membership-platinum-720.png', width: 720 },
  'koch-biomax-hepa-9999-23-375x23-375x11-5': { src: '/images/products/koch/koch-biomax-hepa-9999-transparent.png', width: 960 },
  'koch-spraystop-stk10-61x90-roll': { src: '/images/products/koch/koch-spraystop-stk10-transparent.png', width: 960 },
  'parker-loadtech-merv14-20x20x4-single-header-case-3': { src: '/images/products/parker/loadtech-merv14-manufacturer-cutout.png', width: 531 },
  'afc-2-pocket-blue-poly-exhaust-cube-20x20x15-no-header-case-6': { src: '/images/products/afc/afc-blue-poly-cube-2-pocket-restored.webp', width: 960 },
};

const removePublicEmail = (value = '') => String(value)
  .replace(/\bpriority\s+phone\s*(?:&|and)\s*email\s+support\b/gi, 'Priority phone support')
  .replace(/\bpriority\s+email\s+support\b/gi, 'Priority phone support')
  .replace(/\bemail\s+support\b/gi, 'Phone support')
  .replace(/\bemail\s+or\s+give\s+us\s+a\s+call\.?\s*/gi, 'give us a call. ')
  .replace(/\bemail\s+us\s+or\s+call\b/gi, 'call')
  .replace(/\borders@pfsfilters\.com\b/gi, '')
  .replace(/\s+([,.;:!?])/g, '$1')
  .replace(/([.!?])\s*([.!?])/g, '$1')
  .replace(/\s{2,}/g, ' ')
  .trim();
const catalogLastmod = (() => {
  try {
    const committed = execSync('git log -1 --format=%cs -- client/src/data/shopifyProductSnapshot.json', { cwd: root, encoding: 'utf8' }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(committed)) return committed;
  } catch {
    /* fall through */
  }
  return fs.statSync(productFile).mtime.toISOString().slice(0, 10);
})();
const collectionsFile = path.join(root, 'client', 'src', 'data', 'shopifyCollections.json');
const shopifyCollections = fs.existsSync(collectionsFile)
  ? JSON.parse(fs.readFileSync(collectionsFile, 'utf8'))
  : {};
const AEROSPACE_NESHAP_CATEGORY = 'aerospace-neshap-filters';
const AEROSPACE_NESHAP_PARENT_HANDLE = 'aerospace-neshap-319-5-pocket-bag-filter-merv-14-15';
const products = JSON.parse(fs.readFileSync(productFile, 'utf8'))
  .map((edge) => ({
    ...edge.node,
    description: removePublicEmail(edge.node.description || ''),
  }))
  .filter((product) => !isBlockedProductHandle(product.handle));
const kochProductDetails = JSON.parse(fs.readFileSync(kochProductDetailsFile, 'utf8'));
const faqs = JSON.parse(fs.readFileSync(faqFile, 'utf8'));
const blogSource = fs.readFileSync(blogFile, 'utf8');
const brandsSource = fs.readFileSync(brandsFile, 'utf8');

const escapeXml = (value = '') => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;');

const escapeHtml = (value = '') => escapeXml(value);
const stripMarkdown = (value = '') => String(value).replace(/[*_`#]/g, '').replace(/\s+/g, ' ').trim();
const truncate = (value, length = 158) => {
  const clean = stripMarkdown(value);
  if (clean.length <= length) return clean;
  return `${clean.slice(0, length - 1).replace(/\s+\S*$/, '')}…`;
};
const titleCase = (slug) => slug.split('-').map((part) => part ? part[0].toUpperCase() + part.slice(1) : '').join(' ');
const absoluteUrl = (pathname) => pathname === '/' ? `${origin}/` : `${origin}${pathname}`;
const routeFile = (pathname) => pathname === '/'
  ? path.join(distDir, 'index.html')
  : path.join(distDir, `${pathname.replace(/^\//, '')}.html`);
const sizedImageUrl = (src, width) => {
  if (!src || !width) return src;
  try {
    const url = new URL(src);
    if (!url.hostname.includes('cdn.shopify.com')) return src;
    url.searchParams.set('width', String(width));
    return url.toString();
  } catch {
    return src;
  }
};
const shopifySrcset = (src, widths = [320, 480, 640]) => {
  if (!src) return '';
  try {
    const url = new URL(src);
    if (!url.hostname.includes('cdn.shopify.com')) return '';
  } catch {
    return '';
  }
  return widths.map((width) => `${sizedImageUrl(src, width)} ${width}w`).join(', ');
};
const shopProductCardImage = (product, width = 480) => {
  const localThumbnail = shopProductThumbnails[product.handle];
  const fallback = product.images?.edges?.[0]?.node?.url;
  return localThumbnail?.src || sizedImageUrl(fallback, width) || defaultProductImage;
};
const shopProductCardAlt = (product, fallback = '') => {
  const localThumbnail = shopProductThumbnails[product?.handle];
  return localThumbnail?.alt || product?.images?.edges?.[0]?.node?.altText || fallback || product?.title || '';
};
const shopProductCardSrcset = (product) => {
  const localThumbnail = shopProductThumbnails[product.handle];
  const fallback = product.images?.edges?.[0]?.node?.url;
  return localThumbnail
    ? `${localThumbnail.src} ${localThumbnail.width}w`
    : shopifySrcset(fallback) || `${defaultProductImage} 800w`;
};
const productMatchesCategory = (product, category) => {
  const normalizedCategory = category.toLowerCase();
  const tags = (product.tags || []).map((tag) => tag.toLowerCase());
  const type = (product.productType || '').toLowerCase();
  const title = product.title.toLowerCase();
  return (
    tags.some((tag) => tag.includes(normalizedCategory)) ||
    type.includes(normalizedCategory) ||
    title.includes(normalizedCategory)
  );
};
const firstAerospaceProduct = products.find((product) => productMatchesCategory(product, 'aerospace'));
const categoryTagMap = {
  'ceiling-blankets': ['ceiling', 'ceiling blanket', 'blanket'],
  'roll-media': ['roll', 'roll media', 'media roll'],
  'merv-filters': ['merv', 'merv-10', 'merv-13', 'merv10', 'merv13'],
};
const productMatchesCategorySlug = (product, categorySlug) => {
  const tags = (product.tags || []).map((tag) => tag.toLowerCase());
  const type = (product.productType || '').toLowerCase();
  const title = product.title.toLowerCase();
  const fields = [...tags, type, title];
  const terms = categoryTagMap[categorySlug] || [];
  return terms.some((term) => fields.some((field) => field.includes(term)));
};
const ceilingBlanketsProducts = products.filter((product) => productMatchesCategorySlug(product, 'ceiling-blankets'));
const firstCeilingBlanketsProduct = ceilingBlanketsProducts.find((product) => product.images?.edges?.[0]?.node?.url);
const rollMediaProducts = products.filter((product) => productMatchesCategorySlug(product, 'roll-media'));
const firstRollMediaProduct = rollMediaProducts.find((product) => product.images?.edges?.[0]?.node?.url);
const mervFilterProducts = products.filter((product) => productMatchesCategorySlug(product, 'merv-filters'));
const firstMervFilterProduct = mervFilterProducts.find((product) => product.images?.edges?.[0]?.node?.url);

function deferMainStylesheet(html) {
  return html.replace(
    /<link rel="stylesheet" crossorigin href="([^"]+)">/i,
    '<link rel="preload" as="style" crossorigin href="$1">\n    <link rel="stylesheet" crossorigin href="$1" media="print" onload="this.media=\'all\'">\n    <noscript><link rel="stylesheet" crossorigin href="$1"></noscript>',
  );
}

const blogPosts = [];
const blogPattern = /\{\s*slug:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*excerpt:\s*"([^"]+)",[\s\S]*?date:\s*"([^"]+)"/g;
for (const match of blogSource.matchAll(blogPattern)) {
  blogPosts.push({ slug: match[1], title: match[2], excerpt: match[3], date: match[4] });
}

const brandSlugs = [...new Set([...brandsSource.matchAll(/\bslug:\s*'([^']+)'/g)].map((match) => match[1]))];

const categories = [
  { slug: 'fiberglass-arrestors', title: 'Fiberglass Paint Arrestors', description: 'Paint arrestor pads for exhaust banks: 15-gram and 22-gram fiberglass pads in the sizes listed. Confirm the filter wall opening before ordering.' },
  { slug: 'tacky-panels', title: 'Tacky Panel Filters', description: 'Adhesive-coated panels trap dust, debris, and airborne particles at the intake. Keeps contaminants out of your booth.' },
  { slug: 'ceiling-blankets', title: 'Ceiling Blankets', description: 'Overhead intake filtration for downdraft and semi-downdraft booths. Ensures clean, even airflow from ceiling to floor.' },
  { slug: 'roll-media', title: 'Roll Media', description: 'Roll filtration media in current catalog widths, lengths, and constructions. Confirm the intended filter stage and dimensions before ordering.' },
  { slug: 'merv-filters', title: 'MERV-Rated Filters', description: 'High-efficiency filters rated by MERV standard for precise particle capture. MERV-10 and MERV-13 options for industrial operations.' },
  { slug: 'polyester-media', title: 'Polyester Media', description: 'Durable synthetic filtration media with excellent moisture resistance. Ideal for high-humidity environments and water-based coatings.' },
  { slug: 'pre-filters', title: 'Pre-Filters', description: 'First-stage filtration that extends the life of your primary ceiling media by up to 50%. Catches large particles before they reach expensive diffusion blankets.' },
  { slug: 'powder-booth-filters', title: 'Powder Booth Filters', description: 'Three-stage panels and pulse-jet cartridges for powder booths. None are stocked with prices or part numbers. Send the model and size to request a quote.' },
  { slug: 'activated-carbon-media', title: 'Activated Carbon VOC Media', description: 'Activated carbon VOC media holds solvent vapor after a particulate filter. No prices or part numbers are listed. Request a quote with housing size and airflow.' },
  { slug: 'paint-arrest-systems', title: 'Paint Arrest Systems', description: 'Paint arrest systems stack overspray media for heavy spray loads. Catalog arrestors are sold separately. Request a quote for a multi-stage exhaust set.' },
  { slug: 'pfs-oem-replacement-kits', title: 'PFS OEM Replacement Kits', description: 'OEM replacement kits match intake, ceiling, and exhaust media to a PFS booth. Kits are quoted from the model and tag. No kit prices or part numbers are listed.' },
  {
    slug: AEROSPACE_NESHAP_CATEGORY,
    title: shopifyCollections[AEROSPACE_NESHAP_CATEGORY]?.title || 'Aerospace & NESHAP Filters',
    description: shopifyCollections[AEROSPACE_NESHAP_CATEGORY]?.seoDescription || 'Shop aerospace paint booth filters for NESHAP Method 319 systems.',
  },
];

const staticRoutes = [
  { path: '/', title: 'Filters for Every Booth Brand | PFS Filters', description: 'Paint booth filters for every booth brand — exhaust, intake, ceiling, prefilter, and Andreae. Backed by 30+ years of PFS Spray Booths. In stock, ships fast.', h1: 'A Filter Program Built to Manage Your Entire Booth', priority: '1.0', changefreq: 'weekly' },
  { path: '/auth', title: 'Sign In - PFS Filters Account', description: 'Sign in to your PFS Filters account to manage orders, track memberships, and access exclusive discounts.', noindex: true },
  { path: '/thank-you', title: 'Thank You - PFS Filters', description: 'Thanks for reaching out to PFS Filters. Our team has received your message and will get back to you shortly.', noindex: true },
  { path: '/submit-review', title: 'Submit a Review - PFS Filters', description: 'Share your experience with PFS Filters. Leave a review to help other shops find the right paint booth filters.', noindex: true },
  { path: '/dashboard', title: 'Dashboard - PFS Filters Account', description: 'Manage your PFS Filters account, memberships, and orders.', noindex: true },
  { path: '/filter-database', title: 'Filter Database | PFS Filters', description: 'Administrative filter database.', noindex: true },
  { path: '/shop', title: 'Shop Paint Booth Filters, Intake & Exhaust Media | PFS Filters', description: 'Shop fiberglass paint arrestors, tacky intake panels, ceiling media, MERV filters, roll media, and booth-specific replacements. Stocked items typically process in 1–2 business days.', h1: 'Shop Paint Booth Filters', priority: '1.0', changefreq: 'daily' },
  { path: '/paint-booth-filters', title: 'Paint Booth Filters: Intake, Ceiling & Exhaust | PFS Filters', description: 'Paint booth filters are intake, ceiling, and exhaust media. Paint booth filter walls are the exhaust bank. Match the stage and size before you order.', h1: 'Paint Booth Filters and Filter Walls for Intake, Exhaust, Ceiling, Rolls, and Pads', priority: '0.9', changefreq: 'monthly' },
  { path: '/spray-booth-filters', title: 'Spray Booth Filters | PFS Filters', description: 'Spray booth filters from PFS Filters in Santa Rosa: intake, ceiling, exhaust arrestors, and rolls. Match the stage and the measured opening before you order.', h1: 'Spray Booth Filters', priority: '0.9', changefreq: 'monthly' },
  { path: '/georgia/spray-booth-filters', title: 'Georgia Spray Booth Filter Shipping | PFS', description: 'PFS Filters ships spray booth filters to Georgia from 1400 Airport Blvd, Santa Rosa, CA 95403. Same U.S. catalog. No Georgia storefront. Call 855-496-7969.', h1: 'Spray Booth Filters for Georgia Shops', priority: '0.7', changefreq: 'monthly' },
  { path: '/andreae-paint-booth-filters', title: 'Andreae Paint Booth Filters — AF Pad & Roll Variants | PFS Filters', description: 'Review current Andreae-style accordion paint arrestor variants, including AF213, AF223, AF413, AF423, AF813, AF923, AF113, and AF123.', h1: 'Andreae Filters and Andrea Paint Booth Filters', priority: '0.9', changefreq: 'monthly' },
  { path: '/exhaust-filters', title: 'Paint Booth Exhaust Filters: Pads & Rolls', description: 'Compare fiberglass paint arrestor pads and rolls, Paint Pockets, and Andreae-style accordion media. Check current options and availability on each product page.', h1: 'Paint Booth Exhaust Filters: Pads & Rolls', priority: '0.9', changefreq: 'weekly' },
  { path: '/intake-filters', title: '20x20 Paint Booth Intake Filters | PFS Filters', description: '20x20 paint booth intake filters: 300 Series tacky panels, 5KR1 panels, and MERV 10 20x20x2 pleats. Confirm the opening. Unlisted sizes call 855-496-7969.', h1: 'Paint Booth Intake Filters: 300 Series Tacky', priority: '0.9', changefreq: 'weekly' },
  { path: '/ceiling-filters', title: 'Ceiling Diffusion Media for Booths | PFS', description: 'Compare paint booth ceiling diffusion media and current size variants for applicable downdraft and semi-downdraft systems. Verify the grid before ordering.', h1: 'Ceiling Diffusion Media', priority: '0.9', changefreq: 'weekly' },
  { path: '/prefilters', title: 'Paint Booth Prefilters & First-Stage Filter Guidance | PFS Filters', description: 'Learn where paint booth prefilters and first-stage media may be used, what details to verify, and when a multi-stage arrangement needs review.', h1: 'Paint Booth Prefilters & First-Stage Filter Guidance', priority: '0.7', changefreq: 'monthly' },
  { path: '/neshap-compliant-paint-booth-filters', title: 'NESHAP Paint Booth Filter Guide — Subpart 6H & Method 319 | PFS Filters', description: 'Learn how EPA Subpart 6H and Method 319 relate to paint booth exhaust filtration, product evidence, and facility responsibilities.', h1: 'NESHAP Paint Booth Filter Guide — Standard & Aerospace Systems', priority: '0.8', changefreq: 'monthly' },
  { path: '/garmat-paint-booth-filters', title: 'Garmat Paint Booth Parts: Filters | PFS', description: 'Garmat paint booth parts in this catalog are replacement intake and exhaust filters, not booth hardware. Confirm the model and the measured size.', h1: 'Garmat Paint Booth Filters and Parts', priority: '0.8', changefreq: 'monthly' },
  { path: '/accudraft-paint-booth-filters', title: 'Accudraft Paint Booth Filter Guide | PFS Filters', description: 'Review filter-stage and model guidance for Accudraft paint booths, then verify the current filter label, position, and dimensions before ordering.', h1: 'Replacement Filter Guidance for Accudraft Paint Booths', priority: '0.8', changefreq: 'monthly' },
  { path: '/gfs-paint-booth-filters', title: 'GFS Paint Booth Filter Guide | PFS Filters', description: 'Review filter-stage and model guidance for Global Finishing Solutions paint booths, then confirm the model, position, and dimensions before ordering.', h1: 'Replacement Filter Guidance for Global Finishing Solutions Booths', priority: '0.8', changefreq: 'monthly' },
  { path: '/col-met-paint-booth-filters', title: 'Col-Met / RTT Paint Booth Filter Guide | PFS Filters', description: 'Review model and filter-stage guidance for Col-Met paint booths and prep stations. Verify installed media and dimensions before ordering.', h1: 'Replacement Filter Guidance for Col-Met / RTT Paint Booths', priority: '0.8', changefreq: 'monthly' },
  { path: '/pfs-spray-booth-filters', title: 'PFS Spray Booth Replacement Filter Guide | PFS Filters', description: 'Find intake, ceiling, exhaust, and prefilter guidance for PFS Spray Booths. Send the model and serial details to PFS for fitment review.', h1: 'Replacement Filter Guidance for PFS Spray Booths', priority: '0.9', changefreq: 'monthly' },
  { path: '/california/north-bay-paint-booth-filters', title: 'North Bay Paint Booth Filters | PFS Filters Santa Rosa', description: 'Paint booth filter ordering and fitment support for Santa Rosa, Petaluma, Sonoma County, Marin County, and the North Bay from PFS Filters.', h1: 'Paint Booth Filters for the North Bay and Sonoma County', priority: '0.8', changefreq: 'monthly' },
  { path: '/california/bay-area-paint-booth-filters', title: 'Bay Area Paint Booth Filters | San Jose & Peninsula', description: 'Paint booth filter selection and ordering support for San Jose, the Peninsula, East Bay, and greater San Francisco Bay Area finishing operations.', h1: 'Paint Booth Filters for the Bay Area and San Jose', priority: '0.8', changefreq: 'monthly' },
  { path: '/california/sacramento-paint-booth-filters', title: 'Sacramento Paint Booth Filters | PFS Filters', description: 'Paint booth filter ordering and selection support for Sacramento, West Sacramento, Roseville, and Capital Region fleet and finishing operations.', h1: 'Paint Booth Filters for Sacramento and the Capital Region', priority: '0.8', changefreq: 'monthly' },
  { path: '/california/carb-paint-booth-filter-compliance', title: 'California Paint Booth Filter Guide | PFS Filters', description: 'Understand how CARB, California air districts, facility permits, and product documentation relate to paint booth filter selection and maintenance.', priority: '0.8', changefreq: 'monthly' },
  { path: '/california/napa-valley-paint-booth-filters', title: 'Napa Valley Paint Booth Filters | PFS Filters', description: 'Paint booth filter guidance for Napa Valley winery equipment, agricultural, collision, and facility refinishing operations.', h1: 'Paint Booth Filters for Napa Valley Finishing Operations', priority: '0.7', changefreq: 'monthly' },
  { path: '/california/central-valley-paint-booth-filters', title: 'Central Valley Paint Booth Filters | Fresno & PFS', description: 'Paint booth filter support for Fresno and Central Valley agricultural, trucking, construction-equipment, and industrial finishing operations.', h1: 'Paint Booth Filters for Fresno and the Central Valley', priority: '0.8', changefreq: 'monthly' },
  { path: '/california/bakersfield-paint-booth-filters', title: 'Bakersfield Paint Booth Filters | PFS Filters', description: 'Paint booth filter selection support for Bakersfield and Kern County energy-service, agricultural, fleet, truck, and collision operations.', h1: 'Paint Booth Filters for Bakersfield and Kern County', priority: '0.7', changefreq: 'monthly' },
  { path: '/california/san-diego-paint-booth-filters', title: 'San Diego Paint Booth Filters | PFS Filters', description: 'Paint booth filter guidance for San Diego aerospace, defense, marine, automotive, and industrial finishing operations.', h1: 'Paint Booth Filters for San Diego County', priority: '0.8', changefreq: 'monthly' },
  { path: '/california/los-angeles-paint-booth-filters', title: 'Los Angeles Paint Booth Filters | PFS Filters', description: 'Paint booth filter ordering and fitment support for Los Angeles County collision, fleet, fabrication, aerospace, and entertainment finishing work.', h1: 'Paint Booth Filters for Los Angeles County', priority: '0.8', changefreq: 'monthly' },
  { path: '/filter-finder', title: 'Paint Booth Filter Finder by Booth, Stage & Size | PFS Filters', description: 'Narrow paint booth filter options by booth type, brand, model, filter stage, and size. Verify the product record and actual dimensions before ordering.', h1: 'What kind of booth do you have?', priority: '0.9', changefreq: 'monthly' },
  { path: '/shop-by-size', title: '20x20 Paint Booth Filters | PFS Filters', description: '20x20 paint booth filters and 20x20 spray booth filters, with 20x25 and 24x24 options, rolls, and blankets. Unlisted sizes call 855-496-7969.', h1: '20x20 Paint Booth Filters by Size', priority: '0.8', changefreq: 'weekly' },
  { path: '/shop-by-type', title: 'Shop by Type: Pads, Rolls & Cubes | PFS Filters', description: 'Shop filters by type: pads, rolls, cubes, intake filters, and ceiling media. For the full stage guide, use the paint booth filters hub first.', h1: 'Shop Filters by Type: Pads, Rolls, and Cubes', priority: '0.8', changefreq: 'weekly' },
  { path: '/shop-by-filter-type', title: 'Shop Filters by Type | PFS Filters', description: 'Shop filters by type: fiberglass arrestors, ceiling media, tacky panels, pleated filters, and rolls. Confirm the stage and the size before you order.', h1: 'Shop by Filter Type', priority: '0.8', changefreq: 'monthly' },
  { path: '/shop-by-booth', title: 'Paint Booth Filter Guidance by Booth Brand | PFS Filters', description: 'Review model and filter-stage guidance for major spray booth brands. Confirm the booth model, filter position, product record, and actual dimensions before ordering.', h1: 'Shop by Booth Brand', priority: '0.9', changefreq: 'monthly' },
  { path: '/shop-by-booth-type', title: 'Paint Booth Filter Guidance by Airflow Type | PFS Filters', description: 'Compare typical filter positions for downdraft, crossdraft, semi-downdraft, side-downdraft, open-face, and prep-station booths, then verify the model and dimensions.', h1: 'Choose Your Airflow', priority: '0.8', changefreq: 'monthly' },
  { path: '/brands', title: 'Paint Booth Filter Brands - PFS Filters, Koch, Permatron & More', description: 'Browse paint booth filter and media brands represented in the current PFS Filters catalog. Verify the product record, filter stage, and dimensions before ordering.', h1: 'Filter Brands We Carry', priority: '0.7', changefreq: 'monthly' },
  { path: '/faq', title: 'Paint Booth Filter FAQ: Sizes, Types, Replacement & Shipping | PFS Filters', description: 'Straight answers from PFS Filters about spray booth filter types, sizing, replacement schedules, shipping, subscriptions, returns, and aerospace filtration.', h1: 'Paint Booth Filter Questions, Answered', priority: '0.9', changefreq: 'monthly' },
  { path: '/blog', title: 'Spray Booth Maintenance & Filter Guide - Expert Tips & How-To | PFS Filters', description: 'Expert advice on paint booth filters, maintenance schedules, filter selection, and troubleshooting. Learn from industry professionals with 20+ years experience.', h1: 'Spray Booth Knowledge Center', priority: '0.8', changefreq: 'monthly' },
  { path: '/why-choose-us', title: 'Why Choose PFS Filters | Premium Spray Booth Filtration Expert', description: 'Choose PFS Filters for paint booth filter catalog transparency, fitment review, qualified fulfillment guidance, and support backed by PFS Spray Booths experience.', h1: 'Why Choose PFS Filters?', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', title: 'Contact PFS Filters - Get a Custom Quote or Filter Help', description: 'Contact PFS Filters for custom filter quotes, bulk pricing, or technical support. Call 855-496-7969 or use our request form. We match any booth make/model.', h1: 'Get In Touch', priority: '0.7', changefreq: 'monthly' },
  { path: '/returns', title: 'Returns & Refunds Policy | PFS Filters', description: 'Review the PFS Filters return policy for unopened packages, the five-business-day return window, shipping-cost deductions, and the 25% restocking fee.', h1: 'Returns & Refunds Policy', priority: '0.4', changefreq: 'yearly' },
  { path: '/privacy-policy', title: 'Privacy Policy - PFS Filters', description: 'Read the PFS Filters privacy policy to understand how we collect, use, and protect your personal information.', h1: 'Privacy Policy', priority: '0.2', changefreq: 'yearly' },
  { path: '/terms-of-service', title: 'Terms of Service - PFS Filters', description: 'Read the PFS Filters terms governing website use, orders, Subscribe & Save, shipping, returns, product guidance, and customer accounts.', h1: 'Terms of Service', priority: '0.2', changefreq: 'yearly' },
  { path: '/memberships', title: 'Paint Booth Filter Memberships - Save on Every Order | PFS Filters', description: 'Join PFS Filters membership for exclusive discounts, auto-reorder scheduling, AI filter scanner, and dedicated support. Plans from $29/month. Save 6-10% on every order.', h1: 'Save More, Order Smarter', priority: '0.5', changefreq: 'monthly' },
  { path: '/filter-rotation-program', title: 'PFS Filter Rotation Program | PFS Filters', description: 'The PFS Filter Rotation Program sets a booth filter cadence from your spray load and ships media on that schedule. Request a quote to enroll a shop or fleet.', h1: 'PFS Filter Rotation Program', priority: '0.8', changefreq: 'monthly' },
  { path: '/bulk-paint-booth-filters', title: 'Bulk Paint Booth Filter Orders | PFS', description: 'Bulk paint booth filter orders for lines and multi-site shops. Case and roll prices are on the product pages. Volume pricing and payment terms are by phone.', h1: 'Bulk Paint Booth Filter Orders', priority: '0.8', changefreq: 'monthly' },
  { path: '/consumables', title: 'Consumables - Paint Booth Supplies | PFS Filters', description: 'Shop paint booth consumables from PFS Filters, including absorbent mat rolls, glass shield coatings, and booth maintenance supplies.', h1: 'Booth Consumables', priority: '0.6', changefreq: 'monthly' },
  { path: '/consumables/pfs-vitra', title: 'PFS VITRA - Glass Shield Washable Coating | PFS Filters', description: 'PFS VITRA washable glass shield coating. Protect your paint booth glass from overspray. Easy to apply, easy to wash off. Available from PFS Filters.', h1: 'PFS VITRA', priority: '0.5', changefreq: 'monthly' },
  { path: '/consumables/pfs-vanguard', title: 'PFS VANGUARD™ Complete Booth Protection Kit | PFS Filters', description: 'PFS VANGUARD™ Complete Booth Protection Kit includes premium Booth Coating and Glass Shield Coating. Protect booth surfaces and viewing glass from overspray buildup.', h1: 'PFS VANGUARD™', priority: '0.5', changefreq: 'monthly' },
  { path: '/aerospace', title: 'Aerospace Paint Booth Filters | HEPA-XFP, NESHAP 319 Bags & MRO Media | PFS Filters', description: 'Shop aerospace-grade paint booth filtration: HEPA-XFP multi-pocket bags, NESHAP 319 final-stage filters, CG100 2-pocket bags, ME/PT intake panels, SFR blankets & CPA roll media. Built for MRO and aircraft finishing.', h1: 'Aerospace Paint Booth Filters', priority: '0.8', changefreq: 'monthly' },
  { path: '/industries/aerospace-paint-booth-filters', title: 'Aerospace Paint Booth Filters & MRO Filtration | PFS Filters', description: 'Premium aerospace paint booth filtration solutions. Shop ceiling diffusion media and request custom multi-stage exhaust systems for MRO and aircraft finishing.', h1: 'Aerospace & Aircraft Paint Booth Filtration', priority: '0.9', changefreq: 'monthly' },
  { path: '/industries/automotive-paint-booth-filters', title: 'Automotive Paint Booth Filters & Spray Booth Filters | PFS', description: 'Automotive paint booth filters and spray booth filters for auto body shops. Stocked tacky panels, ceiling blankets, and exhaust pads. Confirm the stage.', h1: 'Automotive Paint Booth Filters & Spray Booth Filters', priority: '0.9', changefreq: 'monthly' },
  { path: '/filter-scanner', title: 'Photo-Assisted Paint Booth Filter Review | PFS Filters', description: 'Use a filter photo to narrow catalog candidates, then verify the booth position, label, and actual dimensions before ordering.', h1: 'Filter Scanner', priority: '0.5', changefreq: 'monthly' },
  { path: '/filter-part-numbers', title: 'Filter Part Number Cross Reference | PFS Filters', description: 'Cross-reference SKUs and manufacturer part numbers that appear in the current PFS catalog.', h1: 'Filter Part Number Cross Reference', priority: '0.7', changefreq: 'weekly', lastmod: '2026-10-29' },
];

const automotiveFilterFaqs = industryPages(products).find((page) => page.path === '/industries/automotive-paint-booth-filters').faqs;

const categoryRoutes = categories.map((category) => ({
  path: `/category/${category.slug}`,
  title: `${category.title} - Paint Booth Filters | PFS Filters`,
  description: category.description,
  h1: category.slug === 'roll-media' ? 'Exhaust Filter Rolls' : category.slug === 'ceiling-blankets' ? 'Ceiling Diffusion Media' : category.slug === 'fiberglass-arrestors' ? 'Paint Arrestor Pads and Paint Arrestors' : category.slug === 'tacky-panels' ? '300 Series Tacky Intake Filters' : category.title,
  priority: '0.9',
  changefreq: 'weekly',
}));

const brandRoutes = brandSlugs.map((slug) => ({
  path: `/shop-by-booth/${slug}`,
  title: `${slug === 'global-finishing-solutions' ? 'GFS' : titleCase(slug)} Paint Booth Filter Guide | PFS Filters`,
  description: `Review filter positions and replacement guidance for ${titleCase(slug)} spray booths. Confirm the installed model, stage, and dimensions before ordering.`,
  h1: `${slug === 'global-finishing-solutions' ? 'Global Finishing Solutions' : titleCase(slug)} Paint Booth Filters`,
  priority: '0.7',
  changefreq: 'monthly',
}));

for (const route of brandRoutes) {
  const guide = getBoothGuide(route.path.slice('/shop-by-booth/'.length));
  if (!guide) continue;
  route.schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Shop by Booth', item: `${origin}/shop-by-booth` },
          { '@type': 'ListItem', position: 3, name: guide.name, item: absoluteUrl(route.path) },
        ],
      },
    ],
  };
}

const blogRoutes = blogPosts.map((post) => ({
  path: `/blog/${post.slug}`,
  title: `${post.title} | PFS Filters`,
  description: post.excerpt,
  h1: post.title,
  priority: '0.7',
  changefreq: 'yearly',
  lastmod: post.date,
  ogType: 'article',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: { '@type': 'Organization', name: 'PFS Filters' },
    publisher: { '@type': 'Organization', name: 'PFS Filters', logo: { '@type': 'ImageObject', url: `${origin}/images/brands/pfs-logo-wide.png` } },
  },
}));

const productRoutes = products.map((product) => {
  const kochDetails = kochProductDetails[product.handle];
  const isParkerCase = product.handle === 'parker-loadtech-merv14-20x20x4-single-header-case-3';
  const isAfcCase = product.handle === 'afc-2-pocket-blue-poly-exhaust-cube-20x20x15-no-header-case-6';
  const imagePath = shopProductCardImage(product, 800) || defaultProductImage;
  const image = imagePath.startsWith('/') ? absoluteUrl(imagePath) : imagePath;
  const offerVariant = lowestPriceVariant(product);
  const price = offerVariant?.price?.amount ?? product.priceRange?.minVariantPrice?.amount;
  const currency = offerVariant?.price?.currencyCode || product.priceRange?.minVariantPrice?.currencyCode || 'USD';
  const availability = (isParkerCase || isAfcCase)
    ? 'https://schema.org/BackOrder'
    : product.variants?.edges?.some((edge) => edge.node.availableForSale)
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock';
  const pathname = `/product/${product.handle}`;
  const sku = schemaSkuFromVariant(offerVariant, product.handle);
  const schemaExtras = productSchemaExtras(product, kochDetails);
  const brandName = product.vendor || 'PFS Filters';
  const imageNode = product.images?.edges?.[0]?.node;
  return {
    path: pathname,
    title: kochDetails?.seoTitle || (product.handle === 'swiss-flow-downdraft-ceiling-diffusion-media-600g-ultra-premium'
      ? 'Swiss Flow 600G Ceiling Media | PFS Filters'
      : `${product.title} | PFS Filters`),
    description: kochDetails?.seoDescription || truncate(product.description || `Shop ${product.title} from PFS Filters.`),
    h1: product.title,
    priority: '0.9',
    changefreq: 'weekly',
    ogType: 'product',
    image,
    imageWidth: kochDetails ? 960 : undefined,
    imageHeight: kochDetails ? 960 : undefined,
    imageAlt: imageNode?.altText || product.title,
    price,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      description: listingDescription(product),
      image: [image],
      url: absoluteUrl(pathname),
      sku,
      ...(schemaExtras.mpn ? { mpn: schemaExtras.mpn } : {}),
      ...(schemaExtras.category ? { category: schemaExtras.category } : {}),
      ...(schemaExtras.additionalProperty ? { additionalProperty: schemaExtras.additionalProperty } : {}),
      brand: { '@type': 'Brand', name: brandName },
      offers: productOffer({
        price,
        currency,
        availability,
        url: absoluteUrl(pathname),
        description: listingDescription(product),
        includeShipping: !isFreightProduct(product),
      }),
    },
    noindex: isMembershipHandle(product.handle),
    lastmod: catalogLastmod,
    seoTitle: product.seo?.title || '',
    seoDescription: product.seo?.description || '',
  };
});

const rotationRoute = staticRoutes.find((route) => route.path === '/filter-rotation-program');
if (rotationRoute) {
  rotationRoute.schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: filterRotationFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@type': 'HowTo',
        name: 'How the PFS Filter Rotation Program works',
        step: filterRotationSteps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.text,
        })),
      },
    ],
  };
}

const faqRoute = staticRoutes.find((route) => route.path === '/faq');
faqRoute.schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

const sprayBoothRoute = staticRoutes.find((route) => route.path === '/spray-booth-filters');
if (sprayBoothRoute) {
  sprayBoothRoute.schema = { '@context': 'https://schema.org', '@graph': [faqSchema(sprayBoothFaqs)] };
}
const georgiaRoute = staticRoutes.find((route) => route.path === '/georgia/spray-booth-filters');
if (georgiaRoute) {
  georgiaRoute.schema = { '@context': 'https://schema.org', '@graph': [faqSchema(georgiaFaqs)] };
}

const paintBoothFiltersRoute = staticRoutes.find((route) => route.path === '/paint-booth-filters');
if (paintBoothFiltersRoute) {
  paintBoothFiltersRoute.schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Paint Booth Filters',
        description: paintBoothFiltersRoute.description,
        url: absoluteUrl('/paint-booth-filters'),
      },
      {
        '@type': 'ItemList',
        name: 'Paint booth filter categories',
        itemListElement: [
          ['Intake filters', '/intake-filters'],
          ['Ceiling filters', '/ceiling-filters'],
          ['Exhaust filters', '/exhaust-filters'],
          ['Fiberglass arrestor pads', '/category/fiberglass-arrestors'],
          ['Tacky intake panels', '/category/tacky-panels'],
          ['Ceiling diffusion media', '/category/ceiling-blankets'],
          ['Exhaust filter rolls', '/category/roll-media'],
          ['Filters by type', '/shop-by-filter-type'],
          ['Filters by size', '/shop-by-size'],
          ['Filters by booth brand', '/shop-by-booth'],
        ].map(([name, href], index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name,
          url: absoluteUrl(href),
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: paintBoothFilterFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };
}

const automotiveRoute = staticRoutes.find((route) => route.path === '/industries/automotive-paint-booth-filters');
if (automotiveRoute) {
  automotiveRoute.schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: 'PFS Filters',
        url: `${origin}/`,
        publisher: { '@id': `${origin}/#store` },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${origin}/industries/automotive-paint-booth-filters#webpage`,
        name: 'Automotive Paint Booth Filters & Spray Booth Filters',
        description: automotiveRoute.description,
        url: absoluteUrl(automotiveRoute.path),
        isPartOf: { '@id': `${origin}/#website` },
        provider: { '@id': `${origin}/#store` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Paint Booth Filters', item: `${origin}/paint-booth-filters` },
          { '@type': 'ListItem', position: 3, name: 'Automotive Paint Booth Filters', item: absoluteUrl(automotiveRoute.path) },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: automotiveFilterFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      itemListNode(origin),
    ],
  };
}

const aerospaceIndustryRoute = staticRoutes.find((route) => route.path === '/industries/aerospace-paint-booth-filters');
if (aerospaceIndustryRoute) {
  aerospaceIndustryRoute.schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: 'PFS Filters',
        url: `${origin}/`,
        publisher: { '@id': `${origin}/#store` },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${origin}/industries/aerospace-paint-booth-filters#webpage`,
        name: 'Aerospace Paint Booth Filters & Multi-Stage Filtration',
        description: aerospaceIndustryRoute.description,
        url: absoluteUrl(aerospaceIndustryRoute.path),
        isPartOf: { '@id': `${origin}/#website` },
        provider: { '@id': `${origin}/#store` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Paint Booth Filters', item: `${origin}/paint-booth-filters` },
          { '@type': 'ListItem', position: 3, name: 'Aerospace Paint Booth Filtration', item: absoluteUrl(aerospaceIndustryRoute.path) },
        ],
      },
    ],
  };
}

const andreaeRoute = staticRoutes.find((route) => route.path === '/andreae-paint-booth-filters');
if (andreaeRoute) {
  andreaeRoute.schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Paint Booth Filters', item: `${origin}/paint-booth-filters` },
      { '@type': 'ListItem', position: 3, name: 'Andreae Paint Booth Filters', item: absoluteUrl('/andreae-paint-booth-filters') },
    ],
  };
}

const exhaustRoute = staticRoutes.find((route) => route.path === '/exhaust-filters');
if (exhaustRoute) {
  exhaustRoute.schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Paint Booth Filters', item: `${origin}/paint-booth-filters` },
      { '@type': 'ListItem', position: 3, name: 'Paint Booth Exhaust Filters', item: absoluteUrl('/exhaust-filters') },
    ],
  };
}

const intakeRoute = staticRoutes.find((route) => route.path === '/intake-filters');
if (intakeRoute) {
  intakeRoute.schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Paint Booth Filters', item: `${origin}/paint-booth-filters` },
          { '@type': 'ListItem', position: 3, name: 'Paint Booth Intake Filters', item: absoluteUrl('/intake-filters') },
        ],
      },
      faqSchema(intake20x20Faqs()),
    ],
  };
}

const ceilingRoute = staticRoutes.find((route) => route.path === '/ceiling-filters');
if (ceilingRoute) {
  ceilingRoute.schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Paint Booth Filters', item: `${origin}/paint-booth-filters` },
      { '@type': 'ListItem', position: 3, name: 'Paint Booth Ceiling Filters', item: absoluteUrl('/ceiling-filters') },
    ],
  };
}

const prefiltersRoute = staticRoutes.find((route) => route.path === '/prefilters');
if (prefiltersRoute) {
  prefiltersRoute.schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Paint Booth Filters', item: `${origin}/paint-booth-filters` },
      { '@type': 'ListItem', position: 3, name: 'Paint Booth Prefilters', item: absoluteUrl('/prefilters') },
    ],
  };
}

const neshapRoute = staticRoutes.find((route) => route.path === '/neshap-compliant-paint-booth-filters');
if (neshapRoute) {
  neshapRoute.schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Paint Booth Filters', item: `${origin}/paint-booth-filters` },
      { '@type': 'ListItem', position: 3, name: 'NESHAP Compliant Paint Booth Filters', item: absoluteUrl('/neshap-compliant-paint-booth-filters') },
    ],
  };
}

const garmatRoute = staticRoutes.find((route) => route.path === '/garmat-paint-booth-filters');
if (garmatRoute) {
  garmatRoute.schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Shop by Booth', item: `${origin}/shop-by-booth` },
      { '@type': 'ListItem', position: 3, name: 'Garmat Paint Booth Filters', item: absoluteUrl('/garmat-paint-booth-filters') },
    ],
  };
}

function faqSchema(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

const guideContent = new Map();
function rememberGuide(path, sections, faqs) {
  guideContent.set(path, { sections, faqs });
}

const crossrefRoutes = CROSSREF_PAGES.map((page) => {
  const sections = crossRefSections(page, products);
  const faqs = crossRefFaqs(page);
  rememberGuide(page.path, sections, faqs);
  return {
    path: page.path,
    title: `${page.h1} | PFS Filters`.slice(0, 60),
    description: `Recorded ${page.h1.replace(/ Filter Cross Reference$/, '')} filter rows from the PFS booth directory, with catalog prices only where a variant title shares a size string. Measure before ordering.`,
    h1: page.h1,
    priority: '0.7',
    changefreq: 'monthly',
    schema: { '@context': 'https://schema.org', '@graph': [faqSchema(faqs)] },
    guideKey: page.path,
  };
});

const extraGuideRoutes = [
  { path: '/guides/filter-size-chart', h1: 'Paint Booth Filter Size Chart', sections: sizeChartSections(products), faqs: sizeChartFaqs(), description: 'Paint booth filter size chart from the published PFS booth directory. Each row is a recorded size, not confirmed fitment. Measure the opening before you order.' },
  { path: '/guides/andreae-af-numbers', h1: 'Andreae AF Number Guide', sections: andreaeSections(products), faqs: andreaeFaqs(products), description: 'Andreae AF numbers that appear on the PFS accordion filter variants, with the catalog price of each variant. Codes that are not in the snapshot are omitted.' },
  { path: '/guides/how-to-measure-paint-booth-filters', h1: 'How to Measure a Paint Booth Filter', sections: measureSections(), faqs: measureFaqs(), description: 'How to measure a paint booth filter opening and compare it with the variant title. Nominal directory sizes are not a substitute for the measured opening.' },
  { path: '/guides/andreae-vs-fiberglass-vs-paint-pockets', h1: 'Andreae, Fiberglass, and Paint Pockets', sections: comparisonSections(products), faqs: comparisonFaqs(), description: 'Andreae accordion filters, fiberglass arrestors, and Paint Pockets compared using only variant titles and prices in the PFS catalog. No invented test numbers.' },
  { path: '/guides/shipping-and-freight', h1: 'Shipping and Freight for Paint Booth Filters', sections: shippingSections(products), faqs: shippingFaqs(), description: 'Shipping and freight for PFS Filters: checkout calculates the charge, roll media is typically LTL, and stocked orders process in 1–2 business days. No same-day claim.' },
  { path: '/guides/afc-booth-filters', h1: 'AFC Booth Filters Cross Reference', title: 'AFC Booth Filters Cross Reference | PFS', sections: afcCrossRefSections(products), faqs: afcCrossRefFaqs(), description: 'AFC booth filters in the PFS catalog: the 20x20x15 blue polyester cube, number C2PPEB202015-6. Other 20x20 media is listed by size only. Call if unsure.' },
  { path: '/guides/paint-booth-filter-size', h1: 'How to Determine the Right Paint Booth Filter Size', title: 'Determine the Paint Booth Filter Size | PFS', sections: sizeChoiceSections(), faqs: sizeChoiceFaqs(), steps: sizeChoiceSteps(), description: 'How to determine the size filter for a paint booth: name the stage, measure the opening, and match a catalog variant. A nominal size is not a substitute.' },
  { path: '/guides/paint-booth-filter-changeout', h1: 'Paint Booth Filter Changeout Guide', title: 'Paint Booth Filter Changeout Guide | PFS', sections: changeoutSections(), faqs: changeoutFaqs(), steps: changeoutSteps(), description: 'Paint booth filter changeout: when to change intake, ceiling, and exhaust media, using pressure readings and the installed label. No universal interval.' },
  { path: SHOP_TYPE_PATH, h1: 'Paint Booth Filters by Shop Type: Auto Body vs. Industrial', title: 'Paint Booth Filters by Shop Type | PFS', sections: shopTypeSections(products), faqs: shopTypeFaqs(), article: true, description: 'Paint booth filters by shop type for auto body, truck and fleet, industrial, woodworking, and aerospace. Match stage and opening. No universal kit.' },
];
for (const page of extraGuideRoutes) rememberGuide(page.path, page.sections, page.faqs);

const GUIDE_AUTHOR = { '@type': 'Organization', name: 'Platinum Finishing Systems', url: 'https://www.pfsfilters.com/' };
const GUIDE_UPDATED = '2026-11-19';

const builtGuideRoutes = extraGuideRoutes.map((page) => ({
  path: page.path,
  title: page.title || `${page.h1} | PFS Filters`.slice(0, 60),
  description: page.description,
  h1: page.h1,
  priority: '0.7',
  changefreq: 'monthly',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      faqSchema(page.faqs),
      ...(page.article ? [{
        '@type': 'Article',
        headline: page.h1,
        dateModified: SHOP_TYPE_UPDATED,
        datePublished: SHOP_TYPE_UPDATED,
        author: GUIDE_AUTHOR,
        mainEntityOfPage: absoluteUrl(page.path),
      }, itemListNode(origin)] : []),
      ...(page.steps ? [{
        '@type': 'HowTo',
        name: page.h1,
        dateModified: GUIDE_UPDATED,
        author: GUIDE_AUTHOR,
        step: page.steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.name,
          text: step.text,
        })),
      }] : []),
    ],
  },
  guideKey: page.path,
}));

const supplierFaqsForRoute = supplierFaqs();
const supplierRoute = {
  path: '/best-paint-booth-filter-suppliers',
  title: 'Choose a Paint Booth Filter Supplier | PFS',
  description: 'How to choose a paint booth filter supplier in the US: catalog media, a booth-brand directory, shipping from Santa Rosa, and quotes by phone. Not a ranking.',
  h1: 'How to Choose a Paint Booth Filter Supplier',
  priority: '0.8',
  changefreq: 'monthly',
  schema: { '@context': 'https://schema.org', '@graph': [faqSchema(supplierFaqsForRoute)] },
  guideKey: '/best-paint-booth-filter-suppliers',
};
rememberGuide(supplierRoute.path, supplierSections(), supplierFaqsForRoute);

const industryContent = new Map();
for (const page of industryPages(products)) industryContent.set(page.path, page);
const industryRouteList = [...industryContent.values()]
  .filter((page) => page.path !== '/industries/automotive-paint-booth-filters')
  .map((page) => ({
    path: page.path,
    title: page.title,
    description: page.description,
    h1: page.h1,
    priority: '0.8',
    changefreq: 'monthly',
    schema: page.path === '/industries/industrial-paint-booth-filters'
      ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: page.h1,
            description: page.description,
            url: absoluteUrl(page.path),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Paint Booth Filters', item: `${origin}/paint-booth-filters` },
              { '@type': 'ListItem', position: 3, name: page.h1, item: absoluteUrl(page.path) },
            ],
          },
          faqSchema(page.faqs),
          itemListNode(origin),
        ],
      }
      : { '@context': 'https://schema.org', '@graph': [faqSchema(page.faqs)] },
  }));

const routes = [...staticRoutes, ...categoryRoutes, ...brandRoutes, ...blogRoutes, ...productRoutes, ...crossrefRoutes, ...builtGuideRoutes, supplierRoute, ...airflowPages().map((page) => ({
  path: page.path,
  title: page.title,
  description: page.description,
  h1: page.h1,
  priority: '0.8',
  changefreq: 'monthly',
  schema: { '@context': 'https://schema.org', '@graph': [faqSchema(page.faqs)] },
})), ...industryRouteList];

const gitLastmodCache = new Map();

function gitLastmod(files) {
  const key = files.join('\0');
  if (gitLastmodCache.has(key)) return gitLastmodCache.get(key);
  const store = (date) => {
    gitLastmodCache.set(key, date);
    return date;
  };
  const existing = files.filter((file) => fs.existsSync(path.join(root, file)));
  if (existing.length) {
    try {
      const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...existing], { cwd: root, encoding: 'utf8' }).trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(date)) return store(date);
    } catch {
      /* A shallow build clone may not contain the file's history. */
    }
  }
  try {
    const head = execFileSync('git', ['log', '-1', '--format=%cs'], { cwd: root, encoding: 'utf8' }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(head)) return store(head);
  } catch {
    /* ignore */
  }
  const stamped = existing
    .map((file) => fs.statSync(path.join(root, file)).mtime.toISOString().slice(0, 10))
    .sort();
  return store(stamped.at(-1) || '');
}

function lastmodSources(route) {
  const pathname = route.path;
  if (pathname.startsWith('/product/')) return ['client/src/data/shopifyProductSnapshot.json'];
  if (pathname.startsWith('/blog')) return ['client/src/lib/blogData.ts'];
  if (pathname.startsWith('/shop-by-booth')) return ['shared/boothFilterGuides.mjs', 'client/src/data/boothBrands.ts'];
  if (pathname.startsWith('/category/')) return ['client/src/data/categoryGuides.ts', 'client/src/pages/CategoryPage.tsx', 'client/src/data/shopifyProductSnapshot.json'];
  if (pathname.startsWith('/california/')) return ['client/src/data/isaacLandingPages.ts', 'client/src/pages/CaliforniaPaintBoothFilters.tsx', 'client/src/pages/CaliforniaCarbCompliance.tsx'];
  if (pathname.startsWith('/industries/')) return ['client/src/pages/AerospaceHub.tsx', 'client/src/pages/AutomotivePaintBoothFilters.tsx'];
  const pages = {
    '/': ['client/src/pages/Home.tsx', 'client/index.html'],
    '/faq': ['client/src/data/faqData.json', 'client/src/pages/FAQPage.tsx'],
    '/paint-booth-filters': ['client/src/data/hubArticles.ts', 'client/src/pages/PaintBoothFilters.tsx'],
    '/spray-booth-filters': ['shared/guideCopy.mjs', 'client/src/pages/SprayBoothFilters.tsx'],
    '/georgia/spray-booth-filters': ['shared/guideCopy.mjs', 'client/src/pages/GeorgiaSprayBoothFilters.tsx'],
    '/exhaust-filters': ['client/src/data/hubArticles.ts', 'client/src/pages/ExhaustFilters.tsx'],
    '/intake-filters': ['client/src/data/hubArticles.ts', 'client/src/pages/IntakeFilters.tsx'],
    '/ceiling-filters': ['client/src/data/hubArticles.ts', 'client/src/pages/CeilingFilters.tsx'],
    '/andreae-paint-booth-filters': ['client/src/data/hubArticles.ts', 'client/src/pages/AndreaePaintBoothFilters.tsx'],
    '/neshap-compliant-paint-booth-filters': ['client/src/data/hubArticles.ts', 'client/src/pages/NeshapCompliantPaintBoothFilters.tsx'],
    '/prefilters': ['client/src/pages/Prefilters.tsx'],
    '/garmat-paint-booth-filters': ['client/src/data/boothBrands.ts', 'client/src/pages/GarmatPaintBoothFilters.tsx'],
    '/accudraft-paint-booth-filters': ['client/src/data/isaacLandingPages.ts', 'client/src/pages/OemPaintBoothFilters.tsx'],
    '/gfs-paint-booth-filters': ['client/src/data/isaacLandingPages.ts', 'client/src/pages/OemPaintBoothFilters.tsx'],
    '/col-met-paint-booth-filters': ['client/src/data/isaacLandingPages.ts', 'client/src/pages/OemPaintBoothFilters.tsx'],
    '/pfs-spray-booth-filters': ['client/src/data/isaacLandingPages.ts', 'client/src/pages/OemPaintBoothFilters.tsx'],
    '/filter-rotation-program': ['client/src/pages/FilterRotationProgram.tsx', 'shared/seoText.mjs'],
    '/filter-part-numbers': ['client/src/pages/FilterPartNumbers.tsx', 'client/src/data/shopifyProductSnapshot.json'],
    '/contact': ['client/src/pages/Contact.tsx', 'client/src/components/ContactForm.tsx'],
    '/returns': ['client/src/pages/Returns.tsx'],
    '/privacy-policy': ['client/src/pages/PrivacyPolicy.tsx'],
    '/terms-of-service': ['client/src/pages/TermsOfService.tsx'],
    '/why-choose-us': ['client/src/pages/WhyChooseUs.tsx'],
    '/memberships': ['client/src/pages/Memberships.tsx'],
    '/shop': ['client/src/pages/Shop.tsx', 'client/src/data/shopifyProductSnapshot.json'],
    '/filter-finder': ['client/src/pages/FilterFinder.tsx'],
    '/filter-scanner': ['client/src/pages/FilterScanner.tsx'],
    '/shop-by-size': ['client/src/pages/ShopBySize.tsx'],
    '/shop-by-filter-type': ['client/src/pages/ShopByFilterType.tsx'],
    '/shop-by-type': ['client/src/pages/ShopByType.tsx'],
    '/brands': ['client/src/pages/Brands.tsx'],
    '/consumables': ['client/src/pages/Consumables.tsx'],
    '/consumables/pfs-vitra': ['client/src/pages/PfsVitra.tsx'],
    '/consumables/pfs-vanguard': ['client/src/pages/PfsVanguard.tsx'],
    '/aerospace': ['client/src/pages/Aerospace.tsx'],
  };
  return pages[pathname] || ['scripts/generate-seo-assets.mjs'];
}

for (const route of routes) {
  const brandName = route.path.startsWith('/shop-by-booth/')
    ? String(route.h1 || '').replace(/ Paint Booth Filters$/, '')
    : undefined;
  const seo = resolveRouteSeo(route.path, {
    title: route.title,
    description: route.description,
    noindex: route.noindex,
    brandName,
    productTitle: route.path.startsWith('/product/') ? route.h1 : undefined,
    seoTitle: route.seoTitle,
    seoDescription: route.seoDescription,
  });
  route.title = seo.title;
  route.description = seo.description;
  route.noindex = Boolean(route.noindex || seo.noindex);
  route.canonicalPath = seo.canonical;
  route.shopifySeo = Boolean(seo.shopifySeo);
  const committed = gitLastmod(lastmodSources(route));
  if (committed && (!route.lastmod || committed > route.lastmod)) route.lastmod = committed;
  if (!route.lastmod) route.lastmod = committed;
}

const seoErrors = [];
const seenTitles = new Map();
for (const route of routes) {
  seoErrors.push(...assertSeoRecord(route));
  if (seenTitles.has(route.title)) seoErrors.push(`Duplicate title "${route.title}" on ${seenTitles.get(route.title)} and ${route.path}`);
  else seenTitles.set(route.title, route.path);
  if (!route.noindex && (route.canonicalPath || route.path) === route.path && !/^\d{4}-\d{2}-\d{2}$/.test(route.lastmod || '')) {
    seoErrors.push(`${route.path} is missing a real sitemap lastmod`);
  }
  if (route.path.startsWith('/product/')) {
    const offer = route.schema?.offers;
    const price = Number(offer?.price);
    if (!offer || !Number.isFinite(price) || offer.price === '') {
      seoErrors.push(`${route.path} Product is missing offers.price`);
    }
    if (offer?.priceCurrency !== 'USD') seoErrors.push(`${route.path} Product offer priceCurrency must be USD`);
    if (!offer?.availability || !offer?.url || !/^\d{4}-\d{2}-\d{2}$/.test(offer?.priceValidUntil || '')) {
      seoErrors.push(`${route.path} Product offer is missing availability, url, or priceValidUntil`);
    }
    if (offer?.priceValidUntil && offer.priceValidUntil < today) {
      seoErrors.push(`${route.path} Product offer priceValidUntil is in the past`);
    }
    const returnFees = offer?.hasMerchantReturnPolicy?.returnFees;
    const allowedReturnFees = [
      'https://schema.org/FreeReturn',
      'https://schema.org/ReturnFeesCustomerResponsibility',
      'https://schema.org/ReturnShippingFees',
    ];
    if (offer?.hasMerchantReturnPolicy?.returnMethod !== 'https://schema.org/ReturnByMail' || !allowedReturnFees.includes(returnFees)) {
      seoErrors.push(`${route.path} Product offer has an invalid returnMethod or returnFees value`);
    }
    if (!offer?.description) seoErrors.push(`${route.path} Product offer is missing a description`);
    const productRecord = products.find((product) => product.handle === route.path.slice('/product/'.length));
    const rate = offer?.shippingDetails?.shippingRate;
    if (isFreightProduct(productRecord)) {
      if (offer?.shippingDetails) seoErrors.push(`${route.path} Freight product must not invent a parcel shipping rate`);
    } else if (offer?.shippingDetails?.shippingDestination?.addressCountry !== 'US' || rate?.currency !== 'USD' || rate?.value == null || rate.value === '') {
      seoErrors.push(`${route.path} Product offer is missing US shippingDetails`);
    } else if (!offer?.shippingDetails?.deliveryTime?.handlingTime || !offer?.shippingDetails?.deliveryTime?.transitTime) {
      seoErrors.push(`${route.path} Product offer shippingDetails is missing handling or transit time`);
    }
    if (!route.schema?.sku) seoErrors.push(`${route.path} Product is missing sku`);
    const handle = route.path.slice('/product/'.length);
    const extras = productSchemaExtras(
      products.find((product) => product.handle === handle),
      kochProductDetails[handle],
    );
    if (extras.mpn && route.schema?.mpn !== extras.mpn) seoErrors.push(`${route.path} Product mpn does not match an existing SKU or vendor part`);
    if (!extras.mpn && route.schema?.mpn) seoErrors.push(`${route.path} Product mpn was set without a SKU or vendor part`);
    if (route.schema?.gtin || route.schema?.gtin13 || route.schema?.aggregateRating || route.schema?.review) {
      seoErrors.push(`${route.path} Product schema invents a GTIN, rating, or review`);
    }
    if (!route.schema?.brand?.name) seoErrors.push(`${route.path} Product is missing brand`);
    const image = Array.isArray(route.schema?.image) ? route.schema.image[0] : route.schema?.image;
    if (!image || !String(image).startsWith('https://')) seoErrors.push(`${route.path} Product is missing an absolute image`);
  }
}
if (seoErrors.length > 0) {
  throw new Error(`SEO metadata check failed:\n${seoErrors.join('\n')}`);
}
console.log(`SEO metadata ok for ${routes.length} routes. HTML revalidate window: ${REVALIDATE_SECONDS}s.`);

function schemaNodes(schema) {
  if (!schema) return [];
  if (Array.isArray(schema['@graph'])) {
    return schema['@graph'].map((node) => {
      const copy = { ...node };
      delete copy['@context'];
      return copy;
    });
  }
  const copy = { ...schema };
  delete copy['@context'];
  return [copy];
}

function collectionNodes(route) {
  if (route.noindex) return [];
  const path = route.path;
  let items = [];
  if (path.startsWith('/category/')) {
    const slug = path.slice('/category/'.length);
    const listedHandles = shopifyCollections[slug]?.handles;
    if (listedHandles?.length) {
      items = listedHandles
        .map((handle) => products.find((product) => product.handle === handle))
        .filter(Boolean)
        .map((product) => ({ name: product.title, url: absoluteUrl(`/product/${product.handle}`) }));
    } else {
    const terms = {
      'fiberglass-arrestors': ['fiberglass'],
      'tacky-panels': ['tacky', '5kr1'],
      'ceiling-blankets': ['ceiling', 'diffusion', 'swiss flow'],
      'roll-media': ['roll'],
      'merv-filters': ['merv'],
      'polyester-media': ['polyester', 'spraystop', 'afc'],
      'pre-filters': ['pre-filter', 'prefilter'],
      'powder-booth-filters': ['pulse-jet cartridge'],
      'activated-carbon-media': ['activated carbon voc media'],
      'paint-arrest-systems': ['paint arrest system kit'],
      'pfs-oem-replacement-kits': ['pfs oem replacement kit'],
    }[slug] || [slug.replace(/-/g, ' ')];
    items = products
      .filter((product) => {
        const haystack = `${product.title} ${(product.tags || []).join(' ')} ${product.productType || ''}`.toLowerCase();
        return terms.some((term) => haystack.includes(term));
      })
      .slice(0, 24)
      .map((product) => ({ name: product.title, url: absoluteUrl(`/product/${product.handle}`) }));
    }
  } else if (path === '/shop-by-booth') {
    items = routes
      .filter((candidate) => candidate.path.startsWith('/shop-by-booth/') && !candidate.noindex)
      .map((candidate) => ({ name: candidate.h1 || candidate.title, url: absoluteUrl(candidate.canonicalPath || candidate.path) }));
  } else if (path.startsWith('/shop-by-booth/') || path.startsWith('/california/')) {
    items = [
      ['Exhaust filters', '/exhaust-filters'],
      ['Intake filters', '/intake-filters'],
      ['Ceiling filters', '/ceiling-filters'],
      ['Shop paint booth filters', '/shop'],
    ].map(([name, url]) => ({ name, url: absoluteUrl(url) }));
  } else {
    return [];
  }
  if (items.length === 0) return [];
  return [
    {
      '@type': 'CollectionPage',
      name: route.h1 || route.title,
      description: route.description,
      url: absoluteUrl(route.canonicalPath || route.path),
    },
    {
      '@type': 'ItemList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: item.url,
      })),
    },
  ];
}

function listedProductNode(product) {
  const offerVariant = lowestPriceVariant(product);
  const price = offerVariant?.price?.amount ?? product.priceRange?.minVariantPrice?.amount;
  const currency = offerVariant?.price?.currencyCode || product.priceRange?.minVariantPrice?.currencyCode || 'USD';
  const url = absoluteUrl(`/product/${product.handle}`);
  const imagePath = shopProductCardImage(product, 800) || defaultProductImage;
  const image = String(imagePath).startsWith('/') ? absoluteUrl(imagePath) : imagePath;
  const isSpecialOrder = product.handle === 'parker-loadtech-merv14-20x20x4-single-header-case-3'
    || product.handle === 'afc-2-pocket-blue-poly-exhaust-cube-20x20x15-no-header-case-6';
  const availability = isSpecialOrder
    ? 'https://schema.org/BackOrder'
    : product.variants?.edges?.some((edge) => edge.node.availableForSale)
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock';
  const extras = productSchemaExtras(product, kochProductDetails[product.handle]);
  const sku = schemaSkuFromVariant(offerVariant, product.handle);
  const description = listingDescription(product);
  const normalizedPrice = normalizeOfferPrice(price);
  if (!normalizedPrice) return null;
  const node = {
    '@type': 'Product',
    name: product.title,
    description,
    url,
    image,
    brand: { '@type': 'Brand', name: product.vendor || 'PFS Filters' },
    offers: productOffer({
      price: normalizedPrice,
      currency,
      availability,
      url,
      description,
      includeShipping: !isFreightProduct(product),
    }),
  };
  if (sku) node.sku = sku;
  if (extras.mpn) node.mpn = extras.mpn;
  if (extras.category) node.category = extras.category;
  if (extras.additionalProperty) node.additionalProperty = extras.additionalProperty;
  return node;
}

function guideProducts(pathname) {
  const sellable = (product) => {
    const title = product.title.toLowerCase();
    const type = (product.productType || '').toLowerCase();
    if (title.includes('membership')) return false;
    if (type === 'accessories' || type === 'consumables') return false;
    return true;
  };
  if (pathname === '/exhaust-filters') {
    return products.filter((product) => sellable(product) && (
      (product.tags || []).some((tag) => tag.toLowerCase() === 'exhaust-filters')
      || /fiberglass|paint arrestor|paint pockets|accordion/i.test(product.title)
    ));
  }
  if (pathname === '/intake-filters') {
    return products.filter((product) => {
      if (!sellable(product) || /fiberglass|paint arrestor|paint pockets|accordion/i.test(product.title)) return false;
      const tags = (product.tags || []).map((tag) => tag.toLowerCase());
      const type = (product.productType || '').toLowerCase();
      return tags.includes('intake-filters') || type === 'intake filter' || /tacky|ceiling|diffusion|intake|pleated|pocket bag|\bpocket\b/i.test(product.title);
    });
  }
  if (pathname === '/ceiling-filters') {
    return products.filter((product) => {
      if (!sellable(product)) return false;
      const tags = (product.tags || []).map((tag) => tag.toLowerCase());
      return tags.some((tag) => /ceiling|diffusion|blanket/.test(tag)) || /ceiling|downdraft|diffusion/i.test(product.title);
    });
  }
  return [];
}

function guideOfferList(route) {
  const names = {
    '/exhaust-filters': 'Paint booth exhaust filters',
    '/intake-filters': 'Paint booth intake filters',
    '/ceiling-filters': 'Paint booth ceiling filters',
  };
  if (!names[route.path]) return null;
  const listed = guideProducts(route.path).filter((product) => {
    const amount = lowestPriceVariant(product)?.price?.amount ?? product.priceRange?.minVariantPrice?.amount;
    return Number.isFinite(Number(amount));
  });
  if (!listed.length) return null;
  return {
    '@type': 'ItemList',
    name: names[route.path],
    itemListElement: listed.map((product) => listedProductNode(product)).filter(Boolean).map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item,
    })),
  };
}

function stampGuideDateModified(route, nodes) {
  if (!route.lastmod || !isGuidePath(route.path)) return;
  const types = new Set(['BlogPosting', 'Article', 'WebPage', 'CollectionPage', 'FAQPage']);
  let stamped = false;
  for (const node of nodes) {
    if (types.has(node['@type'])) {
      node.dateModified = route.lastmod;
      stamped = true;
    }
  }
  if (!stamped) {
    nodes.push({
      '@type': 'WebPage',
      '@id': `${absoluteUrl(route.canonicalPath || route.path)}#webpage`,
      name: route.h1 || route.title,
      url: absoluteUrl(route.canonicalPath || route.path),
      dateModified: route.lastmod,
      isPartOf: { '@id': `${origin}/#website` },
    });
  }
}

for (const route of routes) {
  const nodes = schemaNodes(route.schema);
  const crumbs = breadcrumbItems(route);
  if (crumbs.length > 0 && !nodes.some((node) => node['@type'] === 'BreadcrumbList')) {
    nodes.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([href, name], index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: absoluteUrl(href),
      })),
    });
  }
  for (const node of collectionNodes(route)) {
    if (!nodes.some((existing) => existing['@type'] === node['@type'])) nodes.push(node);
  }
  const offerList = guideOfferList(route);
  if (offerList) nodes.push(offerList);
  if (route.path === '/intake-filters') {
    const handles = new Set(['300-series-tacky-filter-panel', '5kr1-series-premium-intake', 'pleated-air-filters-merv-10']);
    const listed = products.filter((product) => handles.has(product.handle)).map((product) => listedProductNode(product)).filter(Boolean);
    if (listed.length) {
      nodes.push({
        '@type': 'ItemList',
        name: '20x20 paint booth intake filters',
        itemListElement: listed.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item,
        })),
      });
    }
  }
  if (route.guideKey || route.path === '/spray-booth-filters' || route.path === '/paint-booth-filters') {
    const priced = products.filter((product) => !/membership/i.test(product.title || '')).slice(0, 12);
    if (priced.length && !nodes.some((node) => node['@type'] === 'ItemList' && node.itemListElement?.[0]?.item?.offers)) {
      nodes.push({
        '@type': 'ItemList',
        name: route.h1 || route.title,
        itemListElement: priced.map((product) => listedProductNode(product)).filter(Boolean).map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item,
        })),
      });
    }
  }
  stampGuideDateModified(route, nodes);
  if (nodes.length > 0) {
    route.schema = { '@context': 'https://schema.org', '@graph': nodes };
  }
}

const primaryNavigation = [
  ['/', 'Home'],
  ['/shop', 'All Products'],
  ['/shop-by-filter-type', 'Shop by Filter Type'],
  ['/shop-by-booth', 'Shop by Booth Brand'],
  ['/shop-by-booth-type', 'Shop by Booth Type'],
  ['/shop-by-size', 'Shop by Size'],
  ['/filter-finder', 'Filter Finder'],
  ['/consumables', 'Consumables'],
  ['/industries/automotive-paint-booth-filters', 'Automotive Filters'],
  ['/industries/aerospace-paint-booth-filters', 'Aerospace Filters'],
  ['/blog', 'Guides'],
  ['/faq', 'FAQ'],
  ['/contact', 'Contact'],
];

const footerNavigation = [
  ['/why-choose-us', 'Why Choose Us'],
  ['/memberships', 'Memberships'],
  ['/returns', 'Returns & Refunds'],
  ['/privacy-policy', 'Privacy Policy'],
  ['/terms-of-service', 'Terms of Service'],
  ['/california/north-bay-paint-booth-filters', 'California Service Areas'],
  ['/california/carb-paint-booth-filter-compliance', 'California Compliance Guide'],
];

function routeHeading(route) {
  if (route.h1) return route.h1;
  return route.title
    .replace(/\s+\|\s+(?:PFS Filters|PFS)$/i, '')
    .replace(/\s+—\s+PFS$/i, '');
}

function routeLabel(route) {
  if (route.path.startsWith('/product/')) return route.title.replace(/\s+\|\s+PFS Filters$/i, '');
  return routeHeading(route);
}

function breadcrumbItems(route) {
  if (route.path === '/') return [];

  const items = [['/', 'Home']];
  if (route.path.startsWith('/product/')) items.push(['/shop', 'Shop']);
  else if (route.path.startsWith('/category/')) items.push(['/shop-by-filter-type', 'Filter Types']);
  else if (route.path.startsWith('/shop-by-booth/')) items.push(['/shop-by-booth', 'Booth Brands']);
  else if (route.path.startsWith('/blog/')) items.push(['/blog', 'Guides']);
  else if (route.path.startsWith('/california/')) items.push(['/california/north-bay-paint-booth-filters', 'California']);
  else if (route.path.startsWith('/georgia/')) items.push(['/spray-booth-filters', 'Spray Booth Filters']);
  else if (route.path.startsWith('/industries/')) items.push(['/paint-booth-filters', 'Paint Booth Filters']);
  else if (route.path.startsWith('/consumables/')) items.push(['/consumables', 'Consumables']);

  items.push([route.path, routeLabel(route)]);
  return items;
}

function navigationFallback() {
  const links = primaryNavigation
    .map(([href, label]) => `<a href="${href}" style="color:#e5e7eb;text-decoration:none;font-size:14px;font-weight:700;white-space:nowrap">${label}</a>`)
    .join('');
  return `<header data-seo-navigation>
    <nav aria-label="Primary" style="position:fixed;inset:0 0 auto;z-index:100;background:rgba(0,0,0,.96);border-bottom:1px solid rgba(255,255,255,.1)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="min-height:96px;display:flex;align-items:center;gap:24px">
          <a href="/" aria-label="PFS Filters home" style="flex:0 0 auto"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;width:198px;max-width:36vw;height:auto" /></a>
          <div style="display:flex;align-items:center;gap:18px;overflow:auto;padding:12px 0">${links}</div>
        </div>
      </div>
    </nav>
  </header>`;
}

function breadcrumbsFallback(route) {
  const items = breadcrumbItems(route);
  if (items.length === 0) return '';
  const list = items.map(([href, label], index) => {
    const current = index === items.length - 1;
    return `<li style="display:inline">${current ? `<span aria-current="page">${escapeHtml(label)}</span>` : `<a href="${href}" style="color:#93c5fd">${escapeHtml(label)}</a>`}${current ? '' : ' <span aria-hidden="true">›</span> '}</li>`;
  }).join('');
  return `<nav data-seo-breadcrumbs aria-label="Breadcrumb" style="position:static;background:#050505;border:0;padding:112px 24px 16px;color:#c4c8d0;font-family:Arial,sans-serif;font-size:14px"><ol style="max-width:1280px;margin:0 auto;padding:0;list-style:none">${list}</ol></nav>`;
}

function footerFallback(route) {
  const homepageIndustries = route?.path === '/' ? INDUSTRY_CRAWL_LINKS : [];
  const quickLinks = [...primaryNavigation, ...footerNavigation, ...homepageIndustries]
    .filter(([href], index, list) => list.findIndex(([candidate]) => candidate === href) === index)
    .map(([href, label]) => `<li><a href="${href}" style="color:#c4c8d0">${label}</a></li>`)
    .join('');
  // The full URL directory made the homepage and the 404 page about 90% identical,
  // which Google classifies as a soft 404. Keep it off those two documents.
  const includeDirectory = route?.path !== '/' && route?.path !== '/404';
  const routeDirectory = includeDirectory
    ? routes
      .filter((candidate) => !candidate.noindex)
      .map((candidate) => `<li><a href="${candidate.path}" style="color:#9ca3af">${escapeHtml(routeLabel(candidate))}</a></li>`)
      .join('')
    : '';
  const directory = includeDirectory
    ? `<details style="margin-top:32px;border-top:1px solid rgba(255,255,255,.1);padding-top:20px">
        <summary style="cursor:pointer;font-weight:700;color:#e5e7eb">Browse all filters and guides</summary>
        <nav aria-label="Complete site directory" style="position:static;background:transparent;border:0"><ul style="columns:280px auto;column-gap:32px;margin:20px 0 0;padding-left:18px;line-height:1.8">${routeDirectory}</ul></nav>
      </details>`
    : '';

  return `<footer data-seo-footer style="background:#080808;color:#fff;border-top:1px solid rgba(255,255,255,.1);padding:48px 24px;font-family:Arial,sans-serif">
    <div style="max-width:1280px;margin:0 auto">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:32px">
        <section><h2 style="font-size:20px;margin:0 0 12px">PFS Filters</h2><p style="color:#9ca3af;line-height:1.6">Paint booth filtration products and fitment support backed by the PFS Spray Booths team. ${NATIONAL_LINE}</p></section>
        <nav aria-label="Footer" style="position:static;background:transparent;border:0"><h2 style="font-size:16px;margin:0 0 12px">Quick Links</h2><ul style="display:grid;gap:8px;margin:0;padding-left:18px">${quickLinks}</ul></nav>
        <section><h2 style="font-size:16px;margin:0 0 12px">Contact</h2><p style="color:#9ca3af;line-height:1.6"><a href="tel:855-496-7969" style="color:#c4c8d0">855-496-7969</a><br />1400 Airport Blvd<br />Santa Rosa, CA 95403</p></section>
      </div>
      ${directory}
    </div>
  </footer>`;
}

function richHtml(value) {
  return String(value || '').split(/(\[[^\]]+\]\([^)]+\))/g).map((part) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return escapeHtml(part);
    return `<a href="${escapeHtml(match[2])}" style="color:#60a5fa">${escapeHtml(match[1])}</a>`;
  }).join('');
}

function tableHtml(table) {
  if (!table) return '';
  const cell = (value) => {
    if (value && typeof value === 'object') {
      const text = escapeHtml(value.text || '');
      return value.href ? `<a href="${escapeHtml(value.href)}" style="color:#60a5fa">${text}</a>` : text;
    }
    return richHtml(value);
  };
  const head = table.headers.map((header) => `<th style="text-align:left;padding:8px 10px;color:rgba(255,255,255,.55)">${escapeHtml(header)}</th>`).join('');
  const body = table.rows.map((row) => `<tr>${row.map((value) => `<td style="padding:8px 10px;border-top:1px solid rgba(255,255,255,.08);color:#c4c8d0;vertical-align:top">${cell(value)}</td>`).join('')}</tr>`).join('');
  return `<table style="width:100%;border-collapse:collapse;font-size:14px;margin:0 0 16px"><caption style="text-align:left;font-weight:700;color:#fff;margin:0 0 8px">${escapeHtml(table.caption)}</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

function sectionsHtml(sections, faqs = []) {
  const body = sections.map((section) => {
    const heading = section.heading ? `<h2 style="margin:28px 0 8px;font-size:1.35rem;color:#fff">${escapeHtml(section.heading)}</h2>` : '';
    const paragraphs = section.paragraphs.map((paragraph) => `<p style="margin:0 0 14px;color:#c4c8d0;line-height:1.7">${richHtml(paragraph)}</p>`).join('');
    return `${heading}${paragraphs}${tableHtml(section.table)}`;
  }).join('');
  const questions = faqs.map((faq) => `<h3 style="margin:18px 0 6px;color:#fff">${escapeHtml(faq.question)}</h3><p style="margin:0 0 14px;color:#c4c8d0;line-height:1.7">${escapeHtml(faq.answer)}</p>`).join('');
  return `${body}${questions ? `<h2 style="margin:28px 0 8px;font-size:1.35rem;color:#fff">Questions</h2>${questions}` : ''}`;
}

function directoryGuideFallback(route) {
  const content = guideContent.get(route.guideKey);
  const heading = escapeHtml(routeHeading(route));
  return `<main data-seo-fallback style="min-height:100vh;background:#040404;color:#fff;font-family:Arial,sans-serif;padding:48px 24px"><div style="max-width:880px;margin:0 auto"><p style="color:#60a5fa;font-weight:700">PFS FILTERS</p><h1 style="font-size:clamp(2rem,6vw,4rem);line-height:1.05">${heading}</h1>${content ? sectionsHtml(content.sections, content.faqs) : ''}<p><a href="/paint-booth-filters" style="color:#60a5fa">paint booth filters</a> · <a href="/industries/automotive-paint-booth-filters" style="color:#60a5fa">Automotive paint booth filters</a> · <a href="/shop-by-booth" style="color:#60a5fa">Booth brand directory</a> · <a href="/guides/filter-size-chart" style="color:#60a5fa">Filter size chart</a> · <a href="/filter-part-numbers" style="color:#60a5fa">Part numbers</a> · <a href="/contact" style="color:#60a5fa">Contact PFS</a></p></div></main>`;
}

function prosePageFallback(route) {
  const heading = escapeHtml(routeHeading(route));
  const prices = route.path === '/spray-booth-filters'
    ? `<h2 style="margin:28px 0 8px;font-size:1.35rem;color:#fff">Catalog prices</h2>${priceParagraphs(products).map((paragraph) => `<p style="margin:0 0 14px;color:#c4c8d0;line-height:1.7">${escapeHtml(paragraph)}</p>`).join('')}`
    : '';
  return `<main data-seo-fallback style="min-height:100vh;background:#040404;color:#fff;font-family:Arial,sans-serif;padding:48px 24px"><div style="max-width:880px;margin:0 auto"><p style="color:#60a5fa;font-weight:700">PFS FILTERS</p><h1 style="font-size:clamp(2rem,6vw,4rem);line-height:1.05">${heading}</h1><p style="color:#c4c8d0;line-height:1.7">${escapeHtml(route.description)}</p>${pageCopyHtml(route.path)}${prices}</div></main>`;
}

function homeFallback() {
  const cards = [
    ['Intake Blankets', 'Overhead ceiling intake filtration', '/images/home_intake_blankets-640.webp', 'Aircraft in a PFS downdraft booth with ceiling intake blankets overhead', '/category/ceiling-blankets', 'Shop Intake Blankets'],
    ['Exhaust Filters', 'High-capacity fiberglass exhaust media', '/images/home_exhaust_filters-640.webp', 'PFS booth interior with a fiberglass exhaust filter wall', '/category/fiberglass-arrestors', 'Shop Exhaust Filters'],
    ['Intake Pads', 'Diffusion pads for clean, even airflow', '/images/home_intake_pads-640.webp', 'PFS Zenith booth with green ceiling intake pads installed', '/category/tacky-panels', 'Shop Intake Pads'],
  ].map(([title, subtitle, src, alt, href, cta]) => {
    const large = src.replace('-640.webp', '-960.webp');
    return `<a href="${href}" style="color:inherit;text-decoration:none"><article class="home-filter-card" style="border:1px solid rgba(255,255,255,.1);border-radius:12px;overflow:hidden;background:#111"><img src="${src}" srcset="${src} 640w, ${large} 960w" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" alt="${escapeHtml(alt)}" width="960" height="644" style="aspect-ratio:960/644" decoding="async" /><div style="position:absolute;left:20px;right:20px;bottom:20px;z-index:1"><h3 style="margin:0 0 6px;font-size:20px">${escapeHtml(title)}</h3><p style="margin:0 0 12px;color:rgba(255,255,255,.7)">${escapeHtml(subtitle)}</p><span style="color:#93c5fd;font-weight:700">${escapeHtml(cta)}</span></div></article></a>`;
  }).join('');
  return `<main data-seo-fallback>
    <div class="home-top-gap"><div class="ticker-bar" style="min-height:33px"><div class="ticker-track"><span class="ticker-item">Paint booth intake and exhaust media</span></div></div></div>
    <section id="home"><div><img src="${heroPosterMobile}" srcset="${heroPosterMobile} 960w, ${heroPosterDesktop} 1600w" sizes="(max-width: 767px) 100vw, 1600px" alt="PFS downdraft paint booth with ceiling intake and exhaust filtration" width="960" height="540" style="aspect-ratio:16/9" fetchpriority="high" decoding="async" /><div class="hero-vignette"></div></div><div><div><div class="eyebrow-brand">A Division of PFS Spray Booths — 30+ Years of Expertise</div><h1 class="hero-headline"><span class="hero-tier1">A Filter Program Built to</span> <span class="hero-tier2">Manage Your Entire Booth</span></h1><p>Auto-reorder on your schedule. Booth-specific filter tracking. Backed by 30+ years of PFS Spray Booths expertise. Keep routine filter replacement organized.</p><p><a href="/shop" style="color:#93c5fd;font-weight:700">Shop Filters Now</a> · <a href="/contact" style="color:#93c5fd;font-weight:700">Get a Custom Quote</a></p></div></div></section>
    <section style="padding:64px 24px;background:#0d0d0d;color:#fff">
      <div style="max-width:1100px;margin:0 auto">
        <p style="letter-spacing:.14em;text-transform:uppercase;color:#7dd3fc;font-size:12px;font-weight:700">Our Filters in Action</p>
        <h2 style="font-size:32px;margin:8px 0">Built for real booths. Proven in the field.</h2>
        <p style="max-width:720px;color:rgba(255,255,255,.7);line-height:1.6">Every filter ships from the same team that builds the booths. Intake blankets, exhaust media, and intake pads are stocked for the stages used in downdraft, crossdraft, and prep equipment. Confirm the booth make, model, filter position, and dimensions before ordering.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;margin-top:28px">${cards}</div>
      </div>
    </section>
    <section style="padding:64px 24px;background:#080808;color:#fff">
      <div style="max-width:900px;margin:0 auto">
        <h2 style="font-size:32px;margin:0 0 16px">Set up in minutes. Never run out again.</h2>
        <h3 style="margin:0 0 8px">Tell us your booth</h3>
        <p style="color:rgba(255,255,255,.7);line-height:1.6">Enter your booth make, model, filter position, and dimensions. We narrow the options and flag details to confirm.</p>
        <h3 style="margin:20px 0 8px">Confirm the filter</h3>
        <p style="color:rgba(255,255,255,.7);line-height:1.6">Review the size and booth stage before ordering, or ask PFS for help with custom and hard-to-find items.</p>
        <h3 style="margin:20px 0 8px">Never run out again</h3>
        <p style="color:rgba(255,255,255,.7);line-height:1.6">Booth-specific tracking tells you when to change. Auto-reorder handles the rest before you run low. Replacement guidance covers Accudraft, Garmat, GFS, Blowtherm, Col-Met, and other major booth brands. Andreae accordion filters, fiberglass exhaust arrestors, ceiling diffusion media, and tacky intake panels are listed in the shop.</p>
        <p style="margin-top:24px"><a href="/paint-booth-filters" style="color:#93c5fd;font-weight:700">paint booth filters</a> · <a href="/exhaust-filters" style="color:#93c5fd;font-weight:700">Paint booth exhaust filters</a> · <a href="/category/aerospace-neshap-filters" style="color:#93c5fd;font-weight:700">NESHAP filters</a> · <a href="/shop-by-type" style="color:#93c5fd;font-weight:700">Shop filters by type</a> · <a href="/spray-booth-filters" style="color:#93c5fd;font-weight:700">Spray booth filters</a> · <a href="/guides/filter-size-chart" style="color:#93c5fd;font-weight:700">Filter size chart</a> · <a href="/guides/garmat-filter-cross-reference" style="color:#93c5fd;font-weight:700">Garmat filter cross reference</a> · <a href="/georgia/spray-booth-filters" style="color:#93c5fd;font-weight:700">Spray booth filters shipped to Georgia</a></p>
        <p style="margin-top:16px">Top category pages: <a href="/exhaust-filters" style="color:#93c5fd">paint booth exhaust filters</a> · <a href="/intake-filters" style="color:#93c5fd">paint booth intake filters</a> · <a href="/ceiling-filters" style="color:#93c5fd">ceiling diffusion media</a> · <a href="/category/fiberglass-arrestors" style="color:#93c5fd">paint arrestor pads</a> · <a href="/category/tacky-panels" style="color:#93c5fd">300 series tacky intake filters</a> · <a href="/category/roll-media" style="color:#93c5fd">exhaust filter rolls</a> · <a href="/category/ceiling-blankets" style="color:#93c5fd">ceiling diffusion media filters</a> · <a href="/shop-by-size" style="color:#93c5fd">20x20 paint booth filters by size</a> · <a href="/andreae-paint-booth-filters" style="color:#93c5fd">Andreae filters</a> · <a href="/garmat-paint-booth-filters" style="color:#93c5fd">Garmat paint booth filters</a> · <a href="/guides/afc-booth-filters" style="color:#93c5fd">AFC booth filters</a> · <a href="/paint-booth-filters" style="color:#93c5fd">paint booth filter</a></p>
        ${discoveredCrawlLinks()}
        ${industryCrawlLinks()}
      </div>
    </section>
    <section style="padding:48px 24px;background:#040404;color:#c4c8d0">
      <div style="max-width:900px;margin:0 auto">
        <h2 style="color:#fff;font-size:28px">Catalog, stages, and recorded booth rows</h2>
        ${homepageExpansion(products).map((paragraph) => `<p style="line-height:1.7">${escapeHtml(paragraph)}</p>`).join('')}
      </div>
    </section>
  </main>`;
}

function sitemapXml() {
  const entries = routes.filter((route) => !route.noindex && (route.canonicalPath || route.path) === route.path).map((route) => {
    const image = route.image ? `\n    <image:image><image:loc>${escapeXml(route.image)}</image:loc><image:title>${escapeXml(route.title)}</image:title></image:image>` : '';
    const lastmod = route.lastmod ? `\n    <lastmod>${route.lastmod}</lastmod>` : '';
    return `  <url>\n    <loc>${escapeXml(absoluteUrl(route.path))}</loc>${lastmod}\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>${image}\n  </url>`;
  }).join('\n');
  const agentsLastmod = gitLastmod(['client/public/agents.md']) || '2026-11-17';
  const agents = `  <url>\n    <loc>${origin}/agents.md</loc>\n    <lastmod>${agentsLastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.3</priority>\n  </url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries}\n${agents}\n</urlset>\n`;
}

function rssXml() {
  const items = blogPosts.map((post) => `    <item>\n      <title>${escapeXml(post.title)}</title>\n      <link>${escapeXml(absoluteUrl(`/blog/${post.slug}`))}</link>\n      <guid isPermaLink="true">${escapeXml(absoluteUrl(`/blog/${post.slug}`))}</guid>\n      <description>${escapeXml(post.excerpt)}</description>\n      <pubDate>${new Date(`${post.date}T12:00:00Z`).toUTCString()}</pubDate>\n    </item>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>PFS Filters Guides & Resources</title>\n    <link>${origin}/blog</link>\n    <description>Paint booth filter selection, maintenance, and compliance guidance from PFS Filters.</description>\n    <language>en-us</language>\n${items}\n  </channel>\n</rss>\n`;
}

function llmsText(full = false) {
  return full ? renderLlmsFullTxt() : renderLlmsTxt();
}

function publicProductJson() {
  return JSON.stringify({
    generatedAt: new Date().toISOString(),
    source: `${origin}/shop`,
    notice: 'Prices and availability can change. Confirm the current product page before purchasing.',
    products: products.map((product) => ({
      name: product.title,
      url: absoluteUrl(`/product/${product.handle}`),
      description: stripMarkdown(product.description),
      productType: product.productType || null,
      tags: product.tags || [],
      startingPrice: product.priceRange?.minVariantPrice || null,
      image: (() => {
        const image = shopProductCardImage(product, 800);
        return image?.startsWith('/') ? absoluteUrl(image) : image || null;
      })(),
      variants: product.variants?.edges?.map((edge) => ({
        name: edge.node.title,
        sku: edge.node.sku || null,
        price: edge.node.price,
        availableForSale: edge.node.availableForSale,
      })) || [],
    })),
  }, null, 2) + '\n';
}

function shopFallback(title, description) {
  const visibleProducts = products
    .filter((product) => !product.title.toLowerCase().includes('membership'));
  const cards = visibleProducts.map((product, index) => {
    const imageNode = product.images?.edges?.[0]?.node;
    const imageUrl = shopProductCardImage(product, 480);
    const srcset = shopProductCardSrcset(product);
    const firstVariant = product.variants?.edges?.[0]?.node;
    const price = firstVariant?.price?.amount || product.priceRange?.minVariantPrice?.amount;
    const currency = firstVariant?.price?.currencyCode || product.priceRange?.minVariantPrice?.currencyCode || 'USD';
    const alt = shopProductCardAlt(product);
    return `<article style="position:relative;overflow:hidden;border:1px solid #333;border-radius:12px;background:linear-gradient(135deg,#212121,#1a1a1a)">
        <a href="/product/${escapeHtml(product.handle)}" style="color:inherit;text-decoration:none">
          <div style="aspect-ratio:1/1;background:linear-gradient(135deg,#1f1f1f,#151515);border-bottom:1px solid #292929;display:flex;align-items:center;justify-content:center;overflow:hidden">
            ${imageUrl ? `<img src="${escapeHtml(imageUrl)}"${srcset ? ` srcset="${escapeHtml(srcset)}"` : ''} sizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)" alt="${escapeHtml(alt)}" width="480" height="480" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async" fetchpriority="${index === 0 ? 'high' : 'auto'}" style="width:100%;height:100%;object-fit:contain;padding:12px;box-sizing:border-box;filter:brightness(.95) contrast(1.05)" />` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#6b7280">Image Coming Soon</div>`}
          </div>
          <div style="padding:16px">
            <h2 style="min-height:40px;margin:0 0 12px;font-size:15px;line-height:1.3;font-weight:700;color:#fff">${escapeHtml(product.title)}</h2>
            <p style="margin:0 0 14px;color:#60a5fa;font-weight:800">$${escapeHtml(price || '')} <span style="font-size:12px;font-weight:400;color:rgba(255,255,255,.7)">${escapeHtml(currency)}</span></p>
            <span style="display:flex;align-items:center;justify-content:center;min-height:36px;border-radius:8px;background:#3b82f6;color:#fff;font-size:14px;font-weight:700">View Product</span>
          </div>
        </a>
      </article>`;
  }).join('');

  return `<main data-seo-fallback id="shop-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <section style="padding:112px 16px 16px;background:#050505">
      <div style="max-width:1280px;margin:0 auto">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-size:14px">Home / Shop</p>
        <div style="text-align:center;margin:0 auto 16px;max-width:840px">
          <h1 style="margin:0 0 16px;font-size:clamp(3rem,12vw,4.25rem);line-height:.95;font-weight:800;letter-spacing:0;color:#fff">Shop Paint Booth Filters</h1>
          <p style="margin:0 auto;color:rgba(255,255,255,.62);font-size:18px;line-height:1.6">${description}</p>
          <p style="margin:16px auto 0;color:rgba(255,255,255,.62);font-size:16px;line-height:1.6">Browse the stage index: <a href="/paint-booth-filters" style="color:#60a5fa">paint booth filters</a>.</p>
        </div>
      </div>
    </section>
    <div style="height:88px;background:linear-gradient(to bottom,#050505,#0d0d0d)"></div>
    <section style="padding:24px 16px 56px;background:#0d0d0d">
      <div style="max-width:1280px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px">${cards}</div>
      <p style="max-width:1280px;margin:24px auto 0;color:rgba(255,255,255,.55);font-size:15px;line-height:1.6">Product data is shown from the PFS Filters catalog snapshot. Confirm live variants, pricing, and availability on each product page before ordering.</p>
    </section>
  </main>`;
}

const DISCOVERED_LINKS = [
  ['/blog/booth-filter-maintenance-checklist', 'booth filter maintenance checklist'],
  ['/blog/clogged-paint-booth-filters', 'what clogged paint booth filters do'],
  ['/product/20x20-neshap-319-final-stage-panel-filter-20-cs', '20x20 NESHAP 319 final stage panel'],
  ['/product/20x25-neshap-319-final-stage-panel-filter-20-cs', '20x25 NESHAP 319 final stage panel'],
  ['/product/20x20x12-hepa-xfp-6-pocket-bag-filter-5-cs', '20x20x12 HEPA-XFP bag'],
  ['/product/20x20x15-cg100-2-pocket-bag-filter-8-cs', '20x20x15 CG100 bag'],
  ['/product/53x112-volz-sfr-ceiling-filter-blanket-4-bag', '53x112 Volz SFR ceiling blanket'],
  ['/product/koch-spraystop-stk10-61x90-roll', 'Koch SprayStop STK-10 roll'],
];

const INDUSTRY_CRAWL_LINKS = [
  ['/industries/industrial-paint-booth-filters', 'industrial paint booth filters'],
  ['/industries/truck-and-fleet-paint-booth-filters', 'truck and fleet paint booth filters'],
  ['/industries/woodworking-paint-booth-filters', 'woodworking paint booth filters'],
  ['/industries/prep-station-filters', 'prep station filters'],
  ['/industries/marine-paint-booth-filters', 'marine paint booth filters'],
  ['/bulk-paint-booth-filters', 'bulk paint booth filter orders'],
  ['/filter-rotation-program', 'filter rotation program'],
  ['/best-paint-booth-filter-suppliers', 'how to choose a paint booth filter supplier'],
  ['/guides/paint-booth-filter-size', 'how to determine the right paint booth filter size'],
  ['/portable-paint-booth-filters', 'mobile and portable paint booth filters'],
  ['/downdraft-booth-filters', 'downdraft and side downdraft paint booth filters'],
  ['/crossdraft-booth-filters', 'crossdraft paint booth filters'],
];

function industryCrawlLinks() {
  return `<p>${INDUSTRY_CRAWL_LINKS.map(([href, label]) => `<a href="${href}" style="color:#60a5fa">${escapeHtml(label)}</a>`).join(' · ')}</p>`;
}

function discoveredCrawlLinks() {
  return `<p>${DISCOVERED_LINKS.map(([href, label]) => `<a href="${href}" style="color:#60a5fa">${escapeHtml(label)}</a>`).join(' · ')}</p>`;
}

function strongPageLinks() {
  const links = [
    ['/paint-booth-filters', 'paint booth filters'],
    ['/exhaust-filters', 'paint booth exhaust filters'],
    ['/intake-filters', 'paint booth intake filters'],
    ['/ceiling-filters', 'paint booth ceiling filters'],
    ['/shop-by-type', 'shop filters by type'],
    ['/category/aerospace-neshap-filters', 'NESHAP filters'],
    ['/neshap-compliant-paint-booth-filters', 'NESHAP filter guide'],
    ['/category/fiberglass-arrestors', 'fiberglass paint arrestor pads'],
    ['/category/roll-media', 'paint booth filter rolls'],
    ['/guides/filter-size-chart', 'filter size chart'],
    ['/guides/how-to-measure-paint-booth-filters', 'how to measure a paint booth filter'],
    ['/guides/garmat-filter-cross-reference', 'Garmat filter cross reference'],
    ['/guides/gfs-filter-cross-reference', 'GFS filter cross reference'],
    ['/guides/usi-italia-filter-cross-reference', 'USI Italia filter cross reference'],
    ['/guides/afc-booth-filters', 'AFC booth filters'],
    ['/shop-by-size', '20x20 paint booth filters by size'],
    ['/andreae-paint-booth-filters', 'Andreae filters'],
    ['/garmat-paint-booth-filters', 'Garmat paint booth filters'],
    ['/guides/accudraft-filter-cross-reference', 'Accudraft filter cross reference'],
    ['/guides/blowtherm-filter-cross-reference', 'Blowtherm filter cross reference'],
    ['/guides/col-met-filter-cross-reference', 'Col-Met filter cross reference'],
    ['/guides/pfs-spray-booth-filter-cross-reference', 'PFS spray booth filter cross reference'],
    ['/georgia/spray-booth-filters', 'spray booth filters shipped to Georgia'],
    ['/california/north-bay-paint-booth-filters', 'North Bay paint booth filters'],
    ['/industries/automotive-paint-booth-filters', 'automotive paint booth filters'],
    ['/industries/industrial-paint-booth-filters', 'industrial paint booth filters'],
    ['/industries/truck-and-fleet-paint-booth-filters', 'truck and fleet paint booth filters'],
    ['/industries/woodworking-paint-booth-filters', 'woodworking paint booth filters'],
    ['/industries/prep-station-filters', 'prep station filters'],
    ['/industries/marine-paint-booth-filters', 'marine paint booth filters'],
    ['/bulk-paint-booth-filters', 'bulk paint booth filter orders'],
    ['/filter-rotation-program', 'filter rotation program'],
    ['/best-paint-booth-filter-suppliers', 'how to choose a paint booth filter supplier'],
    ['/guides/paint-booth-filter-size', 'how to determine the right paint booth filter size'],
    ['/guides/paint-booth-filter-changeout', 'paint booth filter changeout'],
    ['/downdraft-booth-filters', 'downdraft and side-downdraft paint booth filters'],
    ['/crossdraft-booth-filters', 'crossdraft paint booth filters'],
    ['/portable-paint-booth-filters', 'mobile and portable paint booth filters'],
  ];
  return `<p>${links.map(([href, label]) => `<a href="${href}" style="color:#60a5fa">${escapeHtml(label)}</a>`).join(' · ')}</p>${discoveredCrawlLinks()}`;
}

function exhaustCatalogHtml() {
  const listed = guideProducts('/exhaust-filters');
  const blocks = listed.map((product) => {
    const variants = (product.variants?.edges || [])
      .map((edge) => edge.node)
      .filter((node) => node?.title && node.title.toLowerCase() !== 'default title' && node.price?.amount);
    const sizes = variants.map((node) => `${node.title} at $${Number(node.price.amount).toFixed(2)}`).join('; ');
    const note = /ltl|less than truckload/i.test(product.description || '')
      ? ' The product text says shipping is typically LTL because of size.'
      : '';
    return `<p style="color:#c4c8d0;line-height:1.7">${escapeHtml(product.title)}${sizes ? `: ${escapeHtml(sizes)}.` : '.'}${escapeHtml(note)} <a href="/product/${escapeHtml(product.handle)}" style="color:#60a5fa">${escapeHtml(product.title)}</a></p>`;
  }).join('');
  return `<h2 style="font-size:1.6rem;margin-top:32px">Exhaust filter types, sizes, and prices</h2>
    <p style="color:#c4c8d0;line-height:1.7">Paint booth exhaust filters in this catalog are fiberglass pads, fiberglass rolls, Paint Pockets, and Andreae-style accordion arrestors. A pad and a roll of the same gram weight are different products. Match the filter wall opening and the label before ordering. These prices are the catalog snapshot and do not include shipping.</p>
    ${blocks}
    <h2 style="font-size:1.6rem;margin-top:32px">How to choose an exhaust filter</h2>
    <p style="color:#c4c8d0;line-height:1.7">Start with the booth make and model, the exhaust stage, and the measured opening. Read the gram weight or AF code on the filter coming out. 15-gram and 22-gram fiberglass are different products. An AF code is an accordion variant, not a gram weight. If the size is not listed, call 855-496-7969. There is no universal replacement interval. A filter purchase does not make a booth compliant.</p>
    <h2 style="font-size:1.6rem;margin-top:32px">Exhaust filter questions</h2>
    ${paintBoothFilterFaqs.filter((faq) => /exhaust|roll|wall|replace|type/i.test(faq.question)).map((faq) => `<h3 style="margin:18px 0 6px">${escapeHtml(faq.question)}</h3><p style="color:#c4c8d0;line-height:1.7">${escapeHtml(faq.answer)}</p>`).join('')}
    ${strongPageLinks()}`;
}

function linkifyCrawlerText(value) {
  return escapeHtml(value).replace(/\{(\/[^|}]+)\|([^}]+)\}/g, (_match, href, label) => `<a href="${href}" style="color:#93c5fd">${label}</a>`);
}

function filterFinderCrawlerHtml() {
  return filterFinderCrawlerSections().map((section) => {
    const heading = `<h2 style="color:#fff;font-size:1.5rem">${escapeHtml(section.heading)}</h2>`;
    const paragraphs = section.paragraphs.map((paragraph) => `<p>${linkifyCrawlerText(paragraph)}</p>`).join('');
    return `${heading}${paragraphs}`;
  }).join('');
}

function queryBoostHtml(route) {
  const blocks = {
    '/andreae-paint-booth-filters': 'Andreae filters and Andrea filters on this page are the accordion paint arrestors in the catalog: AF213, AF223, AF413, and AF423 pads, plus AF813, AF923, AF113, and AF123 rolls. The AF number guide is <a href="/guides/andreae-af-numbers" style="color:#60a5fa">Andreae AF numbers</a>. A code that is not on the product page is not assigned a substitute here. Call 855-496-7969.',
    '/garmat-paint-booth-filters': 'Garmat paint booth parts in this catalog means replacement intake and exhaust filter media, not booth hardware. The recorded rows are on the <a href="/guides/garmat-filter-cross-reference" style="color:#60a5fa">Garmat filter cross reference</a> and <a href="/shop-by-booth/garmat-usa" style="color:#60a5fa">Garmat booth guide</a>. A directory row is not confirmed fitment. Measure the opening.',
    '/shop-by-size': '20x20 paint booth filters and 20x20 spray booth filters are the 20 by 20 variants on the product pages, including fiberglass pads, tacky panels, and the AFC 20x20x15 cube. Intake panels at that face are <a href="/intake-filters#20x20-intake-options" style="color:#60a5fa">20x20 paint booth intake filters</a>. A nominal 20x20 is still a measurement check. <a href="/guides/paint-booth-filter-size" style="color:#60a5fa">How to determine the size filter for a paint booth</a> is the sizing guide. Unlisted sizes are not a custom product. Call 855-496-7969 or use <a href="/filter-finder" style="color:#60a5fa">the filter finder</a>.',
    '/intake-filters': '300 Series tacky intake filters are the tacky panels at <a href="/product/300-series-tacky-filter-panel" style="color:#60a5fa">300 Series tacky filter panel</a>, including 20x20 and 20x25 cases. The category page is <a href="/category/tacky-panels" style="color:#60a5fa">300 Series tacky intake filters</a>. Link panels and single-frame panels are different. <a href="/guides/paint-booth-filter-size" style="color:#60a5fa">How to determine the size filter for a paint booth</a> matches a measured opening to a listed size.',
    '/category/tacky-panels': '300 Series tacky intake filters on this category are the 300 Series panels, plus 5KR1 when that product is tagged here. Open <a href="/product/300-series-tacky-filter-panel" style="color:#60a5fa">the 300 Series product</a> and <a href="/intake-filters" style="color:#60a5fa">paint booth intake filters</a> before ordering. Confirm link or single-frame style.',
    '/category/fiberglass-arrestors': 'Paint arrestors, paint arrestor pads, and a paint arrestor filter on this page are the fiberglass pad variants. A customized paint-shop arrestor is not a catalog item. If the size is not listed, call 855-496-7969. Rolls are a different product at <a href="/category/roll-media" style="color:#60a5fa">exhaust filter rolls</a>.',
    '/paint-booth-filters': 'A paint booth filter is one stage of media: intake, ceiling, or exhaust. This hub is the index for that singular search and for paint booth filter walls. Continue to <a href="/exhaust-filters" style="color:#60a5fa">exhaust filters</a>, <a href="/intake-filters" style="color:#60a5fa">intake filters</a>, <a href="/ceiling-filters" style="color:#60a5fa">ceiling diffusion media</a>, and <a href="/shop-by-size" style="color:#60a5fa">20x20 paint booth filters by size</a>.',
    '/exhaust-filters': 'Paint arrestors and paint arrestor pads are the fiberglass exhaust pads. Paint arrestor filters of another format, including the AFC polyester cube, stay on their own product pages. A customized paint-shop arrestor is not listed. See <a href="/category/fiberglass-arrestors" style="color:#60a5fa">paint arrestor pads</a> and <a href="/guides/afc-booth-filters" style="color:#60a5fa">AFC booth filters</a>. <a href="/guides/paint-booth-filter-size" style="color:#60a5fa">How to determine the size filter for a paint booth</a> is the page for matching the measured opening.',
    '/product/swiss-flow-downdraft-ceiling-diffusion-media-600g-ultra-premium': 'Swiss Flow downdraft ceiling media is the 600G diffusion blanket on this page. Cut sizes and master rolls are the variant list. It is ceiling diffusion media, not an exhaust pad. Measure the grid. The stage page is <a href="/ceiling-filters" style="color:#60a5fa">ceiling diffusion media</a>.',
    '/product/20x20x2-22-gram-fiberglass-paint-arrestor-pads-50-cs': '20x20 paint booth filters on this product include the 20x20x2 22-gram pad case, plus the other sizes in the variant list. A 20x20 spray booth filter in 15-gram media is a different product. Confirm the exhaust stage.',
    '/product/20x20x2-15-gram-fiberglass-paint-arrestor-pads-50-cs': '20x20 spray booth filters on this product include the 20x20x2 15-gram pad case, plus the other sizes in the variant list. The 22-gram 20x20 paint booth filter pad is a different product. Confirm the exhaust stage.',
  };
  const copy = blocks[route?.path];
  if (!copy) return '';
  return `<p style="max-width:880px;margin:16px auto;padding:0 24px;color:#c4c8d0;font-family:Arial,sans-serif;line-height:1.7">${copy}</p>`;
}

function withQueryBoost(html, route) {
  const extra = queryBoostHtml(route);
  if (!extra || html.includes('data-query-boost')) return html;
  const marked = extra.replace('<p ', '<p data-query-boost ');
  if (!/<\/main>/i.test(html)) return `${html}${marked}`;
  return html.replace(/<\/main>/i, `${marked}</main>`);
}

const GUIDE_INDEX_LINKS = [
  ['/guides/filter-size-chart', 'paint booth filter size chart'],
  ['/guides/paint-booth-filter-size', 'how to determine the right paint booth filter size'],
  ['/guides/paint-booth-filter-changeout', 'paint booth filter changeout guide'],
  ['/guides/how-to-measure-paint-booth-filters', 'how to measure a paint booth filter'],
  ['/guides/andreae-af-numbers', 'Andreae AF number guide'],
  ['/guides/andreae-vs-fiberglass-vs-paint-pockets', 'Andreae, fiberglass, and Paint Pockets comparison'],
  ['/guides/shipping-and-freight', 'shipping and freight for paint booth filters'],
  ['/guides/afc-booth-filters', 'AFC booth filters cross reference'],
  [SHOP_TYPE_PATH, 'paint booth filters by shop type'],
  ['/guides/accudraft-filter-cross-reference', 'Accudraft filter cross reference'],
  ['/guides/col-met-filter-cross-reference', 'Col-Met filter cross reference'],
  ['/guides/garmat-filter-cross-reference', 'Garmat filter cross reference'],
  ['/guides/gfs-filter-cross-reference', 'GFS filter cross reference'],
  ['/guides/blowtherm-filter-cross-reference', 'Blowtherm filter cross reference'],
  ['/guides/usi-italia-filter-cross-reference', 'USI Italia filter cross reference'],
  ['/guides/nova-verta-filter-cross-reference', 'Nova Verta filter cross reference'],
  ['/guides/binks-devilbiss-filter-cross-reference', 'Binks and DeVilbiss filter cross reference'],
  ['/guides/pfs-spray-booth-filter-cross-reference', 'PFS spray booth filter cross reference'],
  ['/best-paint-booth-filter-suppliers', 'how to choose a paint booth filter supplier'],
  ['/bulk-paint-booth-filters', 'bulk paint booth filter orders'],
  ['/garmat-paint-booth-filters', 'Garmat paint booth parts and filters'],
  ['/shop-by-size', '20x20 paint booth filters'],
];

function guideIndexHtml(route) {
  const path = route?.path || '';
  const topical = path === '/' || path === '/shop' || path === '/shop-by-type' || path === '/shop-by-filter-type' || path === '/shop-by-size' || path === '/shop-by-booth' || path === '/blog' || path === '/paint-booth-filters' || path === '/exhaust-filters' || path === '/intake-filters' || path === '/ceiling-filters' || path === '/filter-finder' || path.startsWith('/guides/') || path.startsWith('/shop-by-booth/') || path === '/accudraft-paint-booth-filters' || path === '/col-met-paint-booth-filters' || path === '/gfs-paint-booth-filters' || path === '/garmat-paint-booth-filters' || path === '/pfs-spray-booth-filters';
  if (!topical) return '';
  const links = GUIDE_INDEX_LINKS.filter(([href]) => href !== path);
  return `<p data-guide-index style="max-width:880px;margin:16px auto;padding:0 24px;color:#c4c8d0;font-family:Arial,sans-serif;line-height:1.7">Guides and cross references: ${links.map(([href, label]) => `<a href="${href}" style="color:#60a5fa">${escapeHtml(label)}</a>`).join(' · ')}</p>`;
}

function withGuideIndex(html, route) {
  const extra = guideIndexHtml(route);
  if (!extra || html.includes('data-guide-index')) return html;
  if (!/<\/main>/i.test(html)) return `${html}${extra}`;
  return html.replace(/<\/main>/i, `${extra}</main>`);
}

function withNationalLine(html) {
  if (html.includes(NATIONAL_LINE)) return html;
  return html.replace(/<\/main>/i, `<p style="max-width:880px;margin:16px auto;padding:0 24px;color:#c4c8d0;font-family:Arial,sans-serif;line-height:1.7">${escapeHtml(NATIONAL_LINE)}</p></main>`);
}

function boothTypeLinkParagraph() {
  return `<p style="max-width:760px;margin:16px 0 0;color:#c4c8d0;font-family:Arial,sans-serif;line-height:1.7">Booth setup pages: <a href="/downdraft-booth-filters" style="color:#60a5fa">downdraft and side-downdraft paint booth filters</a>, <a href="/crossdraft-booth-filters" style="color:#60a5fa">crossdraft paint booth filters</a>, and <a href="/portable-paint-booth-filters" style="color:#60a5fa">mobile and portable paint booth filters</a>. Format pages: <a href="/exhaust-filters" style="color:#60a5fa">paint booth exhaust filters: pads and rolls</a>, <a href="/category/roll-media" style="color:#60a5fa">exhaust filter rolls</a>, <a href="/ceiling-filters" style="color:#60a5fa">ceiling diffusion media</a>, <a href="/category/ceiling-blankets" style="color:#60a5fa">ceiling diffusion media filters</a>, and <a href="/intake-filters" style="color:#60a5fa">paint booth intake filters</a>.</p>`;
}

function exhaustFiltersFallback(route) {
  const heading = escapeHtml(routeHeading(route));
  return `<main data-seo-fallback id="exhaust-filters-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:Arial,sans-serif;padding:48px 24px">
    <div style="max-width:880px;margin:0 auto">
      <p style="color:#60a5fa;font-weight:700">PFS FILTERS</p>
      <h1 style="font-size:clamp(2rem,6vw,4rem);line-height:1.05">${heading}</h1>
      <p style="max-width:760px;color:#c4c8d0;font-size:1.1rem;line-height:1.7">${escapeHtml(route.description)}</p>
      ${boothTypeLinkParagraph()}
      ${pageCopyHtml(route.path)}
      ${exhaustCatalogHtml()}
    </div>
  </main>`;
}

function paintBoothFiltersFallback(route) {
  const heading = escapeHtml(routeHeading(route));
  const description = escapeHtml(route.description);
  return `<main data-seo-fallback id="paint-booth-filters-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:Arial,sans-serif;padding:48px 24px">
    <div style="max-width:880px;margin:0 auto">
      <p style="color:#60a5fa;font-weight:700">PFS FILTERS</p>
      <h1 style="font-size:clamp(2rem,6vw,4rem);line-height:1.05">${heading}</h1>
      <p style="max-width:760px;color:#c4c8d0;font-size:1.1rem;line-height:1.7">${description}</p>
      <p style="color:#c4c8d0;line-height:1.7">Paint booth filters are the media for three stages: intake panels where air enters, ceiling diffusion blankets on a downdraft grid, and exhaust pads or rolls on the filter wall. Compare filters <a href="/shop-by-filter-type" style="color:#60a5fa">by type</a>, <a href="/shop-by-size" style="color:#60a5fa">by size</a>, and <a href="/shop-by-booth" style="color:#60a5fa">by booth brand</a> before you order.</p>
      <h2 style="font-size:1.6rem;margin-top:32px">Paint booth filters, filter walls, rolls, and pads</h2>
      <p style="color:#c4c8d0;line-height:1.7">A paint booth filter wall, also called an exhaust filter wall or a paint arrestor wall, is the frame on the outlet side of a crossdraft or semi-downdraft booth. Fiberglass pads, fiberglass rolls, Paint Pockets, or accordion arrestors load into that bank. It is not the ceiling diffusion grid in a downdraft booth and it is not the intake door. Measure the opening before choosing a pad or a roll. A 20x20 holding grid is a separate accessory.</p>
      <p style="color:#c4c8d0;line-height:1.7">Paint booth filters are the intake, ceiling, and exhaust media for a finishing booth. Intake filters clean air before it reaches the finish. Ceiling filters spread that air across a downdraft plenum. Exhaust pads and rolls sit on the filter wall. Roll media and cut pads of the same gram weight are different products. The filter rotation program can schedule those stages for a shop that changes them on a set cadence.</p>
      <h2 style="font-size:1.6rem;margin-top:32px">Paint booth filter wall</h2>
      <p style="color:#c4c8d0;line-height:1.7">The paint booth filter wall is the exhaust frame. Pads, rolls, Paint Pockets, and accordion arrestors are different products. A 20x20 holding grid is sold separately.</p>
      <h2 style="font-size:1.6rem;margin-top:32px">Paint booth filter roll</h2>
      <p style="color:#c4c8d0;line-height:1.7">Paint booth filter rolls are the roll-media variants. A roll and a pad of the same gram weight are different catalog items. Roll product text says shipping is typically LTL because of size.</p>
      <h2 style="font-size:1.6rem;margin-top:32px">How to choose paint booth filters</h2>
      <p style="color:#c4c8d0;line-height:1.7">Choose paint booth filters by the stage that is due, then by the measured opening. Intake filters, ceiling filters, exhaust paint arrestor pads, rolls, and bag filters are different products. The <a href="/intake-filters" style="color:#60a5fa">paint booth intake filters</a> page lists tacky panels, pleats, and the six-pocket bag. <a href="/category/fiberglass-arrestors" style="color:#60a5fa">Paint arrestor pads</a> are the fiberglass exhaust pads. <a href="/category/aerospace-neshap-filters" style="color:#60a5fa">NESHAP filters</a> are a separate catalog group. <a href="/category/activated-carbon-media" style="color:#60a5fa">Paint booth carbon filters</a> are not stocked. <a href="/guides/paint-booth-filter-size" style="color:#60a5fa">How to determine the right filter size</a> and <a href="/guides/paint-booth-filter-changeout" style="color:#60a5fa">filter changeout</a> are the next guides. <a href="/best-paint-booth-filter-suppliers" style="color:#60a5fa">How to choose a paint booth filter supplier</a> states what this catalog offers in the United States.</p>
      <h2 style="font-size:1.6rem;margin-top:32px">Filter changeout</h2>
      <p style="color:#c4c8d0;line-height:1.7">There is no universal change interval. Use the booth instructions, pressure readings, and the filter face. The <a href="/filter-rotation-program" style="color:#60a5fa">filter rotation program</a> can schedule more than one booth. Volume pricing is by phone at 855-496-7969.</p>
      <h2 style="font-size:1.6rem;margin-top:32px">Catalog prices</h2>
      ${priceParagraphs(products).map((paragraph) => `<p style="color:#c4c8d0;line-height:1.7">${escapeHtml(paragraph)}</p>`).join('')}
      ${strongPageLinks()}
    </div>
  </main>`;
}

function shopByTypeFallback(route) {
  const heading = escapeHtml(routeHeading(route));
  const description = escapeHtml(route.description);
  return `<main data-seo-fallback id="shop-by-type-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:Arial,sans-serif;padding:48px 24px">
    <div style="max-width:880px;margin:0 auto">
      <p style="color:#60a5fa;font-weight:700">PFS FILTERS</p>
      <h1 style="font-size:clamp(2rem,6vw,4rem);line-height:1.05">${heading}</h1>
      <p style="max-width:760px;color:#c4c8d0;font-size:1.1rem;line-height:1.7">${description}</p>
      <p style="color:#c4c8d0;line-height:1.7">Shop pads, rolls, cubes, intake filters, and ceiling media by construction. For the full stage guide, start at <a href="/paint-booth-filters" style="color:#60a5fa">paint booth filters</a>.</p>
      <p><a href="/category/fiberglass-arrestors" style="color:#60a5fa">Pads</a> · <a href="/category/roll-media" style="color:#60a5fa">Rolls</a> · <a href="/category/polyester-media" style="color:#60a5fa">Cubes</a> · <a href="/intake-filters" style="color:#60a5fa">Intake</a> · <a href="/ceiling-filters" style="color:#60a5fa">Ceiling</a></p>
      ${strongPageLinks()}
    </div>
  </main>`;
}

function intakeFallback(title, description) {
  return `<main data-seo-fallback id="intake-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/shop" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-weight:700;font-size:14px">Shop</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 40px;background:#050505">
      <div style="max-width:1280px;margin:0 auto">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-size:14px">Paint Booth Filters / Intake Filters</p>
        <div style="max-width:760px">
          <span style="display:inline-flex;align-items:center;padding:5px 12px;border-radius:999px;border:1px solid rgba(77,159,255,.3);background:rgba(77,159,255,.1);color:#4d9fff;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;margin-bottom:16px">Intake stage</span>
          <h1 style="margin:0 0 16px;font-size:clamp(2.6rem,10vw,4.5rem);line-height:.95;font-weight:800;letter-spacing:0;color:#fff">${escapeHtml(title)}</h1>
          <p style="margin:0;color:rgba(255,255,255,.62);font-size:18px;line-height:1.6;max-width:720px">${escapeHtml(description)}</p>
          <p style="margin:16px 0 0;color:rgba(255,255,255,.62);font-size:18px;line-height:1.6;max-width:720px">Paint booth intake filters sit where air enters the booth, including door banks, inlet walls, and the supply side of a downdraft. Match the panel, pleat, or bag to the opening you are replacing.</p>
          <div id="20x20-intake-options">${tableHtml(intake20x20Table(products))}</div>
          <h2 style="margin:28px 0 8px;color:#fff;font-size:1.5rem">20x20 intake questions</h2>
          ${intake20x20Faqs().map((faq) => `<h3 style="margin:18px 0 6px;color:#fff">${escapeHtml(faq.question)}</h3><p style="margin:0 0 14px;color:#c4c8d0;line-height:1.7">${escapeHtml(faq.answer)}</p>`).join('')}
          <p style="margin:24px 0 0;color:rgba(255,255,255,.55);font-size:15px;line-height:1.6"><a href="/shop" style="color:#60a5fa;font-weight:700">Browse intake products</a> · <a href="/filter-finder" style="color:#60a5fa;font-weight:700">Find my filter</a> · <a href="/contact" style="color:#60a5fa;font-weight:700">Contact PFS</a></p>
          ${boothTypeLinkParagraph()}
        </div>
      </div>
    </section>
  </main>`;
}

function ceilingBlanketsFallback(title, description) {
  const cards = ceilingBlanketsProducts.slice(0, 2).map((product, index) => {
    const imageNode = product.images?.edges?.[0]?.node;
    const imageUrl = shopProductCardImage(product, 480);
    const srcset = shopProductCardSrcset(product);
    const firstVariant = product.variants?.edges?.[0]?.node;
    const price = firstVariant?.price?.amount || product.priceRange?.minVariantPrice?.amount;
    const currency = firstVariant?.price?.currencyCode || product.priceRange?.minVariantPrice?.currencyCode || 'USD';
    const alt = shopProductCardAlt(product);
    return `<article style="overflow:hidden;border:1px solid #333;border-radius:12px;background:linear-gradient(135deg,#212121,#1a1a1a)">
        <a href="/product/${escapeHtml(product.handle)}" style="color:inherit;text-decoration:none">
          <div style="aspect-ratio:1/1;background:linear-gradient(135deg,#1f1f1f,#151515);border-bottom:1px solid #292929;display:flex;align-items:center;justify-content:center;overflow:hidden">
            ${imageUrl ? `<img src="${escapeHtml(imageUrl)}"${srcset ? ` srcset="${escapeHtml(srcset)}"` : ''} sizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)" alt="${escapeHtml(alt)}" width="480" height="480" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async" fetchpriority="${index === 0 ? 'high' : 'auto'}" style="width:100%;height:100%;object-fit:contain;padding:12px;box-sizing:border-box;filter:brightness(.95) contrast(1.05)" />` : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#6b7280">Image Coming Soon</div>'}
          </div>
          <div style="padding:16px">
            <h2 style="min-height:40px;margin:0 0 12px;font-family:Arial,sans-serif;font-size:15px;line-height:1.3;font-weight:700;color:#fff">${escapeHtml(product.title)}</h2>
            <p style="margin:0 0 14px;color:#60a5fa;font-family:Arial,sans-serif;font-weight:800">${price ? `$${escapeHtml(price)} <span style="font-size:12px;font-weight:400;color:rgba(255,255,255,.7)">${escapeHtml(currency)}</span>` : 'Current catalog item'}</p>
            <span style="display:flex;align-items:center;justify-content:center;min-height:36px;border-radius:8px;background:#3b82f6;color:#fff;font-family:Arial,sans-serif;font-size:14px;font-weight:700">View Product</span>
          </div>
        </a>
      </article>`;
  }).join('');

  return `<main data-seo-fallback id="ceiling-blankets-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/shop-by-type" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-family:Arial,sans-serif;font-weight:700;font-size:14px">Categories</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 40px;background:#050505">
      <div style="max-width:1280px;margin:0 auto">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:14px">Shop by Type / ${escapeHtml(title)}</p>
        <span style="display:inline-flex;align-items:center;padding:5px 12px;border-radius:999px;border:1px solid rgba(77,159,255,.3);background:rgba(77,159,255,.1);color:#4d9fff;font-family:Arial,sans-serif;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;margin-bottom:16px">Intake</span>
        <h1 style="margin:0 0 16px;font-size:clamp(3rem,12vw,4.5rem);line-height:.95;font-weight:800;letter-spacing:0;color:#fff">${escapeHtml(title)}</h1>
        <p style="max-width:672px;margin:0;color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:18px;line-height:1.55">${escapeHtml(description)}</p>
        ${boothTypeLinkParagraph()}
      </div>
    </section>
    <div style="height:48px;background:linear-gradient(180deg,#050505,#0d0d0d)"></div>
    <section style="padding:32px 16px 56px;background:#0d0d0d">
      <div style="max-width:1280px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px">${cards}</div>
    </section>
  </main>`;
}

function rollMediaFallback(title, description) {
  const cards = rollMediaProducts.slice(0, 2).map((product, index) => {
    const imageNode = product.images?.edges?.[0]?.node;
    const imageUrl = shopProductCardImage(product, 480);
    const srcset = shopProductCardSrcset(product);
    const firstVariant = product.variants?.edges?.[0]?.node;
    const price = firstVariant?.price?.amount || product.priceRange?.minVariantPrice?.amount;
    const currency = firstVariant?.price?.currencyCode || product.priceRange?.minVariantPrice?.currencyCode || 'USD';
    const alt = shopProductCardAlt(product);
    return `<article style="overflow:hidden;border:1px solid #333;border-radius:12px;background:linear-gradient(135deg,#212121,#1a1a1a)">
        <a href="/product/${escapeHtml(product.handle)}" style="color:inherit;text-decoration:none">
          <div style="aspect-ratio:1/1;background:linear-gradient(135deg,#1f1f1f,#151515);border-bottom:1px solid #292929;display:flex;align-items:center;justify-content:center;overflow:hidden">
            ${imageUrl ? `<img src="${escapeHtml(imageUrl)}"${srcset ? ` srcset="${escapeHtml(srcset)}"` : ''} sizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)" alt="${escapeHtml(alt)}" width="480" height="480" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async" fetchpriority="${index === 0 ? 'high' : 'auto'}" style="width:100%;height:100%;object-fit:contain;padding:12px;box-sizing:border-box;filter:brightness(.95) contrast(1.05)" />` : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#6b7280">Image Coming Soon</div>'}
          </div>
          <div style="padding:16px">
            <h2 style="min-height:40px;margin:0 0 12px;font-family:Arial,sans-serif;font-size:15px;line-height:1.3;font-weight:700;color:#fff">${escapeHtml(product.title)}</h2>
            <p style="margin:0 0 14px;color:#60a5fa;font-family:Arial,sans-serif;font-weight:800">${price ? `$${escapeHtml(price)} <span style="font-size:12px;font-weight:400;color:rgba(255,255,255,.7)">${escapeHtml(currency)}</span>` : 'Current catalog item'}</p>
            <span style="display:flex;align-items:center;justify-content:center;min-height:36px;border-radius:8px;background:#3b82f6;color:#fff;font-family:Arial,sans-serif;font-size:14px;font-weight:700">View Product</span>
          </div>
        </a>
      </article>`;
  }).join('');

  return `<main data-seo-fallback id="roll-media-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/shop-by-type" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-family:Arial,sans-serif;font-weight:700;font-size:14px">Categories</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 40px;background:#050505">
      <div style="max-width:1280px;margin:0 auto">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:14px">Shop by Type / ${escapeHtml(title)}</p>
        <span style="display:inline-flex;align-items:center;padding:5px 12px;border-radius:999px;border:1px solid rgba(77,159,255,.3);background:rgba(77,159,255,.1);color:#4d9fff;font-family:Arial,sans-serif;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;margin-bottom:16px">Intake / Exhaust</span>
        <h1 style="margin:0 0 16px;font-size:clamp(3rem,12vw,4.5rem);line-height:.95;font-weight:800;letter-spacing:0;color:#fff">${escapeHtml(title)}</h1>
        <p style="max-width:672px;margin:0;color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:18px;line-height:1.55">${escapeHtml(description)}</p>
        ${boothTypeLinkParagraph()}
      </div>
    </section>
    <div style="height:48px;background:linear-gradient(180deg,#050505,#0d0d0d)"></div>
    <section style="padding:32px 16px 56px;background:#0d0d0d">
      <div style="max-width:1280px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px">${cards}</div>
    </section>
  </main>`;
}

function mervFiltersFallback(title, description) {
  const cards = mervFilterProducts.slice(0, 2).map((product, index) => {
    const imageNode = product.images?.edges?.[0]?.node;
    const imageUrl = shopProductCardImage(product, 480);
    const srcset = shopProductCardSrcset(product);
    const firstVariant = product.variants?.edges?.[0]?.node;
    const price = firstVariant?.price?.amount || product.priceRange?.minVariantPrice?.amount;
    const currency = firstVariant?.price?.currencyCode || product.priceRange?.minVariantPrice?.currencyCode || 'USD';
    const alt = shopProductCardAlt(product);
    return `<article style="overflow:hidden;border:1px solid #333;border-radius:12px;background:linear-gradient(135deg,#212121,#1a1a1a)">
        <a href="/product/${escapeHtml(product.handle)}" style="color:inherit;text-decoration:none">
          <div style="aspect-ratio:1/1;background:linear-gradient(135deg,#1f1f1f,#151515);border-bottom:1px solid #292929;display:flex;align-items:center;justify-content:center;overflow:hidden">
            ${imageUrl ? `<img src="${escapeHtml(imageUrl)}"${srcset ? ` srcset="${escapeHtml(srcset)}"` : ''} sizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)" alt="${escapeHtml(alt)}" width="480" height="480" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async" fetchpriority="${index === 0 ? 'high' : 'auto'}" style="width:100%;height:100%;object-fit:contain;padding:12px;box-sizing:border-box;filter:brightness(.95) contrast(1.05)" />` : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#6b7280">Image Coming Soon</div>'}
          </div>
          <div style="padding:16px">
            <h2 style="min-height:40px;margin:0 0 12px;font-family:Arial,sans-serif;font-size:15px;line-height:1.3;font-weight:700;color:#fff">${escapeHtml(product.title)}</h2>
            <p style="margin:0 0 14px;color:#60a5fa;font-family:Arial,sans-serif;font-weight:800">${price ? `$${escapeHtml(price)} <span style="font-size:12px;font-weight:400;color:rgba(255,255,255,.7)">${escapeHtml(currency)}</span>` : 'Current catalog item'}</p>
            <span style="display:flex;align-items:center;justify-content:center;min-height:36px;border-radius:8px;background:#3b82f6;color:#fff;font-family:Arial,sans-serif;font-size:14px;font-weight:700">View Product</span>
          </div>
        </a>
      </article>`;
  }).join('');

  return `<main data-seo-fallback id="merv-filters-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/shop-by-type" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-family:Arial,sans-serif;font-weight:700;font-size:14px">Categories</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 40px;background:#050505">
      <div style="max-width:1280px;margin:0 auto">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:14px">Shop by Type / ${escapeHtml(title)}</p>
        <span style="display:inline-flex;align-items:center;padding:5px 12px;border-radius:999px;border:1px solid rgba(77,159,255,.3);background:rgba(77,159,255,.1);color:#4d9fff;font-family:Arial,sans-serif;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;margin-bottom:16px">Intake</span>
        <h1 style="margin:0 0 16px;font-size:clamp(3rem,12vw,4.5rem);line-height:.95;font-weight:800;letter-spacing:0;color:#fff">${escapeHtml(title)}</h1>
        <p style="max-width:672px;margin:0;color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:18px;line-height:1.55">${escapeHtml(description)}</p>
      </div>
    </section>
    <div style="height:48px;background:linear-gradient(180deg,#050505,#0d0d0d)"></div>
    <section style="padding:32px 16px 56px;background:#0d0d0d">
      <div style="max-width:1280px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px">${cards}</div>
    </section>
  </main>`;
}

function northBayFallback(description) {
  return `<main data-seo-fallback id="north-bay-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/paint-booth-filters" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-weight:700;font-size:14px">Filters</a>
        </div>
      </div>
    </nav>
    <section style="position:relative;overflow:hidden;padding:112px 16px 64px;background:#050505">
      <img src="${logoUrl}" alt="" aria-hidden="true" width="420" height="127" decoding="async" style="position:absolute;right:0;top:64px;width:min(540px,60vw);height:auto;opacity:.045" />
      <div style="position:relative;max-width:1280px;margin:0 auto">
        <p style="margin:0 0 20px;color:rgba(255,255,255,.55);font-size:14px">Paint Booth Filters / North Bay and Sonoma County</p>
        <div style="max-width:880px">
          <span style="display:inline-flex;align-items:center;padding:6px 12px;border-radius:999px;border:1px solid rgba(96,165,250,.25);background:rgba(96,165,250,.1);color:#93c5fd;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;margin-bottom:20px">PFS home region</span>
          <h1 style="margin:0 0 20px;font-size:clamp(2.6rem,10vw,4.5rem);line-height:.95;font-weight:800;letter-spacing:0;color:#fff">Paint Booth Filters for the North Bay and Sonoma County</h1>
          <p style="margin:0;color:rgba(255,255,255,.65);font-size:20px;line-height:1.65;max-width:780px">${escapeHtml(description)}</p>
          <p style="margin:28px 0 0;color:rgba(255,255,255,.55);font-size:15px;line-height:1.6"><a href="/paint-booth-filters" style="color:#60a5fa;font-weight:700">Browse filter categories</a> · <a href="/contact" style="color:#60a5fa;font-weight:700">Request help</a></p>
        </div>
      </div>
    </section>
  </main>`;
}

function losAngelesFallback() {
  return `<main data-seo-fallback id="los-angeles-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/paint-booth-filters" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-weight:700;font-size:14px">Filters</a>
        </div>
      </div>
    </nav>
    <section style="position:relative;overflow:hidden;padding:112px 16px 64px;background:#050505">
      <img src="${logoUrl}" alt="" aria-hidden="true" width="420" height="127" decoding="async" style="position:absolute;right:0;top:64px;width:min(540px,60vw);height:auto;opacity:.045" />
      <div style="position:relative;max-width:1280px;margin:0 auto">
        <p style="margin:0 0 20px;color:rgba(255,255,255,.55);font-size:14px">Paint Booth Filters / Los Angeles County</p>
        <div style="max-width:880px">
          <span style="display:inline-flex;align-items:center;padding:6px 12px;border-radius:999px;border:1px solid rgba(96,165,250,.25);background:rgba(96,165,250,.1);color:#93c5fd;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;margin-bottom:20px">Southern California support</span>
          <h1 style="margin:0 0 20px;font-size:clamp(2.6rem,10vw,4.5rem);line-height:.95;font-weight:800;letter-spacing:0;color:#fff">Paint Booth Filters for Los Angeles County</h1>
          <p style="margin:0;color:rgba(255,255,255,.65);font-size:20px;line-height:1.65;max-width:780px">Los Angeles County supports a wide range of spray-finishing work, from collision and fleet operations to fabrication, aerospace supply, and specialty entertainment projects. High variety makes accurate filter records more useful than broad brand-only assumptions.</p>
          <p style="margin:28px 0 0;color:rgba(255,255,255,.55);font-size:15px;line-height:1.6"><a href="/paint-booth-filters" style="color:#60a5fa;font-weight:700">Browse filter categories</a> · <a href="/contact" style="color:#60a5fa;font-weight:700">Request help</a></p>
          <p style="margin:28px 0 0;color:rgba(255,255,255,.52);font-size:13px;line-height:1.4">Los Angeles · Long Beach · South Bay · San Fernando Valley · Los Angeles County</p>
        </div>
      </div>
    </section>
  </main>`;
}

function airflowFallback(route) {
  const page = airflowPages().find((item) => item.path === route.path);
  const heading = escapeHtml(routeHeading(route));
  const sections = (page?.sections || []).map((section) => {
    const paragraphs = section.paragraphs.map((paragraph) => `<p style="color:#c4c8d0;line-height:1.7">${escapeHtml(paragraph)}</p>`).join('');
    return `<h2 style="margin:28px 0 8px;color:#fff;font-size:1.4rem">${escapeHtml(section.heading)}</h2>${paragraphs}`;
  }).join('');
  const faqs = (page?.faqs || []).map((faq) => `<h3 style="margin:18px 0 6px;color:#fff">${escapeHtml(faq.question)}</h3><p style="color:#c4c8d0;line-height:1.7">${escapeHtml(faq.answer)}</p>`).join('');
  return `<main data-seo-fallback style="min-height:100vh;background:#040404;color:#fff;font-family:Arial,sans-serif;padding:48px 24px"><div style="max-width:880px;margin:0 auto"><p style="color:#60a5fa;font-weight:700">PFS FILTERS</p><h1 style="font-size:clamp(2rem,6vw,4rem);line-height:1.05">${heading}</h1><p style="color:#c4c8d0;line-height:1.7">${escapeHtml(route.description)}</p>${sections}<h2 style="margin:28px 0 8px;color:#fff">Questions</h2>${faqs}<p><a href="/downdraft-booth-filters" style="color:#60a5fa">Downdraft and side-downdraft filters</a> · <a href="/crossdraft-booth-filters" style="color:#60a5fa">Crossdraft paint booth filters</a> · <a href="/portable-paint-booth-filters" style="color:#60a5fa">Mobile and portable paint booth filters</a> · <a href="/exhaust-filters" style="color:#60a5fa">Exhaust pads and rolls</a> · <a href="/ceiling-filters" style="color:#60a5fa">Ceiling diffusion media</a> · <a href="/intake-filters" style="color:#60a5fa">Intake filters</a> · <a href="/filter-finder" style="color:#60a5fa">Filter finder</a></p></div></main>`;
}

function filterFinderFallback() {
  const boothTypes = [
    ['Downdraft', 'Air enters from the ceiling plenum and exits through floor grates or a pit.'],
    ['Crossdraft', 'Air flows horizontally from intake doors or a front wall to exhaust filters.'],
    ['Semi-Downdraft', 'Air enters from the front ceiling area and exits low in the rear wall.'],
    ['Side-Downdraft', 'Air enters from the ceiling and exits through side-wall exhaust plenums.'],
    ['Open Face', 'Open front with filtered exhaust through the rear wall for smaller parts.'],
    ['Prep Station', 'Open work area for sanding, masking, and prep work with filtered airflow.'],
  ];
  const cards = boothTypes.map(([label, copy]) => `<article style="overflow:hidden;border:1px solid rgba(255,255,255,.1);border-radius:16px;background:#0a0a0a">
      <div style="height:176px;padding:16px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,rgba(255,255,255,.025),transparent)">
        <div style="position:relative;width:100%;max-width:280px;height:100%;border:2px solid rgba(255,255,255,.45);border-radius:4px">
          <div style="position:absolute;left:12%;right:12%;top:18%;height:2px;background:rgba(96,165,250,.72)"></div>
          <div style="position:absolute;left:12%;right:12%;top:48%;height:2px;background:rgba(96,165,250,.72)"></div>
          <div style="position:absolute;left:12%;right:12%;top:78%;height:2px;background:rgba(96,165,250,.72)"></div>
          <div style="position:absolute;right:-10px;top:20%;bottom:20%;width:12px;border:1px solid rgba(251,146,60,.55);background:rgba(251,146,60,.12)"></div>
        </div>
      </div>
      <div style="padding:20px;border-top:1px solid rgba(255,255,255,.05)">
        <h2 style="margin:0 0 6px;color:#fff;font-size:24px;line-height:1;font-weight:800">${label}</h2>
        <p style="min-height:40px;margin:0 0 12px;color:rgba(255,255,255,.6);font-family:Arial,sans-serif;font-size:14px;line-height:1.45">${copy}</p>
        <p style="margin:0;color:rgba(147,197,253,.88);font-family:Arial,sans-serif;font-size:12px">Select booth type</p>
      </div>
    </article>`).join('');

  return `<main data-seo-fallback id="filter-finder-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/shop" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-weight:700;font-size:14px">Shop</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 32px;background:linear-gradient(180deg,#0a1628,#040404)">
      <div style="max-width:1024px;margin:0 auto;text-align:center">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:14px">Home / Filter Finder</p>
        <span style="display:inline-flex;align-items:center;padding:6px 12px;border-radius:999px;border:1px solid rgba(59,130,246,.24);background:rgba(59,130,246,.1);color:#93c5fd;font-family:Arial,sans-serif;font-size:12px;font-weight:700;margin-bottom:16px">FILTER FINDER · STEP 1 OF 4</span>
        <h1 style="margin:0 0 12px;font-size:clamp(2.6rem,11vw,4.5rem);line-height:.92;font-weight:800;letter-spacing:0;text-transform:uppercase;color:#fff">What kind of booth do you have?</h1>
        <p style="max-width:760px;margin:0 auto 24px;color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:18px;line-height:1.55">Pick the booth airflow type that matches yours. ${NATIONAL_LINE}</p>
        <div style="max-width:760px;margin:0 auto;text-align:left;color:#c4c8d0;font-family:Arial,sans-serif;font-size:16px;line-height:1.7">
          ${filterFinderCrawlerHtml()}
        </div>
      </div>
    </section>
    <section style="padding:0 16px 64px">
      <div style="max-width:1152px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px">${cards}</div>
    </section>
  </main>`;
}

function filterScannerFallback() {
  const steps = [
    ['1', 'Take a Photo', 'Photograph your existing filter — front, back, or the label.'],
    ['2', 'Review Candidates', 'Image analysis can narrow possible catalog matches but does not prove fitment.'],
    ['3', 'Verify and Order', 'Confirm the filter stage, label, and actual dimensions before adding a product to your cart.'],
  ];
  const cards = steps.map(([step, title, copy]) => `<article style="min-height:210px;border:1px solid rgba(255,255,255,.1);border-radius:14px;background:rgba(255,255,255,.03);padding:24px;text-align:center">
      <div style="width:64px;height:64px;margin:0 auto 16px;border-radius:16px;background:rgba(59,130,246,.1);display:flex;align-items:center;justify-content:center;color:#60a5fa;font-size:20px;font-weight:800">${step}</div>
      <h2 style="margin:0 0 8px;color:#fff;font-size:22px;line-height:1;font-weight:800">${title}</h2>
      <p style="margin:0;color:rgba(255,255,255,.58);font-family:Arial,sans-serif;font-size:14px;line-height:1.45">${copy}</p>
    </article>`).join('');

  return `<main data-seo-fallback id="filter-scanner-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/memberships" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-family:Arial,sans-serif;font-weight:700;font-size:14px">Memberships</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 40px;background:#050505">
      <div style="max-width:896px;margin:0 auto;text-align:center">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:14px">Home / AI Filter Scanner</p>
        <span style="display:inline-flex;align-items:center;padding:6px 12px;border-radius:999px;border:1px solid rgba(59,130,246,.22);background:rgba(59,130,246,.1);color:#60a5fa;font-family:Arial,sans-serif;font-size:14px;font-weight:700;margin-bottom:16px">AI-Powered</span>
        <h1 style="margin:0 0 16px;font-size:clamp(3rem,12vw,4.5rem);line-height:.95;font-weight:800;letter-spacing:0;color:#fff">Filter Scanner</h1>
        <p style="max-width:672px;margin:0 auto;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:20px;line-height:1.55">Photograph the filter and label to narrow catalog candidates. Verify the booth position and actual dimensions before ordering.</p>
      </div>
    </section>
    <div style="height:48px;background:linear-gradient(180deg,#050505,#0d0d0d)"></div>
    <section style="padding:32px 16px 56px;background:#0d0d0d">
      <div style="max-width:896px;margin:0 auto">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-bottom:24px">${cards}</div>
        <article style="min-height:260px;border-radius:14px;border:1px solid rgba(59,130,246,.22);background:linear-gradient(135deg,rgba(59,130,246,.07),rgba(59,130,246,.12));padding:32px;text-align:center">
          <h2 style="margin:0 0 10px;color:#fff;font-size:28px;line-height:1;font-weight:800">Available on Gold & Platinum Plans</h2>
          <p style="max-width:448px;margin:0 auto 22px;color:rgba(255,255,255,.58);font-family:Arial,sans-serif;font-size:16px;line-height:1.55">The AI Filter Scanner is included with Gold and Platinum memberships. Upgrade today to unlock instant filter identification, plus discounts on every order.</p>
          <p style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:0"><a href="/memberships" style="min-height:40px;min-width:184px;border-radius:8px;background:#3b82f6;display:inline-flex;align-items:center;justify-content:center;color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-size:14px;font-weight:800">View Membership Plans</a><a href="/auth" style="min-height:40px;min-width:152px;border-radius:8px;border:1px solid rgba(255,255,255,.22);display:inline-flex;align-items:center;justify-content:center;color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-size:14px;font-weight:800">Sign In to Your Account</a></p>
        </article>
      </div>
    </section>
  </main>`;
}

function polyesterMediaFallback(title, description) {
  return `<main data-seo-fallback id="polyester-media-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/shop-by-type" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-family:Arial,sans-serif;font-weight:700;font-size:14px">Categories</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 40px;background:#050505">
      <div style="max-width:1280px;margin:0 auto">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:14px">Shop by Type / ${escapeHtml(title)}</p>
        <span style="display:inline-flex;align-items:center;padding:5px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;margin-bottom:16px">Exhaust</span>
        <h1 style="margin:0 0 16px;font-size:clamp(3rem,12vw,4.5rem);line-height:.95;font-weight:800;letter-spacing:0;color:#fff">${escapeHtml(title)}</h1>
        <p style="max-width:672px;margin:0;color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:18px;line-height:1.55">${escapeHtml(description)}</p>
      </div>
    </section>
    <div style="height:100px;background:linear-gradient(to bottom,#050505,#0d0d0d)"></div>
    <section style="padding:48px 16px 56px;background:#0d0d0d">
      <div style="max-width:1280px;margin:0 auto;text-align:center;padding:64px 0">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin:0 auto 16px;display:block">
          <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
          <path d="M12 22V12" />
          <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" />
          <path d="m7.5 4.27 9 5.15" />
        </svg>
        <h2 style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:20px;font-weight:600;color:rgba(255,255,255,.6)">No products found</h2>
        <p style="margin:0 auto 24px;max-width:448px;color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:16px;line-height:1.5">We couldn't find any products in this category right now. Browse all products or check back soon.</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <a href="/shop" style="display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 16px;border-radius:8px;background:#3b82f6;color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-size:14px;font-weight:700">Browse All Products</a>
          <a href="/shop-by-type" style="display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 16px;border-radius:8px;border:1px solid rgba(255,255,255,.2);color:rgba(255,255,255,.6);text-decoration:none;font-family:Arial,sans-serif;font-size:14px;font-weight:700">All Categories</a>
        </div>
      </div>
    </section>
  </main>`;
}

function brandGuideFallback(route) {
  const guide = getBoothGuide(route.path.slice('/shop-by-booth/'.length));
  if (!guide) return '';
  const rows = guide.rows.map((row) => `<tr>
            <td style="padding:10px 12px;border-top:1px solid rgba(255,255,255,.08);color:#fff;font-weight:700">${escapeHtml(row.model)}</td>
            <td style="padding:10px 12px;border-top:1px solid rgba(255,255,255,.08);color:rgba(255,255,255,.75)">${escapeHtml(row.position)}</td>
            <td style="padding:10px 12px;border-top:1px solid rgba(255,255,255,.08);color:rgba(255,255,255,.75)">${escapeHtml(row.filterType)}</td>
            <td style="padding:10px 12px;border-top:1px solid rgba(255,255,255,.08);color:rgba(255,255,255,.75)">${escapeHtml(row.size)}</td>
            <td style="padding:10px 12px;border-top:1px solid rgba(255,255,255,.08);color:rgba(255,255,255,.75)">${escapeHtml(row.qty || '—')}</td>
          </tr>`).join('');
  const faqs = guide.faqs.map((faq) => `<h3 style="margin:18px 0 6px;font-size:18px">${escapeHtml(faq.question)}</h3><p style="margin:0;color:rgba(255,255,255,.75);line-height:1.6">${escapeHtml(faq.answer)}</p>`).join('');
  return `<main data-seo-fallback style="min-height:100vh;background:#040404;color:#fff;font-family:Arial,sans-serif;padding:48px 24px">
    <div style="max-width:1100px;margin:0 auto">
      <h1 style="font-size:clamp(2rem,6vw,3.5rem);line-height:1.05">${escapeHtml(routeHeading(route))}</h1>
      <p style="max-width:860px;color:#d1d5db;font-size:1.05rem;line-height:1.7">${escapeHtml(guide.intro)}</p>
      <h2 style="margin-top:36px">${escapeHtml(guide.name)} models and filter sizes</h2>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          <thead>
            <tr>
              <th style="text-align:left;padding:10px 12px;color:rgba(255,255,255,.55)">Model</th>
              <th style="text-align:left;padding:10px 12px;color:rgba(255,255,255,.55)">Position</th>
              <th style="text-align:left;padding:10px 12px;color:rgba(255,255,255,.55)">Filter type</th>
              <th style="text-align:left;padding:10px 12px;color:rgba(255,255,255,.55)">Size</th>
              <th style="text-align:left;padding:10px 12px;color:rgba(255,255,255,.55)">Qty</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <h2 style="margin-top:36px">${escapeHtml(guide.name)} filter questions</h2>
      ${faqs}
      <p style="margin-top:28px"><a href="/paint-booth-filters" style="color:#60a5fa">Paint booth filters</a> · <a href="/exhaust-filters" style="color:#60a5fa">Paint booth exhaust filters</a> · <a href="/category/aerospace-neshap-filters" style="color:#60a5fa">NESHAP filters</a> · <a href="/guides/filter-size-chart" style="color:#60a5fa">Filter size chart</a>${CROSSREF_PAGES.filter((page) => page.slug === guide.slug || page.also === guide.slug).map((page) => ` · <a href="${page.path}" style="color:#60a5fa">${escapeHtml(page.h1)}</a>`).join('')}</p>
    </div>
  </main>`;
}

function novaVertaFallback() {
  return `<main data-seo-fallback id="nova-verta-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/shop-by-booth" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-family:Arial,sans-serif;font-weight:700;font-size:14px">Booth Brands</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 40px;background:#050505">
      <div style="max-width:1280px;margin:0 auto">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:14px">Shop by Booth / Nova Verta</p>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap">
          <span style="font-family:Arial,sans-serif;font-size:12px;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.05);color:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.1)">Italy</span>
          <span style="font-family:Arial,sans-serif;font-size:12px;padding:4px 10px;border-radius:999px;background:rgba(77,159,255,.1);color:#4d9fff;border:1px solid rgba(77,159,255,.2)">Downdraft</span>
        </div>
        <h1 style="margin:0 0 16px;font-size:clamp(2.6rem,10vw,3.5rem);line-height:1.05;font-weight:800;letter-spacing:0;color:#fff">Nova Verta Paint Booth Filters</h1>
        <p style="max-width:768px;margin:0;color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:18px;line-height:1.55">Premium Italian booth manufacturer specializing in high-efficiency downdraft systems. Known for their advanced curing technology and energy-saving designs favored by luxury and exotic vehicle shops.</p>
        <div style="display:flex;flex-wrap:wrap;gap:16px;margin-top:24px;font-family:Arial,sans-serif">
          <span style="font-size:14px;color:rgba(255,255,255,.5)">Ceiling: <span style="color:rgba(255,255,255,.7)">6–12 months</span></span>
          <span style="font-size:14px;color:rgba(255,255,255,.5)">Intake: <span style="color:rgba(255,255,255,.7)">30–45 days</span></span>
          <span style="font-size:14px;color:rgba(255,255,255,.5)">Exhaust: <span style="color:rgba(255,255,255,.7)">70–100 days</span></span>
        </div>
      </div>
    </section>
    <div style="height:100px;background:linear-gradient(to bottom,#050505,#0d0d0d)"></div>
    <section style="padding:56px 16px;background:#0d0d0d">
      <div style="max-width:1280px;margin:0 auto">
        <h2 style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:24px;font-weight:700;color:#fff">Nova Verta Models</h2>
        <p style="margin:0 0 32px;color:rgba(255,255,255,.5);font-family:Arial,sans-serif;font-size:14px">Click any filter size to go directly to that product. Sizes marked with a call icon require a quote.</p>
        <div style="border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);border-radius:16px;padding:24px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:8px">
            <div>
              <h3 style="margin:0;font-family:Arial,sans-serif;font-size:18px;font-weight:700;color:#fff">Nova Verta Verto</h3>
              <span style="font-family:Arial,sans-serif;font-size:12px;color:rgba(255,255,255,.4)">Downdraft Booth</span>
            </div>
            <span style="font-family:Arial,sans-serif;font-size:12px;padding:4px 10px;border-radius:999px;background:rgba(77,159,255,.1);color:#4d9fff;border:1px solid rgba(77,159,255,.2)">Downdraft</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px">
            <div style="border:1px solid rgba(56,189,248,.2);background:rgba(56,189,248,.1);border-radius:12px;padding:12px">
              <span style="font-family:Arial,sans-serif;font-size:12px;font-weight:600;color:#7dd3fc">Ceiling / Diffusion Media</span>
              <div style="margin-top:8px;font-family:Arial,sans-serif;font-size:14px;color:rgba(255,255,255,.8)">38"×107"<br />38"×67"</div>
            </div>
            <div style="border:1px solid rgba(59,130,246,.2);background:rgba(59,130,246,.1);border-radius:12px;padding:12px">
              <span style="font-family:Arial,sans-serif;font-size:12px;font-weight:600;color:#93c5fd">Exhaust Arrestors</span>
              <div style="margin-top:8px;font-family:Arial,sans-serif;font-size:14px;color:rgba(255,255,255,.8)">20"×20"<br />20"×25"</div>
            </div>
            <div style="border:1px solid rgba(16,185,129,.2);background:rgba(16,185,129,.1);border-radius:12px;padding:12px">
              <span style="font-family:Arial,sans-serif;font-size:12px;font-weight:600;color:#6ee7b7">Pre-Filters</span>
              <div style="margin-top:8px;font-family:Arial,sans-serif;font-size:14px;color:rgba(255,255,255,.8)">24"×24"×2"</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>`;
}

function fiberglassVsTackyBlogFallback() {
  return `<main data-seo-fallback id="fiberglass-vs-tacky-blog-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/blog" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-family:Arial,sans-serif;font-weight:700;font-size:14px">Blog</a>
        </div>
      </div>
    </nav>
    <section style="padding:96px 16px 24px;background:#050505">
      <div style="max-width:896px;margin:0 auto;font-family:Arial,sans-serif">
        <p style="margin:0 0 8px;font-size:14px;color:rgba(255,255,255,.5)">Home › Blog › <span style="color:rgba(255,255,255,.8)">Fiberglass vs. Tacky Panel Filters</span></p>
        <span style="display:inline-flex;align-items:center;gap:8px;color:rgba(255,255,255,.6);font-size:14px;font-weight:600">← Back to Blog</span>
      </div>
    </section>
    <div style="height:100px;background:linear-gradient(to bottom,#050505,#0d0d0d)"></div>
    <section style="padding:48px 16px;background:#0d0d0d">
      <div style="max-width:896px;margin:0 auto">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:16px;font-family:Arial,sans-serif">
          <span style="font-size:12px;font-weight:600;padding:3px 10px;border-radius:6px;background:rgba(255,255,255,.1);color:rgba(255,255,255,.85)">Product Guide</span>
          <span style="font-size:14px;color:rgba(255,255,255,.7)">5 min read</span>
          <span style="font-size:14px;color:rgba(255,255,255,.7)">September 5, 2026</span>
        </div>
        <h1 style="margin:0 0 16px;font-size:clamp(2.25rem,7vw,3rem);line-height:1.15;font-weight:800;color:#fff">Fiberglass vs. Tacky Panel Filters</h1>
        <p style="max-width:768px;margin:0 0 24px;color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:20px;line-height:1.5">Fiberglass paint arrestors and tackified panel media are not automatically interchangeable. Compare the documented filter stage, dimensions, media, airflow direction, and equipment requirements before ordering.</p>
        <p style="margin:0 0 40px;font-family:Arial,sans-serif;font-size:14px;color:rgba(255,255,255,.7)">By <strong style="color:#fff">PFS Filters Editorial Team</strong></p>
        <div style="aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#151515">
          <img src="/images/cat_fiberglass_arrestors.png" alt="Fiberglass and tacky panel filter media comparison" width="1280" height="720" loading="eager" fetchpriority="high" decoding="async" style="width:100%;height:100%;object-fit:cover;display:block" />
        </div>
      </div>
    </section>
  </main>`;
}

function brandsFallback() {
  const brandCards = [
    ['PFS Filters', 'PFS Filters catalog products and replacement guidance, backed by the PFS Spray Booths team in Santa Rosa, California.', 'Spray Booth Specialists'],
    ['Andover Healthcare', 'Fiberglass and synthetic filter-media products represented in the current PFS catalog. Verify the product record and application before ordering.', 'Industrial Grade Media'],
    ['Koch Filter', 'MERV-rated filtration products represented in the current PFS catalog. Confirm the stage, rating, depth, and dimensions required by the equipment.', 'MERV-Rated Filters'],
    ['Permatron', 'Synthetic filtration products represented in the current PFS catalog. Use the current product data rather than a brand name alone to select media.', 'Synthetic Media'],
  ];
  const cards = brandCards.map(([name, copy, specialty]) => `<article style="border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);border-radius:16px;padding:24px;min-height:190px">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px">
        <h2 style="margin:0;color:#fff;font-size:26px;line-height:1;font-weight:800">${name}</h2>
        <span style="display:inline-flex;align-items:center;min-height:26px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.05);color:rgba(255,255,255,.55);padding:4px 8px;font-family:Arial,sans-serif;font-size:12px;white-space:nowrap">${specialty}</span>
      </div>
      <p style="margin:0 0 18px;color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:14px;line-height:1.6">${copy}</p>
      <a href="/shop" style="display:inline-flex;align-items:center;min-height:34px;border:1px solid rgba(255,255,255,.2);border-radius:8px;color:rgba(255,255,255,.75);text-decoration:none;padding:7px 12px;font-family:Arial,sans-serif;font-size:13px;font-weight:700">Shop Products</a>
    </article>`).join('');

  return `<main data-seo-fallback id="brands-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/shop" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-weight:700;font-size:14px">Shop</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 40px;background:#050505">
      <div style="max-width:1280px;margin:0 auto">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:14px">Home / Brands</p>
        <span style="display:inline-flex;align-items:center;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.05);color:rgba(255,255,255,.6);font-family:Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:16px">Trusted Brands</span>
        <h1 style="margin:0 0 16px;font-size:clamp(3rem,12vw,4.5rem);line-height:.92;font-weight:800;letter-spacing:0;text-transform:uppercase;color:#fff">Filter Brands We Carry</h1>
        <p style="max-width:672px;margin:0;color:rgba(255,255,255,.5);font-family:Arial,sans-serif;font-size:20px;line-height:1.55">Browse manufacturers represented in the current catalog, then verify the product record, filter stage, and dimensions before ordering.</p>
      </div>
    </section>
    <div style="height:48px;background:linear-gradient(180deg,#050505,#0d0d0d)"></div>
    <section style="padding:56px 16px;background:#0d0d0d">
      <div style="max-width:896px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px">${cards}</div>
    </section>
  </main>`;
}

function vitraFallback() {
  return `<main data-seo-fallback id="vitra-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/shop" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-weight:700;font-size:14px">Shop</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 40px;background:#050505">
      <div style="max-width:1280px;margin:0 auto">
        <p style="margin:0;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:14px">Home / Consumables / PFS VITRA</p>
      </div>
    </section>
    <div style="height:48px;background:linear-gradient(180deg,#050505,#0d0d0d)"></div>
    <section style="padding:56px 16px;background:#0d0d0d">
      <div style="max-width:1024px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:40px;align-items:start">
        <div style="aspect-ratio:1/1;min-height:320px;border:1px solid rgba(255,255,255,.1);border-radius:16px;background:rgba(255,255,255,.03);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px">
          <div style="width:80px;height:80px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.05);margin-bottom:24px"></div>
          <p style="margin:0 0 4px;color:rgba(255,255,255,.4);font-family:Arial,sans-serif;font-size:18px;font-weight:700">Image Coming Soon</p>
          <p style="margin:0;color:rgba(255,255,255,.25);font-family:Arial,sans-serif;font-size:14px">Product design in progress</p>
          <img src="${logoUrl}" alt="PFS Filters" width="420" height="127" decoding="async" style="width:128px;height:auto;opacity:.2;margin-top:32px" />
        </div>
        <div style="min-height:520px">
          <span style="display:inline-flex;align-items:center;min-height:26px;padding:4px 12px;border-radius:999px;border:1px solid rgba(59,130,246,.22);background:rgba(59,130,246,.1);color:#60a5fa;font-family:Arial,sans-serif;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;margin-bottom:12px">Consumables</span>
          <h1 style="margin:8px 0 8px;color:#fff;font-size:clamp(3rem,12vw,4.25rem);line-height:.95;font-weight:800;letter-spacing:0">PFS VITRA</h1>
          <p style="margin:0 0 24px;color:rgba(255,255,255,.5);font-family:Arial,sans-serif;font-size:20px">Glass Shield Washable Coating</p>
          <div style="display:flex;align-items:baseline;gap:12px;min-height:52px;margin-bottom:24px">
            <span style="color:#60a5fa;font-size:44px;font-weight:800">$80.00</span>
            <span style="color:rgba(255,255,255,.4);font-family:Arial,sans-serif;font-size:14px">USD</span>
          </div>
          <p style="min-height:112px;margin:0;padding-top:20px;border-top:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.7);font-family:Arial,sans-serif;font-size:16px;line-height:1.7">PFS VITRA is a professional-grade washable glass shield coating designed to protect your paint booth windows and glass surfaces from overspray buildup. Easy to apply, easy to remove — keeps your booth visibility crystal clear.</p>
          <div style="min-height:72px;margin-top:20px;padding-top:20px;border-top:1px solid rgba(255,255,255,.1);display:flex;align-items:center;gap:16px">
            <span style="color:rgba(255,255,255,.6);font-family:Arial,sans-serif;font-size:14px">Quantity:</span>
            <div style="width:116px;height:42px;border:1px solid rgba(255,255,255,.2);border-radius:8px"></div>
          </div>
          <div style="min-height:56px;margin-top:16px;border-radius:10px;background:#3b82f6;display:flex;align-items:center;justify-content:center;color:#fff;font-family:Arial,sans-serif;font-size:16px;font-weight:800">Add to Cart — $80.00</div>
          <div style="min-height:86px;margin-top:24px;border:1px solid rgba(255,255,255,.1);border-radius:12px;background:rgba(255,255,255,.03);padding:16px;color:rgba(255,255,255,.5);font-family:Arial,sans-serif;font-size:12px;line-height:1.6">PFS VITRA is currently being rebranded under the PFS Filters label. Product packaging and imagery will be updated soon.</div>
        </div>
      </div>
    </section>
  </main>`;
}

function automotiveIndustryFallback() {
  const stages = [
    ['Intake & Prefilter Media', '/intake-filters', 'Review documented incoming-air stages, airflow direction, depth, and actual dimensions.'],
    ['Ceiling & Diffusion Media', '/ceiling-filters', 'Compare media for the installed ceiling or supply-air stage in applicable booth configurations.'],
    ['Exhaust & Overspray Arrestors', '/exhaust-filters', 'Review fiberglass, pocket, and accordion-style media for documented overspray-capture stages.'],
    ['Filter Finder', '/filter-finder', 'Start with the booth type, manufacturer, model, stage, dimensions, and existing product information.'],
  ];
  const cards = stages.map(([name, href, copy]) => `<article style="border:1px solid rgba(255,255,255,.1);border-radius:14px;background:rgba(255,255,255,.035);padding:24px">
      <h2 style="margin:0 0 10px;color:#fff;font-size:22px;line-height:1.2">${name}</h2>
      <p style="margin:0 0 16px;color:rgba(255,255,255,.62);font-family:Arial,sans-serif;font-size:15px;line-height:1.6">${copy}</p>
      <a href="${href}" style="color:#60a5fa;font-family:Arial,sans-serif;font-size:14px;font-weight:700;text-decoration:none">Review this stage →</a>
    </article>`).join('');
  const faqItems = automotiveFilterFaqs.map((faq) => `<article style="border:1px solid rgba(255,255,255,.1);border-radius:12px;background:rgba(255,255,255,.025);padding:20px">
      <h3 style="margin:0 0 8px;color:#fff;font-size:18px;line-height:1.3">${escapeHtml(faq.question)}</h3>
      <p style="margin:0;color:rgba(255,255,255,.62);font-family:Arial,sans-serif;font-size:15px;line-height:1.65">${escapeHtml(faq.answer)}</p>
    </article>`).join('');

  return `<main data-seo-fallback id="automotive-industry-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="border-bottom:1px solid rgba(255,255,255,.08);background:rgba(0,0,0,.95)">
      <div style="height:96px;max-width:1280px;margin:0 auto;padding:0 16px;display:flex;align-items:center;justify-content:space-between">
        <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
        <a href="/shop" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-family:Arial,sans-serif;font-weight:700;font-size:14px">Shop Filters</a>
      </div>
    </nav>
    <section style="padding:64px 16px;background:radial-gradient(circle at 50% 20%,rgba(59,130,246,.14),transparent 55%),#050505">
      <div style="max-width:960px;margin:0 auto;text-align:center">
        <p style="margin:0 0 16px;color:#60a5fa;font-family:Arial,sans-serif;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase">Automotive Finishing</p>
        <h1 style="margin:0 0 18px;font-size:clamp(3rem,10vw,4.5rem);line-height:.98;font-weight:800;color:#fff">Automotive Paint Booth Filters &amp; Spray Booth Filters</h1>
        <p style="max-width:800px;margin:0 auto;color:rgba(255,255,255,.65);font-family:Arial,sans-serif;font-size:19px;line-height:1.65">Compare intake, ceiling, prefilter, and exhaust media for automotive paint booths. Start with the booth configuration and filter stage, then verify dimensions and product requirements before ordering.</p>
        <p style="margin:28px 0 0;font-family:Arial,sans-serif"><a href="/shop" style="display:inline-flex;min-height:44px;align-items:center;border-radius:8px;background:#3b82f6;padding:0 20px;color:#fff;font-weight:700;text-decoration:none">Shop Current Filters</a> <a href="/contact" style="display:inline-flex;min-height:44px;align-items:center;margin-left:10px;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:0 20px;color:#fff;font-weight:700;text-decoration:none">Request Fitment Review</a></p>
      </div>
    </section>
    <section style="padding:56px 16px;background:#0d0d0d">
      <div style="max-width:1120px;margin:0 auto">
        <h2 style="margin:0 0 10px;text-align:center;color:#fff;font-size:32px">Compare the Installed Filter Stage First</h2>
        <p style="max-width:720px;margin:0 auto 32px;text-align:center;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;line-height:1.6">A size match alone does not establish fit or suitability. Use the current booth documentation and product record for the stage being replaced.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px">${cards}</div>
      </div>
    </section>
    <section style="padding:56px 16px;background:#050505">
      <div style="max-width:880px;margin:0 auto">
        <h2 style="margin:0 0 18px;color:#fff;font-size:30px">Information to Gather Before Ordering</h2>
        <ul style="margin:0;padding-left:22px;color:rgba(255,255,255,.65);font-family:Arial,sans-serif;font-size:16px;line-height:1.9">
          <li>Booth manufacturer, model, serial or equipment-tag information</li>
          <li>Booth configuration and exact filter position</li>
          <li>Installed opening and existing filter width, height, and depth</li>
          <li>Frame style, media format, airflow direction, labels, and part numbers</li>
          <li>Clear photos and the quantity required</li>
        </ul>
        <p style="margin:24px 0 0;border:1px solid rgba(251,146,60,.25);border-radius:12px;background:rgba(251,146,60,.06);padding:18px;color:rgba(255,255,255,.65);font-family:Arial,sans-serif;line-height:1.65">There is no universal replacement interval, and a replacement filter does not by itself establish facility compliance. Follow the booth and filter instructions and obtain site-specific review when needed.</p>
      </div>
    </section>
    <section style="padding:56px 16px;background:#0d0d0d">
      <div style="max-width:880px;margin:0 auto">
        <h2 style="margin:0 0 10px;text-align:center;color:#fff;font-size:32px">Automotive Filter Questions</h2>
        <p style="margin:0 auto 28px;text-align:center;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;line-height:1.6">Practical answers for identifying, measuring, and replacing paint booth filter media.</p>
        <div style="display:grid;gap:12px">${faqItems}</div>
      </div>
    </section>
    <section style="padding:24px 16px 56px;background:#050505">
      <div style="max-width:880px;margin:0 auto;font-family:Arial,sans-serif">
        ${industryHtml('/industries/automotive-paint-booth-filters')}
      </div>
    </section>
  </main>`;
}

function industryHtml(pathname) {
  const page = industryContent.get(pathname);
  if (!page) return '';
  const sections = page.sections.map((section) => {
    const paragraphs = section.paragraphs.filter(Boolean).map((paragraph) => `<p style="margin:0 0 14px;color:#c4c8d0;line-height:1.7">${richHtml(paragraph)}</p>`).join('');
    return `<h2 style="margin:28px 0 8px;font-size:1.35rem;color:#fff">${escapeHtml(section.heading)}</h2>${paragraphs}${tableHtml(section.table)}`;
  }).join('');
  const faqs = page.faqs.map((faq) => `<h3 style="margin:18px 0 6px;color:#fff">${escapeHtml(faq.question)}</h3><p style="margin:0 0 14px;color:#c4c8d0;line-height:1.7">${escapeHtml(faq.answer)}</p>`).join('');
  return `${sections}<h2 style="margin:28px 0 8px;font-size:1.35rem;color:#fff">Questions</h2>${faqs}<p><a href="/bulk-paint-booth-filters" style="color:#60a5fa">Bulk paint booth filter orders</a> · <a href="/filter-rotation-program" style="color:#60a5fa">Filter rotation program</a></p>${strongPageLinks()}`;
}

function industryLandingFallback(route) {
  const heading = escapeHtml(routeHeading(route));
  return `<main data-seo-fallback style="min-height:100vh;background:#040404;color:#fff;font-family:Arial,sans-serif;padding:48px 24px">
    <div style="max-width:880px;margin:0 auto">
      <p style="color:#60a5fa;font-weight:700">PFS FILTERS</p>
      <h1 style="font-size:clamp(2rem,6vw,4rem);line-height:1.05">${heading}</h1>
      <p style="max-width:760px;color:#c4c8d0;font-size:1.1rem;line-height:1.7">${escapeHtml(route.description)}</p>
      ${industryHtml(route.path)}
    </div>
  </main>`;
}

function aerospaceFallback() {
  const product = firstAerospaceProduct;
  const imageNode = product?.images?.edges?.[0]?.node;
  const imageUrl = product ? shopProductCardImage(product, 480) : '';
  const srcset = product ? shopProductCardSrcset(product) : '';
  const price = product?.priceRange?.minVariantPrice?.amount;
  const currency = product?.priceRange?.minVariantPrice?.currencyCode || 'USD';
  const alt = product ? shopProductCardAlt(product, 'Aerospace-grade filtration media') : 'Aerospace-grade filtration media';
  const card = product ? `<article style="overflow:hidden;border:1px solid #333;border-radius:12px;background:linear-gradient(135deg,#212121,#1a1a1a)">
        <a href="/product/${escapeHtml(product.handle)}" style="color:inherit;text-decoration:none">
          <div style="aspect-ratio:1/1;background:linear-gradient(135deg,#1f1f1f,#151515);border-bottom:1px solid #292929;display:flex;align-items:center;justify-content:center;overflow:hidden">
            ${imageUrl ? `<img src="${escapeHtml(imageUrl)}"${srcset ? ` srcset="${escapeHtml(srcset)}"` : ''} sizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)" alt="${escapeHtml(alt)}" width="480" height="480" loading="eager" decoding="async" fetchpriority="high" style="width:100%;height:100%;object-fit:contain;padding:12px;box-sizing:border-box;filter:brightness(.95) contrast(1.05)" />` : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#6b7280">Image Coming Soon</div>'}
          </div>
          <div style="padding:16px">
            <h2 style="min-height:40px;margin:0 0 12px;font-family:Arial,sans-serif;font-size:15px;line-height:1.3;font-weight:700;color:#fff">${escapeHtml(product.title)}</h2>
            <p style="margin:0 0 14px;color:#60a5fa;font-family:Arial,sans-serif;font-weight:800">${price ? `$${escapeHtml(price)} <span style="font-size:12px;font-weight:400;color:rgba(255,255,255,.7)">${escapeHtml(currency)}</span>` : 'Aerospace filtration media'}</p>
            <span style="display:flex;align-items:center;justify-content:center;min-height:36px;border-radius:8px;background:#3b82f6;color:#fff;font-family:Arial,sans-serif;font-size:14px;font-weight:700">View Product</span>
          </div>
        </a>
      </article>` : '';

  return `<main data-seo-fallback id="aerospace-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <nav style="position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(0,0,0,.95);border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="max-width:1280px;margin:0 auto;padding:0 16px">
        <div style="height:96px;display:flex;align-items:center;justify-content:space-between">
          <a href="/" aria-label="PFS Filters home"><img src="${logoUrl}" alt="PFS Filters" width="420" height="127" fetchpriority="high" decoding="async" style="display:block;height:64px;width:auto" /></a>
          <a href="/shop" style="color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:9px 14px;font-family:Arial,sans-serif;font-weight:700;font-size:14px">Shop</a>
        </div>
      </div>
    </nav>
    <section style="padding:112px 16px 40px;background:#050505">
      <div style="max-width:1280px;margin:0 auto;text-align:center">
        <p style="margin:0 0 16px;color:rgba(255,255,255,.55);font-family:Arial,sans-serif;font-size:14px">Industries / Aerospace Filters</p>
        <span style="display:inline-flex;align-items:center;padding:6px 12px;border-radius:999px;border:1px solid rgba(59,130,246,.22);background:rgba(59,130,246,.1);color:rgba(255,255,255,.8);font-family:Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:16px">Aerospace & MRO Filtration</span>
        <h1 style="margin:0 0 16px;font-size:clamp(3rem,12vw,4.25rem);line-height:.95;font-weight:800;letter-spacing:0;color:#fff">Aerospace Paint Booth Filters</h1>
        <p style="max-width:768px;margin:0 auto;color:rgba(255,255,255,.62);font-family:Arial,sans-serif;font-size:20px;line-height:1.55">High-efficiency filtration media engineered for aircraft finishing, MRO hangars, and NESHAP-regulated aerospace environments. From ceiling diffusion to multi-stage exhaust capture.</p>
        <p style="max-width:672px;margin:12px auto 0;color:rgba(255,255,255,.36);font-family:Arial,sans-serif;font-size:14px;line-height:1.5">HEPA-XFP™ multi-pocket bags · NESHAP 319 final-stage bags · CG100 2-pocket bags · ME/PT intake panels · SFR blankets · CPA roll media</p>
      </div>
    </section>
    <div style="height:48px;background:linear-gradient(180deg,#050505,#0d0d0d)"></div>
    <section style="padding:32px 16px 56px;background:#0d0d0d">
      <div style="max-width:1280px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px">${card}</div>
    </section>
  </main>`;
}

function kochProductDetailsFallback(handle) {
  const details = kochProductDetails[handle];
  if (!details) return '';

  const highlights = details.highlights.map((item) => `
    <div style="padding:12px;border:1px solid rgba(255,255,255,.07);border-radius:10px;background:rgba(255,255,255,.025)">
      <div style="font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.45)">${escapeHtml(item.label)}</div>
      <div style="margin-top:4px;font-size:14px;line-height:1.5;color:rgba(255,255,255,.9)">${escapeHtml(item.value)}</div>
    </div>`).join('');
  const sections = details.sections.map((section) => {
    const paragraphs = section.paragraphs.map((paragraph) => `<p style="margin:8px 0 0;color:rgba(255,255,255,.7);font-size:14px;line-height:1.65">${escapeHtml(paragraph)}</p>`).join('');
    const bullets = section.bullets.length
      ? `<ul style="margin:8px 0 0;padding-left:20px;color:rgba(255,255,255,.7);font-size:14px;line-height:1.65">${section.bullets.map((bullet) => `<li style="margin-top:6px">${escapeHtml(bullet)}</li>`).join('')}</ul>`
      : '';
    return `<section style="margin-top:20px"><h2 style="margin:0;color:#fff;font-size:16px">${escapeHtml(section.heading)}</h2>${paragraphs}${bullets}</section>`;
  }).join('');

  return `<details style="margin:0 0 24px;border:1px solid rgba(255,255,255,.1);border-radius:16px;background:#111;overflow:hidden">
    <summary style="cursor:pointer;padding:16px 20px;color:#fff;font-weight:700">${escapeHtml(details.title)}<span style="display:block;margin-top:5px;color:rgba(255,255,255,.6);font-size:14px;font-weight:400;line-height:1.5">${escapeHtml(details.summary)}</span></summary>
    <div style="padding:4px 20px 20px;border-top:1px solid rgba(255,255,255,.1)">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-top:16px">${highlights}</div>
      ${sections}
      <p style="margin:20px 0 0;padding-top:12px;border-top:1px solid rgba(255,255,255,.08);color:rgba(255,255,255,.5);font-size:12px;line-height:1.5">${escapeHtml(details.sourceLabel)} · <a href="/contact" style="color:#60a5fa">Contact PFS Filters</a> for fit or submittal help.</p>
    </div>
  </details>`;
}

function aerospaceNeshapSizeLinks() {
  const handles = shopifyCollections[AEROSPACE_NESHAP_CATEGORY]?.handles || [];
  return handles.map((handle) => {
    const product = products.find((candidate) => candidate.handle === handle);
    if (!product) return '';
    return `<li style="margin:8px 0"><a href="/product/${escapeHtml(product.handle)}" style="color:#93c5fd">${escapeHtml(product.title)}</a></li>`;
  }).join('');
}

function shopIndividualSizesMarkup() {
  return `<section style="padding:8px 16px 48px;background:#0d0d0d">
    <div style="max-width:1280px;margin:0 auto;font-family:Arial,sans-serif">
      <h2 style="margin:0 0 8px;color:#fff;font-size:28px">Shop individual sizes</h2>
      <p style="margin:0 0 16px"><a href="/category/${AEROSPACE_NESHAP_CATEGORY}" style="color:#60a5fa;font-weight:700">Aerospace &amp; NESHAP Filters</a></p>
      <ul style="margin:0;padding-left:20px;line-height:1.6">${aerospaceNeshapSizeLinks()}</ul>
    </div>
  </section>`;
}

function collectionCategoryFallback(route) {
  const heading = escapeHtml(routeHeading(route));
  const description = escapeHtml(stripMarkdown(route.description));
  const handles = shopifyCollections[AEROSPACE_NESHAP_CATEGORY]?.handles || [];
  const facts = handles.map((handle) => {
    const product = products.find((candidate) => candidate.handle === handle);
    if (!product) return '';
    const variants = (product.variants?.edges || []).map((edge) => edge.node).filter((node) => node?.price?.amount);
    const detail = variants.map((node) => {
      const label = node.title && node.title.toLowerCase() !== 'default title' ? `${node.title}: ` : '';
      return `${label}$${Number(node.price.amount).toFixed(2)}`;
    }).join('; ');
    const text = stripMarkdown(product.description || '');
    const lead = text ? `${text.slice(0, 280).replace(/\s+\S*$/, '')}. ` : '';
    return `<h2 style="margin:28px 0 8px;font-size:1.25rem;color:#fff">${escapeHtml(product.title)}</h2><p style="color:#c4c8d0;line-height:1.7">${escapeHtml(lead)}Catalog price${variants.length > 1 ? 's' : ''}: ${escapeHtml(detail)}. <a href="/product/${escapeHtml(product.handle)}" style="color:#60a5fa">View ${escapeHtml(product.title)}</a></p>`;
  }).join('');
  return `<main data-seo-fallback id="aerospace-neshap-category-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:Arial,sans-serif;padding:48px 24px">
    <div style="max-width:880px;margin:0 auto">
      <p style="color:#60a5fa;font-weight:700">PFS FILTERS</p>
      <h1 style="font-size:clamp(2rem,6vw,4rem);line-height:1.05">${heading}</h1>
      <p style="max-width:760px;color:#c4c8d0;font-size:1.1rem;line-height:1.7">${description}</p>
      <p style="color:#c4c8d0;line-height:1.7">These are the products currently grouped in the aerospace and NESHAP filters collection. The names, sizes, and prices below are the catalog records. Buying one does not make a facility compliant with Method 319, NESHAP Subpart HHHHHH, or a permit. The NESHAP filter guide explains that limit.</p>
      ${facts}
      ${strongPageLinks()}
    </div>
  </main>`;
}

function aerospaceIndustryFallback(route) {
  const heading = escapeHtml(routeHeading(route));
  const description = escapeHtml(stripMarkdown(route.description));
  return `<main data-seo-fallback id="aerospace-industry-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <section style="padding:32px 16px 24px;background:#050505">
      <div style="max-width:880px;margin:0 auto">
        <p style="color:#60a5fa;font-weight:700">PFS FILTERS</p>
        <h1 style="font-size:clamp(2rem,6vw,4rem);line-height:1.05">${heading}</h1>
        <p style="max-width:760px;color:#c4c8d0;font-size:1.1rem;line-height:1.7">${description}</p>
      </div>
    </section>
    ${shopIndividualSizesMarkup()}
  </main>`;
}

function productSpecTable(product) {
  const rows = catalogSpecRows(product, kochProductDetails[product.handle]);
  if (!rows.length) return '';
  const body = rows.map((row) => `<tr><th scope="row" style="text-align:left;padding:8px 12px 8px 0;border-bottom:1px solid rgba(255,255,255,.12);color:#fff;font-weight:700">${escapeHtml(row.name)}</th><td style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,.12);color:#c4c8d0">${escapeHtml(row.value)}</td></tr>`).join('');
  return `<h2 style="margin:28px 0 8px;font-size:1.25rem;color:#fff">Catalog specifications</h2><table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:15px"><tbody>${body}</tbody></table><p style="color:#9ca3af;font-size:14px">Prices are the catalog snapshot and do not include shipping. A per-piece figure is the case price divided by the pack count written in that variant title.</p>`;
}

function productCatalogFacts(product) {
  if (!product) return '';
  const variants = (product.variants?.edges || []).map((edge) => edge.node).filter((node) => node?.price?.amount);
  const priced = variants.map((node) => {
    const label = node.title && node.title.toLowerCase() !== 'default title' ? node.title : product.title;
    return `${label} at $${Number(node.price.amount).toFixed(2)}`;
  }).join('; ');
  const links = [];
  for (const [slug, collection] of Object.entries(shopifyCollections)) {
    const handles = collection.handles || [];
    if (!handles.includes(product.handle)) continue;
    links.push(`<a href="/category/${slug}" style="color:#60a5fa">${escapeHtml(collection.title || slug)}</a>`);
    for (const handle of handles) {
      if (handle === product.handle) continue;
      const sibling = products.find((item) => item.handle === handle);
      if (!sibling) continue;
      links.push(`<a href="/product/${escapeHtml(handle)}" style="color:#60a5fa">${escapeHtml(sibling.title)}</a>`);
    }
  }
  if (product.handle === 'koch-spraystop-stk10-61x90-roll') {
    links.push('<a href="/category/polyester-media" style="color:#60a5fa">Polyester media</a>');
    links.push('<a href="/exhaust-filters" style="color:#60a5fa">Exhaust filters</a>');
  }
  if (product.handle === '53x112-volz-sfr-ceiling-filter-blanket-4-bag') {
    links.push('<a href="/ceiling-filters" style="color:#60a5fa">Ceiling filters</a>');
  }
  const reading = '<a href="/blog/clogged-paint-booth-filters" style="color:#60a5fa">what clogged filters do</a> · <a href="/blog/booth-filter-maintenance-checklist" style="color:#60a5fa">maintenance checklist</a>';
  return `<p style="margin:0 0 16px;max-width:640px;color:rgba(255,255,255,.7);font-size:15px;line-height:1.6">${priced ? `Catalog variants: ${escapeHtml(priced)}. ` : ''}Prices do not include shipping. ${links.length ? `${links.join(' · ')}. ` : ''}${reading}.</p>`;
}

// Generic, data-driven fallback for ANY /product/:handle route — looks the
// handle up in the parsed snapshot instead of hardcoding per-product markup.
function genericProductFallback(route) {
  const handle = route.path.replace('/product/', '');
  const product = products.find((p) => p.handle === handle);
  const title = product?.title || route.title;
  const description = product?.description || route.description;
  const variant = product?.variants?.edges?.[0]?.node;
  const priceAmount = variant?.price?.amount ?? product?.priceRange?.minVariantPrice?.amount;
  const numericPrice = Number(priceAmount);
  const price = Number.isFinite(numericPrice) ? numericPrice.toFixed(2) : null;
  const currency = variant?.price?.currencyCode || product?.priceRange?.minVariantPrice?.currencyCode || 'USD';
  const inStock = variant ? variant.availableForSale : true;
  const imageUrl = product ? shopProductCardImage(product, 800) : '';
  const srcset = product ? shopProductCardSrcset(product) : '';
  const isMembershipProduct = handle.endsWith('-membership');
  const isKochProduct = !!kochProductDetails[handle];
  const productDetailsMarkup = kochProductDetailsFallback(handle);
  const imageAlt = isMembershipProduct
    ? `${title} membership badge`
    : (product ? shopProductCardAlt(product, title) : title);

  const priceMarkup = price
    ? `<div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
            <span style="font-size:28px;font-weight:700;color:#60a5fa">$${price}</span>
            <span style="color:rgba(255,255,255,.5)">${escapeHtml(currency)}</span>
            <span style="font-size:12px;font-weight:600;padding:3px 10px;border-radius:999px;background:${inStock ? 'rgba(34,197,94,.15)' : 'rgba(255,255,255,.1)'};color:${inStock ? '#4ade80' : 'rgba(255,255,255,.6)'}">${inStock ? 'Available to Order' : 'Currently Unavailable'}</span>
          </div>`
    : '';
  const descriptionMarkup = description
    ? `<p style="margin:0 0 24px;max-width:560px;color:rgba(255,255,255,.7);font-size:16px;line-height:1.6">${escapeHtml(stripMarkdown(description))}</p>`
    : '';
  const imageMarkup = imageUrl
    ? `<img src="${escapeHtml(imageUrl)}"${srcset ? ` srcset="${escapeHtml(srcset)}"` : ''} sizes="(min-width: 1024px) 50vw, 100vw" alt="${escapeHtml(imageAlt)}" width="${isMembershipProduct ? 720 : isKochProduct ? 960 : 800}" height="${isMembershipProduct ? 960 : isKochProduct ? 960 : 800}" loading="eager" fetchpriority="high" decoding="async" style="width:100%;height:100%;max-width:${isKochProduct ? '400px' : 'none'};max-height:${isKochProduct ? '400px' : 'none'};object-fit:${isMembershipProduct || isKochProduct ? 'contain' : 'cover'};${isMembershipProduct ? 'padding:24px;box-sizing:border-box;' : ''}display:block" />`
    : '';

  return `<main data-seo-fallback id="product-fallback" style="min-height:100vh;background:#040404;color:#fff;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif">
    <div style="height:48px;background:linear-gradient(to bottom,#050505,#0d0d0d)"></div>
    <section style="padding:40px 16px;background:#0d0d0d">
      <div style="max-width:1280px;margin:0 auto;display:grid;gap:48px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
        <div>
          <div style="aspect-ratio:1/1;border-radius:12px;overflow:hidden;background:#161616;border:1px solid rgba(255,255,255,.07);margin-bottom:16px;${isKochProduct ? 'display:flex;align-items:center;justify-content:center;' : ''}">
            ${imageMarkup}
          </div>
        </div>
        <div style="font-family:Arial,sans-serif">
          <h1 style="margin:0 0 12px;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif;font-size:clamp(1.75rem,6vw,2.25rem);line-height:1.15;font-weight:800;color:#fff">${escapeHtml(title)}</h1>
          ${priceMarkup}
          ${descriptionMarkup}
          ${productCatalogFacts(product)}
          ${productSpecTable(product)}
          ${productDetailsMarkup}
          <div style="min-height:48px;max-width:420px;border-radius:8px;background:#3b82f6;display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px;font-weight:800">Add to Cart</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:32px;max-width:420px">
            ${['Fulfillment Timing', 'Sizing Help', 'Custom Requests'].map((label) => `<div style="min-height:76px;text-align:center;padding:12px;background:#161616;border:1px solid rgba(255,255,255,.07);border-radius:10px"><p style="margin:0;font-size:12px;font-weight:600;color:rgba(255,255,255,.9)">${label}</p></div>`).join('')}
          </div>
        </div>
      </div>
    </section>
    ${handle === AEROSPACE_NESHAP_PARENT_HANDLE ? shopIndividualSizesMarkup() : ''}
  </main>`;
}

function writeRouteLastmod() {
  const dates = {};
  for (const route of routes) {
    if (route.noindex || (route.canonicalPath || route.path) !== route.path || !route.lastmod) continue;
    dates[route.path] = route.lastmod;
  }
  fs.writeFileSync(path.join(root, 'client/src/data/routeLastmod.json'), `${JSON.stringify(dates, null, 2)}\n`);
}

function writeSourceAssets() {
  fs.mkdirSync(publicDir, { recursive: true });
  writeRouteLastmod();
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml());
  fs.writeFileSync(path.join(publicDir, 'feed.xml'), rssXml());
  fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsText(false));
  fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsText(true));
  fs.writeFileSync(path.join(publicDir, 'products.json'), publicProductJson());
  const indexableRouteCount = routes.filter((route) => !route.noindex).length;
  console.log(`Generated source SEO assets for ${indexableRouteCount} indexable routes.`);
}

function withCrawlerCopy(fallback, route) {
  if (!fallback || route?.noindex) return fallback;
  if (mainFallbackWordCount(fallback) >= 250) return fallback;
  const copy = pageCopyHtml(route.path);
  if (!copy) return fallback;
  if (!/<\/main>/i.test(fallback)) return `${fallback}${copy}`;
  return fallback.replace(/<\/main>/i, `${copy}</main>`);
}

function bingVerificationTag() {
  const token = String(process.env.BING_MSVALIDATE_01 || '').trim();
  if (!token) return '';
  if (!/^[A-Za-z0-9_-]{8,128}$/.test(token)) {
    throw new Error('BING_MSVALIDATE_01 must be the Bing msvalidate.01 token and nothing else');
  }
  return `    <meta name="msvalidate.01" content="${token}" />\n`;
}

function replaceMeta(html, route) {
  const url = absoluteUrl(route.canonicalPath || route.path);
  const image = route.image || 'https://www.pfsfilters.com/media/pfs-hero-poster-desktop.webp';
  const imageWidth = route.imageWidth || 1600;
  const imageHeight = route.imageHeight || 900;
  const imageAlt = escapeHtml(route.imageAlt || route.title);
  const title = escapeHtml(route.title);
  const description = escapeHtml(stripMarkdown(route.description));
  const robots = route.noindex
    ? 'noindex,nofollow'
    : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
  let output = html
    .replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title data-seo-generated>${title}</title>`)
    .replace(/<meta[^>]+name="description"[^>]*>/i, `<meta data-seo-generated name="description" content="${description}" />`)
    .replace(/<meta[^>]+name="robots"[^>]*>/i, `<meta data-seo-generated name="robots" content="${robots}" />`)
    .replace(/<link[^>]+rel="canonical"[^>]*>/i, `<link data-seo-generated rel="canonical" href="${escapeHtml(url)}" />`)
    .replace(/<meta[^>]+property="og:title"[^>]*>/i, `<meta data-seo-generated property="og:title" content="${title}" />`)
    .replace(/<meta[^>]+property="og:description"[^>]*>/i, `<meta data-seo-generated property="og:description" content="${description}" />`)
    .replace(/<meta[^>]+property="og:type"[^>]*>/i, `<meta data-seo-generated property="og:type" content="${route.ogType || 'website'}" />`)
    .replace(/<meta[^>]+property="og:url"[^>]*>/i, `<meta data-seo-generated property="og:url" content="${escapeHtml(url)}" />`)
    .replace(/<meta[^>]+property="og:image"[^>]*>/i, `<meta data-seo-generated property="og:image" content="${escapeHtml(image)}" />`)
    .replace(/<meta[^>]+property="og:image:width"[^>]*>/i, `<meta data-seo-generated property="og:image:width" content="${imageWidth}" />`)
    .replace(/<meta[^>]+property="og:image:height"[^>]*>/i, `<meta data-seo-generated property="og:image:height" content="${imageHeight}" />`)
    .replace(/<meta[^>]+property="og:image:alt"[^>]*>/i, `<meta data-seo-generated property="og:image:alt" content="${imageAlt}" />`)
    .replace(/<meta[^>]+name="twitter:title"[^>]*>/i, `<meta data-seo-generated name="twitter:title" content="${title}" />`)
    .replace(/<meta[^>]+name="twitter:description"[^>]*>/i, `<meta data-seo-generated name="twitter:description" content="${description}" />`)
    .replace(/<meta[^>]+name="twitter:image"[^>]*>/i, `<meta data-seo-generated name="twitter:image" content="${escapeHtml(image)}" />`)
    .replace(/<meta[^>]+name="twitter:image:alt"[^>]*>/i, `<meta data-seo-generated name="twitter:image:alt" content="${imageAlt}" />`);

  const bingTag = bingVerificationTag();
  if (bingTag && !output.includes('name="msvalidate.01"')) {
    output = output.replace('</head>', `${bingTag}  </head>`);
  }
  if (route.schema) {
    output = output.replace('</head>', `    <script data-seo-generated type="application/ld+json">${JSON.stringify(route.schema).replace(/</g, '\\u003c')}</script>\n  </head>`);
  }
  if (route.path === '/') {
    output = output.replace(
      /(<meta name="viewport"[^>]*>\r?\n)/i,
      `$1    ${heroPosterPreload}\n`,
    );
    output = deferMainStylesheet(output);
  }
  if (route.path === '/shop') {
    const firstProduct = products.find((product) => product.images?.edges?.[0]?.node?.url);
    if (firstProduct) {
      const preloadImage = shopProductCardImage(firstProduct, 480);
      const preloadSrcset = shopProductCardSrcset(firstProduct);
      output = output.replace(
        /(<meta name="viewport"[^>]*>\r?\n)/i,
        `$1    <link rel="preload" as="image" href="${escapeHtml(preloadImage)}"${preloadSrcset ? ` imagesrcset="${escapeHtml(preloadSrcset)}" imagesizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)"` : ''} fetchpriority="high" />\n`,
      );
    }
    output = deferMainStylesheet(output);
  }
  if (route.path === '/intake-filters') {
    output = output.replace(
      /(<meta name="viewport"[^>]*>\r?\n)/i,
      `$1    ${logoPreload}\n`,
    );
    output = deferMainStylesheet(output);
  }
  if (route.path === '/category/ceiling-blankets') {
    if (firstCeilingBlanketsProduct) {
      const preloadImage = shopProductCardImage(firstCeilingBlanketsProduct, 480);
      const preloadSrcset = shopProductCardSrcset(firstCeilingBlanketsProduct);
      output = output.replace(
        /(<meta name="viewport"[^>]*>\r?\n)/i,
        `$1    <link rel="preload" as="image" href="${escapeHtml(preloadImage)}"${preloadSrcset ? ` imagesrcset="${escapeHtml(preloadSrcset)}" imagesizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)"` : ''} fetchpriority="high" />\n`,
      );
    }
    output = deferMainStylesheet(output);
  }
  if (route.path === '/category/roll-media') {
    if (firstRollMediaProduct) {
      const preloadImage = shopProductCardImage(firstRollMediaProduct, 480);
      const preloadSrcset = shopProductCardSrcset(firstRollMediaProduct);
      output = output.replace(
        /(<meta name="viewport"[^>]*>\r?\n)/i,
        `$1    <link rel="preload" as="image" href="${escapeHtml(preloadImage)}"${preloadImage.endsWith('.webp') ? ' type="image/webp"' : ''}${preloadSrcset ? ` imagesrcset="${escapeHtml(preloadSrcset)}" imagesizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)"` : ''} fetchpriority="high" />\n`,
      );
    }
    output = deferMainStylesheet(output);
  }
  if (route.path === '/category/merv-filters') {
    if (firstMervFilterProduct) {
      const preloadImage = shopProductCardImage(firstMervFilterProduct, 480);
      const preloadSrcset = shopProductCardSrcset(firstMervFilterProduct);
      output = output.replace(
        /(<meta name="viewport"[^>]*>\r?\n)/i,
        `$1    <link rel="preload" as="image" href="${escapeHtml(preloadImage)}"${preloadImage.endsWith('.jpg') || preloadImage.endsWith('.jpeg') ? ' type="image/jpeg"' : ''}${preloadSrcset ? ` imagesrcset="${escapeHtml(preloadSrcset)}" imagesizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)"` : ''} fetchpriority="high" />\n`,
      );
    }
    output = deferMainStylesheet(output);
  }
  if (route.path.startsWith('/product/')) {
    const handle = route.path.replace('/product/', '');
    const product = products.find((p) => p.handle === handle);
    const preloadImage = product ? shopProductCardImage(product, 800) : '';
    const preloadSrcset = product ? shopProductCardSrcset(product) : '';
    if (preloadImage) {
      output = output.replace(
        /(<meta name="viewport"[^>]*>\r?\n)/i,
        `$1    <link rel="preload" as="image" href="${escapeHtml(preloadImage)}"${preloadImage.endsWith('.webp') ? ' type="image/webp"' : preloadImage.endsWith('.jpg') || preloadImage.endsWith('.jpeg') ? ' type="image/jpeg"' : ''}${preloadSrcset ? ` imagesrcset="${escapeHtml(preloadSrcset)}" imagesizes="(min-width: 1024px) 50vw, 100vw"` : ''} fetchpriority="high" />\n    ${logoPreload}\n`,
      );
    } else {
      output = output.replace(
        /(<meta name="viewport"[^>]*>\r?\n)/i,
        `$1    ${logoPreload}\n`,
      );
    }
    output = deferMainStylesheet(output);
  }
  if (route.path === '/blog/fiberglass-vs-tacky-panel-filters') {
    output = output.replace(
      /(<meta name="viewport"[^>]*>\r?\n)/i,
      `$1    ${logoPreload}\n`,
    );
    output = deferMainStylesheet(output);
  }
  if (route.path === '/shop-by-booth/nova-verta') {
    output = output.replace(
      /(<meta name="viewport"[^>]*>\r?\n)/i,
      `$1    ${logoPreload}\n`,
    );
    output = deferMainStylesheet(output);
  }
  if (route.path === '/category/polyester-media') {
    output = output.replace(
      /(<meta name="viewport"[^>]*>\r?\n)/i,
      `$1    ${logoPreload}\n`,
    );
    output = deferMainStylesheet(output);
  }
  if (route.path === '/california/north-bay-paint-booth-filters') {
    output = output.replace(
      /(<meta name="viewport"[^>]*>\r?\n)/i,
      `$1    ${logoPreload}\n`,
    );
    output = deferMainStylesheet(output);
  }
  if (route.path === '/california/los-angeles-paint-booth-filters') {
    output = output.replace(
      /(<meta name="viewport"[^>]*>\r?\n)/i,
      `$1    ${logoPreload}\n`,
    );
    output = deferMainStylesheet(output);
  }
  if (route.path === '/filter-finder') {
    output = deferMainStylesheet(output);
  }
  if (route.path === '/filter-scanner') {
    output = deferMainStylesheet(output);
  }
  if (route.path === '/brands') {
    output = deferMainStylesheet(output);
  }
  if (route.path === '/consumables/pfs-vitra') {
    output = output.replace(
      /(<meta name="viewport"[^>]*>\r?\n)/i,
      `$1    ${logoPreload}\n`,
    );
    output = deferMainStylesheet(output);
  }
  if (route.path === '/aerospace') {
    if (firstAerospaceProduct) {
      const preloadImage = shopProductCardImage(firstAerospaceProduct, 480);
      const preloadSrcset = shopProductCardSrcset(firstAerospaceProduct);
      output = output.replace(
        /(<meta name="viewport"[^>]*>\r?\n)/i,
        `$1    <link rel="preload" as="image" href="${escapeHtml(preloadImage)}"${preloadSrcset ? ` imagesrcset="${escapeHtml(preloadSrcset)}" imagesizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)"` : ''} fetchpriority="high" />\n`,
      );
    }
    output = deferMainStylesheet(output);
  }

  const detail = route.price ? `<p>Starting at $${escapeHtml(route.price)} USD. Check the live product page for current variants, pricing, and availability.</p>` : '';
  const imageMarkup = route.image ? `<img src="${escapeHtml(route.image)}" alt="${title}" width="640" height="640" style="max-width:320px;width:100%;height:auto;border-radius:12px" />` : '';
  const heading = escapeHtml(routeHeading(route));
  const fallback = withCrawlerCopy(route.path === '/'
    ? homeFallback()
    : route.path === '/auth'
    ? `<main data-seo-fallback id="auth-fallback" style="min-height:100vh;background:#0a0a0a;color:#fff;display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif"><div style="width:min(384px,calc(100% - 32px));border:1px solid rgba(255,255,255,.1);border-radius:16px;background:#111;padding:32px;text-align:center;box-sizing:border-box"><img src="/images/brands/pfs-logo-wide.png" alt="PFS Filters" width="250" height="76" fetchpriority="high" style="display:block;width:250px;max-width:100%;height:auto;margin:0 auto 24px;filter:brightness(1.4) drop-shadow(0 0 20px rgba(59,130,246,.3))" /><p style="margin:0;color:rgba(255,255,255,.7);font-size:14px">Loading secure sign-in…</p></div></main>`
    : route.path === '/shop'
    ? shopFallback(title, description)
    : route.path === '/paint-booth-filters'
    ? paintBoothFiltersFallback(route)
    : route.path === '/exhaust-filters'
    ? exhaustFiltersFallback(route)
    : route.guideKey
    ? directoryGuideFallback(route)
    : route.path === '/spray-booth-filters' || route.path === '/georgia/spray-booth-filters'
    ? prosePageFallback(route)
    : route.path === '/shop-by-type'
    ? shopByTypeFallback(route)
    : route.path === '/intake-filters'
    ? intakeFallback(routeHeading(route), route.description)
    : route.path === '/category/ceiling-blankets'
    ? ceilingBlanketsFallback('Ceiling Diffusion Media', 'Overhead intake filtration for downdraft and semi-downdraft booths. Ensures clean, even airflow from ceiling to floor.')
    : route.path === '/category/roll-media'
    ? rollMediaFallback('Exhaust Filter Rolls', 'Roll filtration media in current catalog widths, lengths, and constructions. Confirm the intended filter stage and dimensions before ordering.')
    : route.path === '/category/merv-filters'
    ? mervFiltersFallback('MERV-Rated Filters', 'High-efficiency filters rated by MERV standard for precise particle capture. MERV-10 and MERV-13 options for industrial operations.')
    : route.path === '/category/polyester-media'
    ? polyesterMediaFallback('Polyester Media', 'Durable synthetic filtration media with excellent moisture resistance. Ideal for high-humidity environments and water-based coatings.')
    : route.path === '/california/north-bay-paint-booth-filters'
    ? northBayFallback(description)
    : route.path === '/california/los-angeles-paint-booth-filters'
    ? losAngelesFallback()
    : route.path === '/filter-finder'
    ? filterFinderFallback()
    : ['/downdraft-booth-filters', '/crossdraft-booth-filters', '/portable-paint-booth-filters'].includes(route.path)
    ? airflowFallback(route)
    : route.path === '/filter-scanner'
    ? filterScannerFallback()
    : route.path === '/brands'
    ? brandsFallback()
    : route.path === '/consumables/pfs-vitra'
    ? vitraFallback()
    : route.path === '/industries/automotive-paint-booth-filters'
    ? automotiveIndustryFallback()
    : route.path.startsWith('/industries/') && industryContent.has(route.path)
    ? industryLandingFallback(route)
    : route.path === '/industries/aerospace-paint-booth-filters'
    ? aerospaceIndustryFallback(route)
    : route.path === `/category/${AEROSPACE_NESHAP_CATEGORY}`
    ? collectionCategoryFallback(route)
    : route.path === '/aerospace'
    ? aerospaceFallback()
    : route.path.startsWith('/shop-by-booth/') && brandGuideFallback(route)
    ? brandGuideFallback(route)
    : route.path === '/shop-by-booth/nova-verta'
    ? novaVertaFallback()
    : route.path === '/blog/fiberglass-vs-tacky-panel-filters'
    ? fiberglassVsTackyBlogFallback()
    : route.path.startsWith('/product/')
    ? genericProductFallback(route)
    : `<main data-seo-fallback style="min-height:100vh;background:#040404;color:#fff;font-family:Arial,sans-serif;padding:48px 24px"><div style="max-width:880px;margin:0 auto"><p style="color:#60a5fa;font-weight:700">PFS FILTERS</p><h1 style="font-size:clamp(2rem,6vw,4rem);line-height:1.05">${heading}</h1><p style="max-width:760px;color:#c4c8d0;font-size:1.1rem;line-height:1.7">${description}</p>${detail}${imageMarkup}${pageCopyHtml(route.path)}${strongPageLinks()}</div></main>`, route);
  const nationalFallback = withNationalLine(withGuideIndex(withQueryBoost(fallback, route), route));
  const pageBody = route.noindex
    ? nationalFallback
    : `${navigationFallback()}${breadcrumbsFallback(route)}${nationalFallback}${footerFallback(route)}`;
  if (!output.includes('<div id="root"></div>')) {
    throw new Error(`Prerender template is missing an empty <div id="root"></div> for ${route.path}. Rebuild the Vite bundle before generating pages.`);
  }
  // A function replacement keeps catalog prices like "$111.36" from being read as $1 capture tokens.
  return output.replace('<div id="root"></div>', () => `<div id="root">${pageBody}</div>`);
}

function validateDistPages() {
  const indexablePaths = new Set(routes.filter((route) => !route.noindex).map((route) => route.path));
  const discoveredPaths = new Set();

  for (const route of routes) {
    const file = routeFile(route.path);
    const html = fs.readFileSync(file, 'utf8');
    const crawlerText = (html.match(/<main data-seo-fallback[\s\S]*?<\/main>/i)?.[0] || '')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ');
    if (/product\.description|radial-gradient|bg-\[#|not in the PFS Filters catalog|Built toManage/.test(crawlerText)) {
      throw new Error(`Prerender text for ${route.path} contains source code or a false catalog sentence`);
    }
    const expectedTitle = `<title data-seo-generated>${escapeHtml(route.title)}</title>`;
    const expectedDescription = `name="description" content="${escapeHtml(stripMarkdown(route.description))}"`;
    const expectedCanonical = `rel="canonical" href="${escapeHtml(absoluteUrl(route.canonicalPath || route.path))}"`;
    const requiredMarkers = ['data-seo-fallback', expectedTitle, expectedDescription, expectedCanonical];
    if (!route.noindex) requiredMarkers.push('<h1', 'data-seo-navigation', 'data-seo-footer');
    if (!route.noindex && route.path !== '/') requiredMarkers.push('data-seo-breadcrumbs');

    const missing = requiredMarkers.filter((marker) => !html.includes(marker));
    if (missing.length > 0) {
      throw new Error(`Invalid prerender for ${route.path}: missing ${missing.join(', ')}`);
    }

    if (!route.noindex) {
      const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
      const actualHeading = h1Match?.[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const expectedHeading = escapeHtml(routeHeading(route)).replace(/\s+/g, ' ').trim();
      if (actualHeading !== expectedHeading) {
        throw new Error(`Invalid prerender H1 for ${route.path}: expected "${expectedHeading}", received "${actualHeading || ''}"`);
      }
    }

    for (const match of html.matchAll(/<a\s[^>]*href=["']([^"']+)["']/gi)) {
      const href = match[1].split(/[?#]/, 1)[0];
      if (href === '/' || href.startsWith('/')) discoveredPaths.add(href);
    }
  }

  const undiscovered = [...indexablePaths].filter((pathname) => !discoveredPaths.has(pathname));
  if (undiscovered.length > 0) {
    throw new Error(`Prerendered HTML does not link to: ${undiscovered.join(', ')}`);
  }

  const thin = [];
  const guidePages = ['/exhaust-filters', '/intake-filters', '/ceiling-filters'];
  for (const route of routes) {
    if (route.noindex || (route.canonicalPath || route.path) !== route.path) continue;
    const file = routeFile(route.path);
    const html = fs.readFileSync(file, 'utf8');
    const words = mainFallbackWordCount(html);
    if (words < 250) thin.push({ path: route.path, words });
    if (route.path === '/ceiling-filters' && words < 1283) {
      throw new Error(`/ceiling-filters prerender dropped to ${words} words`);
    }
    const scripts = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((match) => JSON.parse(match[1]));
    const flat = scripts.flatMap((script) => script['@graph'] || [script]);
    if (isGuidePath(route.path) && !flat.some((node) => node.dateModified === route.lastmod)) {
      throw new Error(`${route.path} guide JSON-LD is missing dateModified ${route.lastmod}`);
    }
    if (guidePages.includes(route.path)) {
      const list = flat.find((node) => node['@type'] === 'ItemList');
      const first = list?.itemListElement?.[0]?.item;
      if (!list || first?.['@type'] !== 'Product' || !first.offers?.price) {
        throw new Error(`${route.path} ItemList is missing Product offers`);
      }
    }
    if (route.path.startsWith('/product/') && /"aggregateRating"|"gtin13"|"review"/.test(JSON.stringify(flat))) {
      throw new Error(`${route.path} JSON-LD includes an invented rating or GTIN`);
    }
    const allowedReturnFees = new Set([
      'https://schema.org/FreeReturn',
      'https://schema.org/ReturnFeesCustomerResponsibility',
      'https://schema.org/ReturnShippingFees',
    ]);
    const walk = (node) => {
      if (!node || typeof node !== 'object') return;
      if (Array.isArray(node)) {
        node.forEach(walk);
        return;
      }
      if (node['@type'] === 'Product') {
        const price = node.offers?.price;
        if (!price || !node.offers?.priceCurrency) throw new Error(`${route.path} Product JSON-LD is missing an offer price`);
        if (!node.description) throw new Error(`${route.path} Product JSON-LD is missing a description`);
        if (!node.offers.validFrom || !node.offers.hasMerchantReturnPolicy?.returnMethod || !node.offers.description) {
          throw new Error(`${route.path} Product offer is missing validFrom, returnMethod, or description`);
        }
        if (node.offers.shippingDetails && !node.offers.shippingDetails.shippingRate) {
          throw new Error(`${route.path} Product offer shippingDetails is missing a rate`);
        }
      }
      if (node['@type'] === 'MerchantReturnPolicy' && !allowedReturnFees.has(node.returnFees)) {
        throw new Error(`${route.path} returnFees is not a supported enum: ${node.returnFees}`);
      }
      if (node['@type'] === 'OfferShippingDetails') {
        const rate = node.shippingRate;
        if (node.shippingDestination?.addressCountry !== 'US' || rate?.currency !== 'USD' || rate?.value == null || rate.description) {
          throw new Error(`${route.path} OfferShippingDetails is missing a US rate or includes an unsupported description`);
        }
        if (!node.deliveryTime?.handlingTime?.maxValue || !node.deliveryTime?.transitTime?.maxValue) {
          throw new Error(`${route.path} OfferShippingDetails is missing handling or transit time`);
        }
      }
      if (node.aggregateRating || node.review) throw new Error(`${route.path} JSON-LD includes a review without a published source`);
      Object.values(node).forEach(walk);
    };
    flat.forEach(walk);
  }
  const home = fs.readFileSync(routeFile('/'), 'utf8');
  if (!home.includes('"+1-855-496-7969"') && !home.includes('+1-855-496-7969')) {
    throw new Error('Organization phone changed');
  }
  if (!home.includes('"contactPoint"') || !home.includes('https://www.youtube.com/@pfsspraybooths')) {
    throw new Error('Organization JSON-LD is missing contactPoint or the Store sameAs list');
  }
  const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)];
  const missingLastmod = locs.filter((match) => !sitemap.includes(`<loc>${match[1]}</loc>\n    <lastmod>`));
  if (missingLastmod.length) {
    throw new Error(`Sitemap URLs missing lastmod: ${missingLastmod.slice(0, 5).map((match) => match[1]).join(', ')}`);
  }
  thin.sort((a, b) => a.words - b.words);
  const summary = {
    under75: thin.filter((row) => row.words < 75).length,
    under250: thin.length,
    indexable: locs.length,
  };
  fs.writeFileSync(path.join(distDir, 'seo-word-counts.json'), `${JSON.stringify({ summary, thin }, null, 2)}\n`);
  if (thin.length) {
    console.warn(`Thin prerender warning: ${thin.length} indexable routes are under 250 words in <main data-seo-fallback> (${summary.under75} under 75).`);
    for (const row of thin) console.warn(`  ${String(row.words).padStart(4)}  ${row.path}`);
  } else {
    console.log('Every indexable route has at least 250 words in the prerendered main.');
  }

  console.log(`Verified initial HTML metadata, H1s, breadcrumbs, and ${discoveredPaths.size} internal destinations.`);
}

function writeDistPages() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) throw new Error(`Missing built template: ${templatePath}`);
  const template = fs.readFileSync(templatePath, 'utf8');
  for (const route of routes) {
    const targetFile = routeFile(route.path);
    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, replaceMeta(template, route));
  }
  const shopFile = routeFile('/shop');
  const shopHtml = fs.readFileSync(shopFile, 'utf8');
  const shopQueryHtml = shopHtml.replace(
    'content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"',
    'content="noindex, follow"',
  );
  if (shopQueryHtml === shopHtml) throw new Error('Shop query prerender did not receive a noindex robots meta');
  fs.writeFileSync(path.join(distDir, 'shop-query.html'), shopQueryHtml);

  const notFound = replaceMeta(template, {
    path: '/404',
    title: 'Page Not Found | PFS Filters',
    description: 'The requested page does not exist. Browse paint booth filters, use the filter finder, or contact PFS Filters for help.',
    noindex: true,
  })
    .replace('index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1', 'noindex,nofollow')
    .replace('<div id="root">', '<div id="root" data-http-status="404">');
  fs.writeFileSync(path.join(distDir, '404.html'), notFound);
  const productShell = replaceMeta(template, {
    path: '/product-shell',
    title: 'Paint Booth Filter | PFS Filters',
    description: 'View this paint booth filter from the PFS Filters catalog, including the current price, availability, and ordering options.',
    noindex: true,
    h1: 'Paint Booth Filter',
  });
  fs.writeFileSync(path.join(distDir, 'product-shell.html'), productShell);
  validateDistPages();
  assertHomepageIsNotSoft404(notFound);
  console.log(`Generated static metadata and fallback HTML for ${routes.length} routes plus 404.html.`);
}

function visibleTokens(html) {
  const withoutScripts = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ');
  const text = withoutScripts.replace(/<[^>]+>/g, ' ').toLowerCase();
  return new Set(text.match(/[a-z0-9']+/g) || []);
}

function assertHomepageIsNotSoft404(notFoundHtml) {
  const homeHtml = fs.readFileSync(routeFile('/'), 'utf8');
  if (!homeHtml.includes('index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1')) {
    throw new Error('Homepage robots meta is not index,follow');
  }
  if (/noindex/i.test(homeHtml)) throw new Error('Homepage HTML contains noindex');
  if (/page not found|does not exist/i.test(homeHtml.replace(/<script[\s\S]*?<\/script>/gi, ' '))) {
    throw new Error('Homepage HTML contains not-found copy');
  }
  const homeTokens = visibleTokens(homeHtml);
  const notFoundTokens = visibleTokens(notFoundHtml);
  const union = new Set([...homeTokens, ...notFoundTokens]);
  const overlap = [...homeTokens].filter((token) => notFoundTokens.has(token)).length;
  const jaccard = overlap / union.size;
  if (jaccard > 0.5) {
    throw new Error(`Homepage is too similar to the 404 page (jaccard ${jaccard.toFixed(2)}), which Google treats as a soft 404`);
  }
  const main = homeHtml.match(/<main[\s\S]*?<\/main>/i)?.[0] || '';
  const mainWords = (main.replace(/<[^>]+>/g, ' ').match(/[A-Za-z0-9']+/g) || []).length;
  if (mainWords < 120) throw new Error(`Homepage main content is too thin for indexing (${mainWords} words)`);
}

if (mode === '--source') writeSourceAssets();
else if (mode === '--dist') writeDistPages();
else throw new Error(`Unknown mode: ${mode}`);
