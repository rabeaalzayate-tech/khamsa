import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, Clock, ArrowLeft, Layers, CheckCircle2, ArrowRight, Code2, Sparkles, Layout, Palette } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MUI_DOCS_CURRICULUM } from '@/data/mui-docs-curriculum';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'توثيق Material UI (MUI v6) الكامل مع React بالعامية المصرية (6 دروس شاملة) | خمسة برمجة',
  description:
    'مرجع وتوثيق Material UI (MUI v6) الشامل بالعامية المصرية: 6 دروس مفصلة تغطي فلسفة Google Material Design، التثبيت مع Vite، محرك Emotion و Pigment CSS، عناصر التخطيط Box و Stack و Grid v2، النماذج والتحقق مع React Hook Form، تخصيص الثيم بـ createTheme، والوضع الليلي ودعم العربية الكامل RTL.',
  alternates: {
    canonical: `${siteUrl}/frontend/mui`,
  },
  openGraph: {
    title: 'توثيق Material UI (MUI v6) مع React بالبلدي | خمسة برمجة',
    description: 'دليل شامل لاحتراف أضخم مكتبة مكونات في بيئة React (Material UI v6) بالعامية المصرية.',
    url: `${siteUrl}/frontend/mui`,
    type: 'website',
  },
};

function MuiLogoSvg({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M0 2.475v10.39l3-1.733V4.21l6.002 3.466 5.998-3.466v15.58l-3 1.732V9.41l-3 1.732 6 3.466 6-3.466V2.475L12 7.674 0 2.475zM3 14.6l3 1.732v3.466l-3-1.732V14.6zm15 0v3.466l-3 1.732v-3.466l3-1.732z" />
    </svg>
  );
}

export default function MuiDocsHubPage() {
  const totalMinutes = MUI_DOCS_CURRICULUM.reduce((acc, ch) => acc + ch.readTimeMinutes, 0);

  return (
    <div className="space-y-12" dir="rtl">
      <ArticleBreadcrumb
        items={[
          { label: 'قسم الفرونت إند', href: '/frontend' },
          { label: 'توثيق Material UI (MUI v6)' },
        ]}
      />

      {/* Docs Header Banner */}
      <section className="rounded-3xl border border-blue-500/30 bg-gradient-to-br from-card via-card to-blue-950/20 p-6 sm:p-10 shadow-card space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/25 text-xs font-bold">
              <MuiLogoSvg className="w-4 h-4" />
              <span>التوثيق المعتمد — Material UI (MUI v6) Documentation</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-tight">
              توثيق Material UI (MUI v6) مع React بالبلدي
            </h1>

            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed">
              مكتبة المكونات الأكثر رسوخاً في عالم الـ Enterprise وتطبيقات الشركات الكبرى: 6 دروس هندسية مفصلة
              تشرح معايير Google Material Design، التثبيت الحديث مع Vite و React 19، عناصر التخطيط الحديثة
              (Box و Stack و Grid v2)، النماذج والتحقق مع React Hook Form و Zod، تخصيص الثيم عبر <code className="text-blue-400 font-mono">createTheme</code>، وتفعيل الوضع الليلي والدعم العربي الكامل (RTL).
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-foreground-muted pt-1">
              <span className="inline-flex items-center gap-1.5 font-bold text-foreground">
                <Layers className="h-4 w-4 text-blue-400" />
                <span>6 دروس متكاملة</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-blue-400" />
                <span>حوالي {Math.round(totalMinutes / 60)} ساعات قراءة وتطبيق</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>محدّث لـ MUI v6 و Pigment CSS مع RTL كامل</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <Link href={`/articles/${MUI_DOCS_CURRICULUM[0].slug}`}>
              <Button size="lg" className="w-full gap-2 font-bold shadow-lg shadow-blue-500/20 bg-blue-600 hover:bg-blue-700 text-white">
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

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-border/60">
          <div className="p-4 rounded-2xl bg-surface/70 border border-border/80 space-y-1">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
              <Layout className="h-4 w-4" />
              <span>Modern Layout &amp; Grid v2</span>
            </div>
            <p className="text-xs text-foreground-muted">
              استخدام Box مع خاصية sx، والتوزيع السريع بـ Stack، وشبكة Grid v2 الحديثة.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface/70 border border-border/80 space-y-1">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
              <Palette className="h-4 w-4" />
              <span>createTheme Architecture</span>
            </div>
            <p className="text-xs text-foreground-muted">
              تخصيص ألوان البراند، التيبوجرافي، تعديل سلوك المكونات الافتراضية، و Dark Mode.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface/70 border border-border/80 space-y-1">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
              <Code2 className="h-4 w-4" />
              <span>Full RTL &amp; Form Validation</span>
            </div>
            <p className="text-xs text-foreground-muted">
              دعم العربية الأصلي بـ Stylis و Emotion Cache، والتحقق مع React Hook Form.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters Grid List */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-mono font-black text-blue-400 tracking-wider uppercase">
              MATERIAL UI V6 COMPLETE MASTERCLASS
            </span>
            <h2 className="text-2xl font-black text-foreground">
              فهرس دروس توثيق Material UI بالبلدي (6 فصول)
            </h2>
          </div>
          <Badge variant="secondary" className="font-mono text-xs text-blue-400 border border-blue-500/30">
            100% مكتمل ومنشور
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MUI_DOCS_CURRICULUM.map(chapter => (
            <Link
              key={chapter.slug}
              href={`/articles/${chapter.slug}`}
              className="group p-6 rounded-3xl border border-border bg-card hover:border-blue-500/60 transition-all shadow-card flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono font-bold border border-blue-500/20">
                    <MuiLogoSvg className="w-3.5 h-3.5" />
                    <span>الدرس {String(chapter.number).padStart(2, '0')}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-foreground-muted font-mono">
                    <Clock className="h-3 w-3" />
                    <span>{chapter.readTimeMinutes} دقيقة</span>
                  </span>
                </div>

                <h3 className="text-lg font-black text-foreground group-hover:text-blue-400 transition-colors leading-snug">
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

              <div className="flex items-center gap-1.5 text-xs font-black text-blue-400 pt-3 border-t border-border/50 group-hover:underline">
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
