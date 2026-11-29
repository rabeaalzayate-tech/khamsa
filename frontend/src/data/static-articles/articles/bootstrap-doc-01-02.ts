import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleBootstrapDoc01: StaticArticle = {
  id: 'static-bootstrap-doc-01',
  slug: 'bootstrap-docs-01-intro-grid-system',
  title: 'توثيق Bootstrap 5 بالبلدي (الدرس 1): المقدمة، التثبيت، والـ Grid System والـ Breakpoints من الصفر',
  excerpt: 'كل ما تحتاج فهمه عن Bootstrap 5.3+: ليه لسه حي في سوق العمل، طرق التثبيت بـ CDN و NPM، تشريح شبكة الـ 12 عمود، نقاط التجاوب Breakpoints الستة، والمسافات البينية Gutters.',
  description: 'دليل عملي مفصل يشرح شبكة Bootstrap 5 Grid System بنظام 12 عمود، الفرق بين Container و Fluid، نقاط التجاوب Breakpoints، والتحكم بالمسافات Gutters والتداخل Nesting بالعامية المصرية.',
  category: 'CSS',
  tags: ['Bootstrap', 'CSS', 'Front-End', 'Responsive Design', 'Grid System', 'Web Development'],
  keywords: [
    'بوتستراب 5 بالبلدي',
    'Bootstrap 5 Grid System',
    'شرح بوتستراب بالعربي',
    'Breakpoints bootstrap',
    'Container vs container-fluid',
    'Gutters bootstrap',
    'تصميم متجاوب',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق Bootstrap 5 الدرس 1 شبكة الـ Grid System ونقاط التجاوب',
  isFeatured: true,
  tableOfContents: [
    { id: 'why-bootstrap', title: 'أولاً: إيه هو Bootstrap وليه لسه مطلوب بقوة في سوق العمل؟', level: 2 },
    { id: 'installation', title: 'ثانياً: طرق التثبيت: CDN السريع مقابل NPM في بيئات العمل الحديثة', level: 2 },
    { id: 'grid-anatomy', title: 'ثالثاً: تشريح شبكة الـ 12 عمود: Container و Row و Col', level: 2 },
    { id: 'breakpoints-mobile-first', title: 'رابعاً: نقاط التجاوب الستة (Breakpoints) وفلسفة Mobile-First', level: 2 },
    { id: 'gutters-auto-layout', title: 'خامساً: المسافات البينية (Gutters) ونظام الأعمدة التلقائية (Auto-Layout)', level: 2 },
    { id: 'offset-order-nesting', title: 'سادساً: الإزاحة (Offset)، والترتيب (Order)، والشبكات المتداخلة (Nesting)', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص المهندس', level: 2 },
  ],
  faq: [
    {
      question: 'هل بوتستراب لسه مستخدم ومطلوب في 2025/2026 مع صعود Tailwind CSS؟',
      answer: 'نعم وبشدة. آلاف لوحات التحكم (Dashboards) والأنظمة المصرفية والشركات الكبرى مبنية على Bootstrap، بالإضافة لسرعته الفائقة في الـ Prototyping ووجود مكونات جاهزة دون الحاجة لكتابة كود من الصفر.',
    },
    {
      question: 'إيه الفرق الحاسم بين .container و .container-fluid؟',
      answer: '.container يمتلك عرضاً أقصى (max-width) يثبت عند كل نقطة تجاوب (Breakpoint)، بينما .container-fluid يتمدد بنسبة 100% دائماً عبر كامل عرض الشاشة.',
    },
    {
      question: 'ليه Bootstrap 5 ألغى الاعتماد على jQuery؟',
      answer: 'لتحسين سرعة التحميل وتخفيف الحجم؛ اعتمد الإصدار الخامس بالكامل على Vanilla JavaScript الأصلي الحديث وأصبح أكثر توافقاً مع React و Vue و Next.js.',
    },
  ],
  relatedSlugs: [
    'bootstrap-docs-02-utilities-spacing-colors',
    'css-docs-06-css-grid-mastery',
    'modern-css-mastery-tailwind-design-systems-responsive-ui',
  ],
  seo: {
    title: 'توثيق Bootstrap 5 الدرس 1: شبكة الـ Grid والتثبيت والتجاوب',
    description: 'تعلم نظام شبكة بوتستراب 5 الحديثة: 12 عمود، نقاط التجاوب الستة، والمسافات Gutters بالأمثلة التطبيقية العملية.',
    keywords: ['Bootstrap 5', 'Grid System', 'Breakpoints', 'Responsive', 'CSS Framework'],
  },
  content: `أهلاً بيك في **الدرس الأول من توثيق Bootstrap 5 بالبلدي على منصة خمسة برمجة**. 🚀

لو بتسأل نفسك: *"هو إحنا ليه بنتعلم Bootstrap في 2026 وناس كتير بتتكلم عن Tailwind CSS؟"* — الإجابة المباشرة من سوق العمل: **بوتستراب هو أقدم وأرسخ إطار عمل للواجهات في تاريخ الويب.** مئات الآلاف من لوحات التحكم (Dashboards)، وتطبيقات البنوك، والمؤسسات الحكومية، ومنصات الـ SaaS العالمية شغالة بيه. معرفتك العميقة بإزاي تبني Layout متجاوب بـ Bootstrap بتخليك جاهز لأي مشروع شركات عملاق وتوفر عليك مئات الساعات في بناء النماذج الأولية (Prototypes).

في هذا الدرس، هنبني الأساس المعماري: هنفهم شبكة الـ 12 عمود، ونقاط التجاوب الستة، والتحكم بالمسافات بدون ما نكتب سطر CSS مخصص واحد.

---

## أولاً: إيه هو Bootstrap وليه لسه مطلوب بقوة في سوق العمل؟

بوتستراب مش مجرد ملف CSS، هو **Design System متكامل** بيوفرلك:
1. **Reset Styles (Reboot):** بيوحد مظهر العناصر عبر جميع المتصفحات (Chrome, Safari, Firefox, Edge).
2. **Responsive 12-Column Grid:** شبكة توزيع مرنة بتعتمد تحت الغطاء على Flexbox الحديث.
3. **Pre-built Components:** أزرار، كروت، قوائم، مودالز، ونماذج جاهزة للاستخدام وميسرة للوصول (Accessible).
4. **Utility Classes:** أدوات سريعة للتحكم في الهوامش، الألوان، الظلال، والمحاذاة.

> [!NOTE]
> **نقلة Bootstrap 5 التاريخية:**
> في Bootstrap 5 تم **حذف jQuery نهائياً** والاعتماد على Vanilla JavaScript خالص. وتمت إضافة متغيرات CSS (CSS Custom Properties) ودعم مدمج ومباشر للوضع الليلي (Dark Mode) واللغات من اليمين لليسار (RTL) للغة العربية.

---

## ثانياً: طرق التثبيت: CDN السريع مقابل NPM في بيئات العمل الحديثة

تقدر تبدأ مع بوتستراب بطريقتين رئيستين:

### 1. طريقة الـ CDN (للتعلم السريع والنماذج الأولية)
كل اللي محتاجه تحط ملف الـ CSS في رأس الصفحة \`<head>\` وملف الـ JS في نهاية الـ \`<body>\`:

\`\`\`html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>مشروع بوتستراب 5</title>
  <!-- ملف CSS المترجم لدعم العربية RTL -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css">
</head>
<body>
  <div class="container py-5">
    <h1 class="text-primary">مرحباً بيك في عالم بوتستراب 5!</h1>
  </div>

  <!-- حزمة الجافاسكريبت مع Popper مدمج -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
\`\`\`

### 2. طريقة الـ NPM (للمشاريع الاحترافية و Vite / Next.js)
\`\`\`bash
npm install bootstrap @popperjs/core
\`\`\`

وفي ملف السكربت أو المكون الرئيسي:
\`\`\`javascript
import 'bootstrap/dist/css/bootstrap.min.css';
import * as bootstrap from 'bootstrap';
\`\`\`

---

## ثالثاً: تشريح شبكة الـ 12 عمود: Container و Row و Col

شبكة بوتستراب بتعتمد على قاعدة ذهبية ثلاثية الأضلاع:
\`Container -> Row -> Col\`

1. **الـ Container:** الصندوق الحاوي الخارجي. هو اللي بيدي padding يمين وشمال وبيسنتر المحتوى في نص الشاشة.
2. **الـ Row:** الصف الأفقي الحاوي للأعمدة. دوره الهندسي هو عمل هوامش سالبة (Negative Margins) عشان يلغي الـ padding الزائد من الأعمدة ويضمن استقامة الخطوط.
3. **الـ Col:** العمود الفعلي. وهو الابن المباشر الوحيد للـ Row. لا يجوز وضع أي عنصر داخل الـ Row إلا إذا كان عموداً (Col).

\`\`\`html
<div class="container">
  <div class="row">
    <!-- عمودين: الأول واخد 8 أجزاء من 12، والتاني واخد 4 -->
    <div class="col-8 bg-light border p-3">
      المحتوى الرئيسي (واخد 8 أعمدة)
    </div>
    <div class="col-4 bg-secondary text-white border p-3">
      الشريط الجانبي (واخد 4 أعمدة)
    </div>
  </div>
</div>
\`\`\`

| العنصر | دوره المعماري | القاعدة الصارمة |
| :--- | :--- | :--- |
| **.container** | تحديد العرض الأقصى والهوامش الجانبية | يلف حول الـ rows |
| **.row** | إدارة المحاذاة الأفقية والهوامش السالبة | لا يحتوي بداخله إلا على عناصر \`.col-*\` |
| **.col-\*** | تحديد عدد الأعمدة (من 1 إلى 12) | مجموع الأعمدة في السطر الواحد يفضل أن يكون 12 |

---

## رابعاً: نقاط التجاوب الستة (Breakpoints) وفلسفة Mobile-First

بوتستراب بيتبع مبدأ **Mobile-First**: يعني لما تكتب \`.col-12\`، التنسيق ده هيتطبق على شاشات الموبايل الصغيرة، ثم يفضل ساري على الشاشات الأكبر ما لم تحدد كلاس لشاشة أكبر.

يوفر Bootstrap 5 ست نقاط تجاوب رئيسية:

| نقطة التجاوب (Breakpoint) | الكود المختصر | العرض الأدنى (Min-width) | نوع الشاشة |
| :--- | :--- | :--- | :--- |
| **Extra small (xs)** | *بدون لاحقة* | أقل من \`576px\` | هواتف عمودية عادية |
| **Small (sm)** | \`sm\` | \`≥ 576px\` | هواتف أفقية عريضة |
| **Medium (md)** | \`md\` | \`≥ 768px\` | أجهزة لوحية (Tablets) |
| **Large (lg)** | \`lg\` | \`≥ 992px\` | شاشات لابتوب عادية |
| **Extra large (xl)** | \`xl\` | \`≥ 1200px\` | شاشات ديسكتوب كبيرة |
| **Extra extra large (xxl)** | \`xxl\` | \`≥ 1400px\` | شاشات ألترا وايد وتلفزيونات 4K |

### مثال تطبيقي للتجاوب الذكي:
\`\`\`html
<div class="container">
  <div class="row">
    <!-- على الموبايل: عرض كامل (12 عمود)
         على التابلت (md): نص الشاشة (6 أعمدة)
         على الديسكتوب (lg): ربع الشاشة (3 أعمدة) -->
    <div class="col-12 col-md-6 col-lg-3">كارت 1</div>
    <div class="col-12 col-md-6 col-lg-3">كارت 2</div>
    <div class="col-12 col-md-6 col-lg-3">كارت 3</div>
    <div class="col-12 col-md-6 col-lg-3">كارت 4</div>
  </div>
</div>
\`\`\`

---

## خامساً: المسافات البينية (Gutters) ونظام الأعمدة التلقائية (Auto-Layout)

### 1. الـ Gutters (المسافات بين الأعمدة)
بوتستراب 5 بيسمحلك تتحكم بالمسافة بين الأعمدة أفقياً ورأسياً باستخدام فئات \`g-*\`:
- \`g-0\`: بدون أي مسافات نهائياً (No Gutters).
- \`g-3\`: مسافة متوسطة (1rem / 16px).
- \`gx-4\`: مسافة أفقية فقط بين الأعمدة.
- \`gy-4\`: مسافة رأسية بين الصفوف في حال التفاف الأعمدة.

\`\`\`html
<!-- صف بمسافات أفقية ورأسية متسعة -->
<div class="row g-4">
  <div class="col-6">مربع 1</div>
  <div class="col-6">مربع 2</div>
</div>
\`\`\`

### 2. التوزيع التلقائي المتساوي (Equal Width)
بدل ما تحسب وتكتب \`col-4\` لكل واحد، كفاية تكتب \`col\` فقط، وبوتستراب هيقسم المساحة بالتساوي تلقائياً:
\`\`\`html
<div class="row">
  <div class="col">1 من 3</div>
  <div class="col">2 من 3</div>
  <div class="col">3 من 3</div>
</div>
\`\`\`

---

## سادساً: الإزاحة (Offset)، والترتيب (Order)، والشبكات المتداخلة (Nesting)

### 1. إزاحة الأعمدة (Offset)
لو عايز تسيب فراغ بمقدار عمودين قبل الكارت:
\`\`\`html
<div class="row">
  <!-- كارت واخد 8 أعمدة ومتسنتر بإزاحة عمودين من البداية -->
  <div class="col-md-8 offset-md-2">
    صندوق متسنتر تماماً في المنتصف
  </div>
</div>
\`\`\`

### 2. إعادة ترتيب العناصر في الشاشات (Order)
تقدر تغير ترتيب الظهور البصري لعنصر عن ترتيبه في كود الـ HTML:
\`\`\`html
<div class="row">
  <div class="col order-2 order-md-1">بيظهر الأول على الديسكتوب، والتاني على الموبايل</div>
  <div class="col order-1 order-md-2">بيظهر الأول على الموبايل</div>
</div>
\`\`\`

### 3. الشبكات المتداخلة (Nesting)
كل عمود يقدر يحتوي جواه على \`.row\` مستقل يتقسم بدوره لـ 12 عمود داخلي جديد:
\`\`\`html
<div class="col-md-9">
  <div class="row">
    <div class="col-6">نصف فرعي</div>
    <div class="col-6">نصف فرعي</div>
  </div>
</div>
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص المهندس

- شبكة Bootstrap 5 بتعتمد على **12 عمود مرن**.
- لا تضع محتوى أو أعمدة خارج \`.container\`.
- لا تضع أبناء مباشرين للـ \`.row\` إلا عناصر \`.col-*\`.
- استخدم فلسفة **Mobile-First**: ابدأ بتعريف \`col-12\` للموبايل ثم كبر الحجم تدريجياً مع \`col-md-*\` و \`col-lg-*\`.
- للتحكم في الفراغات بين الكروت استخدم \`g-*\` مباشرة على الـ \`.row\`.

في **الدرس القادم (الدرس 2)**، هنتعمق في أقوى ميزة يومية في بوتستراب: **فئات المساعدة (Utilities API)، ونظام المسافات (Spacing)، والألوان الدلالية، وأدوات Flexbox السريعة.** 🚀
`,
};

export const articleBootstrapDoc02: StaticArticle = {
  id: 'static-bootstrap-doc-02',
  slug: 'bootstrap-docs-02-utilities-spacing-colors',
  title: 'توثيق Bootstrap 5 بالبلدي (الدرس 2): فئات المساعدة (Utilities)، المسافات، الألوان، ونظام Flexbox',
  excerpt: 'احترف فئات المساعدة في بوتستراب 5: معادلة تسمية المسافات الهندسية (m-*, p-*)، ولماذا ms و me لدعم العربية، منظومة الألوان الدلالية الحديثة، وفئات Flexbox الجاهزة.',
  description: 'شرح شامل وعملي لفئات المساعدة Utilities في بوتستراب 5، نظام المسافات Margin و Padding، الألوان الدلالية، وأدوات التوزيع والمحاذاة السريعة بـ Flexbox بالعامية المصرية.',
  category: 'CSS',
  tags: ['Bootstrap', 'CSS', 'Front-End', 'Flexbox', 'Spacing', 'Utilities'],
  keywords: [
    'بوتستراب 5 Utilities',
    'مسافات بوتستراب margin padding',
    'ألوان بوتستراب 5',
    'ms vs me bootstrap rtl',
    'بوتستراب flexbox',
    'توزيع العناصر bootstrap',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 25,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق Bootstrap 5 الدرس 2 فئات المساعدة والمسافات وفليكس بوكس',
  isFeatured: true,
  tableOfContents: [
    { id: 'utilities-philosophy', title: 'أولاً: فلسفة فئات المساعدة (Utilities) في Bootstrap 5', level: 2 },
    { id: 'spacing-math', title: 'ثانياً: معادلة المسافات (Spacing): قواعد Margin و Padding ومقاسات الأرقام', level: 2 },
    { id: 'directional-rtl', title: 'ثالثاً: السر الهندسي لدعم العربية: استبدال Left و Right بـ Start و End', level: 2 },
    { id: 'color-system', title: 'رابعاً: منظومة الألوان الدلالية (Theme Colors) ودرجات الـ Subtle في v5.3', level: 2 },
    { id: 'display-visibility', title: 'خامساً: فئات العرض (Display) وإخفاء العناصر بحسب الشاشات', level: 2 },
    { id: 'flexbox-utilities', title: 'سادساً: أدوات Flexbox الجاهزة: المحاذاة والتوزيع والـ Gap بدون كتابة CSS', level: 2 },
    { id: 'borders-shadows-summary', title: 'سابعاً: الحدود والظلال والخلاصة الهندسية', level: 2 },
  ],
  faq: [
    {
      question: 'ليه في Bootstrap 5 بنكتب ms و me بدل ml و mr؟',
      answer: 'حرف s يرمز لـ Start وحرف e يرمز لـ End. في اللغات الإنجليزية Start تعني اليسار، أما في العربية (RTL) Start تعني اليمين تلقائياً دون كتابة أكواد شرطية خاصة.',
    },
    {
      question: 'أرقام المسافات من 0 لـ 5 في بوتستراب بتكافئ كام بكسل بالضبط؟',
      answer: 'تعتمد على مقياس الـ Spacer الافتراضي (1rem = 16px): 0 = 0، 1 = 0.25rem (4px)، 2 = 0.5rem (8px)، 3 = 1rem (16px)، 4 = 1.5rem (24px)، 5 = 3rem (48px).',
    },
    {
      question: 'إيه فايدة فئات الـ Subtle في ألوان Bootstrap 5.3؟',
      answer: 'فئات مثل bg-primary-subtle تعطي خلفيات خافتة ومريحة للعين تتكيف تلقائياً بين الوضع النهاري والليلي (Dark Mode) بدون فقع بصر المستخدم.',
    },
  ],
  relatedSlugs: [
    'bootstrap-docs-01-intro-grid-system',
    'bootstrap-docs-03-components-cards-buttons-tables',
    'css-docs-05-flexbox-deep-dive',
  ],
  seo: {
    title: 'توثيق Bootstrap 5 الدرس 2: أدوات Utilities والمسافات و Flexbox',
    description: 'افهم صياغة فئات المساعدة في بوتستراب 5: حسابات Margin و Padding، دعم العربية التلقائي بـ ms و me، وتوزيع الفليكس بوكس بدون CSS.',
    keywords: ['Bootstrap Utilities', 'Margin and Padding', 'Flexbox utilities', 'Bootstrap colors'],
  },
  content: `أهلاً بيك في **الدرس الثاني من توثيق Bootstrap 5 بالبلدي**. 🎯

في الدرس الأول عرفنا إزاي نبني الهيكل الكبير للشبكة (Containers و Rows و Columns). النهاردة هندخل في أدق التفاصيل اليومية اللي هتوفر عليك كتابة 80% من كود الـ CSS العادي: **فئات المساعدة (Utility Classes)**.

فئات المساعدة هي كلاسات سريعة ومصممة هندسياً لتطبيق خاصية CSS مفردة ومحددة مباشرة على العنصر (مثل إضافة هامش، تغيير لون، أو تفعيل فليكس بوكس). يلا بينا نفك شفرتها بالتفصيل!

---

## أولاً: فلسفة فئات المساعدة (Utilities) في Bootstrap 5

زمان كان كل ما تحتاج تزق زرار 10 بكسل لتحت، تروح تعمل كلاس جديد في ملف الـ CSS وتكتب \`margin-bottom: 10px;\`.
في Bootstrap 5، عندك **API موحد ومتناسق** مبني على أوزان ثابتة:
- الكود أنظف وأسرع في التنفيذ.
- التصميم كله محتفظ بإيقاع بصري ثابت (Consistent Vertical Rhythm).
- كل فئات المساعدة دي مدعومة بمتغيرات CSS قابلة للتعديل والتبديل لحظياً.

---

## ثانياً: معادلة المسافات (Spacing): قواعد Margin و Padding ومقاسات الأرقام

تسمية فئات المسافات في بوتستراب بتتبع صيغة رياضية ثابتة:
\`{property}{sides}-{size}\`

### 1. الخاصية (Property):
- \`m\`: تعني **Margin** (الهامش الخارجي).
- \`p\`: تعني **Padding** (الهامش الداخلي).

### 2. الاتجاه (Sides):
- \`t\`: Top (الأعلى).
- \`b\`: Bottom (الأسفل).
- \`s\`: Start (البداية — يمين في العربي ويسار في الإنجليزي).
- \`e\`: End (النهاية — يسار في العربي ويمين في الإنجليزي).
- \`x\`: المحور الأفقي (Start + End).
- \`y\`: المحور الرأسي (Top + Bottom).
- *فارغ*: يطبق على الجهات الأربعة معاً.

### 3. الحجم (Size):
| الرقم | الحجم النسبي | القيمة الافتراضية (Pixel) | استخداماته الشائعة |
| :--- | :--- | :--- | :--- |
| **0** | \`0\` | \`0px\` | تصفير الهوامش تماماً |
| **1** | \`0.25rem\` | \`4px\` | مسافات دقيقة جداً بين الأيقونات والنصوص |
| **2** | \`0.5rem\` | \`8px\` | مسافات داخلية صغيرة للأزرار والشارات |
| **3** | \`1rem\` | \`16px\` | الهامش القياسي الطبيعي في معظم الواجهات |
| **4** | \`1.5rem\` | \`24px\` | فواصل مريحة بين الفقرات والكروت |
| **5** | \`3rem\` | \`48px\` | فواصل واسعة بين الأقسام الرئيسية |
| **auto**| \`auto\` | تلقائي | تسنتر العناصر الأفقية مثل \`mx-auto\` |

\`\`\`html
<!-- بادينج رأسي 4، وهامش سفلي 3، ومسنتر أفقياً -->
<div class="py-4 mb-3 mx-auto" style="max-width: 500px;">
  صندوق متسنتر بمسافات متناسقة
</div>
\`\`\`

---

## ثالثاً: السر الهندسي لدعم العربية: استبدال Left و Right بـ Start و End

في الإصدارات القديمة (Bootstrap 4 وما قبله)، كان المهندسون يعانون لأن الكلاسات كانت \`ml-3\` (Margin Left) و \`mr-3\` (Margin Right). لما تقلب الموقع عربي وتخليه \`dir="rtl"\`، الهامش يفضل على الشمال ويبوظ التصميم!

في Bootstrap 5، تم اعتماد المصطلحات المنطقية (Logical Properties):
- **\`s\` (Start):** في الواجهات العربية الـ Start هو **اليمين**. في الإنجليزية هو **اليسار**.
- **\`e\` (End):** في الواجهات العربية الـ End هو **اليسار**. في الإنجليزية هو **اليمين**.

\`\`\`html
<!-- هامش في بداية العنصر (يمين في العربي، شمال في الإنجليزي) -->
<button class="btn btn-primary ms-3">زرار التفاعل</button>
\`\`\`

---

## رابعاً: منظومة الألوان الدلالية (Theme Colors) ودرجات الـ Subtle في v5.3

بوتستراب مش بيسمي الألوان "أحمر" و"أخضر"، بل بيسميها حسب **وظيفتها الدلالية (Semantic Purpose)**:

| المعنى الدلالي | الكلاس الأساسي | لون النص | خلفية خافتة (Subtle v5.3) |
| :--- | :--- | :--- | :--- |
| **Primary** (الرئيسي) | \`bg-primary\` | \`text-primary\` | \`bg-primary-subtle text-primary-emphasis\` |
| **Secondary** (الثانوي) | \`bg-secondary\` | \`text-secondary\` | \`bg-secondary-subtle text-secondary-emphasis\` |
| **Success** (النجاح والتأكيد) | \`bg-success\` | \`text-success\` | \`bg-success-subtle text-success-emphasis\` |
| **Danger** (الخطر والحذف) | \`bg-danger\` | \`text-danger\` | \`bg-danger-subtle text-danger-emphasis\` |
| **Warning** (التحذير والتنبيه) | \`bg-warning\` | \`text-warning\` | \`bg-warning-subtle text-warning-emphasis\` |
| **Info** (المعلومات والمساعدة) | \`bg-info\` | \`text-info\` | \`bg-info-subtle text-info-emphasis\` |
| **Light / Dark** | \`bg-light\` / \`bg-dark\` | \`text-light\` / \`text-dark\` | للتوافق مع الثيمات |

### مثال للكروت والتنبيهات الحديثة في 5.3:
\`\`\`html
<div class="p-3 bg-success-subtle text-success-emphasis border border-success-subtle rounded-3">
  تم حفظ التغييرات بنجاح وبشكل أنيق متوافق مع الدارك مود!
</div>
\`\`\`

---

## خامساً: فئات العرض (Display) وإخفاء العناصر بحسب الشاشات

عايز زرار يختفي على الموبايل ويظهر بس على الشاشات الكبيرة؟
صيغة فئات العرض: \`d-{breakpoint}-{value}\`

\`\`\`html
<!-- مخفي تماماً على الموبايل، وبيظهر كـ Block على الشاشات المتوسطة والأكبر -->
<div class="d-none d-md-block">
  شريط جانبي للشاشات الكبيرة فقط
</div>

<!-- Flex على الشاشات الكبيرة وعنصر عادي على الموبايل -->
<div class="d-block d-lg-flex justify-content-between align-items-center">
  <span>عنوان القسم</span>
  <button class="btn btn-primary">إجراء</button>
</div>
\`\`\`

---

## سادساً: أدوات Flexbox الجاهزة: المحاذاة والتوزيع والـ Gap بدون كتابة CSS

من أكتر الأدوات إنتاجية في بوتستراب هي فئات الـ Flexbox:

### 1. الإعلان عن الحاوية المرنة:
\`\`\`html
<div class="d-flex">...</div>
<div class="d-inline-flex">...</div>
\`\`\`

### 2. التوزيع على المحور الرئيسي (Justify Content):
- \`justify-content-start\`: في البداية.
- \`justify-content-center\`: في المنتصف تماماً.
- \`justify-content-between\`: أول عنصر في أقصى اليمين والأخير في أقصى اليسار.
- \`justify-content-around\` و \`justify-content-evenly\`: توزيع بمسافات متكافئة.

### 3. المحاذاة على المحور العمودي (Align Items):
- \`align-items-center\`: سنترة رأسية مثالية للأيقونات مع النصوص.
- \`align-items-start\` / \`align-items-end\`.

### 4. الفراغات بين عناصر الفليكس (Gap):
في Bootstrap 5 تمت إضافة فئات \`gap-*\` الشهيرة للـ flexbox:
\`\`\`html
<!-- صف أزرار مسنتر رأسياً وأفقياً وبمسافات 16 بكسل بينها -->
<div class="d-flex justify-content-center align-items-center gap-3">
  <button class="btn btn-outline-secondary">إلغاء</button>
  <button class="btn btn-primary">تأكيد الحفظ</button>
</div>
\`\`\`

---

## سابعاً: الحدود والظلال والخلاصة الهندسية

بوتستراب بيمتلك أيضاً حزمة من الفئات الجمالية فائقة النظافة:
- **الحدود:** \`border\`, \`border-0\`, \`border-top\`, \`border-primary\`.
- **استدارة الحواف:** \`rounded\`, \`rounded-pill\`, \`rounded-circle\`, \`rounded-3\`.
- **الظلال:** \`shadow-none\`, \`shadow-sm\`, \`shadow\`, \`shadow-lg\`.

\`\`\`html
<!-- كارت عصري نظيف بالكامل بفئات Utilities فقط -->
<div class="bg-body border rounded-4 p-4 shadow-sm mb-4">
  <h4 class="text-primary mb-2">تصميم نظيف وسريع</h4>
  <p class="text-secondary mb-0">تم إنشاؤه في 30 ثانية بدون ملفات CSS خارجية.</p>
</div>
\`\`\`

في **الدرس القادم (الدرس 3)**، هننتقل لبناء المكونات التفاعلية الأساسية: **الأزرار بحالاتها ومقاساتها، تشريح الكروت (Cards)، الجداول الذكية المتجاوبة، وشارات التنبيه (Badges & Alerts).** 🚀
`,
};
