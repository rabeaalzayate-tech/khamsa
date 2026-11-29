import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleTailwindDoc01: StaticArticle = {
  id: 'static-tailwind-doc-01',
  slug: 'tailwind-docs-01-v4-vite-setup-architecture',
  title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 1): معمارية الإصدار الجديد والتكامل المباشر مع Vite و React',
  excerpt: 'ثورة Tailwind CSS v4 مع React و Vite: وداعاً لـ tailwind.config.js و PostCSS، محرك Oxide الخارق بـ Rust، تثبيت @tailwindcss/vite، وسطر @import "tailwindcss" وسر توجيه @theme.',
  description: 'دليل عملي مفصل يشرح معمارية Tailwind CSS v4 الجديدة كلياً، كيفية ربطه مع Vite و React بدون ملفات إعدادات معقدة، وميزة @theme لتعريف الألوان والخطوط مباشرة في CSS بالعامية المصرية.',
  category: 'CSS',
  tags: ['Tailwind CSS', 'Vite', 'React', 'Front-End', 'CSS Framework', 'Modern Web'],
  keywords: [
    'تيلويند 4 مع فيت',
    'Tailwind CSS v4 Vite setup',
    'ربط تيلويند مع رياكت الجديد',
    '@tailwindcss/vite',
    'Oxide engine Rust',
    '@theme tailwind v4',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/modern-css-tailwind.jpg',
  coverAlt: 'توثيق Tailwind CSS v4 الدرس 1 الربط مع Vite و React والمحرك الجديد',
  isFeatured: true,
  tableOfContents: [
    { id: 'v4-revolution', title: 'أولاً: ثورة Tailwind CSS v4: محرك Oxide والانتقال إلى Rust', level: 2 },
    { id: 'goodbye-configs', title: 'ثانياً: وداعاً tailwind.config.js و postcss.config.js (فلسفة Zero-Config)', level: 2 },
    { id: 'vite-installation', title: 'ثالثاً: خطوات التثبيت الحديثة مع Vite 6 و React 19 خطوة بخطوة', level: 2 },
    { id: 'css-import-theme', title: 'رابعاً: استدعاء @import "tailwindcss" وسر توجيه @theme الجديد في CSS', level: 2 },
    { id: 'v3-vs-v4-comparison', title: 'خامساً: جدول مقارنة معماري شامل بين Tailwind v3 القديم و Tailwind v4 الحديث', level: 2 },
    { id: 'troubleshooting-vite', title: 'سادساً: مشاكل شائعة عند الربط مع Vite وحلولها الهندسية', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص المهندس', level: 2 },
  ],
  faq: [
    {
      question: 'هل أحتاج لإنشاء ملف tailwind.config.js أو postcss.config.js في Tailwind v4؟',
      answer: 'لا نهائياً! الإصدار الرابع تخلص تماماً من ملفات الـ config الوسيطة و PostCSS، وأصبح يعتمد على Vite Plugin مدمج ومباشر اسمه @tailwindcss/vite.',
    },
    {
      question: 'إزاي أضيف ألوان مخصصة أو خط عربي جديد في مشروعي بدون ملف config؟',
      answer: 'باستخدام توجيه @theme الجديد داخل ملف الـ CSS نفسه؛ يمكنك كتابة --color-brand: #6366f1; أو --font-cairo: "Cairo", sans-serif; وستتعرف عليها كل فئات تيلويند فوراً.',
    },
    {
      question: 'ليه محرك Oxide الجديد المكتوب بـ Rust أسرع بـ 10 أضعاف؟',
      answer: 'لأنه يقوم بالمسح الضوئي (Scanning) للملفات وتوليد الـ CSS على مستوى الـ Bytecode في الذاكرة دون المرور بمفسر الجافاسكريبت البطيء، مما يجعل زمن التحديث اللحظي (HMR) شبه فوري (0.1ms).',
    },
  ],
  relatedSlugs: [
    'tailwind-docs-02-core-utility-system-design-tokens',
    'modern-css-mastery-tailwind-design-systems-responsive-ui',
    'react-docs-01-mental-model-virtual-dom',
  ],
  seo: {
    title: 'توثيق Tailwind CSS v4 الدرس 1: الربط الجديد مع Vite و React',
    description: 'تعلم الطريقة الرسمية الجديدة لربط Tailwind CSS v4 مع Vite و React بدون PostCSS أو tailwind.config.js، وافهم محرك Oxide وتوجيه @theme.',
    keywords: ['Tailwind CSS v4', 'Vite', 'React 19', '@tailwindcss/vite', 'Oxide Engine', 'CSS @theme'],
  },
  content: `أهلاً بيك في **الدرس الأول من توثيق Tailwind CSS v4 الرسمي بالبلدي على خمسة برمجة**. 🚀

لو كنت بتستخدم Tailwind CSS في السنوات الماضية، فانسَ تقريباً كل طقوس التثبيت القديمة! مع إطلاق **Tailwind CSS v4**، أعاد فريق التطوير كتابة إطار العمل بالكامل من الصفر. تم بناء محرك خارق جديد تماماً بلغة Rust اسمه **Oxide Engine**، وتم التخلص من طبقات الـ PostCSS وملفات الإعدادات المعقدة.

في هذا الدرس، هنتعلم إزاي نربط Tailwind v4 مع **React و Vite** بالطريقة القياسية الحديثة في أقل من دقيقة، وهنفهم التغييرات المعمارية العميقة تحت الغطاء.

---

## أولاً: ثورة Tailwind CSS v4: محرك Oxide والانتقال إلى Rust

زمان في Tailwind v3، كان المحرك مكتوب بـ JavaScript ويعتمد على PostCSS علشان يحلل ملفاتك، وده كان بيسبب:
- بطء ملحوظ في مشاريع React الكبيرة عند عمل الـ Build.
- استهلاك ذاكرة عالي.
- تعقيدات في تكامل الـ Tooling بين Webpack و Vite و Next.js.

### في Tailwind v4:
تم نقل كل الحسابات الثقيلة إلى **محرك Oxide المبني بلغة Rust**:
1. **سرعة خارقة:** الـ Build الكامل بقى أسرع بما يصل لـ **10 إلى 30 ضعفاً**!
2. **تحديث لحظي فوري (Zero-Latency HMR):** بمجرد كتابة كلاس جديد في React JSX، التغيير بيظهر في المتصفح في أقل من 1 ملي ثانية.
3. **تكامل مباشر مع Vite:** بدون وسيط PostCSS.

---

## ثانياً: وداعاً tailwind.config.js و postcss.config.js (فلسفة Zero-Config)

أهم نقلة نوعية هتلاحظها هي **Zero-Config By Default**:
- ❌ **لا يوجد \`postcss.config.js\`:** لم نعد بحاجة إليه على الإطلاق مع Vite.
- ❌ **لا يوجد \`tailwind.config.js\`:** لن تحتاج لكتابة كائن JavaScript ضخم عشان تضيف لون أو خط.
- ❌ **لا يوجد مصفوفة \`content: [...]\`:** المحرك الجديد بيكتشف تلقائياً كل ملفات الـ JSX والـ TSX والـ HTML داخل مجلد مشروعك في رمشة عين!

كل شيء أصبح مكانه الطبيعي هو **ملف الـ CSS نفسه** عبر مواصفات الويب الحديثة (Modern CSS Standards).

---

## ثالثاً: خطوات التثبيت الحديثة مع Vite 6 و React 19 خطوة بخطوة

تعال نبني مشروع React و Vite جديد وندمج فيه Tailwind v4 بأحدث طريقة:

### 1. إنشاء المشروع (لو مش عندك مشروع بالفعل):
\`\`\`bash
npm create vite@latest my-react-app -- --template react-ts
cd my-react-app
\`\`\`

### 2. تثبيت Tailwind v4 والمكون المباشر لـ Vite:
\`\`\`bash
npm install tailwindcss @tailwindcss/vite
\`\`\`

> [!IMPORTANT]
> لاحظ إننا ثبتنا حزمتين فقط: \`tailwindcss\` و \`@tailwindcss/vite\`. **لم نقم بتثبيت postcss أو autoprefixer**، لأن الإضافة الجديدة بتقوم بكل المهام دي داخلياً بأعلى كفاءة وبمحرك Rust مدمج!

---

### 3. تعديل ملف \`vite.config.ts\`:
افتح ملف \`vite.config.ts\` واستورد \`tailwindcss\` من \`@tailwindcss/vite\` وضيفها داخل مصفوفة الـ plugins:

\`\`\`typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// إعداد Vite الحديث مع Tailwind CSS v4
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <-- السطر السحري الجديد هنا فقط!
  ],
});
\`\`\`

---

## رابعاً: استدعاء @import "tailwindcss" وسر توجيه @theme الجديد في CSS

افتح ملف الـ CSS الأساسي لمشروعك (غالباً \`src/index.css\` أو \`src/App.css\`).

### 1. الكود الأساسي:
امسح كل الأسطر القديمة واكتب السطر ده فقط في أول سطر:

\`\`\`css
@import "tailwindcss";
\`\`\`

سطر واحد فقط استبدل الأسطر الثلاثة القديمة (\`@tailwind base;\` و \`@tailwind components;\` و \`@tailwind utilities;\`)!

---

### 2. سر توجيه \`@theme\` في CSS:
لو شركتك ليها ألوان خاصة وخطوط عربية مخصصة، زمان كنت بتفتح \`tailwind.config.js\` وتكتب \`theme: { extend: { ... } }\`.
الآن في v4، **التخصيص بيتكتب مباشرة في الـ CSS**:

\`\`\`css
@import "tailwindcss";

/* تعريف ثيم علامتك التجارية في الـ CSS مباشرة */
@theme {
  --color-brand-primary: #6366f1;
  --color-brand-accent: #06b6d4;
  --color-brand-dark: #0f172a;

  --font-cairo: 'Cairo', system-ui, sans-serif;
  --font-tajawal: 'Tajawal', sans-serif;

  --radius-custom: 1.25rem;
}
\`\`\`

بمجرد كتابة السطور دي، محرك Tailwind هيولد لك تلقائياً كل الفئات الآتية:
- \`bg-brand-primary\`, \`text-brand-primary\`, \`border-brand-primary\`
- \`font-cairo\`, \`font-tajawal\`
- \`rounded-custom\`

---

## خامساً: جدول مقارنة معماري شامل بين Tailwind v3 القديم و Tailwind v4 الحديث

| وجه المقارنة | Tailwind CSS v3 (الجيل السابق) | Tailwind CSS v4 (الجيل الحديث 2025/2026) |
| :--- | :--- | :--- |
| **لغة المحرك الأساسي** | JavaScript (بطيء نسبياً) | **Rust (Oxide Engine فائق السرعة)** |
| **التكامل مع Vite** | يتطلب PostCSS و Autoprefixer وسيطين | **Plugin مباشر أصلي \`@tailwindcss/vite\`** |
| **ملف الإعدادات** | إلزامي: \`tailwind.config.js\` | **❌ لا يوجد، الإعدادات أصبحت داخل CSS** |
| **ملف PostCSS** | إلزامي: \`postcss.config.js\` | **❌ لا يوجد** |
| **استدعاء الـ CSS** | 3 أسطر \`@tailwind ...\` | **سطر واحد: \`@import "tailwindcss";\`** |
| **تحديد مسارات الملفات** | مصفوفة \`content: [...]\` يدوية | **تلقائي بالكامل (Auto-detected)** |
| **تخصيص الثيم** | كائنات JS معقدة في config | **توجيه \`@theme\` بمتغيرات CSS القياسية** |

---

## سادساً: مشاكل شائعة عند الربط مع Vite وحلولها الهندسية

### 1. المتصفح لا يعرض الكلاسات الجديدة بعد الحفظ:
- **السبب:** تأكد أن ملف الـ CSS مستورد بالفعل داخل نقطة الدخول \`src/main.tsx\`:
\`\`\`tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css'; // <-- إلزامي ليتم تحميل Tailwind
\`\`\`

### 2. خطأ: \`Cannot find package '@tailwindcss/vite'\`:
- **السبب:** عدم تثبيت الإضافة الخاصة بـ Vite.
- **الحل:** شغل الأمر: \`npm install @tailwindcss/vite\`.

---

## سابعاً: الخلاصة وقائمة فحص المهندس

- في Tailwind v4، انتهى عصر ملفات الإعدادات المتفرقة؛ **كل شيء يعيش في CSS و Vite**.
- التثبيت يتطلب حزمتين فقط: \`tailwindcss\` و \`@tailwindcss/vite\`.
- في \`vite.config.ts\`: أضف \`tailwindcss()\` في الـ plugins.
- في \`src/index.css\`: اكتب \`@import "tailwindcss";\`.
- لإضافة ألوانك وخطوطك، استخدم توجيه \`@theme\` مباشرة.

في **الدرس القادم (الدرس 2)**، هنتعمق في: **منظومة الـ Utilities، مقياس المسافات الرياضي، الألوان والدلالات، التجاوب Mobile-First، والقيم المخصصة اللحظية Arbitrary Values \`[value]\`.** 🚀
`,
};

export const articleTailwindDoc02: StaticArticle = {
  id: 'static-tailwind-doc-02',
  slug: 'tailwind-docs-02-core-utility-system-design-tokens',
  title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 2): منظومة الـ Utilities، مقياس المسافات، الألوان والتجاوب',
  excerpt: 'فلسفة Utility-First في الويب الحديث: مقياس المسافات الرياضي من 0 لـ 96، ألوان Tailwind الدلالية ودرجاتها، القيم المخصصة Arbitrary Values [120px]، ونقاط التجاوب Mobile-First.',
  description: 'دليل عملي يشرح منظومة فئات المساعدة Utilities في Tailwind CSS v4، حسابات الهوامش Margin و Padding، الألوان والشفافية، والقيم الحرة Arbitrary Values ونقاط التجاوب بالعامية المصرية.',
  category: 'CSS',
  tags: ['Tailwind CSS', 'CSS', 'Front-End', 'Spacing Scale', 'Responsive Design', 'Design Tokens'],
  keywords: [
    'تيلويند فئات المساعدة',
    'Tailwind Spacing scale',
    'Arbitrary values tailwind',
    'Breakpoints tailwind mobile first',
    'ألوان تيلويند',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 25,
  coverImage: '/images/articles/modern-css-tailwind.jpg',
  coverAlt: 'توثيق Tailwind CSS v4 الدرس 2 منظومة الـ Utilities والمسافات والألوان',
  isFeatured: true,
  tableOfContents: [
    { id: 'utility-first-philosophy', title: 'أولاً: فلسفة Utility-First: لماذا توفر 80% من وقت كتابة الـ CSS؟', level: 2 },
    { id: 'spacing-scale-math', title: 'ثانياً: مقياس المسافات (Spacing Scale): المعادلة الحسابية للـ Margins والـ Paddings', level: 2 },
    { id: 'color-palette-opacity', title: 'ثالثاً: منظومة الألوان ودرجاتها (50..950) والشفافية الفورية (Opacity Slash)', level: 2 },
    { id: 'arbitrary-values', title: 'رابعاً: القيم المخصصة اللحظية (Arbitrary Values) بقوسين [value]', level: 2 },
    { id: 'responsive-mobile-first', title: 'خامساً: نقاط التجاوب (Breakpoints) وفلسفة Mobile-First في Tailwind', level: 2 },
    { id: 'layout-flex-grid-shortcuts', title: 'سادساً: اختصارات الـ Flexbox و Grid وسرعة التوزيع اليومي', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وتحدي تطبيقي سريع', level: 2 },
  ],
  faq: [
    {
      question: 'رقم المسافة في تيلويند (زي p-4 أو m-8) بيساوي كام بكسل بالضبط؟',
      answer: 'المعادلة الذهبية: اضرب الرقم في 4 بكسل (أو اقسم على 4 لتحصل على rem). مثال: p-1 = 4px، p-4 = 16px (1rem)، p-8 = 32px (2rem).',
    },
    {
      question: 'إزاي أعمل شفافية للون الخلفية بدون التأثير على شفافية النص اللي جواه؟',
      answer: 'في Tailwind بنستخدم علامة الشرطة المائلة / متبوعة بالنسبة: bg-indigo-600/20 ستعطيك خلفية بلون أزرق بنفسجي بشفافية 20% فقط بينما يظل النص بداخلها واضحاً بنسبة 100%.',
    },
    {
      question: 'ليه كتابة md:flex بتأثر على الديسكتوب بس ومش بتأثر على الموبايل؟',
      answer: 'لأن Tailwind يتبع نظام Mobile-First تماماً؛ فئات مثل md: تعني @media (min-width: 768px)، وتطبق فقط عند وصول الشاشة لـ 768px فما فوق وتظل سارية ما لم تلغها نقطة تجاوب أكبر.',
    },
  ],
  relatedSlugs: [
    'tailwind-docs-01-v4-vite-setup-architecture',
    'tailwind-docs-03-react-dynamic-classes-cn-pattern',
    'css-docs-06-css-grid-mastery',
  ],
  seo: {
    title: 'توثيق Tailwind CSS v4 الدرس 2: أدوات Utilities والمسافات والألوان',
    description: 'افهم الحسابات الرياضية للمسافات في تيلويند، الشفافية الحديثة بالـ slash، نقاط التجاوب Mobile-First، والقيم الحرة المخصصة [value].',
    keywords: ['Tailwind Utilities', 'Spacing Scale', 'Arbitrary Values', 'Responsive Breakpoints', 'Color Tokens'],
  },
  content: `أهلاً بيك في **الدرس الثاني من توثيق Tailwind CSS v4 بالبلدي**. 🎯

بعد ما ربطنا Tailwind v4 مع Vite و React في الدرس الأول، تعال نفهم اللغة اليومية اللي هتتكلم بيها مع شاشتك: **منظومة فئات المساعدة (Utility Classes)**.

كتير من المطورين لما بيشوفوا كود Tailwind لأول مرة بيقولوا: *"إيه كل الكلاسات دي في الـ HTML؟ ده كأنه Inline Styles!"* — في هذا الدرس هنثبتلك بالدليل الهندسي ليه تيلويند أفضل بمراحل ضخمة من Inline Styles، وإزاي مقياس المسافات والألوان بيحافظ على تناسق التصميم بنسبة 100%.

---

## أولاً: فلسفة Utility-First: لماذا توفر 80% من وقت كتابة الـ CSS؟

في الطريقة التقليدية (Semantic CSS)، كنت بتضيع وقتك في:
1. اختراع أسماء كلاسات غريبة (\`.sidebar-card-wrapper-inner\`).
2. التنقل المستمر بين ملف الـ JSX وملف الـ CSS.
3. الخوف من حذف كود قديم في الـ CSS لا يبوظ صفحة تانية في المشروع!

### في Tailwind CSS:
- **لا تخرج من ملف المكون:** بتكتب التنسيق وأنت بتكتب منطق الـ React component.
- **حجم الـ CSS ثابت:** مهما زاد عدد صفحات موقعك من 10 صفحات لـ 500 صفحة، حجم ملف الـ CSS النهائي يظل صغيراً جداً (غالباً أقل من 15KB مضغوطاً) لأن نفس الكلاسات (\`p-4\`, \`flex\`) يُعاد استخدامها في كل مكان.
- **تعديل بدون خوف:** لما تعدل كلاس على زرار، أنت واثق بنسبة 100% إنك مش بتأثر على أي زرار تاني في الموقع.

---

## ثانياً: مقياس المسافات (Spacing Scale): المعادلة الحسابية للـ Margins والـ Paddings

مقياس المسافات في تيلويند مش أرقام عشوائية، دي **معادلة رياضية ثابتة**:
\`القيمة بالبكسل = الرقم × 4px\`
\`القيمة بالـ rem = الرقم ÷ 4\`

| الكلاس | القيمة الرياضية | المكافئ بالبكسل (افتراضاً) | الاستخدام الهندسي الشائع |
| :--- | :--- | :--- | :--- |
| **\`p-0\`** | \`0px\` | \`0px\` | تصفير المسافات تماماً |
| **\`p-1\`** | \`0.25rem\` | \`4px\` | مسافات دقيقة جداً بين الأيقونة والنص |
| **\`p-2\`** | \`0.5rem\` | \`8px\` | مسافات داخلية للأزرار الصغيرة والشارات |
| **\`p-3\`** | \`0.75rem\` | \`12px\` | مسافات داخلية لحقول الإدخال |
| **\`p-4\`** | \`1rem\` | \`16px\` | البادينج القياسي الطبيعي في الكروت |
| **\`p-6\`** | \`1.5rem\` | \`24px\` | فواصل مريحة بين عناصر الأقسام |
| **\`p-8\`** | \`2rem\` | \`32px\` | هوامش واسعة للكروت الكبيرة |
| **\`p-12\`** | \`3rem\` | \`48px\` | فواصل رئيسية بين أقسام الصفحة |

### الاتجاهات المنطقية لدعم العربية:
- \`pt-*\` / \`pb-*\`: أعلى وأسفل.
- \`px-*\`: المحور الأفقي كاملاً.
- \`py-*\`: المحور الرأسي كاملاً.
- \`ps-*\` (Padding Start): في الواجهات العربية يعني **اليمين** تلقائياً.
- \`pe-*\` (Padding End): في الواجهات العربية يعني **اليسار** تلقائياً.

---

## ثالثاً: منظومة الألوان ودرجاتها (50..950) والشفافية الفورية (Opacity Slash)

تيلويند بيمتلك واحدة من أجمل باليتات الألوان في تاريخ التصميم. كل لون متدرج من **50 (الأفتح جداً)** إلى **950 (الأغمق جداً القريب من السواد)**:

\`\`\`tsx
<div className="bg-slate-50 text-slate-900 border border-slate-200">
  كارت بألوان رمادية متناسقة ومريحة للعين
</div>
\`\`\`

### ميزة الشفافية الفورية (Opacity Modifier):
بدل ما تكتب \`rgba()\`، ضيف علامة \`/\` بعد اسم اللون مباشرة مع نسبة الشفافية:

\`\`\`tsx
<!-- خلفية بلون indigo وشفافية 10% وحدود بشفافية 30% -->
<div className="bg-indigo-600/10 border border-indigo-600/30 text-indigo-600 p-4 rounded-2xl">
  صندوق تنبيه خافت وعصري جداً
</div>
\`\`\`

---

## رابعاً: القيم المخصصة اللحظية (Arbitrary Values) بقوسين \`[value]\`

أحياناً العميل أو التصميم في Figma بيطلب مقاس غير موجود في مقياس تيلويند (مثلاً صورة بروفايل مقاسها \`87px\` بالضبط).
في تيلويند مش محتاج تفتح ملف CSS، استخدم **الأقواس المربعة \`[...]\`**:

\`\`\`tsx
<!-- عرض مخصص بالضبط 87 بكسل ولون HEX دقيق -->
<img
  src="/avatar.png"
  alt="صورة المستخدم"
  className="w-[87px] h-[87px] rounded-full border-2 border-[#10b981] shadow-[0_10px_25px_rgba(0,0,0,0.15)]"
/>
\`\`\`

حتى العمليات الحسابية \`calc()\` تقدر تكتبها مباشرة:
\`\`\`tsx
<div className="h-[calc(100vh-64px)] overflow-y-auto">
  مساحة محتوى ممتدة لكامل الشاشة ناقص ارتفاع النافبار
</div>
\`\`\`

---

## خامساً: نقاط التجاوب (Breakpoints) وفلسفة Mobile-First في Tailwind

تيلويند مبني على معمارية **Mobile-First**:
أي كلاس تكتبه بدون بادئة بيتطبق على شاشات الموبايل أولاً، ولما تسبقه بنقطة تجاوب (Breakpoint) بيتطبق فقط عندما تكبر الشاشة لتصل لهذا الحجم:

| البادئة (Prefix) | العرض الأدنى (Min-width) | نوع الشاشة المستهدفة |
| :--- | :--- | :--- |
| *(بدون بادئة)* | \`0px\` | شاشات الهواتف المحمولة |
| **\`sm:\`** | \`640px\` | الهواتف الأفقية العريضة |
| **\`md:\`** | \`768px\` | الأجهزة اللوحية (Tablets) |
| **\`lg:\`** | \`1024px\` | شاشات اللابتوب الصغيرة والعادية |
| **\`xl:\`** | \`1280px\` | شاشات الديسكتوب الكبيرة |
| **\`2xl:\`** | \`1536px\` | شاشات العرض الكبيرة وتلفزيونات 4K |

### مثال تطبيقي في React Component:
\`\`\`tsx
export function ResponsiveHero() {
  return (
    // على الموبايل: عمود واحد (grid-cols-1) وبادينج صغير (p-4)
    // على الشاشات المتوسطة: عمودين (md:grid-cols-2) وبادينج أوسع (md:p-8)
    // على الشاشات الكبيرة: 3 أعمدة (lg:grid-cols-3)
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 md:p-8">
      <div className="bg-white p-6 rounded-2xl border shadow-sm">عمود 1</div>
      <div className="bg-white p-6 rounded-2xl border shadow-sm">عمود 2</div>
      <div className="bg-white p-6 rounded-2xl border shadow-sm">عمود 3</div>
    </div>
  );
}
\`\`\`

---

## سادساً: اختصارات الـ Flexbox و Grid وسرعة التوزيع اليومي

بدل كتابة 5 أسطر CSS لسنترة عنصر:
\`\`\`tsx
<!-- سنترة مثالية أفقياً ورأسياً مع مسافة بينية 16 بكسل -->
<div className="flex items-center justify-center gap-4">
  <button className="bg-slate-200 px-4 py-2 rounded-xl">إلغاء</button>
  <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl">تأكيد</button>
</div>
\`\`\`

توزيع شبكة كروت متساوية:
\`\`\`tsx
<div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
  <div className="p-4 bg-slate-100 rounded-xl text-center">إحصائية 1</div>
  <div className="p-4 bg-slate-100 rounded-xl text-center">إحصائية 2</div>
  <div className="p-4 bg-slate-100 rounded-xl text-center">إحصائية 3</div>
  <div className="p-4 bg-slate-100 rounded-xl text-center">إحصائية 4</div>
</div>
\`\`\`

---

## سابعاً: الخلاصة وتحدي تطبيقي سريع

- **مقياس المسافات:** رقم الكلاس مضروب في 4 بكسل.
- **الألوان والشفافية:** استخدم درجات من 50 لـ 950، والشفافية بعلامة \`/20\`.
- **القيم المخصصة:** استخدم \`[value]\` عند الحاجة الماسة فقط لعدم كسر نظام التصميم.
- **التجاوب:** ابدأ دائماً بالموبايل، ثم كبر بـ \`md:\` و \`lg:\`.

في **الدرس القادم (الدرس 3)**، هندخل في صلب React: **لغز الـ Content Scanner، مخاطر الـ Dynamic String Interpolation، ودالة \`cn()\` السحرية بدمج \`clsx\` و \`tailwind-merge\`.** 🚀
`,
};
