import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Layers3,
  Lightbulb,
  Route,
  Sparkles,
  Target,
} from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { PreProgrammingKnowledgeCheck } from '@/components/programming/PreProgrammingKnowledgeCheck';
import { academyLevels } from '@/data/academy';
import { preProgrammingArticles } from '@/data/static-articles/articles/pre-programming-series';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'ما قبل تعلم البرمجة | خارطة طريق وأساسيات تعليم البرمجة للمبتدئين',
  description:
    'خارطة طريق عربية شاملة قبل تعلم البرمجة: الاستعداد، التفكير الحاسوبي، الخوارزميات، وشبه الكود عبر 4 دروس تفصيلية وتحدٍ عملي واختبار تفاعلي، ممتدة لـ 84 درسًا في الأكاديمية.',
  alternates: { canonical: `${siteUrl}/programming/roadmap/pre-programming` },
  openGraph: {
    title: 'ما قبل تعلم البرمجة | خارطة طريق أساسيات تعليم البرمجة',
    description:
      'ابدأ بتعلم طريقة تحليل المشكلة وبناء خطوات الحل قبل اختيار لغة البرمجة وكتابة أول برنامج.',
    url: `${siteUrl}/programming/roadmap/pre-programming`,
    type: 'website',
  },
};

const milestones = [
  {
    number: '01',
    title: 'تأكد من الاستعداد العملي',
    description: 'رتّب الملفات، استخدم المتصفح، واحفظ عملك. لا تحتاج جهازًا خارقًا أو شهادة حاسبات لتبدأ.',
    outcome: 'الناتج: بيئة جاهزة وقائمة استعداد من 5 خطوات',
    slug: 'before-learning-programming-prerequisites',
    icon: CheckCircle2,
    color: 'text-amber-400 border-amber-500/30 bg-amber-500/5',
  },
  {
    number: '02',
    title: 'حلّل المشكلة قبل الحل',
    description: 'حدّد المطلوب والمدخلات، وقسّم المهمة الكبيرة إلى أجزاء صغيرة واكتشف الأنماط المتكررة.',
    outcome: 'الناتج: تفكيك أي مسألة يومية لخطوات قابلة للاختبار',
    slug: 'computational-thinking-for-programming-beginners',
    icon: Lightbulb,
    color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/5',
  },
  {
    number: '03',
    title: 'حوّل الفكرة إلى خوارزمية',
    description: 'رتّب التسلسل، وحدد القرارات (الشروط) والتكرار، وجرّب الخطوات يدويًا على حالات مختلفة.',
    outcome: 'الناتج: خوارزمية واضحة بمدخلات ومعالجة ومخرجات',
    slug: 'algorithms-for-beginners-before-code',
    icon: Route,
    color: 'text-violet-400 border-violet-500/30 bg-violet-500/5',
  },
  {
    number: '04',
    title: 'اكتب شبه كود وارسم المسارات',
    description: 'استخدم كلمات مرتبة ومخططًا انسيابيًا واضحًا لمراجعة الحل بتتبع يدوي قبل ربطه بأي لغة برمجة.',
    outcome: 'الناتج: شبه كود ومخطط انسيابي جاهزان للتنفيذ بأي لغة',
    slug: 'pseudocode-and-flowcharts-for-beginners',
    icon: Compass,
    color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5',
  },
];

export default function PreProgrammingRoadmapPage() {
  const totalReadMinutes = preProgrammingArticles.reduce(
    (sum, article) => sum + (article.readTimeMinutes || 8),
    0,
  );
  const totalAcademyLessons = academyLevels.reduce(
    (sum, level) => sum + level.articles.length,
    0,
  );

  const roadmapJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'خارطة طريق ما قبل تعلم البرمجة',
    description: 'سلسلة تمهيدية من 4 دروس تأسيسية قبل اختيار أول لغة برمجة.',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: preProgrammingArticles.length,
    itemListElement: preProgrammingArticles.map((article, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: article.title,
      url: `${siteUrl}/articles/${article.slug}`,
    })),
  };

  return (
    <main className="space-y-12 pb-16" dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roadmapJsonLd) }}
      />

      <ArticleBreadcrumb
        items={[
          { label: 'الأكاديمية', href: '/academy' },
          { label: 'ما قبل تعلم البرمجة' },
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-500/25 bg-gradient-to-br from-amber-500/12 via-card to-background p-6 sm:p-10 shadow-card">
        <div
          className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-bold text-amber-300">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>خارطة طريق تأسيسية • 4 دروس تمهيدية + امتداد لـ {totalAcademyLessons} درسًا</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-foreground">
              ما قبل تعلم البرمجة <span className="text-amber-400">| خارطة البداية الصح</span>
            </h1>
            <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-foreground-secondary">
              قبل ما تختار JavaScript أو Python، تعلّم إزاي تفهم المسألة، تحدد بياناتها، وترتّب خطوات الحل بالبلدي ومن غير تعقيد. المسار ده بيبدأ من الصفر التام، وبيجهزك للانتقال بثقة لأول لغة برمجة ولمنهج الأكاديمية الكامل.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-border/80 bg-background/60 p-3.5">
              <p className="text-xs text-foreground-muted">الدروس التمهيدية</p>
              <p className="mt-1 text-lg font-black text-amber-400">4 دروس كاملة</p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-background/60 p-3.5">
              <p className="text-xs text-foreground-muted">وقت القراءة</p>
              <p className="mt-1 text-lg font-black text-foreground">~{totalReadMinutes} دقيقة</p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-background/60 p-3.5">
              <p className="text-xs text-foreground-muted">التطبيق العملي</p>
              <p className="mt-1 text-lg font-black text-cyan-400">تحدٍ + 5 أسئلة</p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-background/60 p-3.5">
              <p className="text-xs text-foreground-muted">المنهج الممتد</p>
              <p className="mt-1 text-lg font-black text-emerald-400">{totalAcademyLessons} درسًا منشورًا</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={`/articles/${preProgrammingArticles[0].slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>ابدأ الدرس الأول</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/academy"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-5 py-3 font-bold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>الأكاديمية الكاملة ({totalAcademyLessons} درسًا)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Connected Visual Milestones Roadmap */}
      <section className="space-y-5" aria-labelledby="roadmap-stages">
        <div className="space-y-1">
          <p className="text-xs font-mono font-bold text-primary">المسار بالترتيب</p>
          <h2 id="roadmap-stages" className="text-2xl sm:text-3xl font-black text-foreground">
            4 محطات أساسية قبل كتابة أول برنامج
          </h2>
          <p className="text-sm sm:text-base text-foreground-secondary">
            انتقل للمحطة التالية لما تقدر تنفّذ ناتج المحطة الحالية بإيدك، مش بمجرد القراءة السريعة.
          </p>
        </div>

        <ol className="grid gap-4 md:grid-cols-2">
          {milestones.map(stage => {
            const Icon = stage.icon;
            return (
              <li
                key={stage.number}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition-colors hover:border-primary/50 ${stage.color}`}
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-current/25 bg-background/70">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5">
                    <span className="text-xs font-mono font-black tracking-wide">
                      المحطة {stage.number}
                    </span>
                    <h3 className="text-lg font-black text-foreground">{stage.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground-secondary">
                      {stage.description}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-current/15 pt-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-foreground-secondary">
                    <Target className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {stage.outcome}
                  </span>
                  <Link
                    href={`/articles/${stage.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-foreground hover:text-primary"
                  >
                    <span>افتح الدرس</span>
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Series Lessons with Covers */}
      <section className="space-y-5" aria-labelledby="series-lessons">
        <div className="space-y-1">
          <p className="text-xs font-mono font-bold text-amber-400">السلسلة التمهيدية</p>
          <h2 id="series-lessons" className="text-2xl sm:text-3xl font-black text-foreground">
            ما قبل تعلم البرمجة: 4 دروس تفصيلية بالعامية المصرية
          </h2>
          <p className="text-sm sm:text-base text-foreground-secondary">
            اقرأ الدروس بالترتيب؛ كل درس يشمل شرحًا عمليًا، تمرينًا تطبيقيًا، أخطاء شائعة، اختبار معرفة، ومصادر موثقة.
          </p>
        </div>

        <ol className="grid gap-5 md:grid-cols-2">
          {preProgrammingArticles.map((article, index) => (
            <li key={article.slug} className="flex">
              <Link
                href={`/articles/${article.slug}`}
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-amber-500/50 hover:shadow-card"
              >
                {article.coverImage && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border/70 bg-background">
                    <img
                      src={article.coverImage}
                      alt={article.coverAlt || article.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 top-3 rounded-lg border border-amber-500/40 bg-background/85 px-2.5 py-1 font-mono text-xs font-black text-amber-400 backdrop-blur-sm">
                      الدرس 0{index + 1}
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="text-lg font-black leading-snug text-foreground transition-colors group-hover:text-amber-400">
                    {article.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground-secondary">
                    {article.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-2 text-xs text-foreground-muted">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      قراءة {article.readTimeMinutes} دقائق
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-primary">
                      <span>ابدأ القراءة</span>
                      <ArrowLeft
                        className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Capstone Challenge */}
      <section
        className="space-y-4 rounded-3xl border border-cyan-500/25 bg-cyan-500/5 p-6 sm:p-8"
        aria-labelledby="capstone-title"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>تطبيق عملي يجمع الدروس الأربعة</span>
        </div>
        <h2 id="capstone-title" className="text-2xl font-black text-foreground">
          التحدي الختامي: احسب تكلفة طلب توصيل
        </h2>
        <p className="leading-relaxed text-foreground-secondary">
          صمّم حلًا يستقبل قيمة الطلب والمسافة، ويضيف رسوم توصيل ثابتة قدرها 15 جنيهًا، ثم يطبق خصمًا قدره 10% إذا بلغت قيمة الطلب 500 جنيه أو أكثر. اكتب المطلوب والمدخلات والناتج، وقسّم الحل، ثم رتّبه كشبه كود أو مخطط قبل كتابة أي لغة.
        </p>
        <details className="rounded-2xl border border-border bg-card p-4">
          <summary className="cursor-pointer font-bold text-foreground">
            افتح معايير مراجعة الحل والمثال المحلول
          </summary>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed text-foreground-secondary">
            <li>هل حددت قيمة الطلب والمسافة والرسوم كمدخلات، والمبلغ النهائي كناتج؟</li>
            <li>هل جعلت شرط الخصم «أكبر من أو يساوي 500» واختبرت 499 و500 و600؟</li>
            <li>هل تحققت من أن المسافة والقيمة ليستا سالبتين؟</li>
            <li>هل حسبت الخصم ورسوم التوصيل مرة واحدة وبترتيب واضح؟</li>
            <li>هل تستطيع شرح كل خطوة لشخص آخر من غير الإشارة إلى كود أو أداة؟</li>
          </ul>
          <p className="mt-3 rounded-xl border border-border/80 bg-background/60 p-3 text-sm leading-relaxed text-foreground-secondary">
            <strong className="text-foreground">مثال مراجعة:</strong> طلب بقيمة 500 جنيه ومسافة 3 كم، إذا كانت تكلفة الكيلومتر 4 جنيهات، يصبح الإجمالي بعد الخصم: 450 + 15 + 12 = <strong className="text-cyan-300">477 جنيهًا</strong>. ثبّت قاعدة رسوم التوصيل في صياغة المسألة قبل اعتبار الإجابة نهائية.
          </p>
        </details>
      </section>

      {/* Interactive Self Assessment */}
      <PreProgrammingKnowledgeCheck />

      {/* Full 8-Level Academy Continuation Roadmap */}
      <section className="space-y-6 rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/8 via-card to-background p-6 sm:p-8" aria-labelledby="full-academy-roadmap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-mono font-bold text-primary">الخطوة التالية بعد التمهيد</p>
            <h2 id="full-academy-roadmap" className="text-2xl sm:text-3xl font-black text-foreground">
              أكمل رحلتك في الأكاديمية الكاملة ({totalAcademyLessons} درسًا في 8 مستويات)
            </h2>
            <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-foreground-secondary">
              بعد ما تخلص الـ 4 دروس التمهيدية، ده المسار الكامل اللي بياخدك من فهم العالم الرقمي وعلوم الكمبيوتر والإنترنت وأدوات المطور والذكاء الاصطناعي لحد ما تختار تخصصك وأول لغة برمجة.
            </p>
          </div>
          <Link
            href="/academy"
            className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <span>عرض صفحة الأكاديمية</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {academyLevels.map(level => (
            <li key={level.id} className="flex">
              <Link
                href={`/academy/levels/${level.slug}`}
                className="group flex w-full flex-col gap-2.5 rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:border-primary/50 hover:bg-surface-hover"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-black text-primary">
                    <Layers3 className="h-3 w-3" aria-hidden="true" />
                    {level.eyebrow}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-400">
                    {level.articles.length} دروس
                  </span>
                </div>
                <h3 className="text-sm font-black leading-snug text-foreground transition-colors group-hover:text-primary">
                  {level.title}
                </h3>
                <p className="line-clamp-2 text-xs leading-relaxed text-foreground-secondary">
                  {level.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-bold text-primary">
                  <span>استكشف المستوى</span>
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Decision Helper CTA */}
      <section className="rounded-3xl border border-border bg-surface/70 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-black text-foreground">إمتى أبدأ أول لغة برمجة؟</h2>
        <p className="leading-relaxed text-foreground-secondary">
          لما تقدر تقسّم مسألة بسيطة، تكتب مدخلاتها ومخرجاتها، وتشرح قرارًا أو تكرارًا بخطوات مفهومة، ابدأ لغة واحدة وطبّق. مش مطلوب إتقان كل الخوارزميات قبل أول درس؛ الأساس هنا يمنع التشتت ويخليك فاهم كل سطر كود بتكتبه.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/articles/choose-your-first-programming-language"
            className="text-sm font-bold text-primary hover:underline"
          >
            كيف تختار أول لغة برمجة مناسبة؟
          </Link>
          <span className="text-foreground-muted" aria-hidden="true">•</span>
          <Link
            href="/articles/learn-programming-from-scratch"
            className="text-sm font-bold text-primary hover:underline"
          >
            دليل تعلم البرمجة من الصفر
          </Link>
          <span className="text-foreground-muted" aria-hidden="true">•</span>
          <Link
            href="/articles/html-tutorial-for-beginners"
            className="text-sm font-bold text-primary hover:underline"
          >
            ابدأ بتعلم HTML للويب
          </Link>
        </div>
      </section>
    </main>
  );
}
