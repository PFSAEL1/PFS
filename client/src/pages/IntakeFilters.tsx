// IntakeFilters — /intake-filters
// Priority 4 category page from the SEO handoff (DOCX).
// Product grid renders immediately from the cached/bundled Shopify catalog and
// silently refreshes from Storefront API. The curated set
// is tacky panels, ceiling diffusion media, MERV pleated intake, and pocket
// bag filters (the intake-stage media families the catalog actually carries).

import { useMemo } from 'react';
import { Link } from 'wouter';
import { SEO } from '@/components/SEO';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Wind, Sparkles, Phone, ArrowRight } from 'lucide-react';
import type { ShopifyProduct } from '@/lib/shopify';
import { useCurrentShopifyProducts } from '@/hooks/useCurrentShopifyProducts';
import { shopProductCardImageSrcSet, shopProductCardImageUrl, shopifyImageAltText } from '@/lib/imageUrls';
import { createBreadcrumbSchema, createItemListSchema } from '@/lib/structuredData';
import { listingDescription, productSchemaExtras } from '@shared/seoText.mjs';
import { intake20x20Faqs, intake20x20Table } from '@shared/buyingGuide.mjs';
import { HubGuide } from '@/components/HubGuide';

const SITE = 'https://www.pfsfilters.com';
const PAGE_PATH = '/intake-filters';
const FALLBACK_IMAGE =
  '/images/filters/fiberglass-arrestors.png';

const INTAKE_TITLE_HINT = /tacky|ceiling|diffusion|intake|pleated|pocket bag|\bpocket\b/i;
const EXHAUST_TITLE_HINT = /fiberglass|paint arrestor|paint pockets|accordion/i;

const getIntakeProducts = (products: ShopifyProduct[]) => products
  .filter((product) => {
    const node = product.node;
    const title = node.title.toLowerCase();
    const type = (node.productType || '').toLowerCase();
    const tags = (node.tags || []).map((tag) => tag.toLowerCase());
    if (title.includes('membership')) return false;
    if (type === 'accessories' || type === 'consumables') return false;
    if (EXHAUST_TITLE_HINT.test(node.title)) return false;
    return tags.includes('intake-filters') || type === 'intake filter' || INTAKE_TITLE_HINT.test(node.title);
  })
  .map((product) => {
    const node = product.node;
    const imageNode = node.images?.edges?.[0]?.node;
    const amount = node.priceRange?.minVariantPrice?.amount;
    const variantNodes = node.variants?.edges?.map((edge) => edge.node) || [];
    return {
      id: node.id,
      handle: node.handle,
      title: node.title,
      image: imageNode?.url ?? FALLBACK_IMAGE,
      imageAlt: shopifyImageAltText(imageNode, `${node.title} — paint booth intake filter media`),
      minPrice: amount ? parseFloat(amount) : null,
      currency: node.priceRange?.minVariantPrice?.currencyCode ?? 'USD',
      sizes: variantNodes.length,
      sku: variantNodes.map((variant) => variant.sku?.trim()).find(Boolean) || node.handle,
      description: listingDescription(node),
      ...productSchemaExtras(node),
      availability: variantNodes.some((variant) => variant.availableForSale)
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    };
  });

const breadcrumbSchema = createBreadcrumbSchema([
  { name: 'Home', url: `${SITE}/` },
  { name: 'Paint Booth Filters', url: `${SITE}/paint-booth-filters` },
  { name: 'Paint Booth Intake Filters', url: `${SITE}${PAGE_PATH}` },
]);

export default function IntakeFilters() {
  const products = useCurrentShopifyProducts();
  const intakeProducts = useMemo(() => getIntakeProducts(products), [products]);
  const nodes = useMemo(() => products.map((product) => product.node), [products]);
  const intakeTable = useMemo(() => intake20x20Table(nodes), [nodes]);
  const structuredData = useMemo(() => ({
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema,
      createItemListSchema(
        intakeProducts.map((product) => ({
          name: product.title,
          url: `${SITE}/product/${product.handle}`,
          image: product.image,
          price: product.minPrice?.toFixed(2) ?? '',
          currency: product.currency,
          sku: product.sku,
          handle: product.handle,
          description: product.description,
          availability: product.availability,
        })),
      ),
      createItemListSchema(
        intakeProducts
          .filter((product) => ['300-series-tacky-filter-panel', '5kr1-series-premium-intake', 'pleated-air-filters-merv-10'].includes(product.handle))
          .map((product) => ({
            name: product.title,
            url: `${SITE}/product/${product.handle}`,
            image: product.image,
            price: product.minPrice?.toFixed(2) ?? '',
            currency: product.currency,
            sku: product.sku,
            handle: product.handle,
            description: product.description,
            availability: product.availability,
          })),
      ),
      {
        '@type': 'FAQPage',
        mainEntity: intake20x20Faqs().map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  }), [intakeProducts]);

  return (
    <div className="min-h-screen bg-[#040404] text-white">
      <SEO
        title="20x20 Paint Booth Intake Filters | PFS Filters"
        description="20x20 paint booth intake filters: 300 Series tacky panels, 5KR1 panels, and MERV 10 20x20x2 pleats. Confirm the opening. Unlisted sizes call 855-496-7969."
        canonical="https://www.pfsfilters.com/intake-filters"
        structuredData={structuredData}
      />
      <Navigation />

      {/* Header + H1 (above the product grid) */}
      <section className="section-darker pt-28 pb-10 px-4">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb
            items={[
              { label: 'Paint Booth Filters', href: '/paint-booth-filters' },
              { label: 'Intake Filters' },
            ]}
          />
          <div className="max-w-3xl mt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#4d9fff]/30 bg-[#4d9fff]/10 text-xs font-bold uppercase tracking-wider text-[#4d9fff] mb-4">
              <Wind className="h-3 w-3" /> Intake stage
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 pfs-heading-animate leading-tight">
              Paint Booth Intake Filters — Tacky Panels &amp; Ceiling Media
            </h1>
            <p className="text-lg text-white/60 max-w-2xl pfs-sub-animate">
              Supply-side media that keeps dust and debris out of the spray area. Browse the tacky
              panels, ceiling diffusion media, and pleated intake options shown in the PFS catalog, then
              confirm your intake frame or holding system before ordering.
            </p>
            <p className="text-lg text-white/60 max-w-2xl mt-3">
              Paint booth intake filters sit where air enters the booth, including door banks, inlet walls, and the supply side of a downdraft. Match the panel, pleat, or bag to the opening you are replacing.
            </p>
            <div id="20x20-intake-options" className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <caption className="px-5 py-3 text-left text-sm font-semibold text-white/80">{intakeTable.caption}</caption>
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wider text-white/40">
                      {intakeTable.headers.map((header) => (
                        <th key={header} scope="col" className="px-5 py-3 font-semibold">{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {intakeTable.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-t border-white/[0.07]">
                        {row.map((cell, cellIndex) => {
                          const linked = cell !== null && typeof cell === 'object' && 'text' in cell ? cell : null;
                          const value = linked ? linked.text : String(cell);
                          const href = linked?.href;
                          return (
                            <td key={cellIndex} className="px-5 py-3 align-top text-white/80">
                              {href ? <Link href={href} className="text-blue-400 hover:text-blue-300">{value}</Link> : value}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm text-white/45">
              <span className="inline-flex items-center gap-1.5">
                <Wind className="h-3.5 w-3.5 text-blue-400" /> Availability shown by product and variant
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" /> Panels, blankets &amp; pleated media
              </span>
            </div>
          </div>
        </div>
      </section>


      {/* Product grid */}
      <section className="section-raised tex-dots py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="sr-only">Intake filter products in the current catalog</h2>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mb-6 text-[13px] text-white/50 border-b border-white/[0.06] pb-3">
            <span>{`${intakeProducts.length} intake filter product${intakeProducts.length !== 1 ? 's' : ''}`}</span>
            <span className="text-center">Custom and unusual sizes require review — contact us</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Need help choosing?
            </Link>
          </div>

          {intakeProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {intakeProducts.map((product) => (
                <div key={product.id} className="glow-card group">
                  <Link href={`/product/${product.handle}`}>
                    <div className="product-img-wrap relative aspect-square overflow-hidden cursor-pointer">
                      <img
                        src={shopProductCardImageUrl(product.handle, product.image, 480)}
                        srcSet={shopProductCardImageSrcSet(product.handle, product.image)}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2rem)"
                        alt={product.imageAlt}
                        className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                        width={480}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        fetchPriority="auto"
                      />
                    </div>
                  </Link>
                  <div className="p-4">
                    <Link href={`/product/${product.handle}`}>
                      <h3 className="font-semibold text-sm leading-tight mb-1 hover:text-blue-400 transition-colors line-clamp-2">
                        {product.title}
                      </h3>
                    </Link>
                    <div className="flex items-center justify-between mt-2 mb-3">
                      <span className="font-bold text-blue-400">
                        {product.minPrice != null ? `From $${product.minPrice.toFixed(2)}` : 'See options'}{' '}
                        <span className="text-xs font-normal text-white/50">{product.currency}</span>
                      </span>
                      {product.sizes > 1 && (
                        <span className="text-xs text-white/40">{product.sizes} sizes</span>
                      )}
                    </div>
                    <Link href={`/product/${product.handle}`}>
                      <Button
                        size="sm"
                        className="w-full bg-blue-500 text-white hover:bg-blue-500/90 gap-2"
                      >
                        View product <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-white/50">
              <p className="mb-4">Intake filter products are listed in the shop.</p>
              <Link href="/shop">
                <Button className="bg-blue-500 hover:bg-blue-600 text-white">Browse all products</Button>
              </Link>
            </div>
          )}
        </div>
      </section>


      {/* SEO copy block — BELOW the product grid */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-5">20x20 intake questions</h2>
          <div className="space-y-4 text-white/60 leading-relaxed mb-10">
            {intake20x20Faqs().map((faq) => (
              <div key={faq.question}>
                <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                <p className="mt-2">{faq.answer}</p>
              </div>
            ))}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-5">About paint booth intake filters</h2>
          <div className="space-y-4 text-white/60 leading-relaxed">
            <p>
              Paint booth intake filters clean the air entering the booth so dust and debris don&apos;t
              settle into a wet finish. They sit on the supply side — most often in the ceiling of a
              downdraft booth, or across the intake face of a crossdraft or prep station. The correct
              stage and construction depend on the equipment documentation.
            </p>
            <p>
              <Link href="/category/tacky-panels" className="text-blue-400 hover:text-blue-300">
                Tacky panels
              </Link>{' '}
              are adhesive-coated intake panels that trap dust and debris before it reaches the spray
              area; the 300 Series product page lists the available frame-size variants.{' '}
              <Link href="/category/ceiling-blankets" className="text-blue-400 hover:text-blue-300">
                Ceiling diffusion media
              </Link>
              , including the Swiss Flow product family, is intended for applicable ceiling intake stages.
            </p>
            <p>
              For air-makeup units and prep stations,{' '}
              <Link href="/category/merv-filters" className="text-blue-400 hover:text-blue-300">
                MERV-rated pleated panels
              </Link>{' '}
              show a defined MERV rating in the product record, while pocket bag filters use a deeper
              construction. Confirm the equipment requirement before substituting either format.
            </p>
            <p>
              Which media fits depends on your booth type, the intake frame or holding system, and
              your local air quality. Confirm the panel or blanket size and the booth&apos;s filter
              position before ordering, and{' '}
              <Link href="/contact" className="text-blue-400 hover:text-blue-300">
                contact PFS
              </Link>{' '}
              for custom sizes or help matching media to your setup.
            </p>
          </div>
        </div>
      </section>


      {/* Related filter types */}
      <section className="section-raised tex-dots py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-6">Related filter types</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { href: '/paint-booth-filters', label: 'paint booth filters', sub: 'Intake, ceiling, prefilter and exhaust' },
              { href: '/guides/paint-booth-filter-size', label: 'How to determine the size filter for a paint booth', sub: 'Stage, then the measured opening' },
              { href: '/exhaust-filters', label: 'Paint booth exhaust filters', sub: 'Fiberglass, Paint Pockets & Andreae' },
              { href: '/category/tacky-panels', label: 'Tacky panel filters', sub: 'Adhesive-coated intake panels' },
              { href: '/ceiling-filters', label: 'Paint booth ceiling filters', sub: 'Downdraft diffusion media by size' },
              { href: '/category/merv-filters', label: 'MERV-rated filters', sub: 'Pleated panels for air-makeup units' },
              { href: '/prefilters', label: 'Pre-filters', sub: 'First-stage protection for ceiling media' },
              { href: '/blog/how-often-change-paint-booth-filters', label: 'Replacement intervals', sub: 'Intake media often lasts 3 to 6 months' },
              { href: '/blog/how-to-choose-booth-filters', label: 'How to choose booth filters', sub: 'Stage, opening, then media family' },
              { href: '/filter-rotation-program', label: 'Filter rotation program', sub: 'Scheduled supply for intake and exhaust' },
            ].map((card) => (
              <Link key={card.href} href={card.href}>
                <div className="glow-card group h-full p-5 cursor-pointer">
                  <p className="font-semibold text-white group-hover:text-blue-400 transition-colors">{card.label}</p>
                  <p className="text-white/45 text-sm mt-1">{card.sub}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link href="/shop">
              <Button className="bg-blue-500 text-white hover:bg-blue-600 gap-2">
                Browse all filters <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/5 gap-2">
                <Phone className="h-4 w-4" />
                Contact PFS Filters
              </Button>
            </Link>
          </div>
        </div>
      </section>


      <HubGuide id="intake" />
      <Footer />
    </div>
  );
}
