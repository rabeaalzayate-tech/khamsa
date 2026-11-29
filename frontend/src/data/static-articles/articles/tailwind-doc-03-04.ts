import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleTailwindDoc03: StaticArticle = {
  id: 'static-tailwind-doc-03',
  slug: 'tailwind-docs-03-react-dynamic-classes-cn-pattern',
  title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 3): التعامل مع كلاسات React الديناميكية وحل دالة cn السحرية',
  excerpt: 'أخطر خطأ يقع فيه مبرمجو React مع تيلويند: فخ تجزيء النصوص وفشل الـ Purge، الحل الهندسي بـ Lookup Objects، ودالة cn() السحرية لدمج clsx و tailwind-merge لمنع تضارب الكلاسات.',
  description: 'دليل عملي لفهم عمل ماسح تيلويند الداخلي Content Scanner في React، كيفية التعامل مع الكلاسات الديناميكية بأمان، وبناء دالة cn القياسية بـ clsx و tailwind-merge بالعامية المصرية.',
  category: 'CSS',
  tags: ['Tailwind CSS', 'React', 'Front-End', 'TypeScript', 'Clean Code', 'Web Architecture'],
  keywords: [
    'تيلويند مع رياكت ديناميك',
    'Tailwind dynamic classes React',
    'دالة cn tailwind merge clsx',
    'Tailwind content scanner purging',
    'حل تضارب الكلاسات في تيلويند',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/react-hooks-beginners-guide.jpg',
  coverAlt: 'توثيق Tailwind CSS v4 الدرس 3 كلاسات React الديناميكية ودالة cn السحرية',
  isFeatured: true,
  tableOfContents: [
    { id: 'content-scanner-trap', title: 'أولاً: فخ الـ Content Scanner: لماذا تفشل الـ Template Literals في Tailwind؟', level: 2 },
    { id: 'safe-lookup-pattern', title: 'ثانياً: النمط الهندسي الآمن: جداول الـ Lookup Objects وكتابة الأسماء الكاملة', level: 2 },
    { id: 'class-conflict-problem', title: 'ثالثاً: مشكلة تضارب الكلاسات في React (Class Overriding Problem)', level: 2 },
    { id: 'clsx-and-twmerge', title: 'رابعاً: ثنائي الحل القياسي: دور clsx في الشروط ودور tailwind-merge في الفلترة', level: 2 },
    { id: 'the-cn-utility', title: 'خامساً: بناء واستخدام دالة cn() القياسية في مشروعك', level: 2 },
    { id: 'production-react-examples', title: 'سادساً: أمثلة عملية لمكونات React تستخدم دالة cn() باحتراف', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص الكود النظيف', level: 2 },
  ],
  faq: [
    {
      question: 'ليه كود زي className={`bg-${status}-500`} بيبوظ في الإنتاج؟',
      answer: 'لأن محرك تيلويند لا ينفذ كود الجافاسكريبت، بل يمسح الملفات كنصوص خام بالـ Regex بحثاً عن كلاسات كاملة مثل bg-green-500. لما تفصل النص، يظن المحرك أن الكلاس غير مستخدم ويحذفه تماماً من ملف الـ CSS.',
    },
    {
      question: 'ليه مجرد دمج النصوص العادي template literals مش كافي في React؟',
      answer: 'لأنه لو مررت للمكون className="p-8" وكان المكون مبنياً بـ "p-4"، الدمج العادي سينتج "p-4 p-8"، ومحرك CSS في المتصفح سيطبق القاعدة الأسبق في ملف الـ CSS وليس الكلاس الأخير في HTML!',
    },
    {
      question: 'إيه الدور الحصري لكل من clsx و tailwind-merge داخل دالة cn؟',
      answer: 'مكتبة clsx تسمح بكتابة شروط منطقية ومصفوفات وكائنات بسهولة، بينما tailwind-merge تفهم دلالات كلاسات تيلويند وتقوم بحذف الكلاس المتعارض الأقدم والإبقاء على الأحدث هندسياً.',
    },
  ],
  relatedSlugs: [
    'tailwind-docs-02-core-utility-system-design-tokens',
    'tailwind-docs-04-cva-reusable-component-architecture',
    'react-docs-02-components-props-jsx',
  ],
  seo: {
    title: 'توثيق Tailwind CSS v4 الدرس 3: الكلاسات الديناميكية ودالة cn',
    description: 'تعلم كيف تتعامل مع كلاسات تيلويند الديناميكية في React بدون أخطاء Purging، وافهم معمارية دالة cn القياسية بدمج clsx و tailwind-merge.',
    keywords: ['Tailwind React', 'dynamic classes', 'clsx', 'tailwind-merge', 'cn utility', 'class conflict'],
  },
  content: `أهلاً بيك في **الدرس الثالث من توثيق Tailwind CSS v4 بالبلدي**. ⚡

الدرس ده هو **نقطة التحول** اللي بتفرق بين مطور بيكتب تيلويند هاوي ومطور برمجيات محترف بيبني تطبيقات إنتاجية (Production-Grade Apps) لشركات عملاقة.

كل مبرمج React بيبدأ مع تيلويند بيقع في فخين مشهورين جداً:
1. يكتب كلاس ديناميكي بالـ Template Literals يلاقي التصميم طار واختفى في الـ Production!
2. يعمل Component ويمرر له كلاس جديد من بره يلاقي التنسيق القديم رافض يتغير!

في هذا الدرس، هنحل اللغزين دول للأبد بالأدوات والمعايير المعتمدة عالمياً.

---

## أولاً: فخ الـ Content Scanner: لماذا تفشل الـ Template Literals في Tailwind؟

تعال نشوف الكود اللي كلنا كتبناه في بداياتنا:

\`\`\`tsx
// ❌ خطأ فادح! الكلاس هيختفي تماماً عند بناء المشروع للإنتاج
function StatusBadge({ type }: { type: 'success' | 'warning' | 'error' }) {
  const color = type === 'success' ? 'green' : type === 'warning' ? 'yellow' : 'red';

  return (
    <span className={\`bg-\${color}-100 text-\${color}-800 px-3 py-1 rounded-full\`}>
      {type}
    </span>
  );
}
\`\`\`

### ليه الكود ده شغال على جهازك وفجأة بيبوظ على السيرفر؟
لأن محرك Tailwind (أو Oxide في v4) **مش بيشغل كود الجافاسكريبت** علشان يعرف قيمة متغير \`color\`!
المحرك بيمشي بـ Regular Expression على ملف الـ \`.tsx\` ويبحث عن كلمات كاملة تبدأ بـ \`bg-\` و \`text-\`.
- هو مش شايف \`bg-green-100\`!
- هو شايف \`bg-\${color}-100\`.
- فيعتبر إن الكلاس ده "غير مستخدم" ويحذفه تماماً من ملف الـ CSS لتخفيف الحجم (Tree-shaking).

> [!CAUTION]
> **القاعدة الصارمة في Tailwind CSS:**
> إياك ثم إياك تجزئ اسم أي كلاس في تيلويند داخل Template Literal. اسم الكلاس لازم يظهر في الكود كنص كامل ومكتمل الحروف!

---

## ثانياً: النمط الهندسي الآمن: جداول الـ Lookup Objects وكتابة الأسماء الكاملة

الحل الهندسي النظيف والمحمي من أي مشاكل Tree-shaking هو استخدام **Lookup Map**:

\`\`\`tsx
// ✅ أسماء الكلاسات كاملة وصريحة ومحمية 100%
const STATUS_STYLES = {
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-rose-50 text-rose-700 border-rose-200',
};

interface StatusBadgeProps {
  type: keyof typeof STATUS_STYLES;
  children: React.ReactNode;
}

export function StatusBadge({ type, children }: StatusBadgeProps) {
  return (
    <span className={\`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold \${STATUS_STYLES[type]}\`}>
      {children}
    </span>
  );
}
\`\`\`

كده محرك تيلويند هيشوف النصوص الكاملة: \`bg-emerald-50\` و \`bg-amber-50\` و \`bg-rose-50\`، وهيضمها في ملف الـ CSS بدون أي نقص!

---

## ثالثاً: مشكلة تضارب الكلاسات في React (Class Overriding Problem)

تخيل إنك بنيت مكون كارت بهذا الشكل:

\`\`\`tsx
function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={\`p-4 bg-white rounded-2xl shadow-sm \${className}\`}>
      {children}
    </div>
  );
}
\`\`\`

وجيت في صفحة تانية عايز بادينج أوسع للكارت فكتبت:
\`\`\`tsx
<Card className="p-8">محتوى الكارت</Card>
\`\`\`

الـ HTML النهائي الناتج في المتصفح هيكون:
\`\`\`html
<div class="p-4 bg-white rounded-2xl shadow-sm p-8">...</div>
\`\`\`

**المفاجأة الصادمة:** المتصفح **مش بالضرورة** هيطبق \`p-8\`!
في CSS، قاعدة الأسبقية (Specificity) مش بتعتمد على ترتيب كتابة الكلاسات في وسم الـ HTML، بل بتعتمد على **ترتيب تعريف الكلاسات داخل ملف الـ CSS نفسه**. لو كان كلاس \`p-4\` متعرف بعد \`p-8\` في ملف التيلويند المترجم، \`p-4\` هو اللي هيكسب وتعديلك هيفشل تماماً!

---

## رابعاً: ثنائي الحل القياسي: دور clsx في الشروط ودور tailwind-merge في الفلترة

عشان نحل أزمة التضارب والشروط، مجتمع الـ React العالمي بيعتمد على حزمتين خفيفتين جداً:

\`\`\`bash
npm install clsx tailwind-merge
\`\`\`

### 1. دور \`clsx\`:
بتسمحلك تكتب كلاسات شرطية بكامل المرونة بدون الـ \`? :\` المزعجة:
\`\`\`typescript
clsx('px-4 py-2', isActive && 'bg-indigo-600', isDisabled && 'opacity-50')
\`\`\`

### 2. دور \`tailwind-merge\` (\`twMerge\`):
دي أذكى مكتبة في بيئة تيلويند! هي فاهمة إن \`p-4\` و \`p-8\` هما نفس الخاصية (\`padding\`). لما تلاقي الاتنين معاً، **بتحذف \`p-4\` تلقائياً وتبقي على \`p-8\` الأحدث**:
\`\`\`typescript
twMerge('p-4 bg-white p-8') // الناتج الصافي: "bg-white p-8" فقط!
\`\`\`

---

## خامساً: بناء واستخدام دالة cn() القياسية في مشروعك

بنجمع القوتين دول في دالة مساعدة واحدة اسمها **\`cn()\`** (اختصار لـ Class Names)، وهي نفس الدالة المستخدمة في مكتبة **shadcn/ui**:

أنشئ ملف \`src/lib/utils.ts\`:
\`\`\`typescript
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * دالة دمج كلاسات Tailwind في React بطريقة آمنة وذكية
 * تتيح كتابة الشروط المنطقية وتحذف أي كلاسات متعارضة تلقائياً
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
\`\`\`

---

## سادساً: أمثلة عملية لمكونات React تستخدم دالة cn() باحتراف

### 1. مكون زرار يدعم التمرير الآمن من الخارج:
\`\`\`tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  isLoading?: boolean;
}

export function Button({
  className,
  variant = 'primary',
  isLoading = false,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={cn(
        // الكلاسات الأساسية الثابتة
        'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        // كلاسات الـ Variant
        variant === 'primary' && 'bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-500 shadow-md shadow-indigo-500/20',
        variant === 'secondary' && 'bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100',
        variant === 'danger' && 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500 shadow-md shadow-rose-500/20',
        // كلاسات الحالة الشرطية
        (disabled || isLoading) && 'opacity-50 pointer-events-none cursor-not-allowed',
        // أي كلاسات مخصصة يتم تمريرها من الخارج تلغي ما قبلها بذكاء!
        className
      )}
      {...props}
    >
      {isLoading ? <span>جاري التحميل...</span> : children}
    </button>
  );
}
\`\`\`

الآن لو استخدمت المكون في أي مكان ومررت:
\`\`\`tsx
<Button className="py-4 text-lg bg-emerald-600">
  زرار ضخم أخضر لغى كلاسات الـ padding واللون الافتراضية بنجاح!
</Button>
\`\`\`
دالة \`cn\` ستقوم تلقائياً بحذف \`py-2.5\` و \`bg-indigo-600\` وستطبق بدلاً منها \`py-4\` و \`bg-emerald-600\` بنظافة تامة ودون أي صراع في المتصفح!

---

## سابعاً: الخلاصة وقائمة فحص الكود النظيف

- لا تجزئ أسماء الكلاسات إطلاقاً داخل \`\${variable}\`.
- استخدم كائنات الـ Lookup Maps للقيم الدلالية مثل الألوان والحالات.
- ثبّت \`clsx\` و \`tailwind-merge\` في كل مشروع React.
- ابنِ ملف \`src/lib/utils.ts\` واستخدم دالة \`cn()\` في كل Component يستقبل \`className\`.

في **الدرس القادم (الدرس 4)**، هننتقل إلى: **بناء أنظمة التصميم ومكتبات المكونات بـ \`cva\` (Class Variance Authority) بالطريقة القياسية لـ shadcn/ui.** 🚀
`,
};

export const articleTailwindDoc04: StaticArticle = {
  id: 'static-tailwind-doc-04',
  slug: 'tailwind-docs-04-cva-reusable-component-architecture',
  title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 4): بناء أنظمة التصميم ومكتبات المكونات بـ cva (زي shadcn/ui)',
  excerpt: 'ثورة هندسة المكونات في React: بناء Design System كامل بـ cva (Class Variance Authority)، مكونات Buttons و Inputs و Badges بأعلى معايير TypeScript و forwardRef زي shadcn/ui.',
  description: 'دليل معماري لاحتراف مكتبة Class Variance Authority (cva) مع Tailwind CSS v4 و React، بناء مكونات قابلة لإعادة الاستخدام، وتمرير الـ Refs وتخصيص المتغيرات بالعامية المصرية.',
  category: 'CSS',
  tags: ['Tailwind CSS', 'React', 'cva', 'Design Systems', 'TypeScript', 'shadcn/ui'],
  keywords: [
    'معمارية cva تيلويند',
    'Class Variance Authority React',
    'shadcn ui architecture',
    'تصميم مكونات تيلويند قابلة للاستخدام',
    'React forwardRef Tailwind',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/react-19-architecture.jpg',
  coverAlt: 'توثيق Tailwind CSS v4 الدرس 4 بناء المكونات المعمارية بـ cva زي shadcn',
  isFeatured: true,
  tableOfContents: [
    { id: 'why-cva', title: 'أولاً: لماذا غيرت مكتبة cva طريقة بناء الـ Design Systems في React؟', level: 2 },
    { id: 'cva-anatomy', title: 'ثانياً: تشريح دالة cva: Base Styles و Variants و Compound Variants', level: 2 },
    { id: 'production-button', title: 'ثالثاً: بناء مكون Button قياسي متكامل مع TypeScript و forwardRef', level: 2 },
    { id: 'production-badge', title: 'رابعاً: بناء مكون Badge متعدد الحالات والمقاسات', level: 2 },
    { id: 'production-input', title: 'خامساً: بناء حقل إدخال Input متجاوب وميسر للوصول (A11y)', level: 2 },
    { id: 'shadcn-philosophy', title: 'سادساً: فلسفة shadcn/ui: امتلاك الكود بدلاً من تنصيب حزم npm المغلقة', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص معمارية المكونات', level: 2 },
  ],
  faq: [
    {
      question: 'إيه فايدة cva مقارنة بكتابة الشروط العادية بـ if أو ternary؟',
      answer: 'cva تفصل تعريف التنسيقات عن منطق الـ Component تماماً، وتنتج تلقائياً Typescript Types صارمة للـ props الخاصة بكل مظهر ومقاس، مع دعم الحالات المركبة (compoundVariants).',
    },
    {
      question: 'يعني إيه compoundVariants في مكتبة cva؟',
      answer: 'هي شروط خاصة تطبق كلاسات معينة فقط عندما يجتمع variant محدد مع size أو حالة أخرى معاً (مثلاً: إذا كان الزرار variant="outline" وبنفس الوقت color="danger").',
    },
    {
      question: 'ليه مكتبات زي shadcn/ui مش بتنزل كـ npm package عادية؟',
      answer: 'لأن فلسفتها تعتمد على "Code Ownership"؛ الكود يوضع مباشرة في مجلد components الخاص بمشروعك لتتمكن من تعديله وتخصيصه بالكامل دون قيود المكتبات المغلقة.',
    },
  ],
  relatedSlugs: [
    'tailwind-docs-03-react-dynamic-classes-cn-pattern',
    'tailwind-docs-05-interactive-states-group-peer-animations',
    'react-docs-04-custom-hooks-component-architecture',
  ],
  seo: {
    title: 'توثيق Tailwind CSS v4 الدرس 4: معمارية cva و shadcn/ui في React',
    description: 'تعلم بناء مكتبة مكونات متكاملة واحترافية في React باستخدام Tailwind CSS v4 ومكتبة Class Variance Authority مع دعم TypeScript كامل.',
    keywords: ['cva', 'Class Variance Authority', 'Tailwind React Component', 'shadcn/ui', 'Design System'],
  },
  content: `أهلاً بيك في **الدرس الرابع من توثيق Tailwind CSS v4 بالبلدي**. 🏛️

في الدرس السابق بنينا دالة \`cn()\` لحل مشاكل التضارب والدمج. النهاردة هنبني الهيكل المعماري الحقيقي لمشروعك: **Design System متماسك وقابل لإعادة الاستخدام** بنفس الفلسفة التي جعلت مكتبة **shadcn/ui** أشهر مكتبة واجهات في العالم حالياً!

الأداة السحرية التي تحكم هذا العالم هي مكتبة: **\`cva\` (Class Variance Authority)**.

---

## أولاً: لماذا غيرت مكتبة cva طريقة بناء الـ Design Systems في React؟

زمان لما كنت تعمل مكون زي \`Button\`، كنت بتكتب كود مليء بشروط \`switch/case\` أو \`if/else\` طويلة ومربكة في الـ JSX.
مكتبة \`cva\` جاءت لتعطيك:
1. **فصل كامل للمسؤوليات:** التنسيقات بتتعرف في كائن منفصل خارج الـ Component.
2. **Type Safety أوتوماتيكية:** بتولد لك أنواع TypeScript صريحة لكل الـ variants والمقاسات.
3. **Compound Variants:** تطبيق تنسيقات خاصة فقط عند اجتماع شرطين معاً.

### تثبيت الحزمة:
\`\`\`bash
npm install class-variance-authority
\`\`\`

---

## ثانياً: تشريح دالة cva: Base Styles و Variants و Compound Variants

هيكل دالة \`cva\` بيتكون من 3 أجزاء رئيسية:

\`\`\`typescript
import { cva } from 'class-variance-authority';

const buttonStyles = cva(
  // 1. الكلاسات الأساسية المشتركة في كل الحالات (Base Styles)
  'inline-flex items-center justify-center font-bold transition-all duration-200 cursor-pointer disabled:opacity-50',
  {
    // 2. المتغيرات المتاحة (Variants)
    variants: {
      intent: {
        primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
        secondary: 'bg-slate-200 text-slate-800 hover:bg-slate-300',
      },
      size: {
        sm: 'text-xs h-8 px-3 rounded-lg',
        md: 'text-sm h-11 px-5 rounded-xl',
      },
    },
    // 3. القيم الافتراضية في حال عدم تمرير props
    defaultVariants: {
      intent: 'primary',
      size: 'md',
    },
  }
);
\`\`\`

---

## ثالثاً: بناء مكون Button قياسي متكامل مع TypeScript و forwardRef

تعال نبني مكون الزرار الاحترافي المعتمد للشركات:

\`\`\`tsx
import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// 1. تعريف مصفوفة المتغيرات
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-500 shadow-md shadow-indigo-500/20',
        secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
        outline: 'border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40',
        ghost: 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
        danger: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500 shadow-md shadow-rose-500/20',
      },
      size: {
        sm: 'h-9 px-3 text-xs',
        md: 'h-11 px-5 text-sm',
        lg: 'h-13 px-8 text-base',
        icon: 'h-10 w-10 p-0 rounded-xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

// 2. استخراج الـ Typescript Types تلقائياً
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

// 3. مكون الزرار مع دعم تمرير الـ Ref
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading = false, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
\`\`\`

---

## رابعاً: بناء مكون Badge متعدد الحالات والمقاسات

\`\`\`tsx
import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 font-bold transition-colors select-none',
  {
    variants: {
      variant: {
        success: 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800',
        warning: 'bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800',
        danger: 'bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800',
        neutral: 'bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
      },
      shape: {
        rounded: 'rounded-lg px-2.5 py-0.5 text-xs',
        pill: 'rounded-full px-3 py-1 text-xs',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      shape: 'pill',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, shape, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, shape, className }))} {...props} />;
}
\`\`\`

---

## خامساً: بناء حقل إدخال Input متجاوب وميسر للوصول (A11y)

\`\`\`tsx
import React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, label, id, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5 text-right" dir="rtl">
        {label && (
          <label htmlFor={id} className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            {label}
          </label>
        )}
        <input
          id={id}
          ref={ref}
          className={cn(
            'flex h-11 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-500',
            error && 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20 dark:border-rose-500',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs font-medium text-rose-500">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
\`\`\`

---

## سادساً: فلسفة shadcn/ui: امتلاك الكود بدلاً من تنصيب حزم npm المغلقة

سر نجاح هذه المعمارية هو:
- **Zero NPM Dependencies Lock-in:** أنت لست مربوطاً بمكتبة مغلقة تفرض عليك شكلها (مثل MUI القديمة).
- **سهولة التعديل الكامل:** لو أردت تغيير شكل الـ Border في الـ Button، بتعدل في سطر كلاسات تيلويند داخل ملف المكون مباشرة!
- **Accessibility جاهزة:** تدعم حالات \`focus-visible\` ولوحة المفاتيح وقارئات الشاشة.

---

## سابعاً: الخلاصة وقائمة فحص معمارية المكونات

- استخدم مكتبة \`cva\` لتعريف الـ variants والمقاسات خارج الـ JSX.
- استخرج الـ TypeScript Types تلقائياً بـ \`VariantProps<typeof ...>\`.
- غلف المكونات التفاعلية بـ \`React.forwardRef\` لتعمل مع النماذج ومكتبات الـ Form Libraries (زي React Hook Form).
- ادمج \`cva\` دائماً مع دالة \`cn()\` للسماح بتمرير \`className\` مخصص.

في **الدرس القادم (الدرس 5)**، هنتعلم: **حالات التفاعل المعقدة في React: أسرار \`group\` و \`group-hover\`، هندسة الـ \`peer\`، والتحريك الحركي Transitions & Keyframe Animations.** 🚀
`,
};
