import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Compass,
  Layers,
  Sparkles,
  Terminal,
  GitBranch,
  Package,
  Palette,
} from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { FrontendRoadmapContainer } from '@/components/frontend/FrontendRoadmapContainer';
import { FrontendProgressOverview } from '@/components/frontend/FrontendProgressOverview';
import { Button } from '@/components/ui/Button';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'خارطة تعلم Frontend في 2027',
  description:
    'خطة عربية لتعلم تطوير الواجهات من الأساسيات إلى React وNext.js، مع دروس منظمة ومشاريع عملية متدرجة.',
  alternates: {
    canonical: `${siteUrl}/frontend/roadmap`,
  },
  openGraph: {
    title: 'خارطة تعلم Frontend في 2027',
    description:
      'خطة عربية متدرجة لتعلم الواجهات الأمامية، تربط الأساسيات بالتطبيقات ومشاريع الويب.',
    url: `${siteUrl}/frontend/roadmap`,
    type: 'website',
  },
};

export default function FrontendRoadmapPage() {
  return (
    <div className="space-y-12 pb-16" dir="rtl">
      {/* Top Breadcrumb */}
      <ArticleBreadcrumb
        items={[
          { label: 'قسم الفرونت إند', href: '/frontend' },
          { label: 'خريطة الطريق الهندسية (Roadmap)' },
        ]}
      />

      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
        <div className="space-y-1">
          <p className="text-xs font-mono font-bold text-amber-400">قبل المحطة 00</p>
          <h2 className="text-lg font-black text-foreground">ابدأ بخريطة ما قبل تعلم البرمجة</h2>
          <p className="text-sm text-foreground-secondary">أساسيات التفكير وحل المشكلات قبل تجهيز بيئة الويب وكتابة الكود.</p>
        </div>
        <Link
          href="/programming/roadmap/pre-programming"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-amber-500/40 px-4 py-3 font-bold text-amber-300 transition-colors hover:bg-amber-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50"
        >
          <Compass className="h-4 w-4" />
          <span>استكشف المسار التمهيدي</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </section>

      {/* Hero Header Section */}
      <section className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-b from-card via-surface to-background p-6 sm:p-10 shadow-card">
        {/* Glow Effects */}
        <div
          className="absolute -top-20 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-20 left-1/4 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-primary/15 text-primary border border-primary/30">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span>تحديث شامل 2027 • مسار هندسي معتمد</span>
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-surface border border-border text-foreground-muted">
              8 محطات • 152 مقالة توثيق • 10 مشاريع عملية
            </span>
          </div>

          <div className="space-y-3 max-w-4xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground tracking-tight leading-tight">
              خارطة طريق مهندس الفرونت إند الكاملة بالترتيب الصحيح
            </h1>
            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed">
              دليلك الهندسي الشامل لتعلم هندسة الواجهات الأمامية من الصفر حتى مستوى Senior Frontend Engineer بالعامية المصرية. مسار يربط كل مفهوم نظري بدروسه العملية ومشاريع واقعية تثري معرض أعمالك.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-2xl border border-border/80 bg-surface/70 p-3.5 space-y-1">
              <span className="text-[11px] font-bold text-foreground-muted block">المحطات الهندسية</span>
              <span className="text-xl sm:text-2xl font-black font-mono text-primary">8 محطات</span>
              <span className="text-[10px] text-foreground-muted block">من الصفر حتى Senior</span>
            </div>

            <div className="rounded-2xl border border-border/80 bg-surface/70 p-3.5 space-y-1">
              <span className="text-[11px] font-bold text-foreground-muted block">مقالات التوثيق الشامل</span>
              <span className="text-xl sm:text-2xl font-black font-mono text-emerald-400">152 مقالة</span>
              <span className="text-[10px] text-foreground-muted block">شرح تفصيلي بالبلدي</span>
            </div>

            <div className="rounded-2xl border border-border/80 bg-surface/70 p-3.5 space-y-1">
              <span className="text-[11px] font-bold text-foreground-muted block">توثيق جافاسكريبت</span>
              <span className="text-xl sm:text-2xl font-black font-mono text-yellow-400">75 درساً</span>
              <span className="text-[10px] text-foreground-muted block">محرك V8 والتفاعل</span>
            </div>

            <div className="rounded-2xl border border-border/80 bg-surface/70 p-3.5 space-y-1">
              <span className="text-[11px] font-bold text-foreground-muted block">المشاريع العملية</span>
              <span className="text-xl sm:text-2xl font-black font-mono text-cyan-400">10 مشاريع</span>
              <span className="text-[10px] text-foreground-muted block">+ مشروع تخرج شامل</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a href="#roadmap">
              <Button className="gap-2 font-bold">
                <Compass className="h-4 w-4" />
                <span>استكشف المحطات الثماني</span>
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </a>
            <Link href="/frontend">
              <Button variant="outline" className="gap-1.5 font-bold">
                <ArrowRight className="h-4 w-4" />
                <span>العودة لمركز توثيق الفرونت إند</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Global Learning Progress Overview */}
      <FrontendProgressOverview totalLessons={152} totalProjects={10} />

      {/* The Complete Roadmap Container (Diagram View + Detailed Tree) */}
      <FrontendRoadmapContainer />

      {/* Deep Learning Navigation Grid */}
      <section className="rounded-3xl border border-border/80 bg-card p-6 sm:p-10 shadow-card space-y-6">
        <div className="space-y-1 text-center sm:text-right">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/25">
            <Sparkles className="h-3.5 w-3.5" />
            <span>اختر خطوتك التالية في التعلم</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-foreground">
            مستعد لبدء التطبيق العملي الآن؟
          </h3>
          <p className="text-xs sm:text-sm text-foreground-secondary">
            اختر التوثيق أو المسار المناسب لمستواك الحالي وابدأ دراسة الدروس خطوة بخطوة مع كود تطبيقي كامل.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {/* Card 1: JavaScript */}
          <Link
            href="/frontend/javascript"
            className="rounded-2xl border border-border/70 bg-surface/60 hover:bg-surface p-5 space-y-3 transition-all hover:border-yellow-500/40 group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="h-10 w-10 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 flex items-center justify-center">
                <Terminal className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-foreground group-hover:text-yellow-400 transition-colors">
                توثيق جافاسكريبت الكامل
              </h4>
              <p className="text-xs text-foreground-muted leading-relaxed">
                75 مقالة مفصلة في محرك اللغة والـ Scope والـ Closures والـ DOM والـ Event Loop، بالإضافة إلى 10 مشاريع عملية كاملة.
              </p>
            </div>
            <div className="pt-2 flex items-center justify-between text-xs font-bold text-yellow-400">
              <span>ادخل على توثيق جافاسكريبت (75 درساً)</span>
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 2: React.js */}
          <Link
            href="/frontend/react"
            className="rounded-2xl border border-border/70 bg-surface/60 hover:bg-surface p-5 space-y-3 transition-all hover:border-cyan-500/40 group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                <Code2 className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-foreground group-hover:text-cyan-400 transition-colors">
                توثيق React.js الرسمي بالبلدي
              </h4>
              <p className="text-xs text-foreground-muted leading-relaxed">
                تشريح Virtual DOM و Fiber، ومنظومة خطافات React 19 (use, useActionState)، وإدارة الحالة مع TanStack Query.
              </p>
            </div>
            <div className="pt-2 flex items-center justify-between text-xs font-bold text-cyan-400">
              <span>ادخل على توثيق React 19</span>
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 3: HTML5 & CSS3 */}
          <Link
            href="/frontend/html"
            className="rounded-2xl border border-border/70 bg-surface/60 hover:bg-surface p-5 space-y-3 transition-all hover:border-teal-500/40 group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="h-10 w-10 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center">
                <Layers className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-foreground group-hover:text-teal-400 transition-colors">
                توثيق HTML5 و CSS3 النقي
              </h4>
              <p className="text-xs text-foreground-muted leading-relaxed">
                أساسيات الويب الدلالي، معايير إمكانية الوصول A11y، الـ Box Model، وتوزيعات Flexbox و CSS Grid ثنائية الأبعاد.
              </p>
            </div>
            <div className="pt-2 flex items-center justify-between text-xs font-bold text-teal-400">
              <span>ادخل على توثيق HTML5 و CSS3 (14 درساً)</span>
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 4: UI Frameworks (Bootstrap, Tailwind, MUI) */}
          <Link
            href="/frontend/tailwind"
            className="rounded-2xl border border-border/70 bg-surface/60 hover:bg-surface p-5 space-y-3 transition-all hover:border-purple-500/40 group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center">
                <Palette className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-foreground group-hover:text-purple-400 transition-colors">
                أطر العمل (Bootstrap &amp; Tailwind &amp; MUI)
              </h4>
              <p className="text-xs text-foreground-muted leading-relaxed">
                مكتبات وتصميمات الواجهات: شبكة Bootstrap 5، معمارية Tailwind v4 مع Vite و cva، ونظام Material UI v6 للشركات.
              </p>
            </div>
            <div className="pt-2 flex items-center justify-between text-xs font-bold text-purple-400">
              <span>استكشف توثيقات أطر العمل (18 درساً)</span>
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 5: Package Managers (npm & Yarn) */}
          <Link
            href="/frontend/npm"
            className="rounded-2xl border border-border/70 bg-surface/60 hover:bg-surface p-5 space-y-3 transition-all hover:border-rose-500/40 group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="h-10 w-10 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center">
                <Package className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-foreground group-hover:text-rose-400 transition-colors">
                إدارة الحزم (npm &amp; Yarn Berry)
              </h4>
              <p className="text-xs text-foreground-muted leading-relaxed">
                تشريح package.json و SemVer، مشاريع Monorepo Workspaces، تقنية Yarn Plug&apos;n&apos;Play، وميزة التثبيت الصفري Zero-Installs.
              </p>
            </div>
            <div className="pt-2 flex items-center justify-between text-xs font-bold text-rose-400">
              <span>ادخل على توثيق مديري الحزم (12 درساً)</span>
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 6: Git & GitHub */}
          <Link
            href="/frontend/git"
            className="rounded-2xl border border-border/70 bg-surface/60 hover:bg-surface p-5 space-y-3 transition-all hover:border-orange-500/40 group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="h-10 w-10 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center">
                <GitBranch className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-foreground group-hover:text-orange-400 transition-colors">
                منظومة Git و GitHub السحابية
              </h4>
              <p className="text-xs text-foreground-muted leading-relaxed">
                كائنات Git الداخلية، فض النزاعات و git rebase، وسجل الإنقاذ reflog، وأتمتة مسارات CI/CD بـ GitHub Actions وترسانة الأمان.
              </p>
            </div>
            <div className="pt-2 flex items-center justify-between text-xs font-bold text-orange-400">
              <span>ادخل على توثيق Git و GitHub (12 درساً)</span>
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        <div className="pt-4 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-foreground-muted text-center sm:text-right">
            جميع المقالات والدروس والمشاريع متاحة مجانًا بالكامل بالعامية المصرية المبسطة.
          </span>
          <Link href="/frontend">
            <Button variant="outline" size="sm" className="gap-1.5 font-bold">
              <ArrowRight className="h-4 w-4" />
              <span>العودة للمركز الرئيسي للفرونت إند</span>
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
