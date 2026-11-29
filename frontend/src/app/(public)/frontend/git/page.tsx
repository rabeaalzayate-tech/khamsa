import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, Clock, ArrowLeft, Layers, CheckCircle2, ArrowRight, Code2, Sparkles, GitBranch, GitMerge, GitPullRequest, ShieldCheck, Terminal, AlertCircle } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { GIT_DOCS_CURRICULUM } from '@/data/git-docs-curriculum';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'توثيق Git و GitHub الكامل بالعامية المصرية (6 دروس شاملة) | خمسة برمجة',
  description:
    'مرجع وتوثيق Git و GitHub الشامل لمهندسي البرمجيات بالعامية المصرية: 6 دروس مفصلة تغطي تشريح مجلد .git الداخلي، هندسة الفروع ودمج 3-Way Merge، احتراف git rebase -i ومنقذ الأخطاء reflog، التراجع عن الأخطاء بـ reset و revert و restore، إدارة الـ Pull Requests في GitHub، وأتمتة الجودة بـ Git Hooks و Husky ومحقق الأخطاء git bisect.',
  alternates: {
    canonical: `${siteUrl}/frontend/git`,
  },
  openGraph: {
    title: 'توثيق Git و GitHub الكامل بالبلدي | خمسة برمجة',
    description: 'دليل هندسي شامل لاحتراف نظام إدارة الإصدارات Git ومنصة GitHub لسوق العمل بالعامية المصرية.',
    url: `${siteUrl}/frontend/git`,
    type: 'website',
  },
};

function GitLogoSvg({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" className={className} aria-hidden="true">
      <path
        d="M250.3 118.8L137.2 5.7c-7.6-7.6-19.9-7.6-27.5 0L87.8 27.6l34.8 34.8c8.1-2.7 17.5-.9 24 5.6 6.5 6.5 8.3 15.9 5.6 24l33.6 33.6c8.1-2.7 17.5-.9 24 5.6 9.3 9.3 9.3 24.3 0 33.6s-24.3 9.3-33.6 0c-6.8-6.8-8.5-16.7-5.2-25.1l-31.3-31.3v59.7c2.6 1.3 5 3.2 6.8 5.1 9.3 9.3 9.3 24.3 0 33.6s-24.3 9.3-33.6 0-9.3-24.3 0-33.6c2.4-2.4 5.3-4.1 8.5-5.2V104c-3.2-1.1-6.1-2.8-8.5-5.2-6.9-6.9-8.5-17.1-5-25.7L74.8 39.8 5.7 108.9c-7.6 7.6-7.6 19.9 0 27.5l113.1 113.1c7.6 7.6 19.9 7.6 27.5 0l104-103.2c7.6-7.6 7.6-19.9 0-27.5z"
        fill="#F05032"
      />
    </svg>
  );
}

export default function GitDocsHubPage() {
  const totalMinutes = GIT_DOCS_CURRICULUM.reduce((acc, ch) => acc + ch.readTimeMinutes, 0);

  return (
    <div className="space-y-12" dir="rtl">
      <ArticleBreadcrumb
        items={[
          { label: 'قسم الفرونت إند', href: '/frontend' },
          { label: 'توثيق Git و GitHub للمحترفين' },
        ]}
      />

      {/* Docs Header Banner */}
      <section className="rounded-3xl border border-orange-500/30 bg-gradient-to-br from-card via-card to-orange-950/20 p-6 sm:p-10 shadow-card space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/25 text-xs font-bold">
              <GitLogoSvg className="w-4 h-4" />
              <span>التوثيق المعتمد — Distributed Version Control &amp; GitHub Engineering</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-tight">
              توثيق Git و GitHub الكامل بالبلدي: من كائنات SHA حتى احتراف Rebase وسير عمل الفرق
            </h1>

            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed font-medium">
              المرجع الهندسي الشامل لفهم ما يحدث خلف الكواليس في محرك Git: تشريح كائنات قاعدة البيانات ومجلد .git، خوارزميات الدمج وفض النزاعات المستعصية (Merge Conflicts)، أسرار git rebase -i وسجل الإنقاذ git reflog، مثلث التراجع الآمن عن الأخطاء (reset, revert, restore)، إدارة الـ Pull Requests في GitHub، وأتمتة الجودة الصارمة بـ Git Hooks و Husky ومحقق الأخطاء git bisect.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs font-bold text-orange-400 border-orange-500/30">
                <BookOpen className="w-3.5 h-3.5" />
                <span>6 فصول معمارية</span>
              </Badge>
              <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs font-bold text-foreground-muted">
                <Clock className="w-3.5 h-3.5" />
                <span>~{totalMinutes} دقيقة قراءة وتطبيق عملي</span>
              </Badge>
              <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs font-bold text-emerald-400 border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>شامل Reflog و Rebase و Git Hooks</span>
              </Badge>
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-center justify-center p-6 rounded-3xl bg-surface/80 border border-border/80 backdrop-blur text-center space-y-3 min-w-[200px]">
            <GitLogoSvg className="w-16 h-16 drop-shadow-md" />
            <div>
              <span className="text-xs font-bold text-orange-400 block font-mono">Git 2.45+ Engine</span>
              <span className="text-xs text-foreground-muted font-mono">Professional Workflows</span>
            </div>
            <Link href={`/articles/${GIT_DOCS_CURRICULUM[0].slug}`} className="w-full">
              <Button size="sm" className="w-full gap-2 font-bold bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs">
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
            <h2 className="text-2xl font-black text-foreground">فصول الدورة والمسار المنهجي</h2>
            <p className="text-xs sm:text-sm text-foreground-muted">
              مسار تصاعدي ينقلك من كتابة الأوامر بالحفظ إلى فهم معمارية Git الداخلية والتعامل مع أعقد سيناريوهات فرق العمل
            </p>
          </div>
          <span className="font-mono text-xs text-orange-400 font-bold bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
            6 فصول متكاملة
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GIT_DOCS_CURRICULUM.map(chapter => (
            <Link
              key={chapter.slug}
              href={`/articles/${chapter.slug}`}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-border/80 bg-card hover:border-orange-500/60 hover:shadow-card hover:-translate-y-1 transition-all duration-300 space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-orange-400 bg-orange-500/10 border border-orange-500/25 px-2.5 py-1 rounded-xl">
                    الفصل {String(chapter.number).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[11px] text-foreground-muted flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{chapter.readTimeMinutes} دقيقة</span>
                  </span>
                </div>

                <h3 className="font-black text-base text-foreground group-hover:text-orange-400 transition-colors line-clamp-2 leading-snug">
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
                  <span className="text-xs font-bold text-orange-400 group-hover:underline">قراءة الدرس الكامل</span>
                  <ArrowLeft className="w-4 h-4 text-orange-400 group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tech Summary Footer Callout */}
      <section className="rounded-3xl border border-border/80 bg-surface/60 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold">
            <GitMerge className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-foreground">لماذا يعتبر Git المهارة رقم 1 التي يختبرك بها كبار المهندسين؟</h3>
            <p className="text-xs text-foreground-muted">
              كتابة الكود وحدها لا تصنع مهندساً؛ قدرتك على حماية تاريخ المشروع، حل النزاعات المعقدة بدون خسارة كود زملائك، كتابة Pull Requests نظيفة، وإنقاذ الكود الضائع بـ reflog هي العلامة الحقيقية للمهندس المحترف القادر على العمل في فرق الإنتاج.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
