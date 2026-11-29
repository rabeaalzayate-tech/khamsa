import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, Clock, ArrowLeft, Layers, CheckCircle2, ArrowRight, Code2, Sparkles, Terminal, Play, Cpu, ShieldCheck, Rocket, Zap, Workflow } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { GITHUB_DOCS_CURRICULUM } from '@/data/github-docs-curriculum';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'توثيق GitHub الكامل بالعامية المصرية (6 دروس شاملة) | خمسة برمجة',
  description:
    'مرجع وتوثيق GitHub الشامل لمهندسي البرمجيات بالعامية المصرية: 6 دروس مفصلة تغطي مفاتيح SSH و PATs وأداة gh CLI، إدارة المشاريع بـ Projects v2 ونماذج YAML، أتمتة الـ CI/CD الشاملة بـ GitHub Actions، الاستضافة بـ GitHub Pages وربط الدومين، ترسانة الأمان بـ Dependabot و Secret Scanning و CodeQL، والبيئات السحابية بـ Codespaces.',
  alternates: {
    canonical: `${siteUrl}/frontend/github`,
  },
  openGraph: {
    title: 'توثيق GitHub الكامل بالبلدي | خمسة برمجة',
    description: 'دليل شامل لاحتراف منصة GitHub السحابية وأتمتة الـ CI/CD بـ Actions بالعامية المصرية.',
    url: `${siteUrl}/frontend/github`,
    type: 'website',
  },
};

function GitHubOctocatSvg({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export default function GitHubDocsHubPage() {
  const totalMinutes = GITHUB_DOCS_CURRICULUM.reduce((acc, ch) => acc + ch.readTimeMinutes, 0);

  return (
    <div className="space-y-12" dir="rtl">
      <ArticleBreadcrumb
        items={[
          { label: 'قسم الفرونت إند', href: '/frontend' },
          { label: 'توثيق GitHub السحابي و DevOps' },
        ]}
      />

      {/* Docs Header Banner */}
      <section className="rounded-3xl border border-purple-500/30 bg-gradient-to-br from-card via-card to-purple-950/25 p-6 sm:p-10 shadow-card space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/25 text-xs font-bold">
              <GitHubOctocatSvg className="w-4 h-4" />
              <span>التوثيق المعتمد — GitHub Platform, CI/CD Actions &amp; Security Engineering</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-tight">
              توثيق GitHub الكامل بالبلدي: من الـ SSH وحتى أتمتة الـ CI/CD وترسانة الأمان
            </h1>

            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed font-medium">
              دليلك المعماري الشامل لاحتراف منصة GitHub السحابية: تأمين الحسابات بمفاتيح SSH و PATs وإدارة كل شيء من التيرمينال بـ GitHub CLI (gh)، تنظيم المشاريع بـ Projects v2 ونماذج الـ Issues بـ YAML، أتمتة الـ CI/CD الشاملة بـ GitHub Actions، الاستضافة السحابية بـ GitHub Pages وربط النطاقات، ترسانة الأمان بـ Dependabot و Secret Scanning و CodeQL، وبيئات التطوير السحابية بـ Codespaces.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs font-bold text-purple-400 border-purple-500/30">
                <BookOpen className="w-3.5 h-3.5" />
                <span>6 فصول شاملة</span>
              </Badge>
              <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs font-bold text-foreground-muted">
                <Clock className="w-3.5 h-3.5" />
                <span>~{totalMinutes} دقيقة قراءة وتطبيق عملي</span>
              </Badge>
              <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs font-bold text-emerald-400 border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>شامل Actions &amp; Pages &amp; Dependabot</span>
              </Badge>
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-center justify-center p-6 rounded-3xl bg-surface/80 border border-border/80 backdrop-blur text-center space-y-3 min-w-[200px]">
            <GitHubOctocatSvg className="w-16 h-16 text-foreground drop-shadow-md" />
            <div>
              <span className="text-xs font-bold text-purple-400 block font-mono">GitHub Enterprise</span>
              <span className="text-xs text-foreground-muted font-mono">CI/CD &amp; DevOps Ready</span>
            </div>
            <Link href={`/articles/${GITHUB_DOCS_CURRICULUM[0].slug}`} className="w-full">
              <Button size="sm" className="w-full gap-2 font-bold bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs">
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
            <h2 className="text-2xl font-black text-foreground">فصول الدورة والمنهج المتقدم</h2>
            <p className="text-xs sm:text-sm text-foreground-muted">
              مسار متكامل ينقلك من مجرد رفع الكود إلى بناء بنية تحتية سحابية مؤتمتة ومحمية بالكامل
            </p>
          </div>
          <span className="font-mono text-xs text-purple-400 font-bold bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
            6 فصول تخصصية
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GITHUB_DOCS_CURRICULUM.map(chapter => (
            <Link
              key={chapter.slug}
              href={`/articles/${chapter.slug}`}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-border/80 bg-card hover:border-purple-500/60 hover:shadow-card hover:-translate-y-1 transition-all duration-300 space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-purple-400 bg-purple-500/10 border border-purple-500/25 px-2.5 py-1 rounded-xl">
                    الفصل {String(chapter.number).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[11px] text-foreground-muted flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{chapter.readTimeMinutes} دقيقة</span>
                  </span>
                </div>

                <h3 className="font-black text-base text-foreground group-hover:text-purple-400 transition-colors line-clamp-2 leading-snug">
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
                  <span className="text-xs font-bold text-purple-400 group-hover:underline">قراءة الدرس الكامل</span>
                  <ArrowLeft className="w-4 h-4 text-purple-400 group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tech Summary Footer Callout */}
      <section className="rounded-3xl border border-border/80 bg-surface/60 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">
            <Workflow className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-foreground">لماذا يعتبر GitHub مهارة DevOps إلزامية لكل مبرمج؟</h3>
            <p className="text-xs text-foreground-muted">
              في الشركات الحديثة، لا ينتهي عملك عند تسليم كود الـ React؛ بل يُطلب منك ضبط مسار CI/CD يختبر الكود آلياً، حماية المستودع من الثغرات وسرقة الأسرار بـ Dependabot و Secret Scanning، وأتمتة النشر السحابي بمجرد الدمج.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
