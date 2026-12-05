import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BookOpen, CheckCircle2, Compass, GraduationCap, Layers3, Route } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { academyLevels } from '@/data/academy';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'أكاديمية خمسة برمجة | طريقك لفهم البرمجة من الصفر',
  description:
    'منهج عربي متدرج يبدأ بفهم العالم الرقمي، ثم علوم الكمبيوتر والتفكير كمبرمج وأدوات المطور، وصولًا إلى استكشاف التخصصات التقنية.',
  alternates: { canonical: `${siteUrl}/academy` },
  openGraph: {
    title: 'أكاديمية خمسة برمجة | طريقك لفهم البرمجة من الصفر',
    description:
      'رحلة تعلم عربية منظمة من أساسيات التقنية إلى التفكير البرمجي واختيار المسار التقني المناسب.',
    url: `${siteUrl}/academy`,
    type: 'website',
  },
};

const learningPrinciples = [
  {
    icon: Route,
    title: 'تدرّج واضح',
    description: 'كل مستوى يبني على مفاهيم المستوى السابق ويشرح لماذا نحتاج الخطوة التالية.',
  },
  {
    icon: BookOpen,
    title: 'تعلّم بالممارسة',
    description: 'المحتوى مصمم ليجمع الفكرة مع مثال أو تمرين يساعدك على اختبار فهمك.',
  },
  {
    icon: CheckCircle2,
    title: 'محتوى يراجَع',
    description: 'تُجهز الدروس على دفعات، وتظل مسودات حتى مراجعة الدقة والمراجع والروابط.',
  },
];

export default function AcademyPage() {
  return (
    <div className="space-y-12 pb-12" dir="rtl">
      <ArticleBreadcrumb items={[{ label: 'الأكاديمية' }]} />

      <section className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/15 via-card to-amber-500/10 p-6 shadow-card sm:p-10">
        <div className="pointer-events-none absolute -left-12 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
        <div className="relative max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>أكاديمية خمسة برمجة بالبلدي</span>
          </div>
          <h1 className="text-3xl font-black leading-tight text-foreground sm:text-4xl lg:text-5xl">
            ابدأ بفهم التقنية، ثم تعلّم <span className="text-primary">كيف تبنيها</span>
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-foreground-secondary sm:text-lg">
            مسار عربي مرتب للمبتدئ تمامًا: من استخدام الكمبيوتر وفهم العالم الرقمي، إلى أساسيات علوم الكمبيوتر والتفكير كمبرمج وأدوات المطور، ثم استكشاف مجالات التقنية. لا تحتاج خبرة سابقة؛ تحتاج فضولًا وخطوات صغيرة متتابعة.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={`/academy/levels/${academyLevels[0].slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <span>استكشف نقطة البداية</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/programming/roadmap/pre-programming"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-3 font-bold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>ما قبل تعلم البرمجة</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3" aria-label="طريقة التعلم في الأكاديمية">
        {learningPrinciples.map(({ icon: Icon, title, description }) => (
          <article key={title} className="rounded-2xl border border-border bg-card p-5">
            <Icon className="mb-3 h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="mb-1 font-black text-foreground">{title}</h2>
            <p className="text-sm leading-relaxed text-foreground-secondary">{description}</p>
          </article>
        ))}
      </section>

      <section className="space-y-5" aria-labelledby="academy-levels">
        <div className="space-y-2">
          <p className="text-xs font-mono font-bold text-primary">خريطة التعلّم</p>
          <h2 id="academy-levels" className="text-2xl font-black text-foreground sm:text-3xl">ثمانية مستويات من الصفر إلى اختيار المسار</h2>
          <p className="max-w-3xl text-sm leading-relaxed text-foreground-secondary sm:text-base">
            اقرأ المستويات بالترتيب أو افتح أي مستوى للبدء مباشرة. يضم المنهج 84 درسًا تفصيليًا منشورًا بالكامل عبر 8 مستويات، بالعامية المصرية مع أمثلة وتمارين واختبارات ومراجع موثقة.
          </p>
        </div>
        <ol className="grid gap-4 md:grid-cols-2">
          {academyLevels.map(level => (
            <li key={level.id}>
              <Link
                href={`/academy/levels/${level.slug}`}
                className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-2.5 py-1 font-mono text-xs font-black text-primary">
                    <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
                    {level.eyebrow}
                  </span>
                  <span className="text-xs text-foreground-muted">{level.articles.length} موضوعًا</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-black text-foreground transition-colors group-hover:text-primary">{level.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground-secondary">{level.description}</p>
                </div>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary">
                  تعرّف على المستوى
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-3xl border border-amber-500/25 bg-amber-500/5 p-6 sm:p-8" aria-labelledby="academy-status">
        <h2 id="academy-status" className="mb-2 flex items-center gap-2 text-xl font-black text-foreground">
          <BookOpen className="h-5 w-5 text-amber-400" aria-hidden="true" />
          أين وصلت الدروس؟
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-foreground-secondary sm:text-base">
          اكتملت جميع المستويات الثمانية ونُشرت الـ 84 درسًا بالكامل، بالإضافة إلى المسار التمهيدي «ما قبل تعلم البرمجة» بـ 4 دروس وتحدٍ عملي وتقييم ذاتي تفاعلي. ابدأ من أول درس وتقدّم بالترتيب.
        </p>
        <Link href={`/articles/${academyLevels[0].articles[0].slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
          ابدأ بأول درس في الأكاديمية <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
