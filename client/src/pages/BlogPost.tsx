import { lazy, Suspense, useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'wouter';
import { SEO } from '@/components/SEO';
import { Navigation } from '@/components/Navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { blogPosts } from '@/lib/blogData';
import { createBreadcrumbSchema, createFAQSchema } from '@/lib/structuredData';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Clock, User, ArrowLeft, Calendar } from 'lucide-react';

const Footer = lazy(() => import('@/components/Footer').then((module) => ({ default: module.Footer })));

function DeferredFooter() {
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    if (showFooter) return;
    const interactionEvents = ['scroll', 'click', 'touchstart', 'pointerdown', 'keydown'] as const;

    const revealFooter = () => setShowFooter(true);
    const removeInteractionListeners = () => {
      interactionEvents.forEach((eventName) => {
        window.removeEventListener(eventName, revealFooter);
      });
    };

    interactionEvents.forEach((eventName) => {
      window.addEventListener(eventName, revealFooter, { once: true, passive: true });
    });

    return () => {
      removeInteractionListeners();
    };
  }, [showFooter]);

  if (!showFooter) return <div style={{ minHeight: 420 }} aria-hidden="true" />;

  return (
    <Suspense fallback={null}>
      <Footer />
    </Suspense>
  );
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  useEffect(() => {
    if (slug === 'booth-filter-replacement-intervals') {
      setLocation('/blog/how-often-change-paint-booth-filters', { replace: true });
    }
  }, [slug, setLocation]);
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#040404] text-white">
        <Navigation />
        <div className="container mx-auto px-4 pt-32 pb-16 text-center">
          <h1 className="text-4xl font-bold mb-4 text-white pfs-heading-animate">Post Not Found</h1>
          <p className="text-white/70 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
        <DeferredFooter />
      </div>
    );
  }

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://www.pfsfilters.com' },
    { name: 'Blog', url: 'https://www.pfsfilters.com/blog' },
    { name: post.title, url: `https://www.pfsfilters.com/blog/${post.slug}` },
  ]);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    url: `https://www.pfsfilters.com/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: 'PFS Filters', logo: 'https://www.pfsfilters.com/images/brands/pfs-logo-wide.png' },
    keywords: post.keywords.join(', '),
  };
  const faqSchema = post.faqs?.length ? createFAQSchema(post.faqs) : null;

  // Convert markdown-like content to HTML paragraphs
  const renderContent = (content: string) => {
    return content
      .trim()
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('## ')) {
          return <h2 key={i} className="text-2xl font-bold mt-8 mb-4">{line.slice(3)}</h2>;
        }
        if (line.startsWith('**') && line.endsWith('**')) {
          return <p key={i} className="font-semibold mt-4 mb-2">{line.slice(2, -2)}</p>;
        }
        if (line.startsWith('- ')) {
          return <li key={i} className="ml-6 list-disc text-white/70">{line.slice(2)}</li>;
        }
        if (line.match(/^\d+\. /)) {
          return <li key={i} className="ml-6 list-decimal text-white/70">{line.replace(/^\d+\. /, '')}</li>;
        }
        if (line.startsWith('Source: https://')) {
          const sourceUrl = line.slice('Source: '.length);
          return (
            <p key={i} className="text-sm text-white/60 mt-3 break-words">
              Source:{' '}
              <a href={sourceUrl} target="_blank" rel="noreferrer" className="text-[#4d9fff] hover:underline">
                {sourceUrl}
              </a>
            </p>
          );
        }
        if (line.trim() === '') return <br key={i} />;
        return <p key={i} className="text-white/70 leading-relaxed">{line}</p>;
      });
  };

  return (
    <div className="min-h-screen bg-[#040404] text-white">
      <SEO
        title={post.title}
        description={post.excerpt}
        canonical={`https://www.pfsfilters.com/blog/${post.slug}`}
        ogType="article"
        ogImage={post.image}
        structuredData={{ '@context': 'https://schema.org', '@graph': [breadcrumbSchema, articleSchema, ...(faqSchema ? [faqSchema] : [])] }}
      />
      <Navigation />

      {/* Header - darker */}
      <section className="section-darker pt-24 pb-6 px-4">
        <div className="container mx-auto max-w-4xl">
          <Breadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: post.title }]} />
          <Link href="/blog">
            <Button variant="ghost" size="sm" className="gap-2 mb-2 -ml-2">
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Button>
          </Link>
        </div>
      </section>


      {/* Content - raised */}
      <section className="section-raised tex-grain py-12 px-4">
      <div className="container mx-auto max-w-4xl">

        <article>
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant="secondary">{post.category}</Badge>
              <span className="flex items-center gap-1 text-sm text-white/70">
                <Clock className="h-3.5 w-3.5" /> {post.readTime}
              </span>
              <span className="flex items-center gap-1 text-sm text-white/70">
                <Calendar className="h-3.5 w-3.5" /> {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">{post.title}</h1>
            <p className="text-xl text-white/70 leading-relaxed mb-6">{post.excerpt}</p>
            <div className="flex items-center gap-2 text-sm text-white/70">
              <User className="h-4 w-4" />
              <span>By <strong className="text-foreground">{post.author}</strong></span>
            </div>
          </div>

          <div className="aspect-video overflow-hidden rounded-2xl mb-10">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div className="prose prose-lg max-w-none space-y-2">
            {renderContent(post.content)}
          </div>

          {post.relatedLinks && post.relatedLinks.length > 0 && (
            <p className="mt-8 text-white/60 leading-relaxed">
              Related:{' '}
              {post.relatedLinks.map((item, index) => (
                <span key={item.href}>
                  {index > 0 ? ', ' : ''}
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className="text-blue-400 hover:text-blue-300">
                      {item.label}
                    </Link>
                  )}
                </span>
              ))}
              .
            </p>
          )}

          {post.faqs && post.faqs.length > 0 && (
            <div className="mt-10">
              <h2 className="text-2xl font-bold mb-4">Questions</h2>
              <Accordion type="single" collapsible className="space-y-3">
                {post.faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.question}
                    value={`post-faq-${index}`}
                    className="rounded-xl border border-white/10 bg-[#0d0d0d] px-5"
                  >
                    <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base leading-relaxed text-white/70">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}

          <div className="mt-12 p-6 bg-blue-500/5 border border-primary/20 rounded-xl">
            <h3 className="font-bold text-lg mb-2">Need Help Choosing the Right Filters?</h3>
            <p className="text-white/70 mb-4">
              Send the booth make and model, filter position, actual dimensions, and a clear photo so the PFS team can review available catalog or custom options.
            </p>
            <div className="flex gap-3">
              <Link href="/shop">
                <Button className="bg-blue-500 text-blue-400-foreground hover:bg-blue-500/90">Shop Filters</Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline">Contact Us</Button>
              </Link>
            </div>
          </div>
        </article>
      </div>
      </section>


      <DeferredFooter />
    </div>
  );
}
