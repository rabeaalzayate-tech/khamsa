import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleCssDoc07: StaticArticle = {
  id: 'static-css-doc-07',
  slug: 'css-docs-07-css-variables-math-pseudo-dark-mode',
  title: 'توثيق CSS3 بالبلدي (الدرس 7): المتغيرات، الدوال الحسابية، Pseudo-elements، و Dark Mode',
  excerpt: 'بناء Design Tokens بـ CSS Custom Properties، التصميم السلس بدون breakpoints عبر clamp() و min()/max()، احتراف ::before/::after، وبناء Dark/Light Mode نظيف.',
  description: 'الدليل الاحترافي لبناء أنظمة التصميم (Design Tokens) بمتغيرات CSS، واستخدام الدوال الحسابية calc و clamp و min و max، واحتراف العناصر الزائفة ::before و ::after، وبناء Dark Mode أصلي.',
  category: 'CSS',
  tags: ['CSS3', 'CSS Variables', 'Dark Mode', 'Design Tokens', 'Front-End'],
  keywords: [
    'متغيرات css variables شرح',
    'custom properties css',
    'دالة clamp و calc في css',
    'عناصر before و after css',
    'عمل dark mode بالـ css فقط',
    'design tokens css architecture',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-21T16:00:00.000Z',
  updatedAt: '2026-11-21T16:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق CSS3 بالبلدي الدرس 7 المتغيرات والوضع الليلي',
  isFeatured: true,
  tableOfContents: [
    { id: 'custom-properties-architecture', title: 'أولاً: معمارية متغيرات CSS (Custom Properties): لماذا تختلف عن متغيرات Sass؟', level: 2 },
    { id: 'math-functions-calc-min-max', title: 'ثانياً: ترسانة الدوال الحسابية: calc() و min() و max() و clamp()', level: 2 },
    { id: 'pseudo-elements-magic', title: 'ثالثاً: سحر العناصر الزائفة ::before و ::after وتأثيرات الإضاءة والأيقونات', level: 2 },
    { id: 'logical-properties-rtl-native', title: 'رابعاً: الخصائص المنطقية (Logical Properties) ودعم اللغة العربية RTL تلقائياً', level: 2 },
    { id: 'pure-css-dark-mode-engine', title: 'خامساً: محرك الوضع الليلي (Dark Mode Engine) الاحترافي بـ CSS النقية', level: 2 },
  ],
  faq: [
    {
      question: 'إيه الفرق الحقيقي بين متغيرات CSS والمتغيرات في Sass؟',
      answer: 'متغيرات Sass يتم تجميعها واستبدالها بقيم ثابتة وقت الـ Build، بينما متغيرات CSS هي كائنات حية في شجرة الـ DOM يستطيع المتصفح وجافاسكريبت تعديلها لحظياً وقت التشغيل (Runtime).',
    },
    {
      question: 'ليه الخصائص المنطقية مثل margin-inline-start أفضل من margin-left؟',
      answer: 'لأنها تتكيف تلقائياً مع اتجاه الصفحة (dir="rtl" أو "ltr"). فبدلاً من كتابة كود مخصص للعربي وآخر للإنجليزي، margin-inline-start تضع الهامش في بداية اتجاه القراءة تلقائياً.',
    },
  ],
  relatedSlugs: [
    'css-docs-06-responsive-media-container-queries',
    'css-docs-08-animations-nesting-performance-architecture',
    'css-tutorial-for-beginners',
  ],
  seo: {
    title: 'توثيق CSS3 الدرس 7: المتغيرات والدوال الحسابية وبناء Dark Mode',
    description: 'تعلم بناء Design Tokens بمتغيرات CSS، ودوال calc و clamp، والعناصر الزائفة ::before و ::after، ونظام Dark Mode نقي.',
    keywords: ['CSS Variables', 'Custom Properties', 'calc', 'clamp', '::before', 'Dark Mode', 'Logical Properties'],
  },
  content: `أهلاً بيك في **الدرس السابع من توثيق CSS3 المعتمد في خمسة برمجة بالبلدي**. 🌓

في هذا الدرس، هنتعلم إزاي نحول كود CSS من مجرد ألوان وأرقام مبعثرة، إلى **نظام تصميم هندسي متماسك (Design System)**، ونتعرف على متغيرات الـ CSS الحية، وكيف تبني نظام وضع ليلي (Dark/Light Mode) عالمي في دقائق معدودة.

---

## أولاً: معمارية متغيرات CSS (Custom Properties): لماذا تختلف عن متغيرات Sass؟

متغيرات CSS تبدأ دائماً بـ \`--\` ويتم تعريفها عادة داخل الجذر \`:root\` لتكون عامة في كل الموقع:

\`\`\`css
:root {
  /* Design Tokens الألوان الأساسية */
  --brand-primary: #0284c7;
  --brand-primary-hover: #0369a1;
  --bg-surface: #ffffff;
  --text-main: #0f172a;
  
  /* مقاسات الحشوات والزوايا */
  --radius-md: 0.75rem;
  --radius-lg: 1.5rem;
  --space-md: 1rem;
}
\`\`\`

### القوة السحرية: الوراثة وإعادة التعريف المحلي (Scoping):
تستطيع إعادة تعريف المتغير داخل كارت أو سكشن معين فقط، وجميع الأبناء داخله سيأخذون القيمة الجديدة تلقائياً:
\`\`\`css
.banner-dark {
  --bg-surface: #0f172a;
  --text-main: #ffffff;
}

.banner-dark .btn {
  /* الزرار هنا سيأخذ المتغيرات الجديدة فوراً بدون كود جديد! */
  background-color: var(--text-main);
  color: var(--bg-surface);
}
\`\`\`

---

## ثانياً: ترسانة الدوال الحسابية: calc() و min() و max() و clamp()

### 1. دالة \`calc()\`:
تسمح لك بالخلط بين وحدات مختلفة في معادلة واحدة (مثلاً: خصم بكسلات ثابتة من نسبة مئوية):
\`\`\`css
.content-box {
  /* خذ 100% من عرض الشاشة واخصم 40px حشوة جانبية ثابتة */
  width: calc(100% - 40px);
}
\`\`\`

### 2. دالة \`min()\` و \`max()\`:
- \`width: min(100%, 800px)\`: خذ القيمة الأصغر دائماً؛ لن تزيد عن 800px على الشاشات الكبيرة، وستصبح 100% على الموبايل بدون ميديا كويري!
- \`font-size: max(16px, 2vw)\`: خذ القيمة الأكبر؛ لن يقل الخط عن 16px لضمان سهولة القراءة على الهواتف.

---

## ثالثاً: سحر العناصر الزائفة ::before و ::after وتأثيرات الإضاءة والأيقونات

العناصر الزائفة \`::before\` و \`::after\` بتنشئ عناصر مرئية وهمية داخل العنصر بدون تلويث كود الـ HTML بوسوم زائدة.

**الشرط الإلزامي لعملها:** كتابة خاصية \`content: ""\`!
\`\`\`css
/* إنشاء تأثير توهج خلفي (Glow Effect) */
.hero-card {
  position: relative;
}

.hero-card::before {
  content: "";
  position: absolute;
  inset: -2px;
  background: linear-gradient(45deg, #06b6d4, #3b82f6);
  border-radius: inherit;
  z-index: -1;
  filter: blur(10px);
  opacity: 0.5;
}
\`\`\`

---

## رابعاً: الخصائص المنطقية (Logical Properties) ودعم اللغة العربية RTL تلقائياً

في المواقع ثنائية اللغة (عربي وإنجليزي)، كنا زمان نكتب:
\`margin-left: 20px\` للإنجليزي، ونعمل ملف RTL ونقلبها \`margin-right: 20px\`.
في العصر الحديث، بنستخدم **الخصائص المنطقية (Logical Properties)** التي تفهم اتجاه القراءة تلقائياً:

| الطريقة القديمة الفيزيائية | الطريقة المنطقية الحديثة | معناها التلقائي |
| :--- | :--- | :--- |
| \`margin-left\` أو \`margin-right\` | **\`margin-inline-start\`** | بداية السطر (يمين في العربي، يسار في الإنجليزي) |
| \`padding-right\` أو \`padding-left\` | **\`padding-inline-end\`** | نهاية السطر |
| \`margin-top\` و \`margin-bottom\` | **\`margin-block\`** | المسافات الرأسية في اتجاه تدفق الكتل |
| \`width\` و \`height\` | **\`inline-size\` و \`block-size\`** | الأبعاد المنطقية المتجاوبة |

\`\`\`css
/* السطر ده يشتغل بدقة متناهية في العربي والإنجليزي بدون أي تعديل! */
.input-with-icon {
  padding-inline-start: 2.5rem;
}
\`\`\`

---

## خامساً: محرك الوضع الليلي (Dark Mode Engine) الاحترافي بـ CSS النقية

أبسط وأقوى طريقة هندسية لبناء الوضع الليلي بالكامل:

\`\`\`css
/* 1. القيم الافتراضية للوضع النهاري (Light) */
:root {
  --bg-primary: #ffffff;
  --bg-surface: #f8fafc;
  --text-main: #0f172a;
  --border-color: #e2e8f0;
}

/* 2. التبديل التلقائي إذا كان نظام المستخدم يفضل الوضع الليلي */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg-primary: #0b0f19;
    --bg-surface: #111827;
    --text-main: #f9fafb;
    --border-color: #1f2937;
  }
}

/* 3. التبديل اليدوي باختيار المستخدم عبر زرار Theme Toggle */
[data-theme="dark"] {
  --bg-primary: #0b0f19;
  --bg-surface: #111827;
  --text-main: #f9fafb;
  --border-color: #1f2937;
}

body {
  background-color: var(--bg-primary);
  color: var(--text-main);
  transition: background-color 0.3s ease, color 0.3s ease;
}
\`\`\`

في الدرس القادم والختامي لتوثيق CSS3، هنتعمق في **الحركات السلسة بمعدل 60fps، و CSS Nesting الأصلي، ومعمارية المشاريع الضخمة**! 🚀`,
};

export const articleCssDoc08: StaticArticle = {
  id: 'static-css-doc-08',
  slug: 'css-docs-08-animations-nesting-performance-architecture',
  title: 'توثيق CSS3 بالبلدي (الدرس 8): الحركات، CSS Nesting، الأداء، ومعمارية المشاريع الكبيرة',
  excerpt: 'بناء حركات سلسة بسرعة 60fps عبر GPU-composited properties، استخدام CSS Nesting الأصلي بدون Sass، وتنظيم ملفات المشاريع الضخمة بـ BEM و @layer.',
  description: 'الدليل الهندسي المتقدم لاحتراف التحريك في CSS بمعدل 60fps، واستخدام CSS Nesting الأصلي بدون مجمعات، وضبط أداء الرندر عبر will-change ومعمارية BEM للمشاريع الكبيرة.',
  category: 'CSS',
  tags: ['CSS3', 'Animations', 'Performance', 'CSS Architecture', 'Front-End'],
  keywords: [
    'css animations 60fps gpu',
    'transitions keyframes css شرح',
    'css nesting الاصلي بدون ساس',
    'will-change css performance',
    'معمارية css للمشاريع الكبيرة BEM',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-21T17:00:00.000Z',
  updatedAt: '2026-11-21T17:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق CSS3 بالبلدي الدرس 8 الحركات والأداء والمعمارية',
  isFeatured: true,
  tableOfContents: [
    { id: 'smooth-60fps-gpu-animations', title: 'أولاً: أسرار التحريك السلس بمعدل 60fps: لماذا نحرك فقط transform و opacity؟', level: 2 },
    { id: 'transitions-easing-curves', title: 'ثانياً: الانتقالات (Transitions) ومنحنيات السرعة (cubic-bezier)', level: 2 },
    { id: 'keyframes-complex-choreography', title: 'ثالثاً: التحريك المتقدم بـ @keyframes وتنسيق الحركات المعقدة', level: 2 },
    { id: 'will-change-gpu-acceleration', title: 'رابعاً: تسريع كارت الشاشة (GPU Acceleration) وسلاح will-change ذو الحدين', level: 2 },
    { id: 'native-css-nesting', title: 'خامساً: التداخل الأصلي (Native CSS Nesting): وداعاً لمعالجات Sass المسبقة', level: 2 },
    { id: 'large-scale-css-architecture', title: 'سادساً: معمارية المشاريع الضخمة: منهجية BEM وتنظيم الملفات النظيف', level: 2 },
  ],
  faq: [
    {
      question: 'ليه تحريك width و top بيسبب تهنيج وتقطيع في الحركة؟',
      answer: 'لأن تعديل أبعاد ومكان العنصر يجبر المتصفح على إعادة حساب مواضع كل العناصر المحيطة به في الصفحة بالكامل (Reflow / Layout)، وده بيستهلك المعالج المركزي (CPU) ويهبط بالفريمات عن 60fps.',
    },
    {
      question: 'ما هي الخصائص الوحيدة الآمنة للتحريك السلس في CSS؟',
      answer: 'خاصيتان فقط يتم حسابهما على معالج كارت الشاشة مباشرة (GPU Compositor Layer) دون التسبب في Reflow أو Repaint: هما transform (بكل أشكالها: translate, scale, rotate) و opacity.',
    },
  ],
  relatedSlugs: [
    'css-docs-07-css-variables-math-pseudo-dark-mode',
    'css-docs-01-selectors-cascade-specificity',
    'web-performance-core-web-vitals-speed-optimization',
  ],
  seo: {
    title: 'توثيق CSS3 الدرس 8: التحريك بـ 60fps و CSS Nesting ومعمارية المشاريع',
    description: 'احترف التحريك السلس بـ GPU وتسريع will-change واستخدام CSS Nesting الأصلي وبناء معماريات المشاريع الكبيرة بـ BEM.',
    keywords: ['Animations', 'Transitions', 'Keyframes', '60fps', 'GPU', 'will-change', 'CSS Nesting', 'BEM'],
  },
  content: `أهلاً بيك في **الدرس الثامن والختامي من توثيق CSS3 المعتمد في خمسة برمجة بالبلدي**. ⚡

في هذا الدرس، ننتقل إلى قمة هرم هندسة التنسيق: بناء حركات سينمائية سلسة بمعدل 60fps تحاكي تطبيقات الآيفون، التخلي عن معالجات Sass بفضل التداخل الأصلي (Native CSS Nesting)، وتنظيم ملفات المشروعات الضخمة بمعمارية صارمة.

---

## أولاً: أسرار التحريك السلس بمعدل 60fps: لماذا نحرك فقط transform و opacity؟

لكي يشعر المستخدم بسلاسة حركة طبيعية للعين، يجب أن يرسم المتصفح **60 إطاراً في الثانية (60 Frames Per Second)**، أي أن أمامه **16.6 مللي ثانية فقط** لإنهاء كل الحسابات!

إذا حركت \`width\`, \`height\`, \`top\`, \`margin\`:
المتصفح يجبر على تشغيل مرحلة **الـ Layout (Reflow)**، وهي أثقل عملية حسابية في المتصفح، فيحدث التقطيع (Jank).

### القاعدة الذهبية لمهندسي الواجهات:
> **"حرك فقط ما يعالجه كارت الشاشة (GPU Compositor): وهما \`transform\` و \`opacity\`."**

\`\`\`css
/* ❌ خطأ يسبب تهنيج */
.bad-button:hover {
  top: -5px;
  width: 120px;
}

/* ✅ أداء فائق بمعدل 60fps على كارت الشاشة */
.good-button {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease;
}
.good-button:hover {
  transform: translateY(-5px) scale(1.05);
}
\`\`\`

---

## ثانياً: الانتقالات (Transitions) ومنحنيات السرعة (cubic-bezier)

دالة التوقيت الافتراضية \`ease\` أو \`linear\` تعطي إحساس حركة آلي روبوتي.
للحصول على إحساس التطبيقات الفاخرة (مثل Apple و Linear)، استخدم **منحنى تسارع مخصص بـ \`cubic-bezier\`**:

\`\`\`css
/* حركة مرنة وناعمة للغاية مع ارتداد طفيف */
.modal-enter {
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
\`\`\`

---

## ثالثاً: التحريك المتقدم بـ @keyframes وتنسيق الحركات المعقدة

لما تكون الحركة متعددة المراحل أو متكررة في حلقة لا تنتهي (Infinite Pulse):

\`\`\`css
@keyframes pulseGlow {
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.7);
  }
  70% {
    transform: scale(1.05);
    box-shadow: 0 0 0 15px rgba(14, 165, 233, 0);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(14, 165, 233, 0);
  }
}

.live-indicator {
  animation: pulseGlow 2s infinite ease-in-out;
}
\`\`\`

---

## رابعاً: تسريع كارت الشاشة (GPU Acceleration) وسلاح will-change ذو الحدين

خاصية **\`will-change\`** تنبه المتصفح مسبقاً بأن هذا العنصر على وشك أن يتحرك، فيقوم المتصفح بنقله إلى طبقة مستقلة على كارت الشاشة (Composite Layer) قبل بدء الحركة:

\`\`\`css
.heavy-animated-card {
  will-change: transform, opacity;
}
\`\`\`

> **تحذير مهندسين:** لا تضع \`will-change\` على كل عناصر الصفحة! هذا سيستهلك ذاكرة كارت الشاشة (VRAM) بالكامل ويتسبب في بطء عام للجهاز. ضعها فقط على العناصر الثقيلة أثناء التحرك وأزلها بعد الانتهاء.

---

## خامساً: التداخل الأصلي (Native CSS Nesting): وداعاً لمعالجات Sass المسبقة

الآن جميع المتصفحات الحديثة تدعم كتابة التنسيقات المتداخلة أصلياً بنفس طريقة Sass بفضل علامة الربط **\`&\`**:

\`\`\`css
.card {
  background-color: white;
  border-radius: 1rem;
  padding: 1.5rem;

  /* استهداف العنوان داخل الكارت */
  & h2 {
    color: #0f172a;
    margin-bottom: 0.5rem;
  }

  /* حالة الـ Hover على نفس الكارت */
  &:hover {
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    transform: translateY(-4px);
  }

  /* مع ميديا كويري متداخلة بداخله مباشرة! */
  @media (min-width: 768px) {
    padding: 2.5rem;
  }
}
\`\`\`

---

## سادساً: معمارية المشاريع الضخمة: منهجية BEM وتنظيم الملفات النظيف

في المشاريع الكبيرة ذات مئات المكونات، نعتمد على منهجية **BEM** (Block, Element, Modifier) لمنع تضارب الكلاسات:

- **Block (المكون الأب المستقل):** \`.card\`
- **Element (جزء داخلي من المكون لا يعمل بمفرده):** \`.card__title\`, \`.card__btn\` (شرطتين سفليتين \`__\`).
- **Modifier (نسخة أو حالة معدلة من المكون):** \`.card--featured\`, \`.card__btn--disabled\` (شرطتين \`--\`).

\`\`\`html
<article class="card card--featured">
  <h2 class="card__title">دورة الفرونت إند المتقدمة</h2>
  <button class="card__btn card__btn--primary">ابدأ الآن</button>
</article>
\`\`\`

---

### 🎉 مبروك! لقد أنهيت توثيق CSS3 النقي بالكامل!
الآن أصبحت متسلحاً بالفهم المعماري للـ Specificity، و Box Model، و Flexbox، و CSS Grid، و Container Queries، والتحريك السلس بمعدل 60fps.

أنت الآن جاهز بنسبة 100% للانطلاق نحو **توثيق React 19 والأنظمة التفاعلية الحديثة**! 🚀`,
};
