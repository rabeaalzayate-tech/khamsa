import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleTailwindDoc05: StaticArticle = {
  id: 'static-tailwind-doc-05',
  slug: 'tailwind-docs-05-interactive-states-group-peer-animations',
  title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 5): حالات التفاعل المتقدمة في React: group و peer والتحريك',
  excerpt: 'تحريك الواجهات في React: أسرار group و group-hover وتسمية المجموعات، تفاعل الإخوة بـ peer للـ Floating Labels، الانتقالات السلسة والتحريك بـ Keyframes في Tailwind v4.',
  description: 'دليل عملي يشرح حالات التفاعل المتقدمة في Tailwind CSS v4 مع React: التحكم بالأبناء عبر group، هندسة النماذج التفاعلية بـ peer، وتصميم أنيميشن الحركات والـ Transitions بالعامية المصرية.',
  category: 'CSS',
  tags: ['Tailwind CSS', 'React', 'CSS Animations', 'Interactive UI', 'Transitions', 'Keyframes'],
  keywords: [
    'تيلويند جروب هhover group',
    'تيلويند بير peer focus',
    'أنيميشن تيلويند tailwind animations',
    'Floating labels tailwind react',
    'تفاعلات تيلويند المتقدمة',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/modern-css-tailwind.jpg',
  coverAlt: 'توثيق Tailwind CSS v4 الدرس 5 حالات التفاعل المتقدمة group و peer والتحريك',
  isFeatured: true,
  tableOfContents: [
    { id: 'interactive-state-modifiers', title: 'أولاً: مُعدلات التفاعل الأساسية: hover و focus-visible و active و disabled', level: 2 },
    { id: 'group-hover-patterns', title: 'ثانياً: هندسة group و group-hover: تأثير تفاعل الأب على الأبناء والـ Named Groups', level: 2 },
    { id: 'peer-patterns-forms', title: 'ثالثاً: سحر peer و peer-focus: بناء حقول الـ Floating Labels بدون جافاسكريبت', level: 2 },
    { id: 'smooth-transitions', title: 'رابعاً: الانتقالات فائقة النعومة: Duration و Timing Functions و Transform', level: 2 },
    { id: 'custom-keyframes-v4', title: 'خامساً: التحريك المستمر بـ Keyframes وتأثيرات الهيكل العظمي (Skeleton Shimmer)', level: 2 },
    { id: 'full-interactive-card-project', title: 'سادساً: مشروع تطبيقي متكامل: كارت متجر إلكتروني يجمع كافة التفاعلات', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص تفاعلية الواجهة', level: 2 },
  ],
  faq: [
    {
      question: 'إيه فايدة تسمية المجموعات زي group/card و group-hover/card في Tailwind؟',
      answer: 'عندما يكون لديك كارت أب (group) وبداخله زرار فرعي (group آخر)، تسمية المجموعات تمنع التداخل؛ فتحدد بدقة أي عنصر يجب أن يتأثر عند الهوفر على الكارت الكبير أو الزرار الصغير بشكل منفصل.',
    },
    {
      question: 'ليه عنصر الـ peer لازم ييجي قبل العنصر اللي هيتأثر بيه في كود الـ HTML؟',
      answer: 'لأنها معتمدة تحت الغطاء على محدد CSS الأخ اللاحق (~ General Sibling Combinator)، و CSS في المتصفحات يستطيع فقط استهداف العناصر التي تلي العنصر الحالي وليس العناصر السابقة له.',
    },
    {
      question: 'إزاي أعمل تأثير Skeleton Loading ناعم (Shimmer) بـ Tailwind؟',
      answer: 'باستخدام كلاس animate-pulse المدمج، أو بكتابة كلاس مخصص مع خلفية متدرجة bg-gradient-to-r وانتقال مستمر لموقع الخلفية.',
    },
  ],
  relatedSlugs: [
    'tailwind-docs-04-cva-reusable-component-architecture',
    'tailwind-docs-06-dark-mode-rtl-production-optimization',
    'react-docs-03-hooks-state-lifecycle',
  ],
  seo: {
    title: 'توثيق Tailwind CSS v4 الدرس 5: تفاعلات group و peer والأنيميشن',
    description: 'احترف بناء واجهات تفاعلية متحركة في React باستخدام تيلويند: أسرار group-hover و peer للنماذج، والـ Keyframes والحركات السلسة.',
    keywords: ['Tailwind group', 'Tailwind peer', 'Tailwind animations', 'React transitions', 'Interactive UI'],
  },
  content: `أهلاً بيك في **الدرس الخامس من توثيق Tailwind CSS v4 بالبلدي**. ⚡

الواجهات الثابتة أصبحت من الماضي! المستخدم في 2026 يتوقع حركة ناعمة، واستجابة بصرية فورية عند الضغط أو التمرير، وتأثيرات ذكية تشعره بأن التطبيق حي ويتفاعل مع لمساته.

النهارده هنتعلم أسرار التفاعل العميق في Tailwind:
- إزاي تحرك أيقونة داخل كارت لمجرد إن المستخدم عمل Hover على الكارت من بره بـ **\`group\`**.
- إزاي ترفع الليبل داخل حقل الإدخال بـ **\`peer\`** بدون سطر جافاسكريبت واحد.
- وإزاي تعمل انتقالات وتحريك ناعم بـ **\`keyframes\`** بأعلى معايير الأداء.

---

## أولاً: مُعدلات التفاعل الأساسية: hover و focus-visible و active و disabled

تيلويند بيمتلك بادئات سريعة لكل أحداث المتصفح:

\`\`\`tsx
<button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl transition-all duration-200 hover:bg-indigo-700 hover:shadow-lg active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none">
  زرار متكامل التفاعلات
</button>
\`\`\`

> [!TIP]
> **ليه بنفضل \`focus-visible:\` على \`focus:\`؟**
> \`focus-visible\` لا يظهر الإطار إلا عند استخدام لوحة المفاتيح (Tab) للتنقل، ولا يزعج مستخدمي الماوس أو شاشات اللمس بإطار غير مرغوب فيه!

---

## ثانياً: هندسة group و group-hover: تأثير تفاعل الأب على الأبناء والـ Named Groups

أشهر نمط في تصميم الكروت: المستخدم يمرر الماوس فوق الكارت الخارجي، فتضيء الصورة أو يتحرك سهم الإجراء في الأسفل!

### 1. الاستخدام الأساسي:
بنضع كلاس \`group\` على الحاوية الأب، ونضع \`group-hover:...\` على الابن:

\`\`\`tsx
export function CourseCard({ title }: { title: string }) {
  return (
    <div className="group relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:shadow-xl">
      <h3 className="text-lg font-black text-slate-800 transition-colors group-hover:text-indigo-600">
        {title}
      </h3>
      
      {/* السهم يتحرك لليسار عند الهوفر على الكارت بالكامل */}
      <div className="mt-4 flex items-center gap-2 text-xs font-bold text-indigo-600">
        <span>ابدأ المسار</span>
        <span className="transition-transform duration-300 group-hover:-translate-x-2">←</span>
      </div>
    </div>
  );
}
\`\`\`

---

### 2. المجموعات المسماة (Named Groups):
لو الكارت جواه زرار أو أيقونة قلب (Wishlist) ليها هوفر مستقل، الكلاس العادي هيحصل فيه لخبطة. الحل هو تسمية المجموعة: \`group/{name}\`:

\`\`\`tsx
<div className="group/card p-6 border rounded-2xl">
  <h3 className="group-hover/card:text-indigo-600">عنوان الكارت</h3>
  
  <!-- مجموعة فرعية داخلية مستقلة -->
  <button className="group/btn p-2 rounded-lg bg-slate-100">
    <span className="group-hover/btn:scale-125 transition-transform inline-block">❤️</span>
  </button>
</div>
\`\`\`

---

## ثالثاً: سحر peer و peer-focus: بناء حقول الـ Floating Labels بدون جافاسكريبت

معدل الـ \`peer\` يتيح لك تنسيق عنصر بناءً على حالة العنصر الأخ (Sibling) الذي يسبقه مباشرة!
أشهر تطبيق عالمي له هو: **Floating Labels (ستايل جوجل متريال)**:

\`\`\`tsx
export function FloatingInput({ label, id, ...props }: { label: string; id: string }) {
  return (
    <div className="relative mt-2" dir="rtl">
      {/* 1. حقل الإدخال واخد كلاس peer ومعه placeholder مسافة فارغة */}
      <input
        id={id}
        placeholder=" "
        className="peer w-full rounded-2xl border border-slate-300 bg-transparent px-4 py-3.5 text-sm text-slate-900 transition-all placeholder-transparent focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
        {...props}
      />
      {/* 2. الليبل يتفاعل فوراً مع حالة الـ peer */}
      <label
        htmlFor={id}
        className="pointer-events-none absolute right-4 top-3.5 origin-[top_right] -translate-y-6 scale-75 transform bg-white px-1.5 text-xs font-bold text-slate-500 transition-all duration-200 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-indigo-600"
      >
        {label}
      </label>
    </div>
  );
}
\`\`\`

---

## رابعاً: الانتقالات فائقة النعومة: Duration و Timing Functions و Transform

لكي لا تقفز التغييرات فجأة في عين المستخدم، بنستخدم:
- \`transition-all\` أو \`transition-colors\` أو \`transition-transform\`.
- \`duration-200\` أو \`duration-300\` (الوقت بالملي ثانية).
- \`ease-in-out\` أو \`ease-out\` (منحنى التسارع).

\`\`\`tsx
<!-- كارت يتمدد ويرتفع بنعومة فائقة عند مرور الماوس -->
<div className="transform transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-2xl">
  محتوى ناعم جداً
</div>
\`\`\`

---

## خامساً: التحريك المستمر بـ Keyframes وتأثيرات الهيكل العظمي (Skeleton Shimmer)

### 1. الأنيميشن الجاهز المدمج:
- \`animate-spin\`: دوران مستمر لمؤشرات التحميل (Loading Spinners).
- \`animate-pulse\`: وميض ناعم لهياكل التحميل (Skeleton Skeletons).
- \`animate-bounce\`: قفز لطيف لجذب الانتباه.

\`\`\`tsx
<!-- بطاقة تحميل Skeleton أثناء جلب البيانات في React -->
<div className="animate-pulse space-y-4 p-6 border rounded-3xl bg-slate-50">
  <div className="h-6 w-1/3 bg-slate-200 rounded-lg"></div>
  <div className="h-4 w-full bg-slate-200 rounded-lg"></div>
  <div className="h-4 w-2/3 bg-slate-200 rounded-lg"></div>
</div>
\`\`\`

### 2. تعريف أنيميشن مخصص في Tailwind v4 (@theme):
في ملف \`index.css\`:
\`\`\`css
@import "tailwindcss";

@theme {
  --animate-shimmer: shimmer 2s infinite linear;

  @keyframes shimmer {
    0% { transform: translateX(100%); }
    100% { transform: translateX(-100%); }
  }
}
\`\`\`
وتستخدمه مباشرة في الـ JSX: \`animate-shimmer\`!

---

## سادساً: مشروع تطبيقي متكامل: كارت متجر إلكتروني يجمع كافة التفاعلات

تعال نجمع كل التقنيات في مكون كارت لمتجر إلكتروني:

\`\`\`tsx
import React from 'react';

export function ProductShowcaseCard() {
  return (
    <div className="group relative w-full max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500 hover:shadow-2xl" dir="rtl">
      
      {/* شارة الخصم مع نبض لوني */}
      <span className="absolute top-8 right-8 z-10 inline-flex items-center gap-1 rounded-full bg-rose-500 px-3 py-1 text-xs font-black text-white shadow-md shadow-rose-500/30">
        خصم 30%
      </span>

      {/* حاوية الصورة مع تكبير ناعم للصورة فقط */}
      <div className="relative h-56 w-full overflow-hidden rounded-2xl bg-slate-100">
        <img
          src="/keyboard.png"
          alt="كيبورد ميكانيكي"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
      </div>

      {/* تفاصيل المنتج */}
      <div className="mt-5 space-y-2 text-right">
        <span className="text-xs font-bold text-indigo-600">إلكترونيات واكسسوارات</span>
        <h4 className="text-base font-black text-slate-800 transition-colors group-hover:text-indigo-600">
          لوحة مفاتيح ميكانيكية مخصصة للمطورين
        </h4>
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-black text-slate-900">1,250 ج.م</span>
          
          {/* زر الشراء يظهر ويتمدد بنعومة */}
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md transition-all duration-200 hover:bg-indigo-700 active:scale-95">
            <span>أضف للسلة</span>
            <span className="transition-transform duration-200 group-hover:rotate-12">+</span>
          </button>
        </div>
      </div>
    </div>
  );
}
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص تفاعلية الواجهة

- استخدم \`focus-visible:\` بدلاً من \`focus:\` لحماية تجربة مستخدمي الفأرة واللمس.
- استخدم \`group\` و \`group-hover\` لربط تفاعل الكارت بالأيقونات والنصوص الداخلية.
- سمّ المجموعات بـ \`group/{name}\` عندما تتعدد المجموعات المتداخلة.
- اعتمد على \`peer\` لتصميم الـ Floating Labels والـ Form Checkboxes دون كود JS إضافي.
- نسق الانتقالات بـ \`transition-all duration-300 ease-out\` لراحة العين وتفادي القفزات البصرية.

في **الدرس السادس والأخير (الدرس 6)**، هنكشف أسرار: **نظام الوضع الليلي (Dark Mode) في React مع Context API، الدعم الكامل للعربية (RTL)، وتقنيات الإنتاج وضغط الحجم.** 🚀
`,
};

export const articleTailwindDoc06: StaticArticle = {
  id: 'static-tailwind-doc-06',
  slug: 'tailwind-docs-06-dark-mode-rtl-production-optimization',
  title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 6): الوضع الليلي (Dark Mode)، دعم العربية RTL، وضغط الإنتاج',
  excerpt: 'الدليل النهائي لاحتراف تيلويند في الإنتاج: بناء Dark Mode Engine كامل في React بـ Context API و LocalStorage، الدعم العربي الصارم بـ RTL و Start/End، وفحص الأداء مع محرك Oxide.',
  description: 'دليل شامل لتفعيل الوضع الليلي Dark Mode في React، تطبيق قواعد اللغة العربية الكاملة RTL بـ Tailwind CSS v4، وضغط الكود للإنتاج وتحقيق أعلى أداء بالعامية المصرية.',
  category: 'CSS',
  tags: ['Tailwind CSS', 'React', 'Dark Mode', 'RTL', 'Performance', 'Production'],
  keywords: [
    'تيلويند دارك مود dark mode react',
    'Tailwind RTL عربي',
    'تبديل الثيم في رياكت',
    'Tailwind production performance',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/modern-css-tailwind.jpg',
  coverAlt: 'توثيق Tailwind CSS v4 الدرس 6 الوضع الليلي والدعم العربي والإنتاج',
  isFeatured: true,
  tableOfContents: [
    { id: 'dark-mode-architecture', title: 'أولاً: معمارية الوضع الليلي في Tailwind: كيف تعمل بادئة dark:؟', level: 2 },
    { id: 'react-theme-context', title: 'ثانياً: بناء محرك Dark Mode كامل في React عبر Context API و LocalStorage', level: 2 },
    { id: 'theme-toggle-component', title: 'ثالثاً: تصميم مكون زر تبديل الوضع النهاري والليلي (ThemeToggle)', level: 2 },
    { id: 'rtl-arabic-mastery', title: 'رابعاً: الدعم العربي الصارم (Full RTL): استبدال Left/Right بـ Start/End', level: 2 },
    { id: 'performance-zero-runtime', title: 'خامساً: أداء الإنتاج ومفهوم Zero-Runtime CSS في محرك Oxide', level: 2 },
    { id: 'nextjs-shadcn-integration', title: 'سادساً: التوسع نحو Next.js و shadcn/ui وتجهيز مستقبلك المهني', level: 2 },
    { id: 'curriculum-conclusion', title: 'سابعاً: الخاتمة وخارطة طريق مهندس الواجهات المتكامل', level: 2 },
  ],
  faq: [
    {
      question: 'كيف يتأكد كود الـ React من تفضيل النظام الافتراضي (Dark أو Light) قبل فتح التطبيق؟',
      answer: 'باستخدام واجهة المتصفح البرمجية window.matchMedia("(prefers-color-scheme: dark)").matches؛ فإذا كان نظام ويندوز أو ماك مضبوطاً على النمط الداكن يتم تفعيل dark تلقائياً.',
    },
    {
      question: 'ليه بنكتب ms-4 و ps-4 بدل ml-4 و pl-4 في الواجهات العربية؟',
      answer: 'لأن s تعني Start و e تعني End؛ في الواجهات العربية (dir="rtl") البداية هي اليمين والنهاية هي اليسار تلقائياً، مما يمنع انعكاس التصميم الخاطئ بدون شروط معقدة.',
    },
    {
      question: 'هل يؤثر حجم كود تيلويند على سرعة تحميل الموقع في الـ Production؟',
      answer: 'لا إطلاقاً! محرك تيلويند يقوم بالـ Tree-shaking الذاتي وتوليد فقط الكلاسات التي استخدمتها بالفعل في ملفات الـ JSX، ليخرج ملف الـ CSS النهائي بحجم بالغ الصغر يتراوح غالباً بين 10KB إلى 20KB فقط.',
    },
  ],
  relatedSlugs: [
    'tailwind-docs-05-interactive-states-group-peer-animations',
    'modern-frontend-architecture-state-management-component-design',
    'web-performance-core-web-vitals-speed-optimization',
  ],
  seo: {
    title: 'توثيق Tailwind CSS v4 الدرس 6: Dark Mode و RTL والإنتاج',
    description: 'تعلم بناء نظام الوضع الليلي المتكامل في React مع تيلويند، القواعد الصارمة لدعم العربية RTL، وأسرار الأداء العالي في الإنتاج.',
    keywords: ['Tailwind Dark Mode', 'React Theme Context', 'Tailwind RTL', 'CSS Performance', 'Oxide Engine'],
  },
  content: `أهلاً بيك في **الدرس السادس والأخير من مسار توثيق Tailwind CSS v4 بالبلدي**. 👑

وصلنا للمحطة الختامية التي تحولك من مجرد مبرمج يعرف أسماء الكلاسات إلى **مهندس واجهات أمامية قادر على بناء تطبيقات بمستوى كبرى الشركات العالمية**.

النهارده هنتعلم:
1. إزاي نبني **نظام Dark Mode تفاعلي متكامل** في React يحفظ اختيار المستخدم ويتعرف على نظام تشغيله.
2. القواعد الصارمة لدعم **اللغة العربية (RTL)** باحترافية وبدون أخطاء انعكاس.
3. معايير الأداء والـ **Production Optimization** لضمان سرعة فائقة في مؤشرات Core Web Vitals.

---

## أولاً: معمارية الوضع الليلي في Tailwind: كيف تعمل بادئة dark:؟

في Tailwind، بمجرد وضع كلاس \`dark\` على عنصر \`<html>\` الرئيسي، كل الفئات التي تبدأ ببادئة \`dark:\` تتفعل تلقائياً في كافة أرجاء موقعك!

\`\`\`tsx
<!-- في الوضع النهاري: خلفية بيضاء ونصوص داكنة
     في الوضع الليلي (dark:): خلفية شديدة السواد ونصوص فاتحة -->
<div className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 transition-colors">
  محتوى يتكيف تلقائياً مع الثيم المفضل للمستخدم!
</div>
\`\`\`

---

## ثانياً: بناء محرك Dark Mode كامل في React عبر Context API و LocalStorage

تعال نبني سياق حالة هندسي نظيف (Theme Context) يمكنك استخدامه في أي تطبيق React أو Next.js:

أنشئ ملف \`src/context/ThemeContext.tsx\`:

\`\`\`tsx
import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // قراءة الثيم المحفوظ في LocalStorage
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('khamsa_app_theme') as Theme;
      if (saved) return saved;
    }
    return 'system';
  });

  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = () => {
      let activeIsDark = false;

      if (theme === 'system') {
        activeIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      } else {
        activeIsDark = theme === 'dark';
      }

      if (activeIsDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }

      setIsDark(activeIsDark);
    };

    applyTheme();

    // حفظ في LocalStorage
    localStorage.setItem('khamsa_app_theme', theme);

    // الاستماع لتغييرات النظام في حال اختيار system
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = () => applyTheme();
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
\`\`\`

---

## ثالثاً: تصميم مكون زر تبديل الوضع النهاري والليلي (ThemeToggle)

الآن أصبح استخدام الزرار في غاية السهولة والمتعة:

\`\`\`tsx
import React from 'react';
import { useTheme } from '@/context/ThemeContext';

export function ThemeToggle() {
  const { theme, setTheme, isDark } = useTheme();

  return (
    <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
      <button
        onClick={() => setTheme('light')}
        className={\`px-3 py-1.5 rounded-xl text-xs font-bold transition-all \${
          theme === 'light'
            ? 'bg-white text-indigo-600 shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
        }\`}
      >
        ☀️ نهاري
      </button>

      <button
        onClick={() => setTheme('dark')}
        className={\`px-3 py-1.5 rounded-xl text-xs font-bold transition-all \${
          theme === 'dark'
            ? 'bg-slate-900 text-cyan-400 shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-100'
        }\`}
      >
        🌙 ليلي
      </button>

      <button
        onClick={() => setTheme('system')}
        className={\`px-3 py-1.5 rounded-xl text-xs font-bold transition-all \${
          theme === 'system'
            ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-cyan-400 shadow-sm'
            : 'text-slate-600 dark:text-slate-400'
        }\`}
      >
        💻 تلقائي
      </button>
    </div>
  );
}
\`\`\`

---

## رابعاً: الدعم العربي الصارم (Full RTL): استبدال Left/Right بـ Start/End

لبناء موقع عربي قياسي لا ينكسر:

### 1. ضبط اتجاه الوثيقة:
\`\`\`html
<html lang="ar" dir="rtl">
\`\`\`

### 2. القواعد المنطقية الذهبية في كلاسات تيلويند:
| الكلاس القديم (تجنبه في العربي) | الكلاس المنطقي الحديث (استخدمه دائماً) | النتيجة في الواجهة العربية |
| :--- | :--- | :--- |
| \`ml-4\` (Margin Left) | **\`ms-4\` (Margin Start)** | يترك مسافة على **اليمين** تلقائياً |
| \`mr-4\` (Margin Right) | **\`me-4\` (Margin End)** | يترك مسافة على **اليسار** تلقائياً |
| \`pl-6\` (Padding Left) | **\`ps-6\` (Padding Start)** | مسافة داخلية من **اليمين** |
| \`pr-6\` (Padding Right) | **\`pe-6\` (Padding End)** | مسافة داخلية من **اليسار** |
| \`text-left\` | **\`text-start\`** | محاذاة لليمين في العربي ولليسار في الإنجليزي |
| \`text-right\` | **\`text-end\`** | محاذاة لليسار في العربي ولليمين في الإنجليزي |

\`\`\`tsx
<!-- مكون متوافق عربياً وإنجليزياً بنسبة 100% بدون أي كود شرطي! -->
<div className="flex items-center gap-3 ps-4 pe-6 py-3 border-s-4 border-indigo-600 bg-slate-50 dark:bg-slate-800 text-start">
  <span className="font-bold text-sm">تنبيه باللغة العربية متناسق الحواف تماماً</span>
</div>
\`\`\`

---

## خامساً: أداء الإنتاج ومفهوم Zero-Runtime CSS في محرك Oxide

Tailwind CSS هو إطار عمل **Zero-Runtime**:
- لا توجد مكتبة جافاسكريبت تعمل في متصفح المستخدم لحساب التنسيق (عكس Styled Components القديمة).
- محرك **Oxide** يقوم أثناء الـ \`vite build\` بتحليل كل ملفاتك، واستخراج فقط الكلاسات المستخدمة بالفعل، وضغطها في ملف \`dist/assets/index.css\` خفيف للغاية.
- التصفح فائق السرعة، ومؤشر **Cumulative Layout Shift (CLS)** يساوي صفراً لأن التنسيقات ثابتة مسبقاً في الرأس.

---

## سادساً: التوسع نحو Next.js و shadcn/ui وتجهيز مستقبلك المهني

المهارات التي اكتسبتها في هذه السلسلة تؤهلك فوراً لـ:
1. **استخدام مكتبة shadcn/ui:** أصبحت تفهم كل سطر فيها (cva, cn, Radix Primitives).
2. **الانتقال لـ Next.js App Router:** نفس طريقة كتابة التيلويند تعمل بكفاءة مع Server Components و Client Components.
3. **تصميم Design System لشركتك:** بناء مكتبة أزرار ونماذج وكروت متناسقة تماماً.

---

## سابعاً: الخاتمة وخارطة طريق مهندس الواجهات المتكامل

مبروك يا صديقي! 🎓 لقد أتممت بنجاح **المسار الكامل لتوثيق Tailwind CSS v4 مع React**:
- فهمت معمارية محرك Oxide والربط الحديث المباشر مع Vite 6 بدون PostCSS.
- احترفت مقياس المسافات الرياضي والألوان والدلالات.
- تغلبت على فخ الـ Content Scanner وأتقنت دالة \`cn()\` لحل صراع الكلاسات.
- بنيت مكوناتك المعمارية بنمط \`cva\` القياسي ومكتبات التصميم.
- أضفت الحياة والحركة بـ \`group\` و \`peer\` والـ Keyframes.
- وأخيراً، أطلقت محرك Dark Mode كامل ودعمت اللغة العربية RTL وفق أعلى المعايير العالمية.

أنت الآن مسلح بأحدث أدوات الفرونت إند في العالم لسنة 2026. انطلق وابنِ مشاريعك القادمة بثقة واحترافية! 🚀
`,
};
