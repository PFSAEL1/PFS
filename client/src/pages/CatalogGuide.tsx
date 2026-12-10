import { useParams } from 'wouter';
import { GuideArticle } from '@/components/GuideArticle';
import { bundledShopifyProducts } from '@/lib/productCatalog';
import { createBreadcrumbSchema, createFAQSchema } from '@/lib/structuredData';
import { itemListNode, shopTypeFaqs, shopTypeSections, SHOP_TYPE_PATH, SHOP_TYPE_UPDATED, SHOP_TYPE_UPDATED_LABEL } from '@shared/buyingGuide.mjs';
import {
  CROSSREF_PAGES,
  andreaeFaqs,
  andreaeSections,
  comparisonFaqs,
  comparisonSections,
  afcCrossRefFaqs,
  afcCrossRefSections,
  crossRefFaqs,
  crossRefSections,
  changeoutFaqs,
  changeoutSections,
  changeoutSteps,
  measureFaqs,
  measureSections,
  shippingFaqs,
  shippingSections,
  sizeChartFaqs,
  sizeChartSections,
  sizeChoiceFaqs,
  sizeChoiceSections,
  sizeChoiceSteps,
} from '@shared/catalogGuides.mjs';
import NotFound from '@/pages/NotFound';

const products = bundledShopifyProducts.map((product) => product.node);

const STATIC = [
  { path: '/guides/filter-size-chart', h1: 'Paint Booth Filter Size Chart', sections: sizeChartSections(products), faqs: sizeChartFaqs() },
  { path: '/guides/andreae-af-numbers', h1: 'Andreae AF Number Guide', sections: andreaeSections(products), faqs: andreaeFaqs(products) },
  { path: '/guides/how-to-measure-paint-booth-filters', h1: 'How to Measure a Paint Booth Filter', sections: measureSections(), faqs: measureFaqs() },
  { path: '/guides/andreae-vs-fiberglass-vs-paint-pockets', h1: 'Andreae, Fiberglass, and Paint Pockets', sections: comparisonSections(products), faqs: comparisonFaqs() },
  { path: '/guides/shipping-and-freight', h1: 'Shipping and Freight for Paint Booth Filters', sections: shippingSections(products), faqs: shippingFaqs() },
  { path: '/guides/paint-booth-filter-size', h1: 'How to Determine the Right Paint Booth Filter Size', sections: sizeChoiceSections(), faqs: sizeChoiceFaqs(), steps: sizeChoiceSteps() },
  { path: '/guides/paint-booth-filter-changeout', h1: 'Paint Booth Filter Changeout Guide', sections: changeoutSections(), faqs: changeoutFaqs(), steps: changeoutSteps() },
  {
    path: '/guides/afc-booth-filters',
    h1: 'AFC Booth Filters Cross Reference',
    title: 'AFC Booth Filters Cross Reference | PFS',
    description: 'AFC booth filters in the PFS catalog: the 20x20x15 blue polyester cube, number C2PPEB202015-6. Other 20x20 media is listed by size only. Call if unsure.',
    lede: 'The AFC Filters cube in the catalog, plus other catalog records that share a 20x20 size string. A shared size is not confirmed fitment.',
    sections: afcCrossRefSections(products),
    faqs: afcCrossRefFaqs(),
  },
  {
    path: SHOP_TYPE_PATH,
    h1: 'Paint Booth Filters by Shop Type: Auto Body vs. Industrial',
    title: 'Paint Booth Filters by Shop Type | PFS',
    description: 'Paint booth filters by shop type for auto body, truck and fleet, industrial, woodworking, and aerospace. Match stage and opening. No universal kit.',
    lede: 'Which stocked filter fits an auto body, truck, industrial, woodworking, or aerospace shop. Sizes come from the catalog. A listed size is not confirmed fitment.',
    updated: SHOP_TYPE_UPDATED_LABEL,
    sections: shopTypeSections(products),
    faqs: shopTypeFaqs(),
  },
];

export default function CatalogGuide() {
  const params = useParams<{ slug: string }>();
  const path = `/guides/${params.slug || ''}`;
  const cross = CROSSREF_PAGES.find((page) => page.path === path);
  const page = cross
    ? { h1: cross.h1, sections: crossRefSections(cross, products), faqs: crossRefFaqs(cross) }
    : STATIC.find((item) => item.path === path);
  if (!page) return <NotFound />;
  const steps = 'steps' in page ? page.steps : undefined;

  const canonical = `https://www.pfsfilters.com${path}`;
  return (
    <GuideArticle
      title={'title' in page && page.title ? page.title : `${page.h1} | PFS Filters`}
      description={'description' in page && page.description ? page.description : 'Recorded filter rows and catalog prices from PFS Filters. Directory sizes are not confirmed fitment.'}
      canonical={canonical}
      h1={page.h1}
      lede={'lede' in page && page.lede ? page.lede : 'Built from the PFS booth directory and the current catalog. Measure the opening before ordering. Rows are not marked as confirmed fitment.'}
      updated={'updated' in page ? page.updated : undefined}
      crumbs={[{ label: 'Guides', href: '/guides/filter-size-chart' }, { label: page.h1 }]}
      sections={page.sections}
      faqs={page.faqs}
      links={[
        { href: '/shop-by-booth', label: 'Booth brand directory' },
        { href: '/filter-part-numbers', label: 'Part numbers' },
        { href: '/paint-booth-filters', label: 'Paint booth filters' },
        { href: '/spray-booth-filters', label: 'Spray booth filters' },
        { href: '/guides/shipping-and-freight', label: 'Shipping and freight' },
      ]}
      structuredData={{
        '@context': 'https://schema.org',
        '@graph': [
          createBreadcrumbSchema([
            { name: 'Home', url: 'https://www.pfsfilters.com/' },
            { name: page.h1, url: canonical },
          ]),
          createFAQSchema(page.faqs),
          ...('path' in page && page.path === SHOP_TYPE_PATH ? [{
            '@type': 'Article',
            headline: page.h1,
            dateModified: SHOP_TYPE_UPDATED,
            datePublished: SHOP_TYPE_UPDATED,
            author: { '@type': 'Organization', name: 'Platinum Finishing Systems', url: 'https://www.pfsfilters.com/' },
            mainEntityOfPage: canonical,
          }, itemListNode()] : []),
          ...(steps ? [{
            '@type': 'HowTo',
            name: page.h1,
            dateModified: '2026-11-19',
            author: { '@type': 'Organization', name: 'Platinum Finishing Systems', url: 'https://www.pfsfilters.com/' },
            step: steps.map((step, index) => ({
              '@type': 'HowToStep',
              position: index + 1,
              name: step.name,
              text: step.text,
            })),
          }] : []),
        ],
      }}
    />
  );
}
