import Link from 'next/link';
import type { Metadata } from 'next';
import { FRONTEND_PRACTICE_SERIES } from '@/data/frontend-practice-series';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { getSiteUrl } from '@/lib/seo/site-url';

export const metadata: Metadata = {
  title: 'السلاسل التطبيقية لتعلم الفرونت إند',
  description: 'ثلاث عشرة سلسلة عملية في TypeScript وإمكانية الوصول والتصميم المتجاوب والاختبارات والنشر مع مشاريع وتمارين.',
  alternates: { canonical: getSiteUrl() + '/frontend/practice' },
};

export default function FrontendPracticePage() {
  return (
    <div className="space-y-8" dir="rtl">
      <ArticleBreadcrumb items={[
        { label: 'خارطة الفرونت إند', href: '/frontend/roadmap' },
        { label: 'السلاسل التطبيقية' },
      ]} />
      <header className="rounded-3xl border border-border bg-card p-5 sm:p-8">
        <p className="text-sm font-bold text-primary">خمسة برمجة بالبلدي</p>
        <h1 className="mt-2 text-3xl font-black text-foreground sm:text-4xl">السلاسل التطبيقية للفرونت إند</h1>
        <p className="mt-3 max-w-3xl text-foreground-secondary">ابدأ من المرحلة المناسبة لمعرفتك. كل سلسلة فيها درسان عمليان ومشروع بمعايير واضحة للمراجعة.</p>
        <Link href="/frontend/roadmap" className="mt-4 inline-flex font-bold text-primary hover:underline">العودة لخارطة الطريق ←</Link>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        {FRONTEND_PRACTICE_SERIES.map((series, index) => (
          <section key={series.id} id={series.id} className="scroll-mt-24 rounded-2xl border border-border bg-card p-5">
            <p className="text-xs font-bold text-primary">السلسلة {index + 1} · {series.stage}</p>
            <h2 className="mt-2 text-xl font-black text-foreground">{series.title}</h2>
            <p className="mt-2 text-sm text-foreground-secondary">المتطلبات: {series.prerequisites}</p>
            <ol className="mt-4 space-y-2">
              {series.lessons.map((lesson, i) => (
                <li key={lesson.slug}>
                  <Link href={'/articles/' + lesson.slug} className="font-bold text-primary hover:underline">
                    {i + 1}. {lesson.title}
                  </Link>
                </li>
              ))}
            </ol>
            <div className="mt-4 rounded-xl bg-surface p-3">
              <h3 className="font-bold text-foreground">المشروع · {series.project}</h3>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-foreground-secondary">
                {series.requirements.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
