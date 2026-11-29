import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, Clock, ArrowLeft, Layers, CheckCircle2, ArrowRight, Code2, Sparkles, Layout } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { BOOTSTRAP_DOCS_CURRICULUM } from '@/data/bootstrap-docs-curriculum';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'توثيق Bootstrap 5 الكامل بالعامية المصرية (6 دروس شاملة) | خمسة برمجة',
  description:
    'مرجع وتوثيق Bootstrap 5.3+ الشامل بالعامية المصرية: 6 دروس عميقة تغطي الـ Grid System والـ Breakpoints، فئات الـ Utilities، المكونات الأساسية والتفاعلية (Modals, Offcanvas)، النماذج، تخصيص Sass، ودعم العربية الكامل RTL والـ Dark Mode.',
  alternates: {
    canonical: `${siteUrl}/frontend/bootstrap`,
  },
  openGraph: {
    title: 'توثيق Bootstrap 5 الكامل بالبلدي | خمسة برمجة',
    description: 'دليل شامل لاحتراف أسرع إطار عمل لبناء الواجهات المتجاوبة Bootstrap 5.3+ بالعامية المصرية.',
    url: `${siteUrl}/frontend/bootstrap`,
    type: 'website',
  },
};

function BootstrapLogoSvg({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 118 94" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24.563 0h68.874C106.981 0 118 11.019 118 24.563v44.874C118 82.981 106.981 94 93.437 94H24.563C11.019 94 0 82.981 0 69.437V24.563C0 11.019 11.019 0 24.563 0zm37.227 75.318c15.704 0 26.657-7.852 26.657-22.138 0-10.364-7.075-16.79-16.883-17.514v-.485c7.852-1.066 14.267-7.269 14.267-15.528 0-11.431-9.123-17.61-24.557-17.61H35.5v73.275h26.29zm-13.685-30.86h11.258c7.853 0 12.325 3.784 12.325 9.704 0 6.307-4.852 10.384-13.199 10.384H48.105V44.458zm0-20.768h10.384c6.696 0 10.966 3.106 10.966 8.443 0 5.628-4.561 8.831-11.84 8.831H48.105V23.69z"
      />
    </svg>
  );
}

export default function BootstrapDocsHubPage() {
  const totalMinutes = BOOTSTRAP_DOCS_CURRICULUM.reduce((acc, ch) => acc + ch.readTimeMinutes, 0);

  return (
    <div className="space-y-12" dir="rtl">
      <ArticleBreadcrumb
        items={[
          { label: 'قسم الفرونت إند', href: '/frontend' },
          { label: 'توثيق Bootstrap 5' },
        ]}
      />

      {/* Docs Header Banner */}
      <section className="rounded-3xl border border-purple-500/30 bg-gradient-to-br from-card via-card to-purple-950/20 p-6 sm:p-10 shadow-card space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/25 text-xs font-bold">
              <BootstrapLogoSvg className="w-4 h-4" />
              <span>التوثيق العربي الشامل — Bootstrap 5.3+ Documentation</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-tight">
              توثيق Bootstrap 5 الكامل بالعامية المصرية
            </h1>

            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed">
              إطار عمل CSS الأكثر شهرة واستخداماً في الشركات وتطبيقات الأعمال: 6 دروس هندسية مفصلة
              تشرح شبكة الـ Grid System الحديثة، فئات الـ Utilities، المكونات التفاعلية (Modals و Offcanvas)،
              النماذج المتجاوبة، تخصيص Sass و CSS Variables، ودعم الوضع الليلي (Dark Mode) والعربية الكاملة (RTL).
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-foreground-muted pt-1">
              <span className="inline-flex items-center gap-1.5 font-bold text-foreground">
                <Layers className="h-4 w-4 text-purple-400" />
                <span>6 دروس متكاملة</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-purple-400" />
                <span>حوالي {Math.round(totalMinutes / 60)} ساعات قراءة وتطبيق</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>محدّث لـ Bootstrap 5.3+ مع RTL و Dark Mode</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <Link href={`/articles/${BOOTSTRAP_DOCS_CURRICULUM[0].slug}`}>
              <Button size="lg" className="w-full gap-2 font-bold shadow-lg shadow-purple-500/20 bg-purple-600 hover:bg-purple-700 text-white">
                <BookOpen className="h-4 w-4" />
                <span>ابدأ من الدرس الأول</span>
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/frontend">
              <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs font-bold">
                <ArrowRight className="h-3.5 w-3.5" />
                <span>العودة لقسم الفرونت إند</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Curriculum Chapters List */}
      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-2xl font-black text-foreground">فهرس دروس توثيق Bootstrap 5</h2>
            <p className="text-xs sm:text-sm text-foreground-muted mt-1">
              اتبع الدروس بالترتيب لتتقن بناء واجهات عمل احترافية وسريعة في ساعات معدودة
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {BOOTSTRAP_DOCS_CURRICULUM.map(chapter => (
            <Link
              key={chapter.slug}
              href={`/articles/${chapter.slug}`}
              className="group rounded-2xl border border-border bg-card hover:border-purple-500/50 p-5 sm:p-6 transition-all shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-2xl bg-purple-500/10 border border-purple-500/25 text-purple-400 font-mono font-black text-lg flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  {String(chapter.number).padStart(2, '0')}
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-purple-400">
                      الدرس {chapter.number} من 6
                    </span>
                    <span className="text-foreground-muted/50">•</span>
                    <span className="text-xs text-foreground-muted inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {chapter.readTimeMinutes} دقيقة
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-foreground group-hover:text-purple-400 transition-colors">
                    {chapter.shortTitle}
                  </h3>

                  <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed max-w-3xl">
                    {chapter.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {chapter.topics.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-surface border border-border text-foreground-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-purple-400 self-end lg:self-center shrink-0 group-hover:translate-x-[-4px] transition-transform">
                <span>ابدأ قراءة الدرس</span>
                <ArrowLeft className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Navigation Footer */}
      <section className="rounded-2xl border border-border bg-surface/50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-foreground">تريد مقارنة Bootstrap مع Tailwind؟</h4>
          <p className="text-xs text-foreground-muted mt-0.5">
            اطلع على توثيق CSS3 النقي وتوثيق الفرونت إند لمعرفة متى تختار كل منهما في مشروعك.
          </p>
        </div>
        <Link href="/frontend">
          <Button variant="outline" className="gap-2 font-bold text-xs">
            <span>مركز توثيق الفرونت إند</span>
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
