import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, Clock, ArrowLeft, Layers, CheckCircle2, ArrowRight, Code2, Sparkles, Box, ShieldCheck, Zap } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { YARN_DOCS_CURRICULUM } from '@/data/yarn-docs-curriculum';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'توثيق Yarn الكامل بالعامية المصرية (من Classic لـ Berry v4+) | خمسة برمجة',
  description:
    'مرجع وتوثيق Yarn الشامل بالعامية المصرية: 6 دروس مفصلة تغطي تطور Yarn من v1 إلى Modern Berry، تفعيل Corepack، ثورة Plug\'n\'Play (PnP) بدون node_modules، التثبيت الصفري Zero-Installs، أوامر CLI و yarn dlx، مشاريع Monorepo بـ Workspaces، وقواعد الفريق بـ Constraints.',
  alternates: {
    canonical: `${siteUrl}/frontend/yarn`,
  },
  openGraph: {
    title: 'توثيق Yarn بالبلدي (من Classic إلى Berry v4+) | خمسة برمجة',
    description: 'دليل شامل لاحتراف مدير الحزم الحديث Yarn Berry وثورة الـ PnP و Zero-Installs بالعامية المصرية.',
    url: `${siteUrl}/frontend/yarn`,
    type: 'website',
  },
};

function YarnLogoSvg({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="128" cy="128" r="120" fill="#2C8EBB" />
      <path
        d="M178 92c-6.6-9.2-16.2-15-27-16.4-1.8-8-6.4-15-13-20-8-6.2-18-8.8-28-7.4-10 1.4-19 6.8-25 15.2-6 8.4-8.2 18.6-6.2 28.6-11 5-19.4 14.4-23.2 26-3.8 11.6-2.2 24.2 4.4 34.6 6.6 10.4 17.4 17 29.6 18.2 2.6 12.8 10.4 23.6 21.6 30 11.2 6.4 24.6 7.6 36.8 3.2 12.2-4.4 22-13.6 27.2-25.2 5.2-11.6 4.8-24.8-1-36 10.2-9 15.4-22.4 14.2-36-.8-5.6-3.4-10.8-7.4-14.8z"
        fill="#FFFFFF"
      />
      <circle cx="106" cy="116" r="8" fill="#2C8EBB" />
      <circle cx="150" cy="116" r="8" fill="#2C8EBB" />
      <path d="M128 136c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8z" fill="#2C8EBB" />
    </svg>
  );
}

export default function YarnDocsHubPage() {
  const totalMinutes = YARN_DOCS_CURRICULUM.reduce((acc, ch) => acc + ch.readTimeMinutes, 0);

  return (
    <div className="space-y-12" dir="rtl">
      <ArticleBreadcrumb
        items={[
          { label: 'قسم الفرونت إند', href: '/frontend' },
          { label: 'توثيق Yarn وإدارة الحزم الحديثة' },
        ]}
      />

      {/* Docs Header Banner */}
      <section className="rounded-3xl border border-sky-500/30 bg-gradient-to-br from-card via-card to-sky-950/20 p-6 sm:p-10 shadow-card space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/25 text-xs font-bold">
              <YarnLogoSvg className="w-4 h-4 rounded-full" />
              <span>التوثيق المعتمد — Modern Yarn (Berry v4+) &amp; Plug&apos;n&apos;Play Architecture</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-tight">
              توثيق Yarn بالبلدي: من كلاسيك لـ Berry، التثبيت الصفري، وبناء المونوريبو
            </h1>

            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed font-medium">
              دليلك الهندسي الشامل لاحتراف أسرع وأحدث تقنيات مدير الحزم Yarn: وداعاً لكابوس node_modules مع تقنية Plug&apos;n&apos;Play، تفعيل Corepack المدمج في Node.js، ميزة التثبيت الصفري (Zero-Installs) للعمل أوفلاين وتسريع CI/CD، أوامر yarn dlx، إدارة مشاريع المونوريبو العملاقة بـ Workspaces، وفرض قواعد الجودة عبر Constraints.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs font-bold text-sky-400 border-sky-500/30">
                <BookOpen className="w-3.5 h-3.5" />
                <span>6 فصول تخصصية</span>
              </Badge>
              <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs font-bold text-foreground-muted">
                <Clock className="w-3.5 h-3.5" />
                <span>~{totalMinutes} دقيقة قراءة متعمقة</span>
              </Badge>
              <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs font-bold text-emerald-400 border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>شامل Plug&apos;n&apos;Play &amp; Zero-Installs</span>
              </Badge>
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-center justify-center p-6 rounded-3xl bg-surface/80 border border-border/80 backdrop-blur text-center space-y-3 min-w-[200px]">
            <YarnLogoSvg className="w-16 h-16 drop-shadow-md" />
            <div>
              <span className="text-xs font-bold text-sky-400 block font-mono">Modern Yarn v4.x</span>
              <span className="text-xs text-foreground-muted font-mono">Zero-Installs Ready</span>
            </div>
            <Link href={`/articles/${YARN_DOCS_CURRICULUM[0].slug}`} className="w-full">
              <Button size="sm" className="w-full gap-2 font-bold bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs">
                <span>ابدأ بالدرس الأول</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Chapters Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-foreground">فصول الدورة والمحتوى العملي</h2>
            <p className="text-xs sm:text-sm text-foreground-muted">
              مسار تدريجي من الصفر حتى احتراف معمارية PnP وتأمين الحزم في كبرى الشركات التقنية
            </p>
          </div>
          <span className="font-mono text-xs text-sky-400 font-bold bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
            6 فصول متكاملة
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {YARN_DOCS_CURRICULUM.map(chapter => (
            <Link
              key={chapter.slug}
              href={`/articles/${chapter.slug}`}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-border/80 bg-card hover:border-sky-500/60 hover:shadow-card hover:-translate-y-1 transition-all duration-300 space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-sky-400 bg-sky-500/10 border border-sky-500/25 px-2.5 py-1 rounded-xl">
                    الفصل {String(chapter.number).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[11px] text-foreground-muted flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{chapter.readTimeMinutes} دقيقة</span>
                  </span>
                </div>

                <h3 className="font-black text-base text-foreground group-hover:text-sky-400 transition-colors line-clamp-2 leading-snug">
                  {chapter.title}
                </h3>

                <p className="text-xs text-foreground-secondary leading-relaxed line-clamp-3">
                  {chapter.summary}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-border/60">
                <div className="flex flex-wrap gap-1.5">
                  {chapter.topics.slice(0, 3).map((topic, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md bg-surface text-[10px] font-mono text-foreground-muted border border-border/60"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-bold text-sky-400 group-hover:underline">قراءة الدرس الكامل</span>
                  <ArrowLeft className="w-4 h-4 text-sky-400 group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tech Summary Footer Callout */}
      <section className="rounded-3xl border border-border/80 bg-surface/60 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-foreground">لماذا يجب على كل مهندس واجهات فهم Yarn Modern؟</h3>
            <p className="text-xs text-foreground-muted">
              حتى لو كان مشروعك الحالي يعتمد npm أو pnpm، مفاهيم Corepack و PnP و Zero-Installs هي ثورة هندسية تم تبنيها في كبرى الشركات لإلغاء مشاكل الـ I/O وضمان نسخ كود بدون أي مفاجآت في الإنتاج.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
