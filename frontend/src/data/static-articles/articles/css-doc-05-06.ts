import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleCssDoc05: StaticArticle = {
  id: 'static-css-doc-05',
  slug: 'css-docs-05-css-grid-complete-guide',
  title: 'توثيق CSS3 بالبلدي (الدرس 5): احتراف CSS Grid بالكامل (تخطيط البعدين 2D)',
  excerpt: 'بناء شبكات احترافية بوحدة fr و repeat و minmax و auto-fit/auto-fill، تسمية المناطق بـ grid-template-areas، و subgrid، والمقارنة العملية مع Flexbox.',
  description: 'الدليل المرجعي لاحتراف CSS Grid ثنائي الأبعاد، وبناء شبكات متجاوبة بدون Media Queries بـ auto-fit و minmax، واستخدام Subgrid لتنسيق الكروت المتداخلة.',
  category: 'CSS',
  tags: ['CSS3', 'CSS Grid', 'Subgrid', 'Front-End', 'Responsive Design'],
  keywords: [
    'شرح css grid بالكامل',
    'وحدة fr في css grid',
    'auto-fit vs auto-fill grid',
    'grid-template-areas شرح',
    'subgrid css شرح',
    'مقارنة flexbox و css grid',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-21T14:00:00.000Z',
  updatedAt: '2026-11-21T14:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق CSS3 بالبلدي الدرس 5 احتراف CSS Grid و Subgrid',
  isFeatured: true,
  tableOfContents: [
    { id: 'grid-mental-model-2d', title: 'أولاً: النموذج العقلي لـ CSS Grid: ثورة التخطيط ثنائي الأبعاد (2D)', level: 2 },
    { id: 'fr-unit-fraction', title: 'ثانياً: سر وحدة الـ fr (Fractional Unit) وتقسيم المساحات المتبقية', level: 2 },
    { id: 'magic-responsive-grid-autofit', title: 'ثالثاً: سطر الكود السحري: شبكة متجاوبة بالكامل بدون Media Queries بـ auto-fit', level: 2 },
    { id: 'grid-template-areas-declarative', title: 'رابعاً: رسم الصفحات بصرياً بخاصية grid-template-areas', level: 2 },
    { id: 'subgrid-nested-alignment', title: 'خامساً: ثورة Subgrid: حل مشكلة محاذاة العناصر داخل الكروت المتداخلة', level: 2 },
    { id: 'grid-vs-flexbox-showdown', title: 'سادساً: المقارنة الهندسية الحاسمة: متى تختار Grid ومتى تختار Flexbox؟', level: 2 },
  ],
  faq: [
    {
      question: 'إيه الفرق الحقيقي بين auto-fill و auto-fit في CSS Grid؟',
      answer: 'auto-fill ينشئ أعمدة فارغة لحجز مكانها حتى لو لم توجد عناصر كافية لملئها، بينما auto-fit يدمج المساحات الفارغة ويتمدد ليملأ المساحة بالعناصر الموجودة بالفعل.',
    },
    {
      question: 'ما هي مشكلة الكروت المتداخلة التي حلتها ميزة Subgrid؟',
      answer: 'زمان كان كل كارت مستقل بذاته، فلو عنوان كارت طويل وعنوان كارت تاني قصير، الأزرار أسفلهم مكنتش بتتحاذى أفقياً. مع subgrid، العناصر داخل الكارت ترث خطوط الشبكة من الأب وتتحاذى العناوين والأزرار بدقة مطلقة.',
    },
  ],
  relatedSlugs: [
    'css-docs-04-flexbox-complete-guide',
    'css-docs-06-responsive-media-container-queries',
    'css-tutorial-for-beginners',
  ],
  seo: {
    title: 'توثيق CSS3 الدرس 5: احتراف CSS Grid و Subgrid والشبكات المتجاوبة',
    description: 'تعلم بناء شبكات 2D احترافية بوحدة fr و auto-fit و minmax ورسم الصفحات بـ grid-template-areas ومحاذاة الكروت بـ Subgrid.',
    keywords: ['CSS Grid', 'Subgrid', 'fr unit', 'minmax', 'auto-fit', 'grid-template-areas', 'Flexbox vs Grid'],
  },
  content: `أهلاً بيك في **الدرس الخامس من توثيق CSS3 المعتمد في خمسة برمجة بالبلدي**. 🕸️

لو كان Flexbox هو ملك التنسيقات في اتجاه واحد، فإن **CSS Grid** هو الإمبراطور بلا منازع لتوزيع الصفحات في بعدين متزامنين: **صفوف وأعمدة معاً**.
في هذا الدرس، هنبني شبكات لوحات تحكم (Dashboards) وصفحات كاملة، ونتعرف على السطر السحري لبناء شبكة متجاوبة بدون ميديا كويري، ونكتشف ميزة **Subgrid** الثورية.

---

## أولاً: النموذج العقلي لـ CSS Grid: ثورة التخطيط ثنائي الأبعاد (2D)

في CSS Grid، أنت بتصمم الشبكة بالكامل على العنصر الأب (Grid Container)، والعناصر الأبناء بتجلس داخل خلايا الشبكة تلقائياً:

\`\`\`css
.dashboard-layout {
  display: grid;
  /* 3 أعمدة بعرض 200px و 1fr و 300px */
  grid-template-columns: 200px 1fr 300px;
  /* صفين: الأول تلقائي، والثاني يأخذ باقي الشاشة */
  grid-template-rows: auto 1fr;
  gap: 1.5rem;
}
\`\`\`

---

## ثانياً: سر وحدة الـ \`fr\` (Fractional Unit) وتقسيم المساحات المتبقية

وحدة **\`fr\`** (حصة من المساحة الفارغة) هي اختراع عبقري في CSS Grid:
\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
}
\`\`\`
هنا المتصفح بيجمع الحصص: \`1 + 2 + 1 = 4 حصص\`.
- العمود الأول ياخد 1/4 المساحة.
- العمود الأوسط ياخد 2/4 المساحة (النصف تماماً).
- العمود الأخير ياخد 1/4 المساحة.
لو غيرت حجم الشاشة، الأعمدة تتمدد وتنكمش بنعومة دون أي حسابات بكسل يدوية معقدة!

---

## ثالثاً: سطر الكود السحري: شبكة متجاوبة بالكامل بدون Media Queries بـ auto-fit

السطر ده هو أكثر سطر كود محبوب بين مطوري الفرونت إند في العالم:

\`\`\`css
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
\`\`\`

### تفكيك السحر:
1. **\`repeat()\`**: كرر الأعمدة تلقائياً.
2. **\`auto-fit\`**: احسب كم عمود يقدر يدخل في الشاشة الحالية.
3. **\`minmax(280px, 1fr)\`**: كل عمود عرضه لا يقل أبداً عن 280px، ولو فيه مساحة زيادة خليه يتمدد بنسب متساوية (\`1fr\`).
النتيجة:
- على شاشة الموبايل الصغير: عمود واحد 100%.
- على التابلت: عمودين جنب بعض.
- على اللابتوب: 3 أو 4 أعمدة.
**كل ده بدون كتابة سطر @media query واحد!**

---

## رابعاً: رسم الصفحات بصرياً بخاصية \`grid-template-areas\`

خاصية **\`grid-template-areas\`** بتسمح لك برسم تخطيط الصفحة كأنك بترسمها في كراسة:

\`\`\`css
.site-layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
  min-height: 100dvh;
}

header { grid-area: header; }
aside  { grid-area: sidebar; }
main   { grid-area: main; }
footer { grid-area: footer; }
\`\`\`
الكود يتحدث عن نفسه بوضوح! وإذا أردت تغيير التخطيط على الموبايل، بتعديل مصفوفة النصوص دي فقط تصبح كل العناصر فوق بعضها في سطر واحد!

---

## خامساً: ثورة Subgrid: حل مشكلة محاذاة العناصر داخل الكروت المتداخلة

تخيل شبكة من 3 كروت، كل كارت جواه (صورة، عنوان، فقرة، زرار شراء).
لو كارت فيهم عنوانه سطرين، وباقي الكروت عنوانها سطر واحد: أزرار الشراء كانت بتنزل لمستويات مختلفة ويكون المنظر غير متناسق!

### الحل: \`grid-template-rows: subgrid\`:
\`\`\`css
.cards-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.card {
  display: grid;
  /* الكارت يمتد على 3 صفوف من شبكة الأب */
  grid-row: span 3;
  /* الصفوف ترث خطوط الشبكة بدقة من الأب! */
  grid-template-rows: subgrid;
}
\`\`\`
الآن كل العناوين في كل الكروت هتتحاذى مع بعضها في نفس الخط، وكل الأزرار هتجلس في نفس المستوى الأفقي تماماً بجمال هندسي لا مثيل له.

---

## سادساً: المقارنة الهندسية الحاسمة: متى تختار Grid ومتى تختار Flexbox؟

| المعيار | اختار Flexbox 1D | اختار CSS Grid 2D |
| :--- | :--- | :--- |
| **طبيعة التخطيط** | بعد واحد (صف واحد أو عمود واحد) | بعدين متزامنين (صفوف وأعمدة معاً) |
| **من يحدد الأبعاد؟** | المحتوى الداخلي للعناصر (Content-first) | الشبكة المرسومة على الأب (Layout-first) |
| **أفضل استخدامات** | النافبار، أشرطة الأزرار، أيقونات التفاعل | لوحات التحكم، شبكات المنتجات، هيكل الصفحة الكامل |

في الدرس القادم، هنتعلم أسرار **التصميم المتجاوب، Media Queries، وثورة Container Queries**! 🚀`,
};

export const articleCssDoc06: StaticArticle = {
  id: 'static-css-doc-06',
  slug: 'css-docs-06-responsive-media-container-queries',
  title: 'توثيق CSS3 بالبلدي (الدرس 6): التصميم المتجاوب، Media Queries، و Container Queries',
  excerpt: 'منهجية Mobile-First، اختيار الـ Breakpoints بذكاء، استعلامات التفضيلات (prefers-color-scheme و reduced-motion)، وثورة @container و aspect-ratio.',
  description: 'الدليل الاحترافي لتصميم الواجهات المتجاوبة بمنهجية Mobile-First، واحتراف Media Queries واستعلامات التفضيل الشخصي، وثورة Container Queries الحديثة.',
  category: 'CSS',
  tags: ['CSS3', 'Responsive Design', 'Container Queries', 'Media Queries', 'Front-End'],
  keywords: [
    'التصميم المتجاوب responsive css',
    'media queries شرح كامل',
    'منهجية mobile first',
    'container queries css شرح',
    'prefers-color-scheme dark mode',
    'prefers-reduced-motion a11y',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-21T15:00:00.000Z',
  updatedAt: '2026-11-21T15:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق CSS3 بالبلدي الدرس 6 التصميم المتجاوب و Container Queries',
  isFeatured: true,
  tableOfContents: [
    { id: 'mobile-first-philosophy', title: 'أولاً: فلسفة التصميم للهواتف أولاً (Mobile-First): لماذا هي المعيار الإلزامي؟', level: 2 },
    { id: 'modern-media-query-syntax', title: 'ثانياً: بناء Media Queries الذكية والصيغة الرياضية الحديثة (range syntax)', level: 2 },
    { id: 'choosing-breakpoints-wisely', title: 'ثالثاً: كيف تختار نقاط التحول (Breakpoints) بدون مطاردة مقاسات الأجهزة؟', level: 2 },
    { id: 'user-preferences-queries', title: 'رابعاً: استعلامات تفضيلات المستخدم: الوضع الليلي وتقليل الحركة للحساسية', level: 2 },
    { id: 'container-queries-revolution', title: 'خامساً: ثورة Container Queries (@container): حل أزمة المكونات المعيارية', level: 2 },
    { id: 'aspect-ratio-object-fit', title: 'سادساً: الثنائي الذكي للصور والبطاقات: aspect-ratio و object-fit', level: 2 },
  ],
  faq: [
    {
      question: 'ليه Mobile-First أفضل معمارياً من Desktop-First؟',
      answer: 'لأن كود الموبايل أبسط وأخف في الرندر، وتطبيقه كأساس واستخدام min-width للتوسع يضمن سرعة تحميل فائقة على الهواتف وتقليل تضارب أوزان الكود.',
    },
    {
      question: 'ما هي المشكلة المعمارية التي حلتها Container Queries؟',
      answer: 'الميديا كويري العادية كانت تقيس عرض شاشة المتصفح بالكامل، فلو عندك كارت وحطيته في شريط جانبي ضيق (Sidebar) على شاشة كمبيوتر، الميديا كويري تفتكر إنه شاشة كبيرة وتفرده بالعرض فيبوظ التصميم! Container Queries تقيس مساحة الحاوية نفسها.',
    },
  ],
  relatedSlugs: [
    'css-docs-05-css-grid-complete-guide',
    'css-docs-07-css-variables-math-pseudo-dark-mode',
    'css-tutorial-for-beginners',
  ],
  seo: {
    title: 'توثيق CSS3 الدرس 6: التصميم المتجاوب وثورة Container Queries',
    description: 'احترف منهجية Mobile-First والـ Breakpoints واستعلامات التفضيلات prefers-color-scheme وثورة Container Queries و aspect-ratio.',
    keywords: ['Mobile-First', 'Media Queries', 'Container Queries', 'Responsive', 'prefers-color-scheme', 'aspect-ratio'],
  },
  content: `أهلاً بيك في **الدرس السادس من توثيق CSS3 المعتمد في خمسة برمجة بالبلدي**. 📱

المستخدم لم يعد يدخل موقعك من شاشة كمبيوتر فقط؛ فهناك شاشات موبايل عمودية، تابلت، شاشات سيارات، وشاشات تلفزيون عملاقة فائقة العرض (Ultrawide).
في هذا الدرس، هنتعلم إزاي نبني واجهات ذكية ومتحولة تتنفس وتتكيف تلقائياً مع أي مساحة بفضل **Mobile-First** وثورة **Container Queries**.

---

## أولاً: فلسفة التصميم للهواتف أولاً (Mobile-First): لماذا هي المعيار الإلزامي؟

أكثر من 75% من زوار الإنترنت يتصفحون عبر الهواتف الذكية.
**Mobile-First** تعني: اكتب التنسيقات الأساسية للصفحة لتكون بسيطة للهواتف أولاً (عمود واحد، خطوط مناسبة للمس باليد)، ثم استخدم **\`min-width\`** تدريجياً لإضافة الأعمدة كلما كبرت الشاشة.

\`\`\`css
/* 1. الأساس الافتراضي: شاشات الهواتف */
.card-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* 2. شاشات التابلت فما فوق */
@media (min-width: 768px) {
  .card-container {
    flex-direction: row;
    flex-wrap: wrap;
  }
}

/* 3. الشاشات الكبيرة */
@media (min-width: 1024px) {
  .card-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
}
\`\`\`

---

## ثانياً: بناء Media Queries الذكية والصيغة الرياضية الحديثة (range syntax)

في أحدث مواصفات CSS، تم استبدال الصيغة القديمة المعقدة بصيغة رياضية مريحة جداً للعين:

\`\`\`css
/* الصيغة القديمة المربكة */
@media (min-width: 768px) and (max-width: 1024px) { ... }

/* ✅ الصيغة الرياضية الحديثة النظيفة (Range Syntax) */
@media (768px <= width <= 1024px) {
  .sidebar {
    display: block;
  }
}
\`\`\`

---

## ثالثاً: كيف تختار نقاط التحول (Breakpoints) بدون مطاردة مقاسات الأجهزة؟

**أكبر خطأ يقع فيه المبتدئ:** البحث عن مقاسات الآيفون والسامسونج وتحديد نقاط التحول بناءً عليها! (هناك آلاف الموديلات بمقاسات مختلفة تصدر سنوياً).

**القاعدة الهندسية الذهبية:**
> **"دع المحتوى هو الذي يحدد نقاط التحول، وليس مقاس الجهاز."**
افتح متصفحك واسحب حافة النافذة لتصغيرها ببطء؛ اللحظة التي تجد فيها النص ينكسر بشكل قبيح أو العناصر تتلاصق بشكل غير مريح، هي بالضبط مكان الـ Breakpoint القادم!

---

## رابعاً: استعلامات تفضيلات المستخدم: الوضع الليلي وتقليل الحركة للحساسية

المتصفح الذكي يستطيع قراءة إعدادات نظام تشغيل المستخدم (Windows, macOS, Android):

### 1. الوضع الليلي التلقائي (\`prefers-color-scheme\`):
\`\`\`css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-color: #0f172a;
    --text-color: #f8fafc;
  }
}
\`\`\`

### 2. احترام الحساسية من الحركة (\`prefers-reduced-motion\`):
للمستخدمين الذين يعانون من الدوار الدهليزي عند رؤية حركات قوية بالصفحة:
\`\`\`css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
\`\`\`

---

## خامساً: ثورة Container Queries (@container): حل أزمة المكونات المعيارية

هذه هي التقنية التي غيرت معمارية الـ Design Systems للأبد:

تخيل كارت منتج احترافي. لو حطيته في منتصف الصفحة هيتعرض بالعرض (صورة يسار ونص يمين). لكن لو حطيت نفس الكارت في الـ Sidebar الجانبي، المساحة المتاحة له ضيقة (300px)، حتى لو المستخدم شغال على شاشة كمبيوتر 4K!
الميديا كويري القديمة كانت تقيس الشاشة كلها فتبوظ الكارت في السايدبار.

### الحل: استعلام مساحة الحاوية نفسها (\`@container\`):
\`\`\`css
/* 1. نعرف الحاوية */
.card-wrapper {
  container-type: inline-size;
  container-name: productCard;
}

/* 2. نستعلم عن حجم الحاوية */
@container productCard (min-width: 500px) {
  .product-item {
    display: flex;
    flex-direction: row;
    align-items: center;
  }
}
\`\`\`
الآن الكارت أصبح ذكياً ومستقلاً تماماً: أينما زرعته في الصفحة، سيتكيف بناءً على مساحة غرفته لا مقاس الشاشة!

---

## سادساً: الثنائي الذكي للصور والبطاقات: aspect-ratio و object-fit

لضمان نسبة أبعاد ثابتة للصور والفيديوهات بدون تشويه:

\`\`\`css
.thumbnail-box {
  /* نسبة 16 إلى 9 دائماً وأبداً */
  aspect-ratio: 16 / 9;
  width: 100%;
}

.thumbnail-box img {
  width: 100%;
  height: 100%;
  /* املأ المساحة بدون مط الصورة مع قص الحواف الزائدة بنعومة */
  object-fit: cover;
  object-position: center;
}
\`\`\`

في الدرس القادم، هنتعلم أسرار **المتغيرات (CSS Variables)، الدوال الحسابية، و Dark Mode الشامل**! 🚀`,
};
