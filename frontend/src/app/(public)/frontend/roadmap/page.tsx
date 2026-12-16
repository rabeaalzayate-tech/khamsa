import { FRONTEND_PROJECTS } from '@/data/frontend-projects';
import { FRONTEND_PRACTICE_SERIES } from '@/data/frontend-practice-series';
import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Compass,
  Layers,
  Terminal,
  GitBranch,
  Package,
  Palette,
} from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { FrontendRoadmapContainer } from '@/components/frontend/FrontendRoadmapContainer';
import { FrontendProgressOverview } from '@/components/frontend/FrontendProgressOverview';
import {
  PreProgrammingRoadmapTree,
  type RoadmapTreeLesson,
  type RoadmapTreeStage,
} from '@/components/programming/PreProgrammingRoadmapTree';
import { STATIC_ARTICLES } from '@/data/static-articles';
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
  const articleMap = new Map(STATIC_ARTICLES.map(a => [a.slug, a]));

  const pickBySlugs = (slugs: string[], prefix: string): RoadmapTreeLesson[] =>
    slugs
      .map(slug => articleMap.get(slug))
      .filter((a): a is NonNullable<typeof a> => Boolean(a))
      .map((a, idx) => ({
        slug: a.slug,
        title: a.title,
        numberLabel: `${prefix}${String(idx + 1).padStart(2, '0')}`,
      }));

  const pickByPrefix = (slugPrefix: string, labelPrefix: string, startAt = 1): RoadmapTreeLesson[] =>
    STATIC_ARTICLES.filter(a => a.slug.startsWith(slugPrefix)).map((a, idx) => ({
      slug: a.slug,
      title: a.title,
      numberLabel: `${labelPrefix}${String(startAt + idx).padStart(2, '0')}`,
    }));

  const jsProjects: RoadmapTreeLesson[] = [
    { slug: 'js-proj-calculator', title: 'مشروع الآلة الحاسبة (Calculator)', numberLabel: 'P01', href: '/frontend/javascript/calculator' },
    { slug: 'js-proj-guessing', title: 'لعبة تخمين الرقم (Guessing Game)', numberLabel: 'P02', href: '/frontend/javascript/guessing-game' },
    { slug: 'js-proj-todo', title: 'تطبيق إدارة المهام (To-Do List)', numberLabel: 'P03', href: '/frontend/javascript/todo-list' },
    { slug: 'js-proj-quiz', title: 'تطبيق الاختبارات التفاعلي (Quiz App)', numberLabel: 'P04', href: '/frontend/javascript/quiz' },
    { slug: 'js-proj-weather', title: 'تطبيق الطقس المباشر (Weather API)', numberLabel: 'P05', href: '/frontend/javascript/weather' },
    { slug: 'js-proj-expense', title: 'متتبع المصاريف (Expense Tracker)', numberLabel: 'P06', href: '/frontend/javascript/expense-tracker' },
    { slug: 'js-proj-cart', title: 'عربة التسوق (Shopping Cart)', numberLabel: 'P07', href: '/frontend/javascript/shopping-cart' },
    { slug: 'js-proj-github', title: 'باحث حسابات GitHub (GitHub Finder)', numberLabel: 'P08', href: '/frontend/javascript/github-finder' },
    { slug: 'js-proj-dashboard', title: 'لوحة تحكم تفاعلية (Dashboard)', numberLabel: 'P09', href: '/frontend/javascript/dashboard' },
    { slug: 'js-proj-final', title: 'مشروع التخرج الشامل (Final Project)', numberLabel: 'P10', href: '/frontend/javascript/final-project' },
  ];

  const baseFrontendTreeStages: RoadmapTreeStage[] = [
    {
      id: 'fe-internet-networking',
      eyebrow: 'المرحلة 00',
      title: 'الإنترنت والشبكات وبروتوكولات الويب (Networking)',
      href: '/academy/levels/internet-explained',
      accent: 'text-emerald-300',
      borderAccent: 'border-emerald-400/80',
      badgeBg: 'bg-emerald-500/15',
      lessons: pickBySlugs(
        [
          'what-is-the-internet',
          'internet-vs-world-wide-web',
          'how-websites-work',
          'client-vs-server',
          'ip-address-explained',
          'dns-explained',
          'http-vs-https',
          'what-happens-when-you-open-a-website',
          'domain-names-explained',
          'web-hosting-explained',
        ],
        'NET',
      ),
    },
    {
      id: 'fe-html',
      eyebrow: 'المرحلة 01',
      title: 'HTML5 وهيكل الويب وWAI-ARIA',
      href: '/frontend/html',
      accent: 'text-orange-300',
      borderAccent: 'border-orange-400/70',
      badgeBg: 'bg-orange-500/15',
      lessons: [
        ...pickBySlugs(['html-tutorial-for-beginners', 'html-basic-tags-guide', 'advanced-html-tags-guide'], 'H'),
        ...pickByPrefix('html-docs-', 'H', 4),
      ],
    },
    {
      id: 'fe-css',
      eyebrow: 'المرحلة 02',
      title: 'CSS3 والتنسيق المتجاوب (Flexbox & Grid)',
      href: '/frontend/css',
      accent: 'text-sky-300',
      borderAccent: 'border-sky-400/70',
      badgeBg: 'bg-sky-500/15',
      lessons: [
        ...pickBySlugs(['css-tutorial-for-beginners'], 'C'),
        ...pickByPrefix('css-docs-', 'C', 2),
      ],
    },
    {
      id: 'fe-tailwind',
      eyebrow: 'المرحلة 03',
      title: 'Tailwind CSS v4 والتصميم الحديث',
      href: '/frontend/tailwind',
      accent: 'text-cyan-300',
      borderAccent: 'border-cyan-400/70',
      badgeBg: 'bg-cyan-500/15',
      lessons: [
        ...pickBySlugs(['modern-css-mastery-tailwind-design-systems-responsive-ui'], 'T'),
        ...pickByPrefix('tailwind-docs-', 'T', 2),
      ],
    },
    {
      id: 'fe-ui-libs',
      eyebrow: 'المرحلة 04',
      title: 'مكتبات الواجهات (Bootstrap 5 & MUI)',
      href: '/frontend/bootstrap',
      accent: 'text-violet-300',
      borderAccent: 'border-violet-400/70',
      badgeBg: 'bg-violet-500/15',
      lessons: [
        ...pickByPrefix('bootstrap-docs-', 'B', 1),
        ...pickByPrefix('mui-docs-', 'M', 1),
      ],
    },
    {
      id: 'fe-js-core',
      eyebrow: 'المرحلة 05',
      title: 'JavaScript الحديثة وAPIs وإصلاح الأخطاء',
      href: '/frontend/javascript',
      accent: 'text-amber-300',
      borderAccent: 'border-amber-400/80',
      badgeBg: 'bg-amber-500/15',
      lessons: pickBySlugs(
        [
          'javascript-tutorial-for-beginners',
          'modern-javascript-comprehensive-guide-es6-async',
          'javascript-debugging-errors-guide',
          'what-is-an-api',
          'graphql-vs-rest-apis-architectural-comparison-practical-guide',
        ],
        'JS',
      ),
    },
    {
      id: 'fe-js-projects',
      eyebrow: 'المرحلة 06',
      title: '10 مشاريع JavaScript تطبيقية',
      href: '/frontend/javascript',
      accent: 'text-yellow-300',
      borderAccent: 'border-yellow-400/70',
      badgeBg: 'bg-yellow-500/15',
      lessons: jsProjects,
    },
    {
      id: 'fe-git-github',
      eyebrow: 'المرحلة 07',
      title: 'الطرفية (Terminal) وGit وGitHub وسير العمل',
      href: '/frontend/git',
      accent: 'text-emerald-300',
      borderAccent: 'border-emerald-400/70',
      badgeBg: 'bg-emerald-500/15',
      lessons: [
        ...pickBySlugs(
          [
            'what-is-a-terminal',
            'cli-vs-gui',
            'git-and-github-explained',
            'git-github-practical-guide',
            'professional-git-github-branching-strategies-cicd',
          ],
          'G',
        ),
        ...pickByPrefix('git-docs-', 'GIT', 1),
        ...pickByPrefix('github-docs-', 'GH', 1),
      ],
    },
    {
      id: 'fe-pkg-managers',
      eyebrow: 'المرحلة 08',
      title: 'إدارة الحزم وأدوات البناء (NPM & Yarn Modern)',
      href: '/frontend/npm',
      accent: 'text-rose-300',
      borderAccent: 'border-rose-400/70',
      badgeBg: 'bg-rose-500/15',
      lessons: [
        ...pickByPrefix('npm-docs-', 'NPM', 1),
        ...pickByPrefix('yarn-docs-', 'YRN', 1),
      ],
    },
    {
      id: 'fe-react-ts',
      eyebrow: 'المرحلة 09',
      title: 'TypeScript و React 19 المتقدمة',
      href: '/frontend/react',
      accent: 'text-sky-300',
      borderAccent: 'border-sky-400',
      badgeBg: 'bg-sky-500/20',
      lessons: [
        ...pickBySlugs(
          [
            'comprehensive-typescript-guide-types-generics-patterns',
            'react-hooks-beginners-guide',
            'react-19-architecture-server-components-advanced-hooks',
          ],
          'R',
        ),
        ...pickByPrefix('react-docs-', 'R', 4),
      ],
    },
    {
      id: 'fe-nextjs-prod',
      eyebrow: 'المرحلة 10',
      title: 'Next.js والأداء والأمان والمصادقة والنشر',
      href: '/articles/nextjs-app-router-engineering-guide-production-performance',
      accent: 'text-teal-300',
      borderAccent: 'border-teal-400/70',
      badgeBg: 'bg-teal-500/15',
      lessons: pickBySlugs(
        [
          'nextjs-app-router-engineering-guide-production-performance',
          'modern-frontend-architecture-state-management-component-design',
          'web-performance-core-web-vitals-speed-optimization',
          'complete-software-testing-guide-unit-integration-e2e',
          'web-security-developer-guide-owasp-top-10',
          'authentication-authorization-jwt-sessions-oauth2-rbac',
          'clean-software-engineering-solid-principles-design-patterns',
          'web-deployment-free-guide',
        ],
        'PRO',
      ),
    },
  ];

  const practiceLessons = (id: string): RoadmapTreeLesson[] =>
    (FRONTEND_PRACTICE_SERIES.find(series => series.id === id)?.lessons ?? []).map((lesson, index) => ({
      slug: lesson.slug, title: lesson.title, numberLabel: 'LAB' + (index + 1),
    }));

  const stagePlans: Array<{
    id: string; title?: string; practice?: string[]; project: NonNullable<RoadmapTreeStage['project']>;
  }> = [
    { id: 'fe-internet-networking', practice: ['devtools'], project: {
      title: 'تتبع طلب صفحة ويب', task: 'افحص DNS وHTTP ووقت تحميل الصفحة في Network، وسجّل سبب كل استجابة.',
      href: '/frontend/practice#devtools',
    } },
    { id: 'fe-git-github', project: {
      title: 'مستودع مشروع تعليمي', task: 'أنشئ فرعين وطلب دمج README وحل تعارضًا تجريبيًا.',
      href: '/frontend/git',
    } },
    { id: 'fe-html', practice: ['accessibility'], project: {
      title: 'نموذج تسجيل قابل للوصول', task: 'ابنِ نموذجًا بتسميات واضحة واختبره بالكيبورد وقارئ الشاشة.',
      href: '/frontend/practice#accessibility',
    } },
    { id: 'fe-css', practice: ['responsive'], project: {
      title: 'كتالوج متجاوب', task: 'اعرض بطاقات مرنة في حاويات مختلفة واختبر RTL وتكبير النص.',
      href: '/frontend/practice#responsive',
    } },
    { id: 'fe-js-core', project: {
      title: 'قائمة مهام تفاعلية', task: 'أضف المهام واحذفها واحفظها محليًا، ثم اختبر إعادة تحميل الصفحة.',
      href: '/frontend/javascript/todo-list',
    } },
    { id: 'fe-js-projects', project: {
      title: 'باحث GitHub', task: 'اعرض حالات التحميل والنجاح والفشل وألغِ الطلب القديم عند بدء بحث جديد.',
      href: '/frontend/javascript/github-finder',
    } },
    { id: 'typescript', title: 'TypeScript من الصفر قبل React', practice: ['typescript'], project: {
      title: 'كتالوج بأنواع آمنة', task: 'عرّف أنواع المنتج وافحص بيانات API ومكونات البطاقة.',
      href: '/frontend/practice#typescript',
    } },
    { id: 'fe-pkg-managers', project: {
      title: 'إعداد مشروع بأداة بناء', task: 'أنشئ مشروع Vite، واضبط سكربتات التطوير والبناء وثبّت ملف القفل.',
      href: '/frontend/practice#delivery',
    } },
    { id: 'fe-react-ts', practice: ['forms', 'storybook', 'component'], project: {
      title: 'نموذج طلب خدمة بـ React', task: 'استخدم مكونات بأنواع واضحة وحقق البيانات بـ Zod واعرض الأخطاء.',
      href: '/frontend/practice#forms',
    } },
    { id: 'fe-tailwind', project: {
      title: 'نظام تصميم صغير', task: 'عرّف ألوانًا ومسافات مشتركة وابنِ بطاقات ونماذج متجاوبة.',
      href: '/frontend/tailwind',
    } },
    { id: 'fe-ui-libs', project: {
      title: 'لوحة تحكم بمكتبة واجهات', task: 'اختر Bootstrap أو MUI وابنِ جدولًا ونافذة حوار مع دعم الكيبورد.',
      href: '/frontend/bootstrap',
    } },
    { id: 'fe-nextjs-prod', practice: ['seo', 'testing', 'visual', 'i18n', 'delivery'], project: {
      title: 'كتالوج منشور باستخدام Next.js', task: 'أضف بيانات SEO واختبارات رحلة المستخدم وفحوص CI قبل النشر.',
      href: '/frontend/practice#seo',
    } },
    { id: 'pwa', title: 'تطبيق ويب يعمل دون اتصال', practice: ['pwa'], project: {
      title: 'تطبيق ملاحظات قابل للتثبيت', task: 'أضف manifest وصفحة بديلة دون اتصال واختبر تحديث الكاش.',
      href: '/frontend/practice#pwa',
    } },
  ];
  const projectIds: Record<string, string> = {
    'fe-internet-networking': 'web-network', 'fe-git-github': 'git-workflow',
    'fe-html': 'accessible-form', 'fe-css': 'responsive-catalog', 'fe-js-core': 'todo-storage',
    'fe-js-projects': 'github-finder', typescript: 'typed-catalog', 'fe-pkg-managers': 'vite-build',
    'fe-react-ts': 'react-service-form', 'fe-tailwind': 'design-tokens', 'fe-ui-libs': 'bootstrap-dashboard',
    'fe-nextjs-prod': 'next-catalog', pwa: 'offline-notes',
  };
  const frontendTreeStages: RoadmapTreeStage[] = stagePlans.map((plan, index) => {
    const base = baseFrontendTreeStages.find(stage => stage.id === plan.id);
    const extra = (plan.practice ?? []).flatMap(practiceLessons);
    return {
      id: plan.id, eyebrow: 'المرحلة ' + String(index).padStart(2, '0'),
      title: plan.title ?? base?.title ?? '',
      href: base?.href ?? '/frontend/practice#' + (plan.practice?.[0] ?? ''),
      accent: base?.accent ?? 'text-amber-300',
      borderAccent: base?.borderAccent ?? 'border-amber-400/70',
      badgeBg: base?.badgeBg ?? 'bg-amber-500/15',
      lessons: [...(base?.lessons ?? []), ...extra],
      project: { ...plan.project, downloadHref: FRONTEND_PROJECTS.some(p => p.id === projectIds[plan.id])
        ? '/downloads/frontend-' + projectIds[plan.id] + '.zip' : undefined },
    };
  });

  const totalTreeNodes = frontendTreeStages.reduce((sum, st) => sum + st.lessons.length, 0);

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
              {frontendTreeStages.length} مرحلة • {totalTreeNodes} درسًا ومشروعًا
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
              <span className="text-xl sm:text-2xl font-black font-mono text-primary">{frontendTreeStages.length} مرحلة</span>
              <span className="text-[10px] text-foreground-muted block">من الصفر حتى Senior</span>
            </div>

            <div className="rounded-2xl border border-border/80 bg-surface/70 p-3.5 space-y-1">
              <span className="text-[11px] font-bold text-foreground-muted block">مقالات التوثيق الشامل</span>
              <span className="text-xl sm:text-2xl font-black font-mono text-emerald-400">{totalTreeNodes} عنصرًا</span>
              <span className="text-[10px] text-foreground-muted block">شرح تفصيلي بالبلدي</span>
            </div>

            <div className="rounded-2xl border border-border/80 bg-surface/70 p-3.5 space-y-1">
              <span className="text-[11px] font-bold text-foreground-muted block">توثيق جافاسكريبت</span>
              <span className="text-xl sm:text-2xl font-black font-mono text-yellow-400">75 درسًا</span>
              <span className="text-[10px] text-foreground-muted block">محرك V8 والتفاعل</span>
            </div>

            <div className="rounded-2xl border border-border/80 bg-surface/70 p-3.5 space-y-1">
              <span className="text-[11px] font-bold text-foreground-muted block">المشاريع العملية</span>
              <span className="text-xl sm:text-2xl font-black font-mono text-cyan-400">{frontendTreeStages.length} مشروعًا</span>
              <span className="text-[10px] text-foreground-muted block">+ مشروع تخرج شامل</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a href="#roadmap">
              <Button className="gap-2 font-bold">
                <Compass className="h-4 w-4" />
                <span>استكشف مراحل المسار</span>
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

      <section className="rounded-2xl border border-primary/30 bg-card p-5">
        <h2 className="text-xl font-black text-foreground">السلاسل التطبيقية ومشاريعها</h2>
        <p className="mt-2 text-sm text-foreground-secondary">دروس مكملة للتوثيق، مرتبة حسب المرحلة التي تحتاجها فيها.</p>
        <div className="mt-3 flex flex-wrap gap-4">
          <Link href="/frontend/practice" className="font-bold text-primary hover:underline">تصفح السلاسل التطبيقية ←</Link>
          <Link href="/frontend/projects" className="font-bold text-primary hover:underline">تحميل المشاريع العملية ←</Link>
        </div>
      </section>

      {/* Global Learning Progress Overview */}
      <FrontendProgressOverview totalLessons={totalTreeNodes} totalProjects={frontendTreeStages.length} totalStages={frontendTreeStages.length} />

      {/* Interactive roadmap.sh-style Visual Tree for Frontend */}
      <PreProgrammingRoadmapTree
        stages={frontendTreeStages}
        storageKey="khamsa_frontend_roadmap_tree_done_v1"
        heading={`شجرة خارطة طريق الفرونت إند التفاعلية (${totalTreeNodes} درسًا ومشروعًا)`}
        subtitle="اتبع العمود الرئيسي من أساسيات الويب وGit إلى JavaScript وTypeScript وReact وNext.js. اضغط على أي درس أو مشروع للفتح مباشرة، وعلى الدائرة لتسجيل إنجازك على جهازك."
        startLabel="نقطة البداية: الإنترنت وأدوات المتصفح"
        finishTitle="خط النهاية: مهندس Frontend جاهز لسوق العمل!"
        finishLinks={[
          { label: 'ابدأ مشروع التخرج ←', href: '/frontend/javascript/final-project', colorClass: 'text-amber-300' },
          { label: 'الأكاديمية التأسيسية ←', href: '/academy', colorClass: 'text-cyan-300' },
        ]}
      />

      {/* The Complete Roadmap Container (Diagram View + Detailed Tree) */}
      <FrontendRoadmapContainer />

      {/* Deep Learning Navigation Grid */}
      <section className="rounded-3xl border border-border/80 bg-card p-6 sm:p-10 shadow-card space-y-6">
        <div className="space-y-1 text-center sm:text-right">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/25">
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
