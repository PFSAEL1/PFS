import { useState } from 'react';
import { Link } from 'wouter';
import { SEO } from '@/components/SEO';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { StickyMobileCTA } from '@/components/StickyMobileCTA';
import { Button } from '@/components/ui/button';
import { Phone, Truck, Package, ShieldCheck, RefreshCw, ChevronDown, ChevronUp, Shield, AlertTriangle, ArrowRight, Building2, MapPin } from 'lucide-react';
import { HubGuide } from '@/components/HubGuide';
import { createFAQSchema } from '@/lib/structuredData';
import { paintBoothFilterFaqs } from '@shared/seoText.mjs';

const faqSchema = createFAQSchema(paintBoothFilterFaqs);

const BRANDS = [
  { label: 'PFS Spray Booths', href: '/pfs-spray-booth-filters' },
  { label: 'Garmat', href: '/garmat-paint-booth-filters' },
  { label: 'Accudraft', href: '/accudraft-paint-booth-filters' },
  { label: 'Global Finishing Solutions', href: '/gfs-paint-booth-filters' },
  { label: 'Col-Met', href: '/col-met-paint-booth-filters' },
  { label: 'All booth brands', href: '/shop-by-booth' },
];

const CALIFORNIA_PAGES = [
  { label: 'North Bay & Sonoma County', href: '/california/north-bay-paint-booth-filters' },
  { label: 'Bay Area & San Jose', href: '/california/bay-area-paint-booth-filters' },
  { label: 'Sacramento & Capital Region', href: '/california/sacramento-paint-booth-filters' },
  { label: 'Napa Valley', href: '/california/napa-valley-paint-booth-filters' },
  { label: 'Central Valley & Fresno', href: '/california/central-valley-paint-booth-filters' },
  { label: 'Bakersfield & Kern County', href: '/california/bakersfield-paint-booth-filters' },
  { label: 'San Diego County', href: '/california/san-diego-paint-booth-filters' },
  { label: 'Los Angeles County', href: '/california/los-angeles-paint-booth-filters' },
];

export default function PaintBoothFilters() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#040404]">
      <Navigation />
      <SEO
        title="Paint Booth Filters: Intake, Ceiling & Exhaust | PFS Filters"
        description="Paint booth filters are intake, ceiling, and exhaust media. Paint booth filter walls are the exhaust bank. Match the stage and size before you order."
        canonical="https://www.pfsfilters.com/paint-booth-filters"
        structuredData={faqSchema}
      />

      {/* SECTION 1 — HERO | Navy background */}
      <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-center overflow-hidden bg-[#040404] pt-24">
        {/* Gradient background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-[hsl(207,50%,8%)] to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,153,255,0.08)_0%,transparent_70%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 w-full text-center">
          {/* Eyebrow badge */}
          <div className="eyebrow-brand inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-medium mb-6">
            <Shield className="w-3.5 h-3.5" />
            Nationwide Ordering · Standard and Custom Options · Sizing Help
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
            Paint Booth Filters and Filter Walls for{' '}
            <span className="text-blue-400">Intake, Exhaust, Ceiling, Rolls, and Pads</span>
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto mb-8 leading-relaxed">
            Paint booth filters for intake, exhaust, ceiling, rolls, and pads, including media for an exhaust filter wall. Confirm the stage and the measured size before ordering.
          </p>
          <p className="text-base text-white/60 max-w-3xl mx-auto mb-8 leading-relaxed">
            Paint booth filters are the media for three stages: intake panels where air enters, ceiling diffusion blankets on a downdraft grid, and exhaust pads or rolls on the filter wall. Compare filters <a href="/shop-by-filter-type" className="text-blue-400 hover:text-blue-300">by type</a>, <a href="/shop-by-size" className="text-blue-400 hover:text-blue-300">by size</a>, and <a href="/shop-by-booth" className="text-blue-400 hover:text-blue-300">by booth brand</a> before you order.
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {["Intake and Exhaust Media", "Common Sizes and Multi-Size Products", "Stocked Items Typically Process in 1–2 Business Days", "Custom Requests Reviewed", "Eligible Subscriptions Save 5%"].map((badge) => (
              <span key={badge} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 text-white/80 text-sm font-medium border border-white/10">
                <span className="text-blue-400">✓</span> {badge}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://www.pfsfilters.com/shop" className="inline-block">
              <Button size="lg" className="bg-blue-500 hover:bg-blue-400 text-white font-bold text-lg px-8 py-6 rounded-lg">
                Shop All Filters
              </Button>
            </a>
            <a href="tel:+18554967969" className="inline-block">
              <Button size="lg" variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold text-lg px-8 py-6 rounded-lg bg-transparent">
                <Phone className="w-5 h-5 mr-2" /> Call 855-496-7969
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2 — URGENCY BAR | Orange background */}
      <section className="w-full bg-orange-500 py-3 px-4">
        <p className="text-center text-white font-semibold text-sm md:text-base">
          Stocked items typically process in 1–2 business days. Custom, freight, backordered, and special-order timing varies. Questions? Call 855-496-7969.
        </p>
      </section>

      {/* SECTION 3 — STATS BAR */}
      <section className="w-full section-raised py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="stat-number text-2xl md:text-3xl">Intake</p>
            <p className="text-sm text-white/50 mt-2">Ceiling & Prefilter</p>
          </div>
          <div>
            <p className="stat-number text-2xl md:text-3xl">Exhaust</p>
            <p className="text-sm text-white/50 mt-2">Arrestors & Media</p>
          </div>
          <div>
            <p className="stat-number">10+</p>
            <p className="text-sm text-white/50 mt-2">Booth Brands</p>
          </div>
          <div>
            <p className="stat-number">5%</p>
            <p className="text-sm text-white/50 mt-2">Subscribe & Save</p>
          </div>
        </div>
      </section>

      {/* SECTION 4 — WHY PFS FILTERS */}
      <section className="w-full section-darker py-20 px-4">
        <div className="section-divider mb-16" />
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-label"><span>Why PFS Filters</span></div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Why Shops Choose PFS Filters
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              Focused product categories, current catalog data, and help when fitment needs review.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Package, title: "Focused Filter Catalog", desc: "Compare intake, ceiling, prefilter, exhaust, roll-media, and accessory products using current catalog variants and availability." },
              { icon: Truck, title: "Clear Fulfillment Guidance", desc: "Stocked items typically process in 1–2 business days. Custom, freight, special-order, and backordered items may require additional time." },
              { icon: RefreshCw, title: "Monthly Subscribe & Save 5%", desc: "Eligible products can be purchased on a monthly Shopify subscription with 5% off when the selling plan is shown and confirmed at checkout." },
              { icon: ShieldCheck, title: "Multi-Brand Guidance", desc: "Browse by major booth manufacturer, then verify the model, filter stage, dimensions, and product record before ordering." },
            ].map((item) => (
              <div key={item.title} className="glow-card p-6">
                <div className="glow-icon mb-4">
                  <item.icon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — FILTER TYPES */}
      <section className="w-full section-raised py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-label"><span>Product Categories</span></div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Compare Filters by Booth Position
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              Start with intake, ceiling, prefilter, or exhaust, then confirm the media, actual dimensions, and booth configuration.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="glow-card glow-card-accent p-6">
              <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-semibold rounded-full mb-4 border border-blue-500/20">Exhaust media</span>
              <h3 className="text-lg font-bold text-white mb-2">Exhaust Filters</h3>
              <p className="text-sm text-white/50 mb-4 leading-relaxed">Paint arrestors, fiberglass pads, roll media, and paint pockets for overspray-capture stages. Follow the booth and filter manufacturer inspection guidance.</p>
              <a href="https://www.pfsfilters.com/category/fiberglass-arrestors" className="text-blue-400 font-semibold text-sm hover:text-blue-300 transition-colors">
                Shop Exhaust Filters →
              </a>
            </div>
            <div className="glow-card glow-card-accent p-6">
              <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-semibold rounded-full mb-4 border border-blue-500/20">Intake media</span>
              <h3 className="text-lg font-bold text-white mb-2">Intake Filters</h3>
              <p className="text-sm text-white/50 mb-4 leading-relaxed">Tackified panels, blankets, and pleated options used in incoming-air and prefilter positions. Confirm the specified media and airflow direction.</p>
              <a href="https://www.pfsfilters.com/category/tacky-panels" className="text-blue-400 font-semibold text-sm hover:text-blue-300 transition-colors">
                Shop Intake Filters →
              </a>
            </div>
            <div className="glow-card p-6">
              <h3 className="text-lg font-bold text-white mb-2 mt-7">Ceiling Filters</h3>
              <p className="text-sm text-white/50 mb-4 leading-relaxed">Ceiling diffusion media used to distribute incoming air in downdraft and semi-downdraft booth configurations.</p>
              <a href="https://www.pfsfilters.com/category/ceiling-blankets" className="text-blue-400 font-semibold text-sm hover:text-blue-300 transition-colors">
                Shop Ceiling Filters →
              </a>
            </div>
            <div className="glow-card p-6">
              <h3 className="text-lg font-bold text-white mb-2 mt-7">Prefilters</h3>
              <p className="text-sm text-white/50 mb-4 leading-relaxed">First-stage prefilters capture larger particles before downstream filtration. Use only where the booth or equipment documentation specifies the stage.</p>
              <a href="https://www.pfsfilters.com/prefilters" className="text-blue-400 font-semibold text-sm hover:text-blue-300 transition-colors">
                Shop Prefilters →
              </a>
            </div>
          </div>
          <p className="text-white/55 text-sm leading-relaxed mb-8 max-w-3xl mx-auto text-center">
            Also see{' '}
            <a href="/category/polyester-media" className="text-blue-400 hover:text-blue-300">polyester exhaust media</a>,{' '}
            <a href="/category/powder-booth-filters" className="text-blue-400 hover:text-blue-300">powder booth filters</a>,{' '}
            <a href="/category/activated-carbon-media" className="text-blue-400 hover:text-blue-300">activated carbon media</a>,{' '}
            <a href="/category/paint-arrest-systems" className="text-blue-400 hover:text-blue-300">paint arrest systems</a>,{' '}
            <a href="/category/pfs-oem-replacement-kits" className="text-blue-400 hover:text-blue-300">PFS OEM kits</a>,{' '}
            <a href="/filter-rotation-program" className="text-blue-400 hover:text-blue-300">filter rotation</a>, and the{' '}
            <a href="/blog/booth-filter-maintenance-checklist" className="text-blue-400 hover:text-blue-300">maintenance checklist</a>.
          </p>
          <div className="text-center">
            <a href="https://www.pfsfilters.com/shop">
              <Button size="lg" className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-8 py-6 rounded-lg">
                Shop All Filters
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="w-full section-darker py-20 px-4">
        <div className="section-divider mb-16" />
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-label"><span>Filter walls and media</span></div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Paint Booth Filters, Filter Walls, Rolls, and Pads
            </h2>
            <p className="text-white/50 text-lg max-w-3xl mx-auto">
              Choose the stage that is installed today, then the size printed on that filter. A paint booth filter wall is not a ceiling blanket, and a roll is not a pad of the same face width.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glow-card p-6">
              <h3 className="text-lg font-bold text-white mb-2">Exhaust filter wall</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                A paint booth filter wall, also called an exhaust filter wall or a paint arrestor wall, is the frame on the outlet side of a crossdraft or semi-downdraft booth. Fiberglass pads, fiberglass rolls, Paint Pockets, or accordion arrestors load into that bank. It is not the ceiling grid on a downdraft booth and it is not the intake door. Measure the opening. A 20x20 holding grid is sold separately from the media.
              </p>
            </div>
            <div className="glow-card p-6">
              <h3 className="text-lg font-bold text-white mb-2">Intake, ceiling, rolls, and pads</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Intake filters clean air before the finish. Ceiling diffusion media spreads that air across a downdraft plenum. Exhaust pads and rolls sit on the filter wall. Roll media and cut pads of the same gram weight are different products. Match the label on the filter you are removing, including width, length, and thickness.
              </p>
            </div>
          </div>
          <p className="text-white/55 text-sm leading-relaxed mt-8 max-w-3xl mx-auto text-center">
            Shop{' '}
            <Link href="/exhaust-filters" className="text-blue-400 hover:text-blue-300">exhaust filters</Link>,{' '}
            <Link href="/intake-filters" className="text-blue-400 hover:text-blue-300">intake filters</Link>,{' '}
            <Link href="/ceiling-filters" className="text-blue-400 hover:text-blue-300">ceiling filters</Link>,{' '}
            <Link href="/category/fiberglass-arrestors" className="text-blue-400 hover:text-blue-300">fiberglass pads</Link>,{' '}
            <Link href="/category/roll-media" className="text-blue-400 hover:text-blue-300">paint booth filter rolls</Link>,{' '}
            <Link href="/category/tacky-panels" className="text-blue-400 hover:text-blue-300">tacky intake panels</Link>,{' '}
            <Link href="/category/ceiling-blankets" className="text-blue-400 hover:text-blue-300">ceiling blankets</Link>,{' '}
            <Link href="/product/20x100x2-22-gram-fiberglass-exhaust-roll-1-cs" className="text-blue-400 hover:text-blue-300">22-gram filter rolls</Link>,{' '}
            <Link href="/product/36x100-15-gram-fiberglass-paint-arrestor-roll-1-cs" className="text-blue-400 hover:text-blue-300">15-gram filter rolls</Link>,{' '}
            <Link href="/product/20x20x2-22-gram-fiberglass-paint-arrestor-pads-50-cs" className="text-blue-400 hover:text-blue-300">22-gram pads</Link>,{' '}
            <Link href="/andreae-paint-booth-filters" className="text-blue-400 hover:text-blue-300">Andreae filters</Link>,{' '}
            <Link href="/shop-by-booth" className="text-blue-400 hover:text-blue-300">booth brands</Link>,{' '}
            <Link href="/garmat-paint-booth-filters" className="text-blue-400 hover:text-blue-300">Garmat</Link>,{' '}
            <Link href="/gfs-paint-booth-filters" className="text-blue-400 hover:text-blue-300">GFS</Link>,{' '}
            <Link href="/col-met-paint-booth-filters" className="text-blue-400 hover:text-blue-300">Col-Met</Link>, and the{' '}
            <Link href="/filter-rotation-program" className="text-blue-400 hover:text-blue-300">filter rotation program</Link>.
          </p>
        </div>
      </section>

      {/* SECTION 6 — SHIPPING STRIP | Dark background */}
      <section className="w-full section-darker py-16 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <div className="glow-icon flex-shrink-0 w-16 h-16">
            <Truck className="w-7 h-7 text-blue-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-blue-400 mb-2">Fulfillment Timing by Product and Order Type</h3>
            <p className="text-white/50 leading-relaxed">
              Stocked items typically process in 1–2 business days. Custom, specialty, freight, backordered, and special-order items may require additional time. Review the current product page or call 855-496-7969 for an order-specific estimate.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 7 — SUBSCRIBE & SAVE | Navy background */}
      <section className="w-full section-glow-bg py-20 px-4 text-center">
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="section-label mx-auto"><span>Never Run Out During Production</span></div>
          <span className="inline-block px-4 py-1.5 bg-blue-500 text-white text-sm font-bold rounded-full mb-6 mt-4">
            Save 5% on Eligible Monthly Orders
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Subscribe & Save — Automatic Filter Delivery
          </h2>
          <p className="text-lg text-white/60 mb-8 leading-relaxed">
            Eligible products can be purchased on a monthly Shopify subscription with 5% off. The subscription term and discount appear at checkout only when Shopify confirms a valid selling plan.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {["5% off eligible products", "Monthly recurrence", "Confirmed at checkout", "Managed through Shopify", "One-time purchase remains available"].map((perk) => (
              <span key={perk} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 text-white/80 text-sm font-medium border border-white/10">
                <span className="text-blue-400">✓</span> {perk}
              </span>
            ))}
          </div>
          <a href="https://www.pfsfilters.com/shop">
            <Button size="lg" className="bg-blue-500 hover:bg-blue-400 text-white font-bold text-lg px-8 py-6 rounded-lg">
              Set Up Subscribe & Save →
            </Button>
          </a>
        </div>
      </section>

      {/* SECTION 8 — BRAND COMPATIBILITY */}
      <section className="w-full section-raised py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-label"><span>Booth Brand Guides</span></div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Browse Guidance for Major Paint Booth Brands
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              Use the manufacturer guide as a starting point, then confirm the booth model, filter stage, and actual dimensions. Contact PFS when a part number or configuration needs review.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {BRANDS.map((brand) => (
              <Link key={brand.href} href={brand.href} className="px-5 py-2.5 bg-white/5 text-white text-sm font-medium rounded-full border border-white/10 hover:border-blue-500/50 hover:text-blue-300 hover:-translate-y-1 hover:shadow-[0_20px_70px_-12px_rgba(59,130,246,0.75)] transition-[transform,box-shadow,background-color,border-color,color] duration-200">
                {brand.label}
              </Link>
            ))}
          </div>
          {/* Green Callout Box */}
          <div className="glow-card p-6 max-w-2xl mx-auto border-l-4 border-l-green-500">
            <h3 className="text-lg font-bold text-green-400 mb-2">Own a PFS Spray Booth?</h3>
            <p className="text-white/60">
              PFS Filters is backed by the PFS Spray Booths team. For a PFS booth, send the model, serial or tag information, filter position, and dimensions so the replacement can be reviewed before ordering.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full section-glow tex-lines py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <div className="section-label"><span>California coverage</span></div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Regional filter guidance from our Santa Rosa team</h2>
              <p className="text-white/55 leading-relaxed mb-6">PFS Filters is located at 1400 Airport Blvd in Santa Rosa and supports finishing operations throughout California. Each regional page covers local industry use cases while keeping the same filter-stage, measurement, and compliance boundaries.</p>
              <Link href="/california/carb-paint-booth-filter-compliance">
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/5 gap-2">
                  <ShieldCheck className="w-4 h-4" /> California CARB &amp; air-district guide
                </Button>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {CALIFORNIA_PAGES.map((page) => (
                <Link key={page.href} href={page.href}>
                  <div className="glow-card group h-full p-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                      <span className="font-semibold text-white/80 group-hover:text-blue-300 transition-colors">{page.label}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/25 group-hover:text-blue-400 transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-8 rounded-2xl border border-blue-400/20 bg-blue-400/[0.06] p-5 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="w-5 h-5 text-blue-400 shrink-0" />
              <p className="text-sm text-white/60">Need support outside California? The same catalog and fitment-review process is available for nationwide orders.</p>
            </div>
            <Link href="/contact" className="text-sm font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap">Contact PFS <ArrowRight className="inline w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* SECTION 9 — WHEN TO REPLACE */}
      <section className="w-full section-darker py-20 px-4">
        <div className="section-divider mb-16" />
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="section-label"><span>Maintenance Guide</span></div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              When to Replace Your Paint Booth Filters
            </h2>
          </div>
          <p className="text-white/60 mb-4 leading-relaxed">
            Loaded or damaged filters can affect booth airflow and finish quality. Inspect each filter stage, record relevant pressure or manometer readings, and follow the booth and filter manufacturer instructions for your process.
          </p>
          <p className="text-white/60 mb-8 leading-relaxed">
            There is no universal replacement interval. Timing depends on coating load, operating hours, airflow, filter media, booth design, manufacturer limits, permit conditions, and documented inspections. When in doubt, call 855-496-7969.
          </p>
          {/* Warning Box */}
          <div className="glow-card border-l-4 border-l-orange-500 p-6 mb-10">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-400" />
              Replace Now If You See Any of These
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/60">
                <span className="text-orange-400 mt-0.5">●</span> Visible paint buildup or discoloration across the filter face
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <span className="text-orange-400 mt-0.5">●</span> Reduced airflow at the exhaust stack or booth floor
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <span className="text-orange-400 mt-0.5">●</span> Pressure or manometer readings outside the manufacturer’s recommended range
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <span className="text-orange-400 mt-0.5">●</span> Finish defects — dust nibs, contamination, or uneven coverage
              </li>
            </ul>
          </div>
          <div className="text-center">
            <a href="https://www.pfsfilters.com/shop">
              <Button size="lg" className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-8 py-6 rounded-lg">
                Shop Replacement Filters
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FINAL CTA | Navy background */}
      <section className="w-full section-glow-bg py-20 px-4 text-center">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            Find the Correct Filter Stage.{' '}
            <span className="text-orange-400">Confirm the Fit.</span>
          </h2>
          <p className="text-lg text-white/60 mb-8">
            Browse current products, verify dimensions and booth position, or ask PFS to review a custom or hard-to-find request.
          </p>
          <a href="https://www.pfsfilters.com/shop" className="inline-block mb-4">
            <Button size="lg" className="bg-blue-500 hover:bg-blue-400 text-white font-bold text-lg px-8 py-6 rounded-lg">
              Shop All Filters at pfsfilters.com
            </Button>
          </a>
          <p className="text-white/40">
            Not sure what fits your booth?{' '}
            <a href="tel:+18554967969" className="text-blue-400 hover:text-blue-300 underline transition-colors">
              Call 855-496-7969 — we will help review the details
            </a>
          </p>
        </div>
      </section>

      <HubGuide id="paint-booth-filters" showFaq={false} />

      {/* SECTION 11 — FAQ */}
      <section className="w-full section-darker py-20 px-4">
        <div className="section-divider mb-16" />
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="section-label"><span>FAQ</span></div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {paintBoothFilterFaqs.map((faq, idx) => (
              <div key={faq.question} className="bg-[#0d0d0d] border border-white/10 rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-white/5 transition-colors"
                >
                  <h3 className="text-base font-semibold text-white pr-4">{faq.question}</h3>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-white/40 flex-shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-4">
                    <p className="text-white/60 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <StickyMobileCTA />
      <Footer />
    </div>
  );
}
