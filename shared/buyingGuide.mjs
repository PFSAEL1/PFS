/**
 * Buying-guide facts copied from the catalog snapshot and pages already on the site.
 * A listed size is not confirmed fitment. Nothing here is a ranking or a compliance claim.
 */

export const SHOP_TYPE_PATH = '/guides/paint-booth-filters-by-shop-type';
export const SHOP_TYPE_UPDATED = '2026-12-10';
export const SHOP_TYPE_UPDATED_LABEL = 'Last updated December 10, 2026.';

export const STOCKED_MEDIA = [
  { handle: '300-series-tacky-filter-panel', name: '300 Series Tacky Filter Panel' },
  { handle: '5kr1-series-premium-intake', name: '5KR1 Series Premium Intake' },
  { handle: 'pleated-air-filters-merv-10', name: 'Pleated Air Filters MERV 10' },
  { handle: 'ceiling-diffusion-media', name: 'Ceiling Diffusion Media' },
  { handle: 'swiss-flow-downdraft-ceiling-diffusion-media-600g-ultra-premium', name: 'Swiss Flow Downdraft Ceiling Diffusion Media' },
  { handle: '20x20x2-15-gram-fiberglass-paint-arrestor-pads-50-cs', name: '15-Gram Fiberglass Paint Arrestor Pads' },
  { handle: '20x20x2-22-gram-fiberglass-paint-arrestor-pads-50-cs', name: '22-Gram Fiberglass Paint Arrestor Pads' },
  { handle: '36x100-15-gram-fiberglass-paint-arrestor-roll-1-cs', name: '15-Gram Fiberglass Paint Arrestor Roll' },
  { handle: '20x100x2-22-gram-fiberglass-exhaust-roll-1-cs', name: '22-Gram Fiberglass Paint Arrestor Roll' },
  { handle: '20x20-paint-pockets-paint-arrestor-30-cs', name: 'Paint Pockets Paint Arrestor Media' },
  { handle: 'accordion-style-paint-arrestors', name: 'Andreae Accordion Style Paint Arrestors' },
  { handle: 'afc-2-pocket-blue-poly-exhaust-cube-20x20x15-no-header-case-6', name: 'AFC 2-Pocket Blue Poly Exhaust Cube' },
  { handle: 'koch-spraystop-stk10-61x90-roll', name: 'Koch SprayStop STK-10 Roll' },
];

export const BRAND_GUIDE_LINKS = [
  { href: '/guides/garmat-filter-cross-reference', label: 'Garmat filter cross reference' },
  { href: '/guides/gfs-filter-cross-reference', label: 'GFS filter cross reference' },
  { href: '/guides/accudraft-filter-cross-reference', label: 'Accudraft filter cross reference' },
  { href: '/guides/blowtherm-filter-cross-reference', label: 'Blowtherm filter cross reference' },
  { href: '/guides/usi-italia-filter-cross-reference', label: 'USI Italia filter cross reference' },
  { href: '/guides/col-met-filter-cross-reference', label: 'Col-Met filter cross reference' },
];

function productNode(products, handle) {
  return products.find((item) => item.handle === handle) || null;
}

function variantTitles(product) {
  return (product?.variants?.edges || [])
    .map((edge) => edge?.node?.title)
    .filter((title) => title && title.toLowerCase() !== 'default title');
}

export function sizeSummary(products, handle, limit = 8) {
  const product = productNode(products, handle);
  if (!product) return 'See the product page.';
  const titles = variantTitles(product).map((title) => title.replace(/\s*,?\s*\d+\s*\/\s*(?:CS|cs|Bag)\b/gi, '').replace(/\s+/g, ' ').trim());
  if (!titles.length) return product.title;
  if (titles.length <= limit) return titles.join('; ');
  return `${titles.slice(0, limit).join('; ')}; plus ${titles.length - limit} more listed cuts on the product page`;
}

function linkCell(text, href) {
  return { text, href };
}

export function itemListNode(origin = 'https://www.pfsfilters.com') {
  return {
    '@type': 'ItemList',
    name: 'Stocked paint booth filter products',
    itemListElement: STOCKED_MEDIA.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: `${origin}/product/${item.handle}`,
    })),
  };
}

export function automotiveFaqs() {
  return [
    {
      question: 'Which filter goes where in a collision or auto body booth?',
      answer: 'Match the stage the booth already has. Intake banks use tacky panels, 5KR1 panels, or MERV 10 pleats. A downdraft or semi-downdraft ceiling uses a diffusion blanket. The exhaust wall uses fiberglass pads or rolls, Paint Pockets, or Andreae accordion media. Confirm the label and the measured opening before ordering.',
    },
    {
      question: 'What is the difference between crossdraft and downdraft filter sets?',
      answer: 'A crossdraft booth usually has an intake bank and an exhaust filter wall. A downdraft or semi-downdraft booth adds a ceiling blanket. This site does not publish one kit that fits every airflow type. Use the stage the booth has.',
    },
    {
      question: 'Do prep stations use the same filters as the spray booth?',
      answer: 'Not as a kit. The stocked item tied to a recorded GFS prep row is the Paint Pockets 20x25 pad. Other recorded prep sizes are quote-only. There is no Accudraft, Garmat, DeVilbiss, or Spraybake prep changeout kit in the catalog.',
    },
    {
      question: 'Which exhaust media is actually stocked?',
      answer: 'The exhaust catalog lists 15-gram and 22-gram fiberglass pads, 15-gram and 22-gram fiberglass rolls, Paint Pockets pads and a 45x50 foot roll, Andreae accordion pads and rolls, one AFC 20x20x15 polyester cube, and one Koch SprayStop STK-10 roll. Sizes are the variant titles on those product pages.',
    },
    {
      question: 'How often should automotive booth filters be replaced?',
      answer: 'There is no universal interval. The guide at /blog/how-often-change-paint-booth-filters says to follow the booth manual and filter instructions, and to record manometer or pressure readings with the booth manufacturer’s procedure. Intake, ceiling, and exhaust stages can load at different rates.',
    },
    {
      question: 'Does a replacement filter make a paint booth compliant?',
      answer: 'No. A filter purchase does not make a facility compliant with any permit or rule. Match the stage and the measured opening, then confirm the product page.',
    },
    {
      question: 'How do I identify the filter to order?',
      answer: 'Start with the booth make and model, the filter position, the measured opening, airflow direction, and any label or part number. A photo can narrow candidates. Appearance alone does not prove fitment.',
    },
    {
      question: 'What should I ask before ordering?',
      answer: 'Ask which stage is due, whether the opening matches a listed variant, and whether the media is fiberglass, Paint Pockets, accordion, polyester cube, or a ceiling blanket. Unlisted sizes are a quote at 855-496-7969, not a custom kit on this page.',
    },
    {
      question: 'Where are the booth-brand cross references?',
      answer: 'Garmat, GFS, Accudraft, Blowtherm, USI Italia, and Col-Met each have a filter cross-reference guide. A directory row is a recorded size, not confirmed fitment. Measure the opening before you order.',
    },
    {
      question: 'Is there a separate collision-shop filter page?',
      answer: 'No. Collision repair, auto body, and refinish work use this automotive page. There is not a second collision URL and there is not a collision kit.',
    },
    {
      question: 'Pads, Paint Pockets, or Andreae for an auto body booth?',
      answer: 'Use the media named on the filter you are removing. 15-gram and 22-gram fiberglass are pads, Paint Pockets is a separate pad with a green airflow side, and Andreae is the accordion arrestor. A shared 20x20 face does not make them interchangeable. The comparison is at /guides/andreae-vs-fiberglass-vs-paint-pockets.',
    },
    {
      question: 'What is the difference between intake and exhaust filters?',
      answer: 'Intake filters clean air entering the booth. Exhaust filters capture overspray at the filter wall. Ceiling diffusion media is the supply blanket on a downdraft grid. Order the stage the booth uses, then the measured size.',
    },
    {
      question: 'How do I find the filter size?',
      answer: 'Measure the opening and compare it with the variant title. The size chart is at /guides/filter-size-chart. The filter finder is at /filter-finder. A directory row is not confirmed fitment. Call 855-496-7969 for a size that is not listed.',
    },
  ];
}

export function industrialFaqs() {
  return [
    {
      question: 'Which filters does an open-face industrial booth use?',
      answer: 'Open-face notes on this site describe air moving toward an exhaust wall. A ceiling blanket is not automatic unless the manufacturer added a plenum. Compare the stocked fiberglass pads, Paint Pockets, and rolls with the measured opening. There is no open-face kit.',
    },
    {
      question: 'What changes for an enclosed industrial booth?',
      answer: 'An enclosed booth still uses the stage it was built with. If it has a ceiling plenum, the ceiling products are the L560 and Swiss Flow blankets. Exhaust is still the stocked arrestors and polyester media. There is no enclosed-booth-only part number.',
    },
    {
      question: 'How do large-equipment and truck booths fit on this page?',
      answer: 'They use the same large-booth liquid media: wide fiberglass rolls, Andreae rolls, Paint Pockets, and ceiling blankets when the booth has a ceiling. Recorded Blowtherm truck sizes are on the truck and fleet page. They are not a confirmed kit. Col-Met’s cross reference is the large-equipment brand guide.',
    },
    {
      question: 'Is there an industrial-only SKU?',
      answer: 'No. Manufacturing, open-face, heavy equipment, and agricultural repaint booths share this catalog. Non-stocked sizes are quote-only. Do not invent a kit from a nearby nominal size.',
    },
    {
      question: 'How do bulk and recurring orders work?',
      answer: 'Volume pricing and payment terms are by phone at 855-496-7969. The bulk page is /bulk-paint-booth-filters and freight notes are at /guides/shipping-and-freight. The filter rotation program can schedule shipments. It is not Subscribe and Save and it does not publish a discount.',
    },
    {
      question: 'Do you publish Net or PO terms?',
      answer: 'No. Payment terms are not published on this site. Call 855-496-7969. Do not assume Net terms or a purchase-order account from this page.',
    },
    {
      question: 'How often should industrial booth filters be changed?',
      answer: 'There is no universal interval. Follow the booth manual and record manometer or pressure readings the way that manual describes. The write-up is at /blog/how-often-change-paint-booth-filters. Exhaust and intake can be on different clocks.',
    },
    {
      question: 'When is the polyester cube or Koch roll the product to open?',
      answer: 'Open the AFC cube when the installed filter is the 20x20x15 blue polyester cube, number C2PPEB202015-6. Open the Koch SprayStop STK-10 when the roll is 61 inches by 90 feet. A fiberglass pad is a different product.',
    },
    {
      question: 'Does buying a filter make the booth compliant?',
      answer: 'No. A filter purchase does not make a facility compliant with any permit or rule. Match the stage and the measured opening, then confirm the product page.',
    },
    {
      question: 'What if the size is not in the catalog?',
      answer: 'Call 855-496-7969 with the booth model, stage, and measured opening. Recorded directory sizes that are not catalog variants are quote-only.',
    },
  ];
}

export function shopTypeFaqs() {
  return [
    {
      question: 'Which shop type uses which filter?',
      answer: 'Auto body, industrial, woodworking, and truck booths share the liquid paint-booth catalog. The stage and the measured opening decide the variant. Aerospace media is a separate catalog. None of these pages is a universal kit.',
    },
    {
      question: 'When should a shop choose a different exhaust media?',
      answer: 'Choose the product whose name matches the label you are removing. A 15-gram pad, a 22-gram pad, Paint Pockets, an Andreae accordion, the AFC cube, and the Koch roll are different products. A shared face size is not a reason to switch.',
    },
    {
      question: 'Do woodworking booths have a different part number?',
      answer: 'No. Furniture and cabinet booths use the same fiberglass, Andreae, Paint Pockets, tacky intake, and ceiling media. There is no wood-dust collector SKU in this catalog.',
    },
    {
      question: 'Where do truck and fleet sizes belong?',
      answer: 'Recorded Blowtherm truck ceiling sizes and the 19.5x36.75x10 bag are on the truck and fleet page. They are not confirmed fitment, and the bag is not a priced catalog product. Stocked large rolls and blankets are the products you can order online.',
    },
  ];
}

function boothTable(products) {
  const intake = `Tacky, 5KR1, and MERV 10 pleats when the booth has an intake bank. ${sizeSummary(products, '300-series-tacky-filter-panel', 4)}`;
  const ceiling = `L560 and Swiss Flow blankets when the booth has a ceiling grid. ${sizeSummary(products, 'ceiling-diffusion-media', 4)}`;
  const exhaust = `Fiberglass pads, Paint Pockets, or Andreae pads for a filter wall. ${sizeSummary(products, '20x20x2-22-gram-fiberglass-paint-arrestor-pads-50-cs', 4)}`;
  return {
    caption: 'Stocked media to compare by booth airflow. A row is not confirmed fitment.',
    headers: ['Booth type', 'Intake or prefilter', 'Ceiling', 'Exhaust', 'PFS category', 'Catalog sizes'],
    rows: [
      ['Crossdraft', intake, 'No ceiling blanket unless the booth has a plenum.', exhaust, linkCell('Intake filters and exhaust filters', '/intake-filters'), '20x20, 20x25, and 24x24 faces are on the pad and tacky product pages, plus the other listed cuts.'],
      ['Semi-downdraft', intake, ceiling, exhaust, linkCell('Ceiling diffusion media', '/ceiling-filters'), sizeSummary(products, 'swiss-flow-downdraft-ceiling-diffusion-media-600g-ultra-premium', 4)],
      ['Full downdraft', intake, ceiling, `${exhaust} Rolls are a separate product when the bank is a roll, not a pad.`, linkCell('Exhaust filters', '/exhaust-filters'), sizeSummary(products, '20x100x2-22-gram-fiberglass-exhaust-roll-1-cs', 4)],
      ['Prep station', 'Only if that station has an intake stage.', 'Only if the directory records a ceiling for that model.', 'The stocked pad tied to the recorded GFS prep row is Paint Pockets 20x25.', linkCell('Prep station filters', '/industries/prep-station-filters'), '20x25 Paint Pockets. Other recorded prep sizes are quote-only. No changeout kit.'],
    ],
  };
}

function productByHandle(products, handle) {
  return products.find((item) => item.handle === handle) || null;
}

function isFace20x20(title) {
  const text = String(title || '').toLowerCase().replace(/[″”"]/g, '').replace(/×/g, 'x').replace(/\s+/g, '');
  return text.startsWith('20x20');
}

function packCount(title) {
  const match = String(title || '').match(/(\d+)\s*\/\s*(?:cs|bag)/i);
  return match ? Number(match[1]) : 0;
}

function money(amount) {
  const numeric = Number(amount);
  return Number.isFinite(numeric) ? `$${numeric.toFixed(2)}` : '';
}

function eachPrice(amount, pack) {
  if (!pack) return '';
  const value = Math.round((Number(amount) / pack) * 100) / 100;
  return Number.isFinite(value) ? `$${value.toFixed(2)}` : '';
}

function priceCell(product, predicate) {
  const variants = (product?.variants?.edges || [])
    .map((edge) => edge.node)
    .filter((node) => node?.title && predicate(node.title) && node.price?.amount);
  if (!variants.length) return 'No 20x20 variant is listed.';
  return variants.map((node) => {
    const pack = packCount(node.title);
    const each = pack ? ` (${eachPrice(node.price.amount, pack)} each)` : '';
    const packLabel = pack ? `, ${pack} per case` : '';
    return `${node.title.replace(/,?\s*\d+\s*\/\s*(?:cs|bag)/i, '')}${packLabel} ${money(node.price.amount)}${each}`;
  }).join('; ');
}

function automotiveExhaustTable(products) {
  const row = (media, capture, use, handle) => {
    const product = productByHandle(products, handle);
    const price = /roll/i.test(media)
      ? priceCell(product, (title) => /^20/.test(title.replace(/[″”"]/g, '').replace(/\s+/g, '')))
      : priceCell(product, isFace20x20);
    return [media, capture, use, price, linkCell('Product page', `/product/${handle}`)];
  };
  return {
    caption: 'Exhaust formats for an auto body booth. Prices are the listed 20x20 or 20-inch catalog variants. No holding-capacity number is added.',
    headers: ['Format', 'How it captures overspray', 'Typical use', '20x20 case and piece price', 'Link'],
    rows: [
      row('15-gram fiberglass pads', 'Fiberglass paint arrestor pad. The product page does not state a holding capacity or efficiency number.', 'Exhaust bank when the label is a 15-gram pad.', '20x20x2-15-gram-fiberglass-paint-arrestor-pads-50-cs'),
      row('22-gram fiberglass pads', 'The product text says these pads are for overspray capture. No holding-capacity number is published.', 'Exhaust bank when the label is a 22-gram pad. The 20x20 size is the 100-count case.', '20x20x2-22-gram-fiberglass-paint-arrestor-pads-50-cs'),
      row('15-gram fiberglass rolls', 'The product text says the roll is 2 inches thick and is for overspray capture. No holding-capacity number is published.', 'Exhaust roll, not a 20x20 pad. The 20-inch-wide rolls are the listed prices.', '36x100-15-gram-fiberglass-paint-arrestor-roll-1-cs'),
      row('22-gram fiberglass rolls', 'The product text says the roll is 2 inches thick and is for overspray capture. No holding-capacity number is published.', 'Exhaust roll, not a 20x20 pad. The 20-inch-wide rolls are the listed prices.', '20x100x2-22-gram-fiberglass-exhaust-roll-1-cs'),
      row('Paint Pockets', 'Progressive-density fibers. The product page shows a white face and a green airflow side. No holding-capacity number is published.', 'Exhaust bank when the installed filter is Paint Pockets.', '20x20-paint-pockets-paint-arrestor-30-cs'),
      row('Andreae accordion', 'The product text says the accordion arrestor captures paint particles. AF213 and AF223 are the 20x20 pads. No holding-capacity number is published.', 'Exhaust bank when the label is an Andreae accordion pad or roll. Compare formats at the Andreae, fiberglass, and Paint Pockets guide.', 'accordion-style-paint-arrestors'),
      ['Intake and ceiling', 'These stages clean supply air. They are not the exhaust overspray bank.', 'Intake bank, or a ceiling grid on a downdraft booth.', 'Prices stay on the product pages.', linkCell('20x20 paint booth intake filters', '/intake-filters#20x20-intake-options')],
    ],
  };
}

export function intake20x20Rows(products) {
  const handles = ['300-series-tacky-filter-panel', '5kr1-series-premium-intake', 'pleated-air-filters-merv-10'];
  const rows = [];
  for (const handle of handles) {
    const product = productByHandle(products, handle);
    if (!product) continue;
    for (const edge of product.variants?.edges || []) {
      const node = edge.node;
      if (!node?.title || !isFace20x20(node.title) || !node.price?.amount) continue;
      const pack = packCount(node.title);
      const merv = `${product.title} ${node.title}`.match(/merv\s*(\d+)/i);
      const format = /pleat/i.test(product.title)
        ? 'Pleated panel, 2 in'
        : /tacky/i.test(product.title)
          ? 'Tacky panel. Depth is not in the variant title.'
          : 'Intake panel. Depth is not in the variant title.';
      rows.push({
        handle,
        product: product.title,
        variant: node.title,
        sku: node.sku || '',
        format,
        spec: merv ? `MERV ${merv[1]}` : 'Not stated',
        pack: pack ? String(pack) : '1',
        casePrice: money(node.price.amount),
        piecePrice: pack ? eachPrice(node.price.amount, pack) : money(node.price.amount),
        href: `/product/${handle}`,
      });
    }
  }
  return rows;
}

export function intake20x20Table(products) {
  return {
    caption: '20x20 intake filter options in the current catalog. A size match is not confirmed fitment.',
    headers: ['Product', 'Format / depth', 'MERV or spec', 'Pack', 'Price per case', 'Price per piece', 'Link'],
    rows: intake20x20Rows(products).map((row) => [
      row.sku ? `${row.product} (${row.sku})` : row.product,
      row.format,
      row.spec,
      row.pack,
      row.casePrice,
      row.piecePrice,
      linkCell('Product page', row.href),
    ]),
  };
}

export function intake20x20Faqs() {
  return [
    {
      question: 'Which 20x20 intake filter fits my booth?',
      answer: 'Measure the intake opening and read the label on the filter you are replacing. The catalog lists 20x20 300 Series tacky panels, 20x20 5KR1 panels, and a MERV 10 pleat at 20x20x2. A matching face size is not confirmed fitment. Call 855-496-7969 if the opening is not one of those variants.',
    },
    {
      question: 'How do tacky panels, 5KR1 panels, and MERV 10 pleats differ?',
      answer: 'The 300 Series product is a tacky panel. The 5KR1 product is a separate intake panel, with 20x20 cases of 20 and 24. The MERV 10 product is a pleated panel, and MERV 10 is stated in that product title. The catalog does not state a MERV rating for the tacky panel or the 5KR1 panel.',
    },
    {
      question: 'How are these different from exhaust pads?',
      answer: 'These three products are intake media for air entering the booth. Fiberglass pads, Paint Pockets, and Andreae accordion media are exhaust products. Do not swap an intake panel for an exhaust pad because both say 20x20.',
    },
    {
      question: 'What if my intake size is not listed?',
      answer: 'Call 855-496-7969 with the measured opening. Unlisted sizes are not given a part number on this page. The filter finder can narrow candidates after you have the stage and the measurement.',
    },
  ];
}

export function intake20x20ItemList(origin = 'https://www.pfsfilters.com') {
  const seen = new Set();
  return {
    '@type': 'ItemList',
    name: '20x20 paint booth intake filters',
    itemListElement: ['300-series-tacky-filter-panel', '5kr1-series-premium-intake', 'pleated-air-filters-merv-10']
      .filter((handle) => {
        if (seen.has(handle)) return false;
        seen.add(handle);
        return true;
      })
      .map((handle, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: handle,
        url: `${origin}/product/${handle}`,
      })),
  };
}

function exhaustTable(products) {
  const row = (media, fact, handle) => [media, fact, sizeSummary(products, handle, 6), linkCell('Product page', `/product/${handle}`)];
  return {
    caption: 'Stocked exhaust media. Specs are the product title, variant titles, and the product-page description.',
    headers: ['Media', 'What the product page says', 'Catalog sizes', 'Link'],
    rows: [
      row('15-gram fiberglass pads', 'Fiberglass paint arrestor pads. If the size is not listed, call.', '20x20x2-15-gram-fiberglass-paint-arrestor-pads-50-cs'),
      row('22-gram fiberglass pads', 'Fiberglass paint arrestor pads for exhaust overspray capture.', '20x20x2-22-gram-fiberglass-paint-arrestor-pads-50-cs'),
      row('15-gram fiberglass rolls', '15-gram fiberglass exhaust roll, 2 inches thick, sold as a roll.', '36x100-15-gram-fiberglass-paint-arrestor-roll-1-cs'),
      row('22-gram fiberglass rolls', '22-gram fiberglass exhaust roll, 2 inches thick, sold as a roll.', '20x100x2-22-gram-fiberglass-exhaust-roll-1-cs'),
      row('Paint Pockets', 'Paint arrestor with a white face and a green airflow side.', '20x20-paint-pockets-paint-arrestor-30-cs'),
      row('Andreae accordion', 'Accordion overspray arrestor. AF213, AF223, AF413, AF423 pads and AF813, AF923, AF113, AF123 rolls are the catalog variants.', 'accordion-style-paint-arrestors'),
      row('AFC polyester cube', 'Two-pocket blue polyester cube, no galvanized header. AFC number C2PPEB202015-6. Nominal 20x20x15 in. SKU PFS-C2PPEB202015-6.', 'afc-2-pocket-blue-poly-exhaust-cube-20x20x15-no-header-case-6'),
      row('Koch SprayStop roll', 'STK-10 synthetic roll, 61 inches by 90 feet. Progressive density, coarse on the incoming-air side.', 'koch-spraystop-stk10-61x90-roll'),
    ],
  };
}

function industrialBoothTable(products) {
  return {
    caption: 'Industrial booth types and the stocked media to compare. Not a fitment chart.',
    headers: ['Booth type', 'Intake or prefilter', 'Ceiling', 'Exhaust', 'PFS category', 'Catalog sizes'],
    rows: [
      ['Open-face', 'Only when that booth has an intake stage.', 'Not unless the manufacturer added a plenum.', 'Exhaust wall: fiberglass pads, Paint Pockets, or rolls.', linkCell('Exhaust filters', '/exhaust-filters'), sizeSummary(products, '20x20x2-15-gram-fiberglass-paint-arrestor-pads-50-cs', 4)],
      ['Enclosed', `MERV 10 pleats and the other intake products when the booth has an intake bank. ${sizeSummary(products, 'pleated-air-filters-merv-10', 3)}`, 'L560 or Swiss Flow when the booth has a ceiling grid.', 'Same stocked arrestors and polyester media.', linkCell('Industrial paint booth filters', '/industries/industrial-paint-booth-filters'), sizeSummary(products, 'ceiling-diffusion-media', 3)],
      ['Large equipment', 'Same intake products if the booth has an intake bank.', 'Ceiling blankets when the booth has a plenum. Col-Met’s guide is the large-equipment brand page.', 'Wide fiberglass rolls, Andreae rolls, and Paint Pockets.', linkCell('Col-Met filter cross reference', '/guides/col-met-filter-cross-reference'), sizeSummary(products, '36x100-15-gram-fiberglass-paint-arrestor-roll-1-cs', 4)],
      ['Truck and fleet', 'Same catalog. No truck kit is published.', 'Recorded Blowtherm ceiling sizes are quote-only unless they match a listed blanket.', 'Stocked large rolls and blankets.', linkCell('Truck and fleet paint booth filters', '/industries/truck-and-fleet-paint-booth-filters'), '64x108, 64x144, and 81x108 are recorded directory sizes, not a priced kit.'],
    ],
  };
}

function mediaChoice(name, goodFit, different) {
  return {
    heading: name,
    paragraphs: [`Good fit for: ${goodFit}`, `When to choose a different option: ${different}`],
  };
}

export function automotiveGuideSections(products) {
  return [
    {
      heading: 'Short answer',
      paragraphs: [
        'In a collision or auto body booth, put intake media on the incoming-air bank, a ceiling blanket only on a downdraft or semi-downdraft grid, and exhaust media on the overspray wall. Stocked intake choices are 300 Series tacky panels, 5KR1 panels, and MERV 10 pleats. Stocked exhaust choices are 15-gram and 22-gram fiberglass, Paint Pockets, and Andreae accordion media. Measure the opening. A booth type is not a kit.',
      ],
    },
    {
      heading: 'Filters by auto body booth type',
      paragraphs: ['Each cell is stocked catalog media for that stage, not a statement that every booth of that type uses it.'],
      table: boothTable(products),
    },
    {
      heading: 'Stocked exhaust media compared',
      paragraphs: [
        'Prices below are the listed 20x20 variants, or the 20-inch-wide roll when the product is a roll. The format comparison is [Andreae, fiberglass, and Paint Pockets](/guides/andreae-vs-fiberglass-vs-paint-pockets). Intake panels are [20x20 paint booth intake filters](/intake-filters#20x20-intake-options). Ceiling blankets are [ceiling diffusion media](/ceiling-filters).',
      ],
      table: automotiveExhaustTable(products),
    },
    {
      heading: 'Auto body shop booth filters: what to buy and what to ask',
      paragraphs: [
        'Buy the stage that is due, in a variant title that matches the label and the measured opening. Ask whether the bank is intake, ceiling, or exhaust, whether the media is a pad, a roll, a blanket, or the 20x20x15 polyester cube, and whether the size is one of the listed cuts. [Filter finder](/filter-finder) and the [size chart](/guides/filter-size-chart) are the next tools.',
        'Brand guides for the booths those shops name are linked below. A guide row is recorded, not confirmed fitment. [Shop by booth](/shop-by-booth) is the directory if the brand is not in that row.',
      ],
    },
    {
      heading: 'How often to change',
      paragraphs: [
        'There is no universal replacement interval. [How often to change paint booth filters](/blog/how-often-change-paint-booth-filters) says to follow the booth manual and the filter instructions, inspect each stage separately, and record manometer or pressure readings using the booth manufacturer’s procedure. Intake, ceiling, and exhaust can load at different rates. A calendar is not a substitute for that reading.',
      ],
    },
    {
      heading: 'Booth brand cross references',
      paragraphs: [
        `Open the guide for the booth make, then measure. ${BRAND_GUIDE_LINKS.map((link) => `[${link.label}](${link.href})`).join('. ')}. The shop-type comparison is at [paint booth filters by shop type](${SHOP_TYPE_PATH}).`,
      ],
    },
  ];
}

export function industrialGuideSections(products) {
  return [
    {
      heading: 'Short answer',
      paragraphs: [
        'An open-face industrial booth is compared with exhaust-wall media, not a ceiling blanket, unless the manufacturer added a plenum. An enclosed booth adds ceiling diffusion media when it has a ceiling grid. Large-equipment and truck booths use the same wide rolls and blankets, and recorded sizes that are not catalog variants stay a quote. There is no industrial-only part number.',
      ],
    },
    {
      heading: 'Filters by industrial booth type',
      paragraphs: ['Open-face, enclosed, large equipment, and truck and fleet share the liquid catalog. The table is a comparison, not fitment.'],
      table: industrialBoothTable(products),
    },
    {
      heading: 'Stocked exhaust media compared',
      paragraphs: ['The same stocked exhaust products are on the automotive page. Specs below are copied from the product records.'],
      table: exhaustTable(products),
    },
    {
      heading: 'What to buy and what to ask',
      paragraphs: [
        'Name the stage, measure the opening, and match the media family on the label. Fiberglass pads, fiberglass rolls, Paint Pockets, Andreae accordion media, the AFC cube, and the Koch roll are different products. [Exhaust filters](/exhaust-filters), [intake filters](/intake-filters), and [ceiling filters](/ceiling-filters) are the category pages.',
      ],
    },
    {
      heading: 'How often to change',
      paragraphs: [
        'There is no universal interval. [How often to change paint booth filters](/blog/how-often-change-paint-booth-filters) tells you to use the booth manual and to record the manometer or pressure reading the way that manual describes. Do not copy a day count from another shop.',
      ],
    },
    {
      heading: 'Bulk and recurring orders',
      paragraphs: [
        `Volume pricing and payment terms are by phone at 855-496-7969. No Net terms and no purchase-order terms are stated on this site. [Bulk paint booth filter orders](/bulk-paint-booth-filters) explains case and roll orders. [Shipping and freight](/guides/shipping-and-freight) notes that roll media is typically LTL and that stocked orders are processed in one to two business days. The [filter rotation program](/filter-rotation-program) can put several booths on one schedule. It does not publish a discount. Brand guides: ${BRAND_GUIDE_LINKS.map((link) => `[${link.label}](${link.href})`).join('. ')}. Compare shops at [paint booth filters by shop type](${SHOP_TYPE_PATH}).`,
      ],
    },
  ];
}

export function shopTypeSections(products) {
  return [
    {
      heading: 'Paint booth filters by shop type',
      paragraphs: [
        `${SHOP_TYPE_UPDATED_LABEL} This guide sorts the current PFS catalog by the kind of shop, not by a ranking. Auto body, truck and fleet, industrial, woodworking, and aerospace work are already described on their own pages. A listed size is not confirmed fitment.`,
        'Start with [automotive paint booth filters](/industries/automotive-paint-booth-filters), [industrial paint booth filters](/industries/industrial-paint-booth-filters), [truck and fleet paint booth filters](/industries/truck-and-fleet-paint-booth-filters), [woodworking paint booth filters](/industries/woodworking-paint-booth-filters), or [aerospace paint booth filters](/industries/aerospace-paint-booth-filters).',
      ],
    },
    {
      heading: 'Auto body and collision',
      paragraphs: [
        'Good fit for: tacky or pleated intake on the supply bank, an L560 or Swiss Flow blanket when the booth has a ceiling grid, and fiberglass, Paint Pockets, or Andreae media on the exhaust wall. Sizes include the 20x20, 20x25, and 24x24 faces on those pad pages, plus the other cuts listed there.',
        'When to choose a different option: the label is a roll, the 20x20x15 polyester cube, or an aerospace bag. A crossdraft booth does not get a ceiling blanket unless it has a plenum. Prep stations are not given a changeout kit. The stocked prep match on the recorded GFS row is Paint Pockets 20x25.',
      ],
    },
    {
      heading: 'Truck and fleet',
      paragraphs: [
        'Good fit for: the stocked wide fiberglass rolls, Andreae rolls, Paint Pockets, and ceiling blankets whose cut is on the product page. The truck page records Blowtherm ceiling sizes and a bag size so a shop can ask for a quote.',
        'When to choose a different option: the recorded sizes 64x108, 64x144, 81x108, and 19.5x36.75x10 are not a priced kit. Do not order a 20x20 pad because a truck booth is “a paint booth.” Measure the bank.',
      ],
    },
    {
      heading: 'Industrial and manufacturing',
      paragraphs: [
        'Good fit for: the same liquid exhaust media, including the AFC cube and the Koch STK-10 roll when the label matches those products. Open-face booths are compared with the exhaust wall. Enclosed booths add a ceiling blanket only when they have a grid.',
        'When to choose a different option: there is no industrial-only SKU and no open-face kit. Agricultural and heavy-equipment repaint booths stay on this catalog. Unlisted openings are a quote at 855-496-7969.',
      ],
    },
    {
      heading: 'Woodworking',
      paragraphs: [
        'Good fit for: fiberglass, Andreae, Paint Pockets, tacky intake, and ceiling media, matched to the stage. Furniture and cabinet booths are not given different part numbers.',
        'When to choose a different option: this catalog has no wood-dust collector SKU. Polyester exhaust media is the AFC cube or the Koch roll, and only when the booth calls for that synthetic media.',
      ],
    },
    {
      heading: 'Aerospace',
      paragraphs: [
        'Good fit for: the separate aerospace catalog, including 319 panels and bags, HEPA-XFP bags, and CG100 bags, when the installed stage is that media. Confirm the tested configuration on the product page.',
        'When to choose a different option: a prep-station pad or a standard fiberglass arrestor is not a substitute for that media, and that media is not a substitute for a collision-shop exhaust pad. A filter purchase is not a compliance claim.',
      ],
    },
    mediaChoice(
      '15-gram and 22-gram fiberglass pads',
      `an exhaust bank whose opening matches a listed pad. 15-gram sizes include ${sizeSummary(products, '20x20x2-15-gram-fiberglass-paint-arrestor-pads-50-cs', 5)}. 22-gram sizes include ${sizeSummary(products, '20x20x2-22-gram-fiberglass-paint-arrestor-pads-50-cs', 4)}.`,
      'the label is Paint Pockets, Andreae, a roll, or the polyester cube. Gram weight is part of the product name. Do not swap 15-gram and 22-gram because the face size matches.',
    ),
    mediaChoice(
      'Paint Pockets',
      `exhaust media when the installed filter is Paint Pockets. The product page shows a white face and a green airflow side. Listed cuts include ${sizeSummary(products, '20x20-paint-pockets-paint-arrestor-30-cs', 4)}.`,
      'the label is fiberglass or accordion. The 20x25 pad is the stocked item tied to the recorded GFS prep row. It is not a prep kit.',
    ),
    mediaChoice(
      'Andreae accordion',
      `the accordion arrestor whose AF number is on the variant title. Pads include AF213, AF223, AF413, and AF423. Rolls include AF813, AF923, AF113, and AF123. Listed sizes include ${sizeSummary(products, 'accordion-style-paint-arrestors', 4)}.`,
      'the label is a fiberglass pad or Paint Pockets. An AF number that is not on a variant title is not in this catalog.',
    ),
    mediaChoice(
      'AFC polyester cube and Koch SprayStop roll',
      'the AFC product when the filter is the 20x20x15 blue polyester cube, number C2PPEB202015-6, SKU PFS-C2PPEB202015-6. The Koch product when the roll is SprayStop STK-10, 61 inches by 90 feet.',
      'you need a fiberglass pad size, a ceiling blanket, or a different cube. These two products do not have a list of other sizes on their pages.',
    ),
    mediaChoice(
      'Tacky intake and ceiling blankets',
      `intake panels when the supply bank uses tacky or pleated media. 300 Series cuts include ${sizeSummary(products, '300-series-tacky-filter-panel', 4)}. Ceiling blankets when the booth has a downdraft grid. L560 cuts include ${sizeSummary(products, 'ceiling-diffusion-media', 3)}.`,
      'the booth is crossdraft or open-face and has no ceiling plenum. Ceiling media is not an exhaust pad.',
    ),
  ];
}

export function tablePlainText(table) {
  if (!table) return [];
  const cell = (value) => (value && typeof value === 'object' ? value.text : String(value || ''));
  return [
    table.caption,
    table.headers.join(' | '),
    ...table.rows.map((row) => row.map(cell).join(' | ')),
  ];
}
