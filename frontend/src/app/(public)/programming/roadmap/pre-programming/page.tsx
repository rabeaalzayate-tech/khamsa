import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BookOpen, CheckCircle2, Compass, Lightbulb, Route } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { PreProgrammingKnowledgeCheck } from '@/components/programming/PreProgrammingKnowledgeCheck';
import { preProgrammingArticles } from '@/data/static-articles/articles/pre-programming-series';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'ما قبل تعلم البرمجة | أساسيات تعليم البرمجة للمبتدئين',
  description:
    'خريطة عربية تمهيدية قبل تعلم البرمجة: الاستعداد، التفكير الحاسوبي، الخوارزميات، وشبه الكود، عبر سلسلة دروس عملية للمبتدئين.',
  alternates: { canonical: `${siteUrl}/programming/roadmap/pre-programming` },
  openGraph: {
    title: 'ما قبل تعلم البرمجة | أساسيات تعليم البرمجة',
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
    description: 'رتّب الملفات، استخدم المتصفح، واحفظ عملك. لا تحتاج جهازًا خارقًا أو خبرة سابقة.',
    icon: CheckCircle2,
    color: 'text-amber-400 border-amber-500/30 bg-amber-500/5',
  },
  {
    number: '02',
    title: 'حلل المشكلة قبل الحل',
    description: 'حدّد المطلوب والمدخلات، وقسّم المهمة الكبيرة إلى أجزاء صغيرة قابلة للفحص.',
    icon: Lightbulb,
    color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/5',
  },
  {
    number: '03',
    title: 'حوّل الفكرة إلى خوارزمية',
    description: 'رتّب التسلسل، وحدد القرارات والتكرار، وجرّب الخطوات يدويًا على أمثلة.',
    icon: Route,
    color: 'text-violet-400 border-violet-500/30 bg-violet-500/5',
  },
  {
    number: '04',
    title: 'اكتب شبه كود وارسم المسارات',
    description: 'استخدم كلمات بسيطة ومخططًا واضحًا لمراجعة الحل قبل ربطه بقواعد لغة برمجة.',
    icon: Compass,
    color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5',
  },
];

export default function PreProgrammingRoadmapPage() {
  return (
    <main className="space-y-10 pb-16" dir="rtl">
      <ArticleBreadcrumb
        items={[
          { label: 'قسم الفرونت إند', href: '/frontend' },
          { label: 'ما قبل تعلم البرمجة' },
        ]}
      />

      <section className="relative overflow-hidden rounded-3xl border border-amber-500/25 bg-gradient-to-br from-amber-500/10 via-card to-background p-6 sm:p-10 shadow-card">
        <div className="relative z-10 max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
            <Compass className="h-4 w-4" />
            <span>خريطة تمهيدية • 4 دروس مترابطة</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-foreground">
            ما قبل تعلم البرمجة <span className="text-amber-400">| أساسيات تعليم البرمجة</span>
          </h1>
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-foreground-secondary">
            قبل ما تختار JavaScript أو Python، تعلّم إزاي تفهم المسألة، تحدد بياناتها، وترتب خطوات الحل. المسار ده يبدأ من غير خبرة أو كتابة كود، وينتهي بخطة واضحة للانتقال إلى أول لغة برمجة.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={`/articles/${preProgrammingArticles[0].slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <BookOpen className="h-4 w-4" />
              <span>ابدأ الدرس الأول</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link
              href="/articles/learn-programming-from-scratch"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 font-bold text-foreground transition-colors hover:border-primary/50 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <span>دليل تعلم البرمجة من الصفر</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-5" aria-labelledby="roadmap-stages">
        <div className="space-y-1">
          <p className="text-xs font-mono font-bold text-primary">المسار بالترتيب</p>
          <h2 id="roadmap-stages" className="text-2xl font-black text-foreground">محطاتك قبل أول برنامج</h2>
          <p className="text-sm text-foreground-secondary">انتقل للمرحلة التالية عندما تستطيع تنفيذ ناتج المرحلة الحالية، مش بمجرد إنهاء المشاهدة.</p>
        </div>
        <ol className="grid gap-4 md:grid-cols-2">
          {milestones.map((stage) => {
            const Icon = stage.icon;
            return (
              <li key={stage.number} className={`rounded-2xl border p-5 ${stage.color}`}>
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-current/20 bg-background/50">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-black">المحطة {stage.number}</span>
                    <h3 className="text-lg font-black text-foreground">{stage.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground-secondary">{stage.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="space-y-5" aria-labelledby="series-lessons">
        <div className="space-y-1">
          <p className="text-xs font-mono font-bold text-amber-400">السلسلة التعليمية</p>
          <h2 id="series-lessons" className="text-2xl font-black text-foreground">ما قبل تعلم البرمجة: 4 دروس تأسيسية</h2>
          <p className="text-sm text-foreground-secondary">اقرأها بالترتيب؛ كل درس يبني على المهارة التي قبله ويحتوي على تمرين تطبيقي.</p>
        </div>
        <ol className="space-y-3">
          {preProgrammingArticles.map((article, index) => (
            <li key={article.slug}>
              <Link
                href={`/articles/${article.slug}`}
                className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-amber-500/50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-sm font-black text-amber-400">0{index + 1}</span>
                  <div className="space-y-1">
                    <h3 className="font-black text-foreground transition-colors group-hover:text-amber-400">{article.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground-secondary">{article.excerpt}</p>
                    <span className="text-xs text-foreground-muted">قراءة {article.readTimeMinutes} دقائق</span>
                  </div>
                </div>
                <ArrowLeft className="hidden h-5 w-5 shrink-0 text-foreground-muted transition-transform group-hover:-translate-x-1 sm:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-4 rounded-3xl border border-cyan-500/25 bg-cyan-500/5 p-6 sm:p-8" aria-labelledby="capstone-title">
        <p className="text-xs font-bold text-cyan-300">تطبيق يجمع الدروس</p>
        <h2 id="capstone-title" className="text-2xl font-black text-foreground">التحدي الختامي: احسب تكلفة طلب توصيل</h2>
        <p className="leading-relaxed text-foreground-secondary">
          صمّم حلًا يستقبل قيمة الطلب والمسافة، ويضيف رسوم توصيل ثابتة قدرها 15 جنيهًا، ثم يطبق خصمًا قدره 10% إذا بلغت قيمة الطلب 500 جنيه. اكتب المطلوب والمدخلات والناتج، وقسّم الحل، ثم رتّبه كشبه كود أو مخطط قبل كتابة أي لغة.
        </p>
        <details className="rounded-2xl border border-border bg-card p-4">
          <summary className="cursor-pointer font-bold text-foreground">افتح معايير مراجعة الحل</summary>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed text-foreground-secondary">
            <li>هل حددت قيمة الطلب والمسافة والرسوم كمدخلات، والمبلغ النهائي كناتج؟</li>
            <li>هل جعلت شرط الخصم «أكبر من أو يساوي 500» واختبرت 499 و500 و600؟</li>
            <li>هل تحققت من أن المسافة والقيمة ليستا سالبتين؟</li>
            <li>هل حسبت الخصم ورسوم التوصيل مرة واحدة وبترتيب واضح؟</li>
            <li>هل تستطيع شرح كل خطوة لشخص آخر من غير الإشارة إلى كود أو أداة؟</li>
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-foreground-secondary">
            مثال مراجعة: طلب بقيمة 500 ومسافة 3 كم، إذا كانت تكلفة الكيلومتر 4 جنيهات، يصبح الإجمالي بعد الخصم 450 + 15 + 12 = 477 جنيهًا. ثبّت قاعدة رسوم التوصيل في صياغة المسألة قبل اعتبار الإجابة نهائية.
          </p>
        </details>
      </section>

      <section className="rounded-3xl border border-border bg-surface/70 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-black text-foreground">إمتى أبدأ لغة البرمجة؟</h2>
        <p className="leading-relaxed text-foreground-secondary">
          لما تقدر تقسّم مسألة بسيطة، تكتب مدخلاتها ومخرجاتها، وتشرح قرارًا أو تكرارًا بخطوات مفهومة، ابدأ لغة واحدة وطبّق. مش مطلوب إتقان كل الخوارزميات قبل أول درس؛ الأساس هنا يمنع التشتت ويخليك تفهم ما تكتبه.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/articles/learn-programming-from-scratch" className="text-sm font-bold text-primary hover:underline">اختيار مسار تعلم مناسب</Link>
          <span className="text-foreground-muted" aria-hidden="true">•</span>
          <Link href="/articles/html-tutorial-for-beginners" className="text-sm font-bold text-primary hover:underline">ابدأ بتعلم HTML للويب</Link>
        </div>
      </section>

      <PreProgrammingKnowledgeCheck />
    </main>
  );
}
