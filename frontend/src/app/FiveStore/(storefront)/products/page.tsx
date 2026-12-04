import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft, Store } from 'lucide-react';
import { getSiteUrl } from '@/lib/seo/site-url';
import { storeServerApi } from '@/lib/api/store.api';
import { StoreCatalogExplorer } from '@/features/store/components/StoreCatalogExplorer';
import { SoftwareCollectionSection } from '@/features/store/software-collection/SoftwareCollectionSection';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getSiteUrl();
  return {
    title: 'جميع المنتجات البرمجية | FiveCode Store — خمسة برمجة بالبلدي',
    description:
      'تصفح وابحث في جميع المشاريع البرمجية، القوالب، والسكربتات الجاهزة في متجر FiveCode Store.',
    alternates: {
      canonical: `${siteUrl}/FiveStore/products`,
    },
  };
}

export default async function StoreProductsPage() {
  const publicSettings = await storeServerApi.getPublicSettings();

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Breadcrumb */}
        <nav
          aria-label="مسار التنقل"
          className="flex items-center gap-2 text-xs text-foreground-muted"
        >
          <Link href="/" className="hover:text-primary transition-colors">
            الرئيسية
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" />
          <Link href="/FiveStore" className="hover:text-primary transition-colors">
            المتجر
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" />
          <span className="font-bold text-foreground">جميع المنتجات</span>
        </nav>

        {/* Header */}
        <header className="space-y-2 border-b border-border pb-6">
          <div className="flex items-center gap-2 text-primary text-xs font-black">
            <Store className="h-4 w-4" />
            <span>FiveCode Store</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-foreground">
            جميع المشاريع والمنتجات البرمجية
          </h1>
          <p className="text-sm text-foreground-muted max-w-2xl">
            ابحث وصفِّ المشاريع حسب التصنيف، نوع المنتج، أو العملة للوصول للمشروع المناسب
            لاحتياجك.
          </p>
        </header>

        <SoftwareCollectionSection
          enableFilter
          whatsappNumber={publicSettings?.whatsappNumber ?? null}
        />

        <StoreCatalogExplorer />
      </div>
    </div>
  );
}
