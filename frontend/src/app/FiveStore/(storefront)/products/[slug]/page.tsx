import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronLeft,
  CheckCircle2,
  Cpu,
  FileArchive,
  HelpCircle,
  BookOpen,
  Layers,
  Tag,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { storeServerApi } from '@/lib/api/store.api';
import { getSiteUrl } from '@/lib/seo/site-url';
import { ProductGallery } from '@/features/store/components/ProductGallery';
import { ProductPurchaseBox } from '@/features/store/components/ProductPurchaseBox';
import { ProductViewTracker } from '@/features/store/components/ProductViewTracker';
import { StoreProductCard } from '@/features/store/components/StoreProductCard';
import { PRODUCT_TYPE_LABELS } from '@/features/store/store.types';
import {
  getSoftwareCollectionProducts,
  getRelatedSoftwareProducts,
  getSoftwareCollectionProductBySlug,
} from '@/features/store/software-collection/software-collection.data';
import { SoftwareProductDetailView } from '@/features/store/software-collection/SoftwareProductDetailView';

export const dynamicParams = false;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = new Set<string>(
    getSoftwareCollectionProducts().map(product => product.slug),
  );

  try {
    const catalog = await storeServerApi.getProducts('limit=1000');
    for (const product of catalog?.items || []) {
      if (product.status === 'PUBLISHED' && product.slug?.trim()) {
        slugs.add(product.slug.trim());
      }
    }
  } catch {
    // Keep the software collection available when the Hostinger API is unavailable.
  }

  return [...slugs].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const product = await storeServerApi.getProductBySlug(decodedSlug);
  const siteUrl = getSiteUrl();

  if (!product || product.status !== 'PUBLISHED') {
    const collectionProduct = getSoftwareCollectionProductBySlug(decodedSlug);
    if (!collectionProduct) {
      return {
        title: 'المنتج غير موجود',
        robots: { index: false, follow: false },
      };
    }

    const title = collectionProduct.seo.title.ar;
    const description = collectionProduct.seo.description.ar;
    const canonicalUrl = `${siteUrl}/FiveStore/products/${encodeURIComponent(collectionProduct.slug)}`;
    const ogImageUrl = `${siteUrl}${collectionProduct.assets.hero}`;

    return {
      title,
      description,
      keywords: collectionProduct.seo.keywords,
      alternates: {
        canonical: canonicalUrl,
      },
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: 'website',
        images: [
          {
            url: ogImageUrl,
            width: 1600,
            height: 900,
            alt: collectionProduct.assets.alt.hero.ar,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [ogImageUrl],
      },
    };
  }

  const title = product.seo?.metaTitle || product.name;
  const description = product.seo?.metaDescription || product.shortDescription;
  const canonicalUrl = `${siteUrl}/FiveStore/products/${encodeURIComponent(product.slug)}`;

  return {
    title,
    description,
    keywords: product.seo?.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'website',
      ...(product.thumbnail ? { images: [{ url: product.thumbnail, alt: product.name }] } : {}),
    },
  };
}

export default async function StoreProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const product = await storeServerApi.getProductBySlug(decodedSlug);

  if (!product || product.status !== 'PUBLISHED') {
    const collectionProduct = getSoftwareCollectionProductBySlug(decodedSlug);
    if (!collectionProduct) {
      notFound();
    }

    const publicSettings = await storeServerApi.getPublicSettings();
    const relatedSoftware = getRelatedSoftwareProducts(collectionProduct.slug, 3);
    const siteUrl = getSiteUrl();
    const canonicalUrl = `${siteUrl}/FiveStore/products/${encodeURIComponent(collectionProduct.slug)}`;

    const breadcrumbJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'FiveCode Store',
          item: `${siteUrl}/FiveStore`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Products',
          item: `${siteUrl}/FiveStore/products`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: collectionProduct.name,
          item: canonicalUrl,
        },
      ],
    };

    const softwareJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: collectionProduct.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: collectionProduct.seo.description.en,
      url: canonicalUrl,
      image: `${siteUrl}${collectionProduct.assets.hero}`,
      brand: {
        '@type': 'Brand',
        name: 'FiveCode Store',
      },
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
        <SoftwareProductDetailView
          product={collectionProduct}
          relatedProducts={relatedSoftware}
          whatsappNumber={publicSettings?.whatsappNumber ?? null}
        />
      </>
    );
  }

  const relatedResult = product.category?.slug
    ? await storeServerApi.getProducts(
        `categorySlug=${encodeURIComponent(product.category.slug)}&limit=4`,
      )
    : null;
  const relatedProducts = (relatedResult?.items ?? []).filter(p => p.id !== product.id).slice(0, 3);

  const features = Array.isArray(product.features) ? product.features : [];
  const requirements = Array.isArray(product.requirements) ? product.requirements : [];
  const includedFiles = Array.isArray(product.includedFiles) ? product.includedFiles : [];
  const technologies = Array.isArray(product.technologies) ? product.technologies : [];
  const faq = Array.isArray(product.faq) ? product.faq : [];

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      <ProductViewTracker productId={product.id} currency={product.currency} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* Breadcrumbs */}
        <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-foreground-muted">
          <Link href="/FiveStore" className="hover:text-primary transition-colors">
            المتجر
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" />
          <Link href="/FiveStore/products" className="hover:text-primary transition-colors">
            المنتجات
          </Link>
          {product.category && (
            <>
              <ChevronLeft className="h-3.5 w-3.5" />
              <Link
                href={`/FiveStore/category/${encodeURIComponent(product.category.slug)}`}
                className="hover:text-primary transition-colors"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <ChevronLeft className="h-3.5 w-3.5" />
          <span className="text-foreground font-semibold truncate max-w-[240px] sm:max-w-md">
            {product.name}
          </span>
        </nav>

        {/* Hero Grid: Gallery + Purchase Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" size="sm">
                  {PRODUCT_TYPE_LABELS[product.productType] || product.productType}
                </Badge>
                {product.category && (
                  <Link href={`/FiveStore/category/${encodeURIComponent(product.category.slug)}`}>
                    <Badge variant="gold" size="sm">
                      {product.category.name}
                    </Badge>
                  </Link>
                )}
                {product.version && (
                  <Badge variant="outline" size="sm" className="font-mono">
                    v{product.version}
                  </Badge>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground leading-tight">
                {product.name}
              </h1>

              <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            <ProductGallery
              name={product.name}
              thumbnail={product.thumbnail}
              gallery={product.gallery}
              videoUrl={product.videoUrl}
              demoUrl={product.demoUrl}
            />

            {/* Technologies */}
            {technologies.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-bold text-foreground-muted flex items-center gap-1.5">
                  <Tag className="h-3.5 w-3.5" />
                  التقنيات:
                </span>
                {technologies.map(tech => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-surface border border-border text-xs font-mono text-foreground-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <ProductPurchaseBox product={product} />
          </aside>
        </div>

        {/* Detailed Overview & Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-border">
          <div className="lg:col-span-8 space-y-8">
            {/* Description */}
            <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-black text-foreground flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" />
                <span>نظرة عامة وتفاصيل المنتج</span>
              </h2>
              <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none whitespace-pre-line text-foreground-secondary leading-relaxed">
                {product.description}
              </div>
            </section>

            {/* Key Features */}
            {features.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-black text-foreground flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span>المميزات الرئيسية</span>
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {features.map((feat, idx) => (
                    <li
                      key={`${feat}-${idx}`}
                      className="flex items-start gap-2.5 text-sm text-foreground-secondary"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Install Guide */}
            {product.installGuide && (
              <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-black text-foreground flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <span>دليل التثبيت والتشغيل</span>
                </h2>
                <div className="whitespace-pre-line text-sm text-foreground-secondary leading-relaxed">
                  {product.installGuide}
                </div>
              </section>
            )}

            {/* FAQ */}
            {faq.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-black text-foreground flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary" />
                  <span>الأسئلة الشائعة</span>
                </h2>
                <div className="divide-y divide-border">
                  {faq.map((item, idx) => (
                    <div key={`${item.question}-${idx}`} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-foreground">
                        {item.question}
                      </h3>
                      <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="lg:col-span-4 space-y-6">
            {/* Requirements */}
            {requirements.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <h2 className="text-base font-black text-foreground flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-primary" />
                  <span>المتطلبات التقنية</span>
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-foreground-secondary">
                  {requirements.map((req, idx) => (
                    <li key={`${req}-${idx}`} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Included Files */}
            {includedFiles.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <h2 className="text-base font-black text-foreground flex items-center gap-2">
                  <FileArchive className="h-4 w-4 text-primary" />
                  <span>محتويات الحزمة</span>
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-foreground-secondary">
                  {includedFiles.map((file, idx) => (
                    <li key={`${file}-${idx}`} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{file}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="pt-8 border-t border-border space-y-6">
            <h2 className="text-xl sm:text-2xl font-black text-foreground">منتجات ذات صلة</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map(item => (
                <StoreProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
