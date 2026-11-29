import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleCssDoc01: StaticArticle = {
  id: 'static-css-doc-01',
  slug: 'css-docs-01-selectors-cascade-specificity',
  title: 'توثيق CSS3 بالبلدي (الدرس 1): كيف تعمل CSS؟ الـ Selectors و Cascade و Specificity',
  excerpt: 'افهم كيف يطبق المتصفح التنسيقات، كل أنواع الـ Selectors الحديثة (:is, :where, :has)، حساب الـ Specificity بدون حفظ، والـ Inheritance و @layer.',
  description: 'دليل شامل يشرح آلية عمل محرك CSS، وخوارزمية أوزان المحددات Specificity، ومحدد الأب الثوري :has()، وطبقات Cascade Layers (@layer) لإدارة المشاريع الكبيرة.',
  category: 'CSS',
  tags: ['CSS3', 'Front-End', 'Specificity', 'Cascade Layers', 'Web Styling'],
  keywords: [
    'كيف تعمل css',
    'حساب Specificity في css',
    'الـ Cascade في css',
    'محدد has في css',
    'is where selectors css',
    'cascade layers @layer',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-21T10:00:00.000Z',
  updatedAt: '2026-11-21T10:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق CSS3 بالبلدي الدرس 1 محددات وأوزان CSS',
  isFeatured: true,
  tableOfContents: [
    { id: 'how-css-works-engine', title: 'أولاً: كيف يقرأ المتصفح ملفات CSS ويبني شجرة الـ CSSOM؟', level: 2 },
    { id: 'cascade-algorithm', title: 'ثانياً: خوارزمية الـ Cascade: من يفوز عند تضارب القواعد؟', level: 2 },
    { id: 'specificity-math-formula', title: 'ثالثاً: معادلة الـ Specificity الرياضية (بدون حفظ)', level: 2 },
    { id: 'modern-pseudo-selectors', title: 'رابعاً: ثورة المحددات الحديثة: :is() و :where() والعملاق :has()', level: 2 },
    { id: 'cascade-layers-layer', title: 'خامساً: طبقات الـ Cascade الحديثة (@layer): حل فوضى التنسيقات نهائياً', level: 2 },
    { id: 'pro-tips-avoid-important', title: 'سادساً: نصيحة المهندس: كيف تتخلص من إدمان !important؟', level: 2 },
  ],
  faq: [
    {
      question: 'إيه الفرق الحقيقي بين :is() و :where()؟',
      answer: ':is() بياخد وزن أعلى محدد جواه في الـ Specificity، بينما :where() وزنه دائماً صفر (Zero Specificity)، وده بيخليه مثالي لإنشاء Reset CSS سهل التعديل.',
    },
    {
      question: 'ليه محدد :has() بيعتبر ثورة في تاريخ CSS؟',
      answer: 'لأنه أول محدد في تاريخ الويب يتيح استهداف العنصر الأب بناءً على ما يحتويه من أبناء (Parent Selector)، وده كان زمان مستحيل إلا بكتابة كود جافاسكريبت.',
    },
  ],
  relatedSlugs: [
    'css-docs-02-box-model-units-typography-colors',
    'css-tutorial-for-beginners',
    'modern-css-mastery-tailwind-design-systems-responsive-ui',
  ],
  seo: {
    title: 'توثيق CSS3 الدرس 1: محرك CSS وأوزان Specificity و @layer',
    description: 'تعلم كيف يفكر متصفح الويب في تطبيق التنسيقات، وحساب أوزان المحددات، واستخدام :has() و @layer باحتراف.',
    keywords: ['CSS3', 'Specificity', 'Cascade', ':has', ':where', ':is', '@layer'],
  },
  content: `أهلاً بيك في **الدرس الأول من توثيق CSS3 النقي المعتمد في خمسة برمجة بالبلدي**. 🎨

لو كنت بتكتب تنسيق CSS وفجأة تلاقي التنسيق مش راضي يطبق، وتضطر في الآخر تكتب \`!important\` بدافع اليأس، فالمقال ده معمول علشانك!
CSS مش لغة "تخمين وحظ"، دي لغة مبنية على **خوارزميات رياضية صارمة**. لما تفهم الخوارزمية، هتقدر تتحكم في كل بكسل على الشاشة بدقة متناهية وبدون أي عشوائية.

---

## أولاً: كيف يقرأ المتصفح ملفات CSS ويبني شجرة الـ CSSOM؟

بينما المتصفح بيقرأ كود الـ HTML ويبني شجرة الـ DOM، بيلاقي ملفات CSS. المتصفح بيمر بالخطوات التالية:
1. **قراءة التنسيقات (Parsing):** بيحلل المحددات والخصائص والقيم.
2. **بناء شجرة كائنات التنسيق (CSSOM Tree):** بيبني شجرة موازية للـ DOM تحتوي على كل القواعد المطبقة على كل عنصر.
3. **دمج الـ Render Tree:** بيدمج شجرة الـ DOM مع الـ CSSOM لإنتاج العناصر المرئية فقط.

> **معلومة مهندسين:** المتصفح بيقرأ محددات CSS من **اليمين إلى اليسار (Right-to-Left)**!
> يعني لو كتبت \`nav ul li a\`، المتصفح بيدور أولاً على كل عناصر \`<a>\` في الصفحة كلها، وبعدين يفحص مين فيهم جوه \`<li>\`، ومين جوه \`<ul>\`... لذلك المحددات العميقة جداً بتبطئ أداء المتصفح.

---

## ثانياً: خوارزمية الـ Cascade: من يفوز عند تضارب القواعد؟

كلمة **Cascading** في CSS معناها "التدفق المتتالي". لما نفس العنصر يجيله أكثر من تنسيق لنفس الخاصية (مثلاً \`color: red\` و \`color: blue\`)، مين اللي بيكسب؟
المتصفح بيفصل بينهم بترتيب الأولويات التالي:

1. **الأصل والمصدر (Origin & Importance):**
   - \`!important\` الخاص بالمستخدم (User !important)
   - \`!important\` الخاص بالمطور (Author !important)
   - تنسيقات المطور العادية (Author Styles)
   - تنسيقات المتصفح الافتراضية (User-Agent Stylesheet)
2. **الطبقات (@layer):** القواعد داخل الطبقات الأحدث تفوز.
3. **أوزان المحددات (Specificity):** القاعدة ذات الوزن الرياضي الأعلى تفوز.
4. **ترتيب الظهور في الملف (Source Order):** لو كل العوامل متساوية، **القاعدة المكتوبة في السطر الأخير هي اللي بتفوز**.

---

## ثالثاً: معادلة الـ Specificity الرياضية (بدون حفظ)

أوزان المحددات مش أرقام عشرية عادية، دي نظام ثلاثي الخانات \`(A, B, C)\`:

| الخانة | نوع المحددات التي تقع فيها | القيمة |
| :--- | :--- | :--- |
| **A (المعرفات ID)** | محددات المعرف \`#header\` | 1 في خانة المئات \`(1, 0, 0)\` |
| **B (الفئات والصفات)** | الكلاسات \`.btn\`، السمات \`[type="text"]\`، والـ Pseudo-classes \`:hover\` | 1 في خانة العشرات \`(0, 1, 0)\` |
| **C (العناصر)** | وسوم HTML مثل \`div\`, \`p\`, \`h1\` والـ Pseudo-elements \`::before\` | 1 في خانة الآحاد \`(0, 0, 1)\` |

\`\`\`css
/* (0, 0, 1) -> عنصر واحد */
p { color: black; }

/* (0, 1, 0) -> كلاس واحد */
.text-danger { color: red; }

/* (0, 1, 2) -> كلاس + عنصرين */
div.card p { color: blue; }

/* (1, 0, 1) -> آي دي + عنصر (أقوى من 100 كلاس!) */
#mainContent p { color: green; }
\`\`\`

> **قاعدة ذهبية:** حتى لو كتبت 1000 كلاس ورا بعض، عمرهم ما هيغلبوا \`#id\` واحد؛ لأن خانة المئات تتفوق على أي مجموع في خانة العشرات!

---

## رابعاً: ثورة المحددات الحديثة: :is() و :where() والعملاق :has()

في CSS الحديثة، انضمت ترسانة محددات جديدة غيرت قواعد اللعبة:

### 1. محدد التجميع \`:is()\`:
\`\`\`css
/* الطريقة القديمة المملة */
header h1, header h2, header h3, nav h1, nav h2, nav h3 {
  margin-block-end: 0.5rem;
}

/* الطريقة الحديثة النظيفة بـ :is() */
:is(header, nav) :is(h1, h2, h3) {
  margin-block-end: 0.5rem;
}
\`\`\`
- وزنه بيساوي وزن أقوى محدد بداخله.

### 2. محدد تصفير الوزن \`:where()\`:
نفس فكرة \`:is()\` تماماً، لكن وزنه دائماً **\`(0, 0, 0)\`**!
مفيد جداً في بناء مكتبات المكونات و Reset CSS علشان أي مطور يقدر يعدل التنسيق بكلاس واحد عادي.

### 3. محدد الأب الثوري \`:has()\` (Parent Selector):
أعظم ميزة أضيفت لـ CSS في آخر 10 سنوات:
\`\`\`css
/* لو كارت المنتج بيحتوي على صورة، غير تنسيق الكارت نفسه! */
.product-card:has(img) {
  display: grid;
  grid-template-columns: 200px 1fr;
}

/* لو الفورم فيه حقل غير سليم، خلي زرار الإرسال شفاف ومعطل بصرياً */
form:has(input:invalid) button[type="submit"] {
  opacity: 0.5;
  pointer-events: none;
}
\`\`\`

---

## خامساً: طبقات الـ Cascade الحديثة (@layer): حل فوضى التنسيقات نهائياً

زمان لما كنت تستورد مكتبة CSS خارجية (زي Bootstrap)، كنت تضطر تكتب سيل من الكلاسات عشان تتغلب على أوزانها.
الآن ميزة **\`@layer\`** تتيح لك ترتيب أولويات الكود بغض النظر عن وزن الـ Specificity:

\`\`\`css
/* تحديد ترتيب الطبقات: الطبقة الأخيرة هي الأقوى دائماً */
@layer reset, framework, components, utilities;

@layer reset {
  /* وزن خفيف جداً لتصفير الصفحة */
  * { box-sizing: border-box; margin: 0; }
}

@layer components {
  .btn {
    padding: 0.75rem 1.5rem;
    background-color: blue;
  }
}

@layer utilities {
  /* حتى لو وزنه بسيط، طبقة utilities تكسب دائماً لأنها الأحدث في الترتيب! */
  .bg-red {
    background-color: red;
  }
}
\`\`\`

---

## سادساً: نصيحة المهندس: كيف تتخلص من إدمان !important؟

1. ابتعد عن استخدام المعرفات \`#id\` في التنسيق، واجعل كل تنسيقاتك مبنية على الكلاسات \`.class\`.
2. حافظ على عمق المحددات بسيطاً (كلاس واحد أو اثنين كحد أقصى).
3. استعن بـ \`@layer\` لفصل طبقات التأسيس عن طبقات المكونات والتعديلات.
4. استخدم \`:where()\` في قواعد التأسيس لجعلها قابلة للتبديل بسهولة.

في الدرس القادم، هندخل في **الـ Box Model، والوحدات الحديثة (rem/dvh/clamp)، وهندسة الألوان والخطوط**! 🚀`,
};

export const articleCssDoc02: StaticArticle = {
  id: 'static-css-doc-02',
  slug: 'css-docs-02-box-model-units-typography-colors',
  title: 'توثيق CSS3 بالبلدي (الدرس 2): الـ Box Model، الوحدات الحديثة، الألوان، والخطوط',
  excerpt: 'أسرار content/padding/border/margin، ليه box-sizing: border-box إلزامية، حل مشكلة Margin Collapsing، الوحدات النسبية والحديثة، وأنظمة الألوان والخطوط.',
  description: 'دليل عملي لفهم نموذج الصندوق Box Model وحل مشكلة Margin Collapsing، واحتراف الوحدات الحديثة dvh و svh و clamp()، وأنظمة الألوان الجديدة oklch.',
  category: 'CSS',
  tags: ['CSS3', 'Box Model', 'Typography', 'Responsive Design', 'Colors'],
  keywords: [
    'نموذج الصندوق box model',
    'box-sizing border-box',
    'margin collapsing حل مشكلة',
    'وحدات rem em vh dvh',
    'دالة clamp في css',
    'نظام الالوان oklch css',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-21T11:00:00.000Z',
  updatedAt: '2026-11-21T11:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق CSS3 بالبلدي الدرس 2 نموذج الصندوق والوحدات الحديثة',
  isFeatured: true,
  tableOfContents: [
    { id: 'box-model-dissection', title: 'أولاً: تشريح نموذج الصندوق (Box Model) ولماذا كل شيء في الويب مستطيل؟', level: 2 },
    { id: 'box-sizing-revolution', title: 'ثانياً: سر box-sizing: border-box ولماذا هي السطر الأول في أي مشروع؟', level: 2 },
    { id: 'margin-collapsing-mystery', title: 'ثالثاً: لغز انهيار الهوامش (Margin Collapsing) وكيفية ترويضه', level: 2 },
    { id: 'modern-units-guide', title: 'رابعاً: الوحدات الحديثة: rem vs em وثورة وحدات الموبايل (dvh, svh, lvh)', level: 2 },
    { id: 'fluid-typography-clamp', title: 'خامساً: الخطوط المرنة بـ clamp(): نصوص تتكيف تلقائياً بدون Media Queries', level: 2 },
    { id: 'modern-color-spaces-oklch', title: 'سادساً: مساحات الألوان الحديثة: نهاية عصر hex وبداية ثورة oklch', level: 2 },
  ],
  faq: [
    {
      question: 'ليه بفضل استخدام rem على em في الخطوط؟',
      answer: 'الـ rem بيحسب حجمه دائماً نسبة إلى عنصر الجذر الرئيسي html (Root Em)، وده بيحميك من مشكلة التضخم التراكمي (Compounding Problem) التي تحدث مع em عندما تتداخل العناصر.',
    },
    {
      question: 'إيه ميزة وحدات dvh على vh العادية في الموبايل؟',
      answer: 'وحدة vh التقليدية كانت تتجاهل شريط أدوات المتصفح في الموبايل (Address Bar) مما يسبب قص أسفل الصفحة، بينما dvh (Dynamic Viewport Height) تتكيف لحظياً مع ظهور واختفاء شريط المتصفح.',
    },
  ],
  relatedSlugs: [
    'css-docs-01-selectors-cascade-specificity',
    'css-docs-03-display-positioning-stacking-context',
    'css-tutorial-for-beginners',
  ],
  seo: {
    title: 'توثيق CSS3 الدرس 2: نموذج الصندوق والوحدات dvh و clamp() والألوان',
    description: 'احترف نموذج الصندوق وحل Margin Collapsing والوحدات النسبية rem و dvh واستخدام clamp() للخطوط المرنة وألوان oklch.',
    keywords: ['Box Model', 'border-box', 'Margin Collapsing', 'rem', 'dvh', 'clamp', 'oklch'],
  },
  content: `أهلاً بيك في **الدرس الثاني من توثيق CSS3 المعتمد في خمسة برمجة بالبلدي**. 📐

في عالم الويب، كل عنصر بتشوفه على الشاشة — سواء كان زرار، صورة دائرية، أو فقرة نصية — هو في حقيقته **صندوق مستطيل (Rectangle Box)** في نظر المتصفح. في الدرس ده، هنفكك الصندوق ده ونتعلم نتحكم في أبعاده ووحداته الحديثة بدقة مهندس المعمار.

---

## أولاً: تشريح نموذج الصندوق (Box Model) ولماذا كل شيء في الويب مستطيل؟

أي عنصر في CSS بيتكون من 4 طبقات متداخلة من الداخل للخارج:

1. **المحتوى (Content):** النص أو الصورة نفسها (\`width\` و \`height\`).
2. **الحشوة الداخلية (Padding):** المساحة الشفافة بين المحتوى والإطار (بتاخد نفس لون خلفية العنصر).
3. **الإطار (Border):** الحد المحيط بالحشوة والمحتوى (ممكن يكون مصمت، منقط، ملون).
4. **الهامش الخارجي (Margin):** المساحة الشفافة بين إطار العنصر والعناصر الأخرى المحيطة به.

---

## ثانياً: سر \`box-sizing: border-box\` ولماذا هي السطر الأول في أي مشروع؟

في النظام الافتراضي القديم (\`content-box\`):
لو عملت عنصر عرضه \`width: 200px\` وضفت عليه \`padding: 20px\` و \`border: 5px\`:
المتصفح هيحسب العرض النهائي على الشاشة:
\`200 + 20 (يمين) + 20 (شمال) + 5 (يمين) + 5 (شمال) = 250px!\`
يعني العنصر كبر وبوظ التنسيق وكسر الشبكة!

### الحل القياسي: \`border-box\`:
\`\`\`css
*, *::before, *::after {
  box-sizing: border-box;
}
\`\`\`
هنا بنقول للمتصفح: لما أقولك العرض 200px، خلي العرض الإجمالي شاملاً الـ Padding والـ Border يفضل 200px بالضبط، واخصم المساحة الزيادة من المحتوى الداخلي.

---

## ثالثاً: لغز انهيار الهوامش (Margin Collapsing) وكيفية ترويضه

لما تحط فقرتين نصيتين ورا بعض رأسياً:
الفقرة الأولى واخدة \`margin-bottom: 30px\`.
الفقرة الثانية واخدة \`margin-top: 20px\`.
المنطق البسيط يقول إن المسافة بينهم هتكون 50px، صح؟ **خطأ!**
المسافة هتكون **30px فقط**!

المتصفح في التدفق الرأسي العادي بيدمج الهامشين في هامش واحد بياخد **القيمة الأكبر فقط**؛ لمنع المسافات العملاقة بين الفقرات.

### كيف تتغلب على الانهيار لما تحتاجه؟
1. استخدم توزيعات **Flexbox** أو **CSS Grid** (الهوامش لا تنهار داخلها إطلاقاً!).
2. استخدم خاصية **\`gap\`** الحديثة بدلاً من الهوامش الفردية.
3. استخدم خاصية التباعد المنطقي \`margin-block-end\`.

---

## رابعاً: الوحدات الحديثة: rem vs em وثورة وحدات الموبايل (dvh, svh, lvh)

### 1. الـ rem مقابل الـ em:
- **\`rem\` (Root Em):** بيساوي حجم خط الجذر \`<html>\` (الافتراضي في المتصفحات = 16px). لو المتصفح 16px، يبقى \`1rem = 16px\` و \`1.5rem = 24px\`. ثابت وموثوق في كل أنحاء الموقع.
- **\`em\`:** بيساوي حجم خط العنصر الأب المباشر له. ممتاز للحشوات المرتبطة بحجم الخط (مثل زرار بيكبر حشوة مع خطه).

### 2. وحدات شاشات الموبايل الحديثة:
زمان لما كنت تكتب \`height: 100vh\` على الموبايل، كان شريط المتصفح (Address Bar) يغطي جزء من الزرار اللي في أسفل الشاشة. الحل الحديث هو الوحدات الجديدة:
- **\`dvh\` (Dynamic Viewport Height):** يتغير لحظياً عند ظهور أو اختفاء شريط المتصفح (الخيار الأفضل دائماً!).
- **\`svh\` (Small Viewport Height):** يحسب الارتفاع والشريط ظاهر.
- **\`lvh\` (Large Viewport Height):** يحسب الارتفاع والشريط مختفي.

\`\`\`css
/* الشاشة الكاملة على الموبايل بدقة 100% بدون قص أسفل الشاشة */
.hero-section {
  min-height: 100dvh;
}
\`\`\`

---

## خامساً: الخطوط المرنة بـ clamp(): نصوص تتكيف تلقائياً بدون Media Queries

دالة **\`clamp(min, preferred, max)\`** بتمكنك من تحديد حجم خط يتمدد وينكمش بنعومة مع مقاس الشاشة بدون ما تكتب سطر Media Query واحد:

\`\`\`css
/* الخط لن يقل عن 1.5rem على الموبايل، ولن يزيد عن 3.5rem على الشاشات الكبيرة، ويتنقل بسلاسة مع 4vw */
h1 {
  font-size: clamp(1.5rem, 4vw + 1rem, 3.5rem);
}
\`\`\`

---

## سادساً: مساحات الألوان الحديثة: نهاية عصر hex وبداية ثورة oklch

نظام الألوان \`#ffffff\` أو \`rgb()\` اتعمل سنة 1996 لشاشات زمان المحدودة. الشاشات الحديثة بتدعم ألوان حيوية أوسع بكثير (P3 Wide Color Gamut).
النظام المعتمد عالمياً الآن هو **\`oklch()\`**:

\`\`\`css
:root {
  /* Lightness (الإضاءة), Chroma (تشبع اللون), Hue (زاوية اللون من 0 إلى 360) */
  --primary: oklch(65% 0.22 250);
  --primary-hover: oklch(55% 0.22 250);
}
\`\`\`
ميزته الثورية: **الإدراك البشري المنتظم (Perceptual Uniformity)**. لما تثبت الإضاءة 65% وتغير اللون من أزرق لأصفر، الاتنين هيكون ليهم نفس السطوع المريح للعين بدقة رياضية، وده اللي كان مستحيل في HSL أو RGB القديم.

في الدرس القادم، هنتعمق في **أوضاع الـ Display والـ Positioning ولغز الـ Stacking Context و z-index**! 🚀`,
};
