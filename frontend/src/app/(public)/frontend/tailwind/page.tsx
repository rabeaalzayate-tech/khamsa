import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, Clock, ArrowLeft, Layers, CheckCircle2, ArrowRight, Code2, Sparkles, Zap, Flame } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { TAILWIND_DOCS_CURRICULUM } from '@/data/tailwind-docs-curriculum';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'توثيق Tailwind CSS v4 الكامل مع React و Vite بالعامية المصرية (6 دروس شاملة) | خمسة برمجة',
  description:
    'مرجع وتوثيق Tailwind CSS v4 الأحدث مع React و Vite بالعامية المصرية: 6 دروس مفصلة تغطي محرك Oxide، الربط المباشر مع Vite، إلغاء ملفات الإعدادات، دالة cn() لحل تضارب الكلاسات، معمارية cva لبناء مكتبات المكونات زي shadcn/ui، وتفعيل Dark Mode و RTL.',
  alternates: {
    canonical: `${siteUrl}/frontend/tailwind`,
  },
  openGraph: {
    title: 'توثيق Tailwind CSS v4 مع React و Vite بالبلدي | خمسة برمجة',
    description: 'دليل شامل لاحتراف Tailwind CSS v4 أحدث وأسرع إطار عمل للواجهات في العالم مع React بالعامية المصرية.',
    url: `${siteUrl}/frontend/tailwind`,
    type: 'website',
  },
};

function TailwindLogoSvg({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 54 33" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.005-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
      />
    </svg>
  );
}

export default function TailwindDocsHubPage() {
  const totalMinutes = TAILWIND_DOCS_CURRICULUM.reduce((acc, ch) => acc + ch.readTimeMinutes, 0);

  return (
    <div className="space-y-12" dir="rtl">
      <ArticleBreadcrumb
        items={[
          { label: 'قسم الفرونت إند', href: '/frontend' },
          { label: 'توثيق Tailwind CSS v4' },
        ]}
      />

      {/* Docs Header Banner */}
      <section className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-card via-card to-cyan-950/20 p-6 sm:p-10 shadow-card space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 text-xs font-bold">
              <TailwindLogoSvg className="w-4 h-4" />
              <span>التوثيق المعتمد — Tailwind CSS v4 &amp; React Architecture</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-tight">
              توثيق Tailwind CSS v4 مع React و Vite بالبلدي
            </h1>

            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed">
              الدليل العملي الأحدث لإتقان إطار العمل الأكثر طلباً في سوق العمل العالمي: 6 دروس عميقة
              تشرح التكامل الثوري للإصدار v4 مع Vite، التخلي عن ملفات الإعدادات، لغز الـ Dynamic Classes
              في React، دالة <code className="text-cyan-400 font-mono">cn()</code> لحل التضارب، معمارية المكونات القابلة لإعادة الاستخدام بـ <code className="text-cyan-400 font-mono">cva</code> زي مكتبة shadcn/ui، وتفعيل الـ Dark Mode و RTL.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-foreground-muted pt-1">
              <span className="inline-flex items-center gap-1.5 font-bold text-foreground">
                <Layers className="h-4 w-4 text-cyan-400" />
                <span>6 دروس متكاملة</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-cyan-400" />
                <span>حوالي {Math.round(totalMinutes / 60)} ساعات قراءة وتطبيق</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>محدّث لـ Tailwind CSS v4 الجديد مع Vite 6 &amp; React 19</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <Link href={`/articles/${TAILWIND_DOCS_CURRICULUM[0].slug}`}>
              <Button size="lg" className="w-full gap-2 font-bold shadow-lg shadow-cyan-500/20 bg-cyan-500 hover:bg-cyan-600 text-black">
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

        {/* Highlight Architecture Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-border/60">
          <div className="p-4 rounded-2xl bg-surface/70 border border-border/80 space-y-1">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs">
              <Zap className="h-4 w-4" />
              <span>Tailwind v4 Oxide Engine</span>
            </div>
            <p className="text-xs text-foreground-muted">
              محرك فائق السرعة مبني بـ Rust مع Vite plugin مباشر وبدون PostCSS أو ملفات config.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface/70 border border-border/80 space-y-1">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
              <Code2 className="h-4 w-4" />
              <span>React cn() &amp; cva Pattern</span>
            </div>
            <p className="text-xs text-foreground-muted">
              بناء Design System احترافي قابل لإعادة الاستخدام وحل تضارب الكلاسات مثل shadcn/ui.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface/70 border border-border/80 space-y-1">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
              <Sparkles className="h-4 w-4" />
              <span>Interactive States &amp; Dark Mode</span>
            </div>
            <p className="text-xs text-foreground-muted">
              تفاعلات متقدمة عبر group و peer، تحريك بـ keyframes، ووضع ليلي متكامل ودعم RTL.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters Grid List */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-mono font-black text-cyan-400 tracking-wider uppercase">
              TAILWIND V4 &amp; REACT MASTERCLASS
            </span>
            <h2 className="text-2xl font-black text-foreground">
              فهرس دروس توثيق Tailwind CSS v4 مع React (6 فصول)
            </h2>
          </div>
          <Badge variant="secondary" className="font-mono text-xs text-cyan-400 border border-cyan-500/30">
            100% مكتمل ومنشور
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TAILWIND_DOCS_CURRICULUM.map(chapter => (
            <Link
              key={chapter.slug}
              href={`/articles/${chapter.slug}`}
              className="group p-6 rounded-3xl border border-border bg-card hover:border-cyan-500/60 transition-all shadow-card flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-mono font-bold border border-cyan-500/20">
                    <TailwindLogoSvg className="w-3.5 h-3.5" />
                    <span>الدرس {String(chapter.number).padStart(2, '0')}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-foreground-muted font-mono">
                    <Clock className="h-3 w-3" />
                    <span>{chapter.readTimeMinutes} دقيقة</span>
                  </span>
                </div>

                <h3 className="text-lg font-black text-foreground group-hover:text-cyan-400 transition-colors leading-snug">
                  {chapter.title}
                </h3>

                <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed font-medium">
                  {chapter.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {chapter.topics.map(topic => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded-md bg-surface border border-border text-[11px] font-mono text-foreground-muted"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-black text-cyan-400 pt-3 border-t border-border/50 group-hover:underline">
                <span>قراءة الدرس بالتفصيل</span>
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
