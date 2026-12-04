'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BellRing,
  BookOpen,
  Briefcase,
  Building2,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Code2,
  CreditCard,
  Dumbbell,
  FileHeart,
  Flame,
  Globe,
  GraduationCap,
  HelpCircle,
  IdCard,
  Info,
  Layers,
  LayoutDashboard,
  MessageCircle,
  Pill,
  QrCode,
  Receipt,
  ScanBarcode,
  ShieldAlert,
  ShoppingBag,
  Stethoscope,
  Truck,
  UserCheck,
  Users,
  Wallet,
  Cloud,
} from 'lucide-react';
import { SoftwareQuoteModal } from './SoftwareQuoteModal';
import { trackStoreEvent } from '../analytics/store-events';
import type {
  SoftwareCollectionLocale,
  SoftwareCollectionProduct,
  SoftwareCommercialModel,
  SoftwareFeatureItem,
} from './software-collection.types';

interface SoftwareProductDetailViewProps {
  product: SoftwareCollectionProduct;
  relatedProducts: SoftwareCollectionProduct[];
  whatsappNumber?: string | null;
}

const FEATURE_ICONS: Record<
  SoftwareFeatureItem['icon'],
  React.ComponentType<{ className?: string }>
> = {
  pill: Pill,
  'calendar-clock': CalendarClock,
  'scan-barcode': ScanBarcode,
  truck: Truck,
  'bell-ring': BellRing,
  'bar-chart': BarChart3,
  'shopping-bag': ShoppingBag,
  activity: Activity,
  users: Users,
  stethoscope: Stethoscope,
  'file-heart': FileHeart,
  receipt: Receipt,
  'clipboard-list': ClipboardList,
  'layout-dashboard': LayoutDashboard,
  'id-card': IdCard,
  'qr-code': QrCode,
  dumbbell: Dumbbell,
  'credit-card': CreditCard,
  flame: Flame,
  'shield-alert': ShieldAlert,
  clock: Clock,
  'user-check': UserCheck,
  'calendar-days': CalendarDays,
  briefcase: Briefcase,
  building: Building2,
  'graduation-cap': GraduationCap,
  'book-open': BookOpen,
  award: Award,
  wallet: Wallet,
  layers: Layers,
};

function sanitizeWhatsapp(raw?: string | null): string | null {
  if (!raw) return null;
  const digits = raw.replace(/[^0-9]/g, '');
  return digits.length >= 8 ? digits : null;
}

export function SoftwareProductDetailView({
  product,
  relatedProducts,
  whatsappNumber,
}: SoftwareProductDetailViewProps) {
  const [locale, setLocale] = useState<SoftwareCollectionLocale>('ar');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedModel, setSelectedModel] =
    useState<SoftwareCommercialModel>('ANNUAL_SAAS');
  const viewedSlugRef = useRef<string | null>(null);

  useEffect(() => {
    if (viewedSlugRef.current === product.slug) return;
    viewedSlugRef.current = product.slug;
    trackStoreEvent('view_software_product', {
      product_slug: product.slug,
      product_name: product.name,
      product_category: product.categorySlug,
      source_location: 'product_detail_page',
      locale,
    });
  }, [product.slug, product.name, product.categorySlug, locale]);

  const isAr = locale === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const BreadcrumbChevron = isAr ? ChevronLeft : ChevronRight;
  const ActionArrow = isAr ? ArrowLeft : ArrowRight;
  const cleanWhatsapp = sanitizeWhatsapp(whatsappNumber);

  const openQuoteWithModel = (
    model: SoftwareCommercialModel,
    sourceLocation = 'product_page',
  ) => {
    setSelectedModel(model);
    setQuoteModalOpen(true);
    trackStoreEvent('open_quote_modal', {
      product_slug: product.slug,
      product_name: product.name,
      product_category: product.categorySlug,
      commercial_model: model,
      source_location: sourceLocation,
      locale,
    });
  };

  const whatsappDirectUrl = cleanWhatsapp
    ? `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
        isAr
          ? `مرحباً فريق FiveCode Store، أرغب في الاستفسار عن نظام ${product.name} (${product.category.ar}).`
          : `Hello FiveCode Store team, I would like to inquire about ${product.name} (${product.category.en}).`,
      )}`
    : null;

  return (
    <div className="min-h-screen text-white space-y-16 pb-10" dir={dir}>
      {/* Top Breadcrumb & Language Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <nav
          aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}
          className="flex flex-wrap items-center gap-2 text-xs text-white/65"
        >
          <Link href="/FiveStore" className="hover:text-[#FFD400] transition-colors">
            {isAr ? 'المتجر' : 'FiveStore'}
          </Link>
          <BreadcrumbChevron className="h-3.5 w-3.5 text-white/40" />
          <Link
            href="/FiveStore/products"
            className="hover:text-[#FFD400] transition-colors"
          >
            {isAr ? 'المنتجات' : 'Products'}
          </Link>
          <BreadcrumbChevron className="h-3.5 w-3.5 text-white/40" />
          <span className="font-bold text-white">{product.name}</span>
        </nav>

        <div
          className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 p-1 text-xs"
          role="group"
          aria-label={isAr ? 'تبديل لغة العرض' : 'Switch display language'}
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

      {/* 1. Premium Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111318] p-6 sm:p-10 lg:p-12">
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${product.theme.heroGlowClass}`}
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${product.theme.badgeClass}`}
              >
                <span>{product.category[locale]}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/80">
                {product.availabilityBadge[locale]}
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-white/55">
                FiveCode Software Collection • {product.name}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-black tracking-tight text-white leading-[1.18]">
                {product.heroHeadline[locale]}
              </h1>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                {product.heroSubheadline[locale]}
              </p>
            </div>

            {/* Highlights pills */}
            <div className="flex flex-wrap gap-2">
              {product.highlights.map(item => (
                <span
                  key={item.en}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/35 px-3 py-1.5 text-xs text-white/85"
                >
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 ${product.theme.accentTextClass}`}
                  />
                  <span>{item[locale]}</span>
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openQuoteWithModel('ANNUAL_SAAS', 'product_hero')}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${product.theme.ctaButtonClass}`}
              >
                <span>{isAr ? 'اطلب عرض سعر الآن' : 'Request Custom Quote'}</span>
                <ActionArrow className="h-4 w-4" />
              </button>

              <a
                href="#pricing-models"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition-colors"
              >
                <span>{isAr ? 'مقارنة نماذج التعاقد' : 'Compare Plans'}</span>
              </a>

              {whatsappDirectUrl && (
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackStoreEvent('click_whatsapp', {
                      product_slug: product.slug,
                      product_name: product.name,
                      product_category: product.categorySlug,
                      source_location: 'product_hero',
                      locale,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-3.5 text-sm font-bold text-emerald-300 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                </a>
              )}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-6 space-y-3">
            <div
              className={`relative aspect-video w-full overflow-hidden rounded-2xl border ${product.theme.accentBorderClass} bg-black/40 shadow-2xl`}
            >
              <Image
                src={product.assets.hero}
                alt={product.assets.alt.hero[locale]}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="flex items-start gap-2 text-[11px] text-white/60 leading-relaxed">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-white/50" />
              <span>{product.previewDisclaimer[locale]}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. Product Overview & Key Benefits */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#12141A] p-6 sm:p-8 space-y-4">
          <p className={`text-xs font-black uppercase tracking-wider ${product.theme.accentTextClass}`}>
            {isAr ? 'نظرة شاملة على النظام' : 'Product Overview'}
          </p>
          <h2 className="text-2xl font-black text-white">
            {isAr ? product.arabicName : `${product.name} — ${product.category.en}`}
          </h2>
          <p className="text-sm text-white/75 leading-relaxed">
            {product.fullDescription[locale]}
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {product.benefits.map(benefit => (
            <div
              key={benefit.title.en}
              className="rounded-2xl border border-white/10 bg-[#12141A] p-5 sm:p-6 space-y-2.5"
            >
              <div
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${product.theme.accentBorderClass} ${product.theme.accentBgSoftClass} ${product.theme.accentTextClass}`}
              >
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <h3 className="text-base font-black text-white">
                {benefit.title[locale]}
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                {benefit.description[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Core Features Grid */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className={`text-xs font-black uppercase tracking-wider ${product.theme.accentTextClass}`}>
            {isAr ? 'الوحدات والمميزات الأساسية' : 'Core Capabilities'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {isAr
              ? `ماذا يقدم لك نظام ${product.name}؟`
              : `What ${product.name} Covers`}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {product.features.map(feature => {
            const Icon = FEATURE_ICONS[feature.icon] ?? Layers;
            return (
              <article
                key={feature.id}
                className={`rounded-2xl border border-white/10 bg-[#12141A] p-5 space-y-3 transition-colors ${product.theme.cardHoverBorderClass}`}
              >
                <div
                  className={`h-10 w-10 rounded-xl border ${product.theme.accentBorderClass} ${product.theme.accentBgSoftClass} ${product.theme.accentTextClass} flex items-center justify-center`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm sm:text-base font-black text-white">
                  {feature.title[locale]}
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  {feature.description[locale]}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Conceptual Dashboard Preview */}
      <section className="rounded-3xl border border-white/10 bg-[#111318] p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${product.theme.badgeClass}`}
            >
              {isAr ? 'معاينة تصميمية للوحة التحكم' : 'Conceptual Dashboard UI Preview'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {isAr
                ? `تصور واجهة التشغيل في ${product.name}`
                : `${product.name} Interface Architecture`}
            </h2>
          </div>
          <p className="text-xs text-white/55 max-w-sm">
            {isAr
              ? 'هذا العرض تصميمي لتوضيح تجربة الاستخدام والوحدات المخططة وليس لقطة من تطبيق حي.'
              : 'Illustrative UI preview showing planned workflows and layout hierarchy, not a live app screenshot.'}
          </p>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-black/50">
          <Image
            src={product.assets.dashboardMockup}
            alt={product.assets.alt.dashboardMockup[locale]}
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
      </section>

      {/* 5. Features Showcase Visual */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 relative aspect-[14/9] w-full overflow-hidden rounded-3xl border border-white/15 bg-black/40">
          <Image
            src={product.assets.featuresShowcase}
            alt={product.assets.alt.featuresShowcase[locale]}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* Target Audience */}
          <div className="rounded-2xl border border-white/10 bg-[#12141A] p-6 space-y-4">
            <h2 className="text-lg font-black text-white">
              {isAr ? 'لمن صُمم هذا النظام؟' : 'Built For'}
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              {product.targetAudience.map(aud => (
                <li key={aud.en} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 mt-0.5 ${product.theme.accentTextClass}`}
                  />
                  <span>{aud[locale]}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Requirements */}
          <div className="rounded-2xl border border-white/10 bg-[#12141A] p-6 space-y-4">
            <h2 className="text-lg font-black text-white">
              {isAr ? 'المتطلبات التقنية العامة' : 'General Technical Requirements'}
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/70">
              {product.requirements.map(req => (
                <li key={req.en} className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFD400] mt-2 shrink-0" />
                  <span>{req[locale]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Commercial Models & Pricing Comparison */}
      <section id="pricing-models" className="scroll-mt-24 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-black uppercase tracking-wider text-[#FFD400]">
            {isAr ? 'خيارات التعاقد والترخيص' : 'Commercial Delivery Models'}
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            {isAr
              ? 'اختر نموذج التشغيل المناسب لعملك'
              : 'Choose Between Hosted SaaS or Lifetime Source Code'}
          </h2>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
            {isAr
              ? 'نوفر مرونة كاملة بين التشغيل السحابي (اشتراك شهري أو سنوي) أو شراء رخصة الكود المصدري لمرة واحدة للاستضافة الذاتية. يتم تأكيد السعر النهائي عبر عرض سعر مخصص دون أي رسوم مخفية.'
              : 'Choose hosted SaaS access (monthly or annual) or a one-time Lifetime Source Code license for self-hosting. Final pricing is confirmed transparently via custom quote.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {product.pricingOptions.map(plan => {
            const isSourceCode = plan.deliveryType === 'SOURCE_CODE';
            return (
              <div
                key={plan.model}
                className={`relative flex flex-col justify-between rounded-3xl border p-6 sm:p-7 space-y-6 ${
                  plan.featured
                    ? `${product.theme.accentBorderClass} bg-[#151821] shadow-2xl`
                    : 'border-white/10 bg-[#111318]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white/75">
                      {isSourceCode ? (
                        <Code2 className="h-4 w-4 text-[#FFD400]" />
                      ) : (
                        <Cloud className={`h-4 w-4 ${product.theme.accentTextClass}`} />
                      )}
                      <span>
                        {isSourceCode
                          ? isAr
                            ? 'الكود المصدري'
                            : 'Source Code'
                          : 'SaaS'}
                      </span>
                    </span>
                    {plan.badge && (
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                          plan.featured
                            ? product.theme.badgeClass
                            : 'border-[#FFD400]/35 bg-[#FFD400]/10 text-[#FFD400]'
                        }`}
                      >
                        {plan.badge[locale]}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xl font-black text-white">
                      {plan.title[locale]}
                    </h3>
                    <p className="text-xs text-white/65 leading-relaxed">
                      {plan.subtitle[locale]}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3">
                    <p className="text-sm font-black text-[#FFD400]">
                      {plan.priceDisplay[locale]}
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm text-white/80">
                    {plan.highlights.map(item => (
                      <li key={item.en} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 mt-0.5 ${product.theme.accentTextClass}`}
                        />
                        <span>{item[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => openQuoteWithModel(plan.model, 'pricing_card')}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      plan.featured
                        ? product.theme.ctaButtonClass
                        : 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                    }`}
                  >
                    <span>{plan.ctaLabel[locale]}</span>
                    <ActionArrow className="h-4 w-4" />
                  </button>
                  <p className="text-[11px] text-white/50 leading-relaxed">
                    {plan.transparencyNote[locale]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="rounded-3xl border border-white/10 bg-[#12141A] p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5">
          <HelpCircle className={`h-5 w-5 ${product.theme.accentTextClass}`} />
          <h2 className="text-xl sm:text-2xl font-black text-white">
            {isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h2>
        </div>

        <div className="divide-y divide-white/10">
          {product.faq.map(item => (
            <div key={item.question.en} className="py-4 first:pt-0 last:pb-0 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-white">
                {item.question[locale]}
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                {item.answer[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Related Products */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-[#FFD400]">
              FiveCode Software Collection
            </p>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
              {isAr ? 'أنظمة برمجية أخرى في المجموعة' : 'Explore More Software Solutions'}
            </h2>
          </div>
          <Link
            href="/FiveStore/products"
            className="text-xs font-bold text-[#FFD400] hover:underline inline-flex items-center gap-1"
          >
            <span>{isAr ? 'عرض كل المنتجات' : 'Browse All Products'}</span>
            <ActionArrow className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProducts.map(item => (
            <Link
              key={item.slug}
              href={`/FiveStore/products/${item.slug}`}
              className={`group rounded-2xl border border-white/10 bg-[#12141A] overflow-hidden flex flex-col transition-all ${item.theme.cardHoverBorderClass}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
                <Image
                  src={item.assets.thumbnail}
                  alt={item.assets.alt.thumbnail[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${item.theme.badgeClass}`}
                  >
                    {item.category[locale]}
                  </span>
                  <h3 className="text-lg font-black text-white group-hover:text-[#FFD400] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-white/65 line-clamp-2 leading-relaxed">
                    {item.shortDescription[locale]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FFD400]">
                  <span>{isAr ? 'استعراض التفاصيل' : 'View Details'}</span>
                  <ActionArrow className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="rounded-3xl border border-[#FFD400]/30 bg-gradient-to-br from-[#FFD400]/10 via-[#12141A] to-[#12141A] p-8 sm:p-12 text-center space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          {isAr
            ? `جاهز لمناقشة تنفيذ ${product.name} لعملك؟`
            : `Ready to Scope ${product.name} for Your Business?`}
        </h2>
        <p className="text-xs sm:text-sm text-white/75 max-w-2xl mx-auto leading-relaxed">
          {isAr
            ? 'أرسل طلب عرض سعر الآن وحدد ما إذا كنت تفضل الاشتراك الشهري أو السنوي (SaaS) أو رخصة الكود المصدري مدى الحياة، وسيتواصل معك فريق FiveCode بالتفاصيل الكاملة.'
            : 'Submit a quote request specifying Monthly SaaS, Annual SaaS, or Lifetime Source Code and our team will respond with clear scope and pricing.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => openQuoteWithModel('LIFETIME_SOURCE_CODE', 'product_final_cta')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FFD400] hover:bg-[#ffdf38] text-[#0B0B0B] font-black text-sm px-6 py-3.5 transition-colors"
          >
            <span>{isAr ? 'اطلب عرض سعر مخصص' : 'Request Custom Quote'}</span>
            <ActionArrow className="h-4 w-4" />
          </button>
          {whatsappDirectUrl && (
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackStoreEvent('click_whatsapp', {
                  product_slug: product.slug,
                  product_name: product.name,
                  product_category: product.categorySlug,
                  source_location: 'product_final_cta',
                  locale,
                })
              }
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-bold text-sm px-5 py-3.5 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span>
            </a>
          )}
        </div>
      </section>

      <SoftwareQuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialProductSlug={product.slug}
        initialModel={selectedModel}
        locale={locale}
        whatsappNumber={whatsappNumber}
      />
    </div>
  );
}
