import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, Clock, ArrowLeft, Layers, CheckCircle2, ArrowRight, Code2, Sparkles, Box, ShieldCheck, Terminal } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { NPM_DOCS_CURRICULUM } from '@/data/npm-docs-curriculum';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'توثيق npm ومدير الحزم الكامل بالعامية المصرية (6 دروس شاملة) | خمسة برمجة',
  description:
    'مرجع وتوثيق npm (Node Package Manager) الشامل بالعامية المصرية: 6 دروس مفصلة تغطي تشريح package.json، أنواع التبعيات، قواعد SemVer والـ Lockfile، أوامر CLI وسكربتات التشغيل وأداة npx، أمان الحزم وفحص الثغرات مع overrides، إدارة Monorepo بـ Workspaces، ونشر حزمك على npmjs.com.',
  alternates: {
    canonical: `${siteUrl}/frontend/npm`,
  },
  openGraph: {
    title: 'توثيق npm وإدارة الحزم الكامل بالبلدي | خمسة برمجة',
    description: 'دليل شامل لاحتراف مدير الحزم الأضخم في العالم npm وأدوات الحزم الحديثة بالعامية المصرية.',
    url: `${siteUrl}/frontend/npm`,
    type: 'website',
  },
};

function NpmLogoSvg({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" className={className} aria-hidden="true">
      <path d="M0 0h256v256H0z" fill="#CB3837" />
      <path d="M48 48h160v160h-32V80h-48v128H48z" fill="#FFF" />
    </svg>
  );
}

export default function NpmDocsHubPage() {
  const totalMinutes = NPM_DOCS_CURRICULUM.reduce((acc, ch) => acc + ch.readTimeMinutes, 0);

  return (
    <div className="space-y-12" dir="rtl">
      <ArticleBreadcrumb
        items={[
          { label: 'قسم الفرونت إند', href: '/frontend' },
          { label: 'توثيق npm وإدارة الحزم' },
        ]}
      />

      {/* Docs Header Banner */}
      <section className="rounded-3xl border border-rose-500/30 bg-gradient-to-br from-card via-card to-rose-950/20 p-6 sm:p-10 shadow-card space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/25 text-xs font-bold">
              <NpmLogoSvg className="w-4 h-4 rounded-sm" />
              <span>التوثيق المعتمد — Node Package Manager &amp; Dependency Engineering</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-tight">
              توثيق npm وإدارة الحزم الكامل بالبلدي
            </h1>

            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed">
              عصب بيئة عمل الويب الحديثة ومدير الحزم الأضخم في تاريخ البرمجة بأكثر من 3 ملايين مكتبة: 6 دروس
              هندسية عميقة تشرح أسرار <code className="text-rose-400 font-mono">package.json</code>، أنواع التبعيات،
              فك شفرة SemVer والـ Lockfile، أوامر CLI وسكربتات التشغيل وقوة <code className="text-rose-400 font-mono">npx</code>،
              أمان الحزم وحل تعارض الشجرة بـ <code className="text-rose-400 font-mono">overrides</code>، إدارة مشاريع الـ Monorepo بـ Workspaces، ونشر حزمتك الخاصة على npmjs.com.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-foreground-muted pt-1">
              <span className="inline-flex items-center gap-1.5 font-bold text-foreground">
                <Layers className="h-4 w-4 text-rose-400" />
                <span>6 دروس متكاملة</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-rose-400" />
                <span>حوالي {Math.round(totalMinutes / 60)} ساعات قراءة وتطبيق</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>محدّث لـ npm v10 مع Node.js 22 LTS و Workspaces</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <Link href={`/articles/${NPM_DOCS_CURRICULUM[0].slug}`}>
              <Button size="lg" className="w-full gap-2 font-bold shadow-lg shadow-rose-500/20 bg-rose-600 hover:bg-rose-700 text-white">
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
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs">
              <Box className="h-4 w-4" />
              <span>SemVer &amp; Deterministic Lockfile</span>
            </div>
            <p className="text-xs text-foreground-muted">
              قواعد SemVer الثلاثية، حماية package-lock.json ببصمات SHA-512، والفرق بين npm i و npm ci.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface/70 border border-border/80 space-y-1">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
              <ShieldCheck className="h-4 w-4" />
              <span>Security &amp; Overrides</span>
            </div>
            <p className="text-xs text-foreground-muted">
              فحص ثغرات npm audit، تثبيت إصدارات الأبناء بـ overrides، ومنع هجمات Supply Chain.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface/70 border border-border/80 space-y-1">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs">
              <Terminal className="h-4 w-4" />
              <span>Monorepo &amp; Package Publishing</span>
            </div>
            <p className="text-xs text-foreground-muted">
              إدارة المستودعات الضخمة بـ Workspaces، المقارنة مع pnpm و Bun، ونشر الحزم على npmjs.com.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters Grid List */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-mono font-black text-rose-400 tracking-wider uppercase">
              NODE PACKAGE MANAGER COMPLETE MASTERCLASS
            </span>
            <h2 className="text-2xl font-black text-foreground">
              فهرس دروس توثيق npm وإدارة الحزم (6 فصول)
            </h2>
          </div>
          <Badge variant="secondary" className="font-mono text-xs text-rose-400 border border-rose-500/30">
            100% مكتمل ومنشور
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {NPM_DOCS_CURRICULUM.map(chapter => (
            <Link
              key={chapter.slug}
              href={`/articles/${chapter.slug}`}
              className="group p-6 rounded-3xl border border-border bg-card hover:border-rose-500/60 transition-all shadow-card flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-mono font-bold border border-rose-500/20">
                    <NpmLogoSvg className="w-3.5 h-3.5 rounded-sm" />
                    <span>الدرس {String(chapter.number).padStart(2, '0')}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-foreground-muted font-mono">
                    <Clock className="h-3 w-3" />
                    <span>{chapter.readTimeMinutes} دقيقة</span>
                  </span>
                </div>

                <h3 className="text-lg font-black text-foreground group-hover:text-rose-400 transition-colors leading-snug">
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

              <div className="flex items-center gap-1.5 text-xs font-black text-rose-400 pt-3 border-t border-border/50 group-hover:underline">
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
