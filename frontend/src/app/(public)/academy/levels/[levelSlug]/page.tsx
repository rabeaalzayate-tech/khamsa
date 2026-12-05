import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, CircleDashed, Compass, ListChecks } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { academyLevels, getAcademyLevel } from '@/data/academy';
import { getSiteUrl } from '@/lib/seo/site-url';

type LevelPageProps = { params: Promise<{ levelSlug: string }> };

export function generateStaticParams() {
  return academyLevels.map(level => ({ levelSlug: level.slug }));
}

export async function generateMetadata({ params }: LevelPageProps): Promise<Metadata> {
  const { levelSlug } = await params;
  const level = getAcademyLevel(levelSlug);
  if (!level) return { title: 'المستوى غير موجود' };

  const hasPublishedArticles = level.articles.some(article => article.status === 'published');

  return {
    title: `${level.title} | أكاديمية خمسة برمجة`,
    description: level.description,
    alternates: { canonical: `${getSiteUrl()}/academy/levels/${level.slug}` },
    robots: { index: hasPublishedArticles, follow: true },
  };
}

export default async function AcademyLevelPage({ params }: LevelPageProps) {
  const { levelSlug } = await params;
  const levelIndex = academyLevels.findIndex(level => level.slug === levelSlug);
  if (levelIndex === -1) notFound();

  const level = academyLevels[levelIndex];
  const previousLevel = academyLevels[levelIndex - 1];
  const nextLevel = academyLevels[levelIndex + 1];
  const getStatusLabel = (status: string) => {
    if (status === 'published') return 'منشور';
    if (status === 'draft') return 'مسودة';
    return 'مخطط';
  };

  return (
    <div className="space-y-10 pb-12" dir="rtl">
      <ArticleBreadcrumb
        items={[
          { label: 'الأكاديمية', href: '/academy' },
          { label: level.title },
        ]}
      />

      <section className="rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card to-background p-6 sm:p-9">
        <div className="max-w-4xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3 py-1 font-mono text-xs font-black text-primary">
            <Compass className="h-4 w-4" aria-hidden="true" />
            {level.eyebrow}
          </span>
          <h1 className="text-3xl font-black leading-tight text-foreground sm:text-4xl">{level.title}</h1>
          <p className="text-base leading-relaxed text-foreground-secondary sm:text-lg">{level.description}</p>
          <p className="inline-flex items-center gap-2 rounded-xl border border-amber-500/25 bg-amber-500/5 px-3 py-2 text-sm font-bold text-amber-300">
            <CircleDashed className="h-4 w-4" aria-hidden="true" />
            {level.articles.length} موضوعًا في المنهج • الدروس المنشورة: {level.articles.filter(article => article.status === 'published').length}
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-xl font-black text-foreground">
            <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
            بنهاية المستوى ستتمكن من
          </h2>
          <ul className="space-y-3">
            {level.outcomes.map(outcome => (
              <li key={outcome} className="flex items-start gap-3 text-sm leading-relaxed text-foreground-secondary">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {outcome}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-xl font-black text-foreground">
              <ListChecks className="h-5 w-5 text-primary" aria-hidden="true" />
              موضوعات المستوى
            </h2>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              {level.articles.every(article => article.status === 'published')
                ? 'جميع دروس هذا المستوى منشورة وجاهزة للقراءة بالترتيب مع التمارين واختبارات المعرفة.'
                : 'افتح الدروس المنشورة للقراءة. بقية العناوين توضّح ترتيب المنهج الجاري إعداده.'}
            </p>
          </div>
          <ol className="space-y-2">
            {level.articles.map(article => (
              <li key={article.slug} className="flex items-start gap-3 rounded-xl border border-border/70 bg-background/50 p-3">
                <span className="min-w-8 pt-0.5 font-mono text-xs font-black text-primary">{String(article.articleNumber).padStart(2, '0')}</span>
                {article.status === 'published' ? (
                  <Link href={`/articles/${article.slug}`} className="flex-1 text-sm font-bold leading-relaxed text-primary hover:underline">{article.title}</Link>
                ) : (
                  <span className="flex-1 text-sm font-bold leading-relaxed text-foreground">{article.title}</span>
                )}
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface px-2 py-1 text-[10px] font-bold text-foreground-muted">
                  {article.status === 'published' ? <BookOpen className="h-3 w-3" aria-hidden="true" /> : article.status === 'draft' ? <CircleDashed className="h-3 w-3" aria-hidden="true" /> : <CircleDashed className="h-3 w-3" aria-hidden="true" />}
                  {getStatusLabel(article.status)}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <nav aria-label="التنقل بين مستويات الأكاديمية" className="grid gap-3 sm:grid-cols-2">
        {previousLevel ? (
          <Link href={`/academy/levels/${previousLevel.slug}`} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
            <ArrowRight className="h-5 w-5 text-primary" aria-hidden="true" />
            <span><span className="block text-xs text-foreground-muted">المستوى السابق</span><span className="font-bold text-foreground">{previousLevel.title}</span></span>
          </Link>
        ) : <span />}
        {nextLevel ? (
          <Link href={`/academy/levels/${nextLevel.slug}`} className="flex items-center justify-end gap-3 rounded-2xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/40">
            <span><span className="block text-xs text-foreground-muted">المستوى التالي</span><span className="font-bold text-foreground">{nextLevel.title}</span></span>
            <ArrowLeft className="h-5 w-5 text-primary" aria-hidden="true" />
          </Link>
        ) : <span />}
      </nav>

      {level.id === 'digital-awareness' && (
        <aside className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-5">
          <h2 className="mb-2 font-black text-foreground">محتوى جاهز للبدء الآن</h2>
          <p className="mb-3 text-sm leading-relaxed text-foreground-secondary">
            اقرأ دروس المستوى أعلاه بالترتيب. وللتدرّب على تحليل المسألة والخوارزميات وشبه الكود، يمكنك أيضًا متابعة سلسلة «ما قبل تعلم البرمجة» المنشورة، وهي مسار مستقل.
          </p>
          <Link href="/programming/roadmap/pre-programming" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
            افتح السلسلة المنشورة <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
      )}
    </div>
  );
}
