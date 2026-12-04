'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe,
  Search,
} from 'lucide-react';
import { getSoftwareCollectionProducts } from './software-collection.data';
import { SoftwareQuoteModal } from './SoftwareQuoteModal';
import { trackStoreEvent } from '../analytics/store-events';
import type {
  SoftwareCollectionLocale,
  SoftwareCollectionProduct,
} from './software-collection.types';

interface SoftwareCollectionSectionProps {
  enableFilter?: boolean;
  whatsappNumber?: string | null;
}

export function SoftwareCollectionSection({
  enableFilter = false,
  whatsappNumber,
}: SoftwareCollectionSectionProps) {
  const allProducts = getSoftwareCollectionProducts();
  const [locale, setLocale] = useState<SoftwareCollectionLocale>('ar');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [quoteProductSlug, setQuoteProductSlug] = useState<
    SoftwareCollectionProduct['slug'] | null
  >(null);

  const isAr = locale === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const ActionArrow = isAr ? ArrowLeft : ArrowRight;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProducts.filter(product => {
      if (selectedCategory !== 'ALL' && product.categorySlug !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.arabicName.toLowerCase().includes(q) ||
        product.category.ar.toLowerCase().includes(q) ||
        product.category.en.toLowerCase().includes(q) ||
        product.shortDescription.ar.toLowerCase().includes(q) ||
        product.shortDescription.en.toLowerCase().includes(q)
      );
    });
  }, [allProducts, searchQuery, selectedCategory]);

  return (
    <section
      id="fivecode-software-collection"
      dir={dir}
      className="rounded-3xl border border-white/10 bg-[#101217] text-white p-6 sm:p-8 lg:p-10 space-y-8 scroll-mt-24"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD400]/35 bg-[#FFD400]/10 px-3.5 py-1 text-xs font-black text-[#FFD400]">
            <span>FiveCode Software Collection</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            {isAr
              ? 'حلول برمجية ذكية لإدارة أعمالك وتطويرها'
              : 'Powerful Software Solutions for Modern Businesses'}
          </h2>

          <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
            {isAr
              ? 'مجموعة أنظمة SaaS متخصصة للصيدليات، العيادات، الصالات الرياضية، حضور الموظفين، والمراكز التعليمية — متاحة بخيارات الاشتراك الشهري والسنوي أو رخصة الكود المصدري مدى الحياة عبر طلب عرض سعر.'
              : 'Specialized SaaS and self-hosted software concepts for pharmacies, clinics, gyms, HR attendance, and private tutoring centers — available via Monthly SaaS, Annual SaaS, or Lifetime Source Code quotes.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 p-1 text-xs"
            role="group"
            aria-label={isAr ? 'تبديل لغة القسم' : 'Switch section language'}
          >
            <button
              type="button"
              onClick={() => setLocale('ar')}
              aria-pressed={isAr}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-bold transition-colors ${
                isAr
                  ? 'bg-[#FFD400] text-[#0B0B0B]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>العربية</span>
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={!isAr}
              className={`rounded-lg px-3 py-1.5 font-bold transition-colors ${
                !isAr
                  ? 'bg-[#FFD400] text-[#0B0B0B]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      {/* Optional Search & Category Filter */}
      {enableFilter && (
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-y border-white/10 py-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className={`h-4 w-4 text-white/45 absolute top-1/2 -translate-y-1/2 ${
                isAr ? 'right-3.5' : 'left-3.5'
              }`}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'ابحث في أنظمة FiveCode (صيدليات، عيادات، جيم...)'
                  : 'Search FiveCode systems (pharmacy, clinic, gym...)'
              }
              aria-label={
                isAr ? 'البحث في مجموعة الأنظمة البرمجية' : 'Search software collection'
              }
              className={`w-full rounded-xl border border-white/15 bg-black/45 py-2.5 text-xs sm:text-sm text-white placeholder:text-white/40 focus:border-[#FFD400] focus:outline-none ${
                isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
              }`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition-colors ${
                selectedCategory === 'ALL'
                  ? 'border-[#FFD400] bg-[#FFD400] text-[#0B0B0B]'
                  : 'border-white/15 bg-white/5 text-white/75 hover:text-white'
              }`}
            >
              {isAr ? 'الكل (5)' : 'All (5)'}
            </button>
            {allProducts.map(product => (
              <button
                key={product.categorySlug}
                type="button"
                onClick={() => setSelectedCategory(product.categorySlug)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition-colors ${
                  selectedCategory === product.categorySlug
                    ? 'border-[#FFD400] bg-[#FFD400] text-[#0B0B0B]'
                    : 'border-white/15 bg-white/5 text-white/75 hover:text-white'
                }`}
              >
                {product.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Product Cards Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <article
              key={product.id}
              className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#151821] transition-all ${product.theme.cardHoverBorderClass}`}
            >
              <div>
                {/* Thumbnail */}
                <Link
                  href={`/FiveStore/products/${product.slug}`}
                  className="block relative aspect-[4/3] w-full overflow-hidden bg-black/40"
                >
                  <Image
                    src={product.assets.thumbnail}
                    alt={product.assets.alt.thumbnail[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute top-3 ${
                      isAr ? 'right-3' : 'left-3'
                    } rounded-full border backdrop-blur-md px-3 py-1 text-[11px] font-bold bg-black/65 text-white border-white/20`}
                  >
                    {product.category[locale]}
                  </span>
                </Link>

                {/* Card Body */}
                <div className="p-5 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <Link href={`/FiveStore/products/${product.slug}`}>
                        <h3 className="text-xl font-black text-white group-hover:text-[#FFD400] transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <span className="text-[11px] font-semibold text-white/55">
                        SaaS / Source Code
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed line-clamp-2">
                      {product.shortDescription[locale]}
                    </p>
                  </div>

                  {/* Feature Highlights */}
                  <ul className="space-y-1.5">
                    {product.highlights.map(highlight => (
                      <li
                        key={highlight.en}
                        className="flex items-center gap-2 text-xs text-white/80"
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${product.theme.accentTextClass}`}
                        />
                        <span>{highlight[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-5 pt-0 space-y-3">
                <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-white/60">
                    {isAr ? 'رخصة الكود (سعر الإطلاق):' : 'Source Code (Launch):'}
                  </span>
                  {product.launchPricing ? (
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-white/40 line-through text-[10px]">
                        {product.launchPricing.originalAmount.toLocaleString('en-US')}
                      </span>
                      <span className="font-black text-[#FFD400] text-xs">
                        {product.launchPricing.launchAmount.toLocaleString('en-US')}{' '}
                        {isAr ? 'ج.م' : 'EGP'}
                      </span>
                    </div>
                  ) : (
                    <span className="font-bold text-[#FFD400]">
                      {isAr ? 'تواصل معنا لمعرفة السعر' : 'Contact us for pricing'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <Link
                    href={`/FiveStore/products/${product.slug}`}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-black transition-colors ${product.theme.ctaButtonClass}`}
                  >
                    <span>{isAr ? 'استكشف النظام' : 'View Product'}</span>
                    <ActionArrow className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteProductSlug(product.slug);
                      trackStoreEvent('open_quote_modal', {
                        product_slug: product.slug,
                        product_name: product.name,
                        product_category: product.categorySlug,
                        commercial_model: 'LIFETIME_SOURCE_CODE',
                        source_location: 'collection_card',
                        locale,
                      });
                    }}
                    className="rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white transition-colors"
                  >
                    {isAr ? 'عرض سعر' : 'Quote'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-black/30 p-8 text-center space-y-2">
          <p className="text-sm font-bold text-white">
            {isAr
              ? 'لا توجد أنظمة مطابقة لبحثك حالياً'
              : 'No matching software products found'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('ALL');
            }}
            className="text-xs font-bold text-[#FFD400] hover:underline"
          >
            {isAr ? 'إعادة ضبط الفلاتر' : 'Reset filters'}
          </button>
        </div>
      )}

      {quoteProductSlug && (
        <SoftwareQuoteModal
          isOpen={true}
          onClose={() => setQuoteProductSlug(null)}
          initialProductSlug={quoteProductSlug}
          locale={locale}
          whatsappNumber={whatsappNumber}
        />
      )}
    </section>
  );
}
