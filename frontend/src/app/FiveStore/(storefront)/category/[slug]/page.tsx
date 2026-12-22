import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, FolderKanban } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { storeServerApi } from '@/lib/api/store.api';
import { getSiteUrl } from '@/lib/seo/site-url';
import { StoreCatalogExplorer } from '@/features/store/components/StoreCatalogExplorer';

export const dynamicParams = false;

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const categories = await storeServerApi.getCategories();
    return (categories || [])
      .filter(category => category.isActive && category.slug?.trim())
      .map(category => ({ slug: category.slug.trim() }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const categories = await storeServerApi.getCategories();
  const category = categories?.find(item => item.slug === decodedSlug);
  const siteUrl = getSiteUrl();

  if (!category || !category.isActive) {
    return {
      title: 'التصنيف غير موجود | FiveCode Store',
      robots: { index: false, follow: false },
    };
  }

  const title = `${category.name} | FiveCode Store — خمسة برمجة بالبلدي`;
  const description =
    category.description || `تصفح منتجات ومشاريع تصنيف ${category.name} في FiveCode Store.`;
  const canonicalUrl = `${siteUrl}/FiveStore/category/${encodeURIComponent(category.slug)}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'website',
    },
  };
}

export default async function StoreCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const categories = await storeServerApi.getCategories();
  const category = categories?.find(item => item.slug === decodedSlug);

  if (!category || !category.isActive) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Breadcrumbs */}
        <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-foreground-muted">
          <Link href="/FiveStore" className="hover:text-primary transition-colors">
            المتجر
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" />
          <Link href="/FiveStore/products" className="hover:text-primary transition-colors">
            كل المنتجات
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" />
          <span className="text-foreground font-semibold">{category.name}</span>
        </nav>

        {/* Category Header */}
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 space-y-3">
          <Badge variant="gold" size="sm" className="inline-flex items-center gap-1.5">
            <FolderKanban className="h-3.5 w-3.5" />
            <span>تصنيف المتجر</span>
          </Badge>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground">
            {category.name}
          </h1>
          {category.description && (
            <p className="text-sm sm:text-base text-foreground-secondary max-w-2xl leading-relaxed">
              {category.description}
            </p>
          )}
        </div>

        {/* Filtered Catalog with Search, Sort & Pagination */}
        <StoreCatalogExplorer fixedCategorySlug={category.slug} />
      </div>
    </div>
  );
}
