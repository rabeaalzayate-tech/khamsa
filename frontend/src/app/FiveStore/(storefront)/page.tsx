import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Code2,
  Sparkles,
  Flame,
  Clock,
  ShieldCheck,
  FileText,
  Layers,
  Headphones,
  Terminal,
  ArrowLeft,
  FolderCode,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { storeServerApi } from '@/lib/api/store.api';
import { getSiteUrl } from '@/lib/seo/site-url';
import { StoreCategoryCard } from '@/features/store/components/StoreCategoryCard';
import { StoreProductCard } from '@/features/store/components/StoreProductCard';
import { SoftwareCollectionSection } from '@/features/store/software-collection/SoftwareCollectionSection';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getSiteUrl();
  const title = 'FiveCode Store | متجر المشاريع البرمجية — خمسة برمجة بالبلدي';
  const description =
    'مشاريع حقيقية.. كود جاهز.. تعلم أسرع. اكتشف مشاريع برمجية احترافية، وقوالب جاهزة، وأدوات عملية من خمسة برمجة بالبلدي.';

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/FiveStore`,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/FiveStore`,
      type: 'website',
    },
  };
}

const WHY_FIVECODE_ITEMS = [
  {
    icon: Code2,
    title: 'كود مصدري احترافي',
    description: 'مشاريع مكتوبة بأفضل الممارسات وبمعايير جودة مناسبة للإنتاج.',
  },
  {
    icon: Terminal,
    title: 'مشاريع حقيقية وعملية',
    description: 'تطبيقات كاملة قابلة للتشغيل والتخصيص والتعلم منها مباشرة.',
  },
  {
    icon: Layers,
    title: 'معمارية منظمة',
    description: 'هيكلة ملفات واضحة وفصل مسؤوليات يسهل فهمه وتطويره.',
  },
  {
    icon: FileText,
    title: 'توثيق ودليل تشغيل',
    description: 'خطوات تثبيت وتشغيل واضحة مع متطلبات البيئة لكل مشروع.',
  },
  {
    icon: ShieldCheck,
    title: 'تنزيلات آمنة وموثوقة',
    description: 'تسليم رقمي عبر روابط خاصة مؤقتة ومحمية بعد تأكيد الطلب.',
  },
  {
    icon: Headphones,
    title: 'دعم فني وتوجيه',
    description: 'تواصل مباشر عبر واتساب لمساعدتك في التشغيل والاستفسارات.',
  },
];

export default async function StoreHomePage() {
  const [categories, featured, bestSellers, latestPage, publicSettings] =
    await Promise.all([
      storeServerApi.getCategories(),
      storeServerApi.getFeaturedProducts(6),
      storeServerApi.getBestSellers(6),
      storeServerApi.getProducts('limit=6&sort=newest'),
      storeServerApi.getPublicSettings(),
    ]);

  const activeCategories = categories ?? [];
  const featuredProducts = featured ?? [];
  const bestSellerProducts = bestSellers ?? [];
  const recentProducts = latestPage?.items ?? [];

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      {/* A. Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Badge variant="gold" size="md" className="font-mono">
                <Sparkles className="h-3.5 w-3.5" />
                <span>FiveCode Store — مشاريع حقيقية.. كود جاهز.. تعلم أسرع</span>
              </Badge>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-tight">
                مشروعك البرمجي القادم يبدأ من هنا
              </h1>

              <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed max-w-2xl">
                اكتشف مشاريع برمجية احترافية، وقوالب جاهزة، وأدوات عملية تساعدك على التعلم
                والتطوير وبناء منتجاتك بشكل أسرع.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="#featured-projects">
                  <Button size="lg" className="font-black gap-2">
                    <span>اكتشف المشاريع</span>
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/FiveStore/products">
                  <Button size="lg" variant="outline" className="font-bold">
                    تصفح جميع المنتجات
                  </Button>
                </Link>
              </div>
            </div>

            {/* Developer Visual Composition */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-border bg-[#0B0B0B] text-white p-5 sm:p-6 shadow-2xl space-y-4 font-mono">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-500/80" />
                    <span className="h-3 w-3 rounded-full bg-[#FFD400]" />
                    <span className="h-3 w-3 rounded-full bg-[#00FFCC]" />
                  </div>
                  <span className="text-[11px] text-white/60">fivecode-store.ts</span>
                </div>

                <div className="space-y-2 text-xs sm:text-sm leading-relaxed" dir="ltr">
                  <p className="text-white/50">{'// FiveCode Store — Khamsa Programming'}</p>
                  <p>
                    <span className="text-[#00FFCC]">const</span>{' '}
                    <span className="text-[#FFD400]">marketplace</span> = {'{'}
                  </p>
                  <p className="pl-4">
                    stack: [<span className="text-emerald-400">&apos;Next.js&apos;</span>,{' '}
                    <span className="text-emerald-400">&apos;React&apos;</span>,{' '}
                    <span className="text-emerald-400">&apos;Node.js&apos;</span>],
                  </p>
                  <p className="pl-4">
                    cleanArchitecture: <span className="text-[#00FFCC]">true</span>,
                  </p>
                  <p className="pl-4">
                    readyForProduction: <span className="text-[#00FFCC]">true</span>,
                  </p>
                  <p>{'};'}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/70">
                  <span>افهمها بالبلدي .. اكتبها بالكود</span>
                  <span className="text-[#FFD400] font-bold">v1.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* A2. FiveCode Software Collection */}
        <SoftwareCollectionSection
          whatsappNumber={publicSettings?.whatsappNumber ?? null}
        />

        {/* B. Categories */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary text-xs font-black">
                <FolderCode className="h-4 w-4" />
                <span>تصفح حسب التخصص</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-foreground">
                تصنيفات المشاريع البرمجية
              </h2>
            </div>
            <Link
              href="/FiveStore/products"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>عرض كل المنتجات</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>

          {activeCategories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeCategories.map(category => (
                <StoreCategoryCard key={category.id} category={category} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="لا توجد تصنيفات متاحة حالياً"
              description="سيتم إضافة تصنيفات المشاريع البرمجية من لوحة التحكم قريباً."
            />
          )}
        </section>

        {/* C. Featured Products */}
        <section id="featured-projects" className="space-y-6 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary text-xs font-black">
                <Sparkles className="h-4 w-4" />
                <span>مختارات FiveCode</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-foreground">
                المشاريع المميزة
              </h2>
            </div>
            <Link
              href="/FiveStore/products"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>تصفح الكل</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map(product => (
                <StoreProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="لا توجد مشاريع مميزة حالياً"
              description="تصفح جميع المنتجات المتاحة في المتجر أو عد لاحقاً."
            />
          )}
        </section>

        {/* D. Best Sellers */}
        {bestSellerProducts.length > 0 && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary text-xs font-black">
                  <Flame className="h-4 w-4" />
                  <span>الأكثر طلباً</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-foreground">
                  الأكثر مبيعاً
                </h2>
              </div>
              <Link
                href="/FiveStore/products?sort=best_selling"
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <span>عرض الأكثر مبيعاً</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {bestSellerProducts.map(product => (
                <StoreProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* E. New Arrivals */}
        {recentProducts.length > 0 && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary text-xs font-black">
                  <Clock className="h-4 w-4" />
                  <span>وصل حديثاً</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-foreground">
                  أحدث الإضافات
                </h2>
              </div>
              <Link
                href="/FiveStore/products"
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <span>عرض جميع المنتجات</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentProducts.map(product => (
                <StoreProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* F. Why FiveCode Store? */}
        <section className="rounded-3xl border border-border bg-surface/60 p-6 sm:p-10 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-foreground">
              لماذا FiveCode Store؟
            </h2>
            <p className="text-sm text-foreground-muted">
              صممنا المتجر ليكون امتداداً عملياً لمنصة خمسة برمجة بالبلدي لمساعدة المطورين
              والطلاب على بناء مشاريعهم بجودة عالية.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_FIVECODE_ITEMS.map(item => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-5 space-y-3"
                >
                  <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-black text-foreground">{item.title}</h3>
                  <p className="text-xs text-foreground-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* G. Final CTA */}
        <section className="rounded-3xl border border-primary/30 bg-gradient-to-l from-primary/10 via-surface to-card p-8 sm:p-12 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground">
            جاهز تبدأ مشروعك البرمجي؟
          </h2>
          <p className="text-sm text-foreground-secondary max-w-xl mx-auto leading-relaxed">
            استكشف مكتبة المشاريع البرمجية الكاملة واختر الكود أو القالب المناسب لرحلتك
            التعليمية أو مشروعك القادم.
          </p>
          <div>
            <Link href="/FiveStore/products">
              <Button size="lg" className="font-black gap-2">
                <span>تصفح جميع المنتجات</span>
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
