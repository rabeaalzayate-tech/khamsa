import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleHtmlDoc05: StaticArticle = {
  id: 'static-html-doc-05',
  slug: 'html-docs-05-forms-and-native-validation',
  title: 'توثيق HTML5 بالبلدي (الدرس 5): النماذج الاحترافية والتحقق المدمج بدون JavaScript',
  excerpt: 'كل تفاصيل form و action و method و enctype، ربط label و fieldset، كل أنواع input الحديثة، select و datalist و textarea، وقواعد التحقق المدمجة مع CSS pseudo-classes.',
  description: 'دليل شامل لهندسة النماذج التفاعلية في HTML5، والتحقق الأصلي (Constraint Validation API)، وربط الحقول بمسميات ميسرة، وتأمين رفع الملفات بـ enctype.',
  category: 'HTML',
  tags: ['HTML5', 'Front-End', 'Forms', 'Validation', 'Web Security'],
  keywords: [
    'نماذج html5 forms',
    'التحقق في html بدون جافاسكريبت',
    'input types pattern required',
    'label for id accessibility',
    'fieldset legend html',
    'enctype multipart form-data',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T14:00:00.000Z',
  updatedAt: '2026-11-20T14:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/html-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق HTML5 بالبلدي الدرس 5 النماذج والتحقق المدمج',
  isFeatured: true,
  tableOfContents: [
    { id: 'form-engine-architecture', title: 'أولاً: معمارية عنصر <form>: action و method و enctype لرفع الملفات', level: 2 },
    { id: 'label-fieldset-binding', title: 'ثانياً: الربط الصريح للـ <label> و <fieldset> لحماية إمكانية الوصول', level: 2 },
    { id: 'modern-input-types', title: 'ثالثاً: ترسانة وسوم <input> الحديثة وتأثيرها على كيبورد الموبايل', level: 2 },
    { id: 'select-datalist-textarea', title: 'رابعاً: القوائم والبحث المدمج بـ <datalist> والنصوص متعددة الأسطر', level: 2 },
    { id: 'native-validation-rules', title: 'خامساً: التحقق الأصلي: required و pattern و min/max و Constraint Validation API', level: 2 },
    { id: 'styling-validation-css', title: 'سادساً: تنسيق حالات التحقق عبر CSS Pseudo-classes (:valid, :invalid)', level: 2 },
  ],
  faq: [
    {
      question: 'ليه زرار الإرسال بيعمل Reload للصفحة كلها افتراضياً؟',
      answer: 'لأن السلوك الطبيعي لـ form في HTML هو إرسال البيانات كطلب HTTP (GET أو POST) للرابط المحدد في action وإعادة تحميل الصفحة بنتيجة الرد، وده اللي بنوقفه في React و SPAs بـ event.preventDefault().',
    },
    {
      question: 'إمتى أحتاج أكتب enctype="multipart/form-data"؟',
      answer: 'إلزامياً في أي نموذج يحتوي على رفع ملفات <input type="file"> مع طريقة method="POST"؛ لكي يرسل المتصفح الملفات في صيغة بايتات مجزأة بدلاً من تشفيرها كنص عادي.',
    },
  ],
  relatedSlugs: [
    'html-docs-04-tables-semantic-html5',
    'html-docs-06-accessibility-aria-technical-seo',
    'html-tutorial-for-beginners',
  ],
  seo: {
    title: 'توثيق HTML5 الدرس 5: النماذج والتحقق المدمج بدون جافاسكريبت',
    description: 'تعلم أسرار نماذج HTML5، وقواعد التحقق required و pattern، وربط label و fieldset، وتأمين رفع الملفات بـ multipart/form-data.',
    keywords: ['form', 'input types', 'pattern', 'required', 'label', 'fieldset', 'datalist', 'validation'],
  },
  content: `أهلاً بيك في **الدرس الخامس من توثيق HTML5 المعتمد في خمسة برمجة بالبلدي**. 📝

النماذج (Forms) هي البوابة الوحيدة لتبادل البيانات وتفاعل المستخدم الحقيقي مع السيرفر: تسجيل الدخول، إنشاء الحسابات، الدفع الإلكتروني، وكتابة التعليقات. في الدرس ده، هنتعلم إزاي تبني نموذج احترافي، مؤمن، وميسر للجميع.

---

## أولاً: معمارية عنصر \`<form>\`: action و method و enctype لرفع الملفات

عنصر \`<form>\` بيحمل 3 خصائص معمارية لا غنى عنها:

1. **\`action\`**: رابط السيرفر (Endpoint) اللي هيستقبل البيانات.
2. **\`method\`**: طريقة الإرسال:
   - **\`GET\`**: البيانات بتتبعت في شريط العنوان (URL Query Parameters). مناسب لمحركات البحث والتصفية، ومحرم تماماً لكلمات المرور أو البيانات الحساسة.
   - **\`POST\`**: البيانات بتتبعت مشفرة داخل جسم الطلب (HTTP Request Body). مناسب لتسجيل الدخول وإنشاء السجلات.
3. **\`enctype\`**: نوع تشفير البيانات:
   - **\`application/x-www-form-urlencoded\`** (الافتراضي): للنصوص العادية.
   - **\`multipart/form-data\`**: **إلزامي لأي نموذج يحتوي على رفع ملفات \`<input type="file">\`**.

\`\`\`html
<form action="/api/profile/upload" method="POST" enctype="multipart/form-data">
  <!-- عناصر النموذج هنا -->
</form>
\`\`\`

---

## ثانياً: الربط الصريح للـ \`<label>\` و \`<fieldset>\` لحماية إمكانية الوصول

واحدة من أكبر الجرائم الهندسية هي وضع حقل إدخال بدون وسم \`<label>\` صريح:

### الربط الصريح بـ \`for\` و \`id\`:
\`\`\`html
<!-- ✅ الطريقة الصحيحة هندسياً -->
<label for="userEmail">البريد الإلكتروني للعمل:</label>
<input type="email" id="userEmail" name="email" required />
\`\`\`
- لما المستخدم ينقر على النص في كلمة "البريد الإلكتروني"، المتصفح تلقائياً بينقل مؤشر الكتابة داخل الحقل (مهم جداً للموبايل وكبار السن).
- قراءات الشاشة بتنطق النص فور دخول الحقل.

### تجميع الحقول ذات الصلة بـ \`<fieldset>\` و \`<legend>\`:
لما يكون عندك حقول Radio Buttons أو مجموعة خيارات مترابطة:
\`\`\`html
<fieldset>
  <legend>اختر طريقة الدفع المفضلة:</legend>
  
  <label>
    <input type="radio" name="paymentMethod" value="card" checked />
    بطاقة ائتمانية (Visa / Mastercard)
  </label>
  
  <label>
    <input type="radio" name="paymentMethod" value="fawry" />
    فوري كاش
  </label>
</fieldset>
\`\`\`

---

## ثالثاً: ترسانة وسوم \`<input>\` الحديثة وتأثيرها على كيبورد الموبايل

اختيار نوع الـ \`type\` المناسب بيحدد للموبايل شكل لوحة المفاتيح المناسبة اللي هتفتح للمستخدم:

| النوع (type) | التأثير في المتصفح والموبايل |
| :--- | :--- |
| **\`type="email"\`** | بيظهر زرار \`@\` وزرار \`.com\` في كيبورد الموبايل تلقائياً ويتحقق من صيغة الإيميل. |
| **\`type="tel"\`** | بيفتح كيبورد الأرقام الكبيرة الخاصة بالاتصال الهاتفي. |
| **\`type="number"\`** | أرقام فقط مع أزرار تزويد وتنقيل (ويدعم \`min\` و \`max\` و \`step\`). |
| **\`type="date"\`** | بيفتح تقويم المتصفح لاختيار اليوم والشهر والسنة بدقة. |
| **\`type="password"\`** | يخفي الحروف بنقاط سوداء ويدعم مديري كلمات المرور. |
| **\`type="search"\`** | بيضيف زرار مسح سريع \`✕\` في نهاية الحقل. |

---

## رابعاً: القوائم والبحث المدمج بـ \`<datalist>\` والنصوص متعددة الأسطر

عنصر **\`<datalist>\`** هو ميزة ساحرة في HTML5 بتديك ميزة البحث التلقائي (Autocomplete) بدون أي سطر جافاسكريبت:

\`\`\`html
<label for="cityChoice">اختر محافظتك:</label>
<input list="cities" id="cityChoice" name="city" placeholder="اكتب للبحث..." />

<datalist id="cities">
  <option value="القاهرة"></option>
  <option value="الإسكندرية"></option>
  <option value="المنصورة"></option>
  <option value="أسوان"></option>
  <option value="طنطا"></option>
</datalist>
\`\`\`
المستخدم يقدر يكتب حرف فتتفلتر القائمة أمامه فوراً، أو يقدر يدخل قيمة جديدة لو مش موجودة!

---

## خامساً: التحقق الأصلي: required و pattern و min/max و Constraint Validation API

HTML5 بتوفر محرك تحقق مدمج فائق القوة:

\`\`\`html
<form>
  <!-- حقل إجباري وبحد أدنى للحروف -->
  <input type="text" name="username" required minlength="3" maxlength="20" />

  <!-- حقل رقمي برقم قومي أو هاتف بنمط Regex -->
  <input
    type="text"
    name="egyptianPhone"
    pattern="^01[0125][0-9]{8}$"
    title="يرجى إدخال رقم محمول مصري صحيح يبدأ بـ 010 أو 011 أو 012 أو 015 ويتكون من 11 رقماً"
    required
  />

  <button type="submit">تسجيل البيانات</button>
</form>
\`\`\`
- \`required\`: يمنع الإرسال لو الحقل فارغ ويعرض رسالة تحذيرية للمستخدم.
- \`pattern\`: تعبير نمطي (Regex) للتحقق الصارم من بنية النص.
- \`title\`: الرسالة التوضيحية التي تظهر للمستخدم لو خالف النمط.

---

## سادساً: تنسيق حالات التحقق عبر CSS Pseudo-classes (:valid, :invalid)

المتصفح بيضيف خصائص تفاعلية فورية تقدر تستخدمها في CSS:
\`\`\`css
/* الحقل السليم */
input:valid {
  border-color: #10b981;
}

/* الحقل الخاطئ أثناء التفاعل */
input:invalid:not(:placeholder-shown) {
  border-color: #ef4444;
}
\`\`\`

في الدرس القادم والأخير من توثيق HTML5، هنتعمق في **معايير الوصول الشامل WAI-ARIA والـ Technical SEO لضمان تصدر محركات البحث**! 🚀`,
};

export const articleHtmlDoc06: StaticArticle = {
  id: 'static-html-doc-06',
  slug: 'html-docs-06-accessibility-aria-technical-seo',
  title: 'توثيق HTML5 بالبلدي (الدرس 6): إمكانية الوصول (Accessibility / A11y) والـ Technical SEO',
  excerpt: 'قواعد WAI-ARIA الخمسة، role و aria-label و aria-live، التنقل بالكيبورد و Focus Management، ووسوم Open Graph و Twitter Cards و Canonical و JSON-LD لتصدر جوجل.',
  description: 'الدليل المرجعي الكامل لمعايير إمكانية الوصول A11y وقواعد WAI-ARIA الخمسة، وأسرار Technical SEO وهيكلة البيانات بـ JSON-LD وبطاقات Open Graph للمشاركة.',
  category: 'HTML',
  tags: ['HTML5', 'Accessibility', 'A11y', 'SEO', 'WAI-ARIA', 'Front-End'],
  keywords: [
    'accessibility a11y شرح',
    'wai-aria html',
    'aria-label aria-hidden',
    'technical seo html',
    'open graph meta tags',
    'json-ld structured data',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T15:00:00.000Z',
  updatedAt: '2026-11-20T15:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/html-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق HTML5 بالبلدي الدرس 6 إمكانية الوصول و Technical SEO',
  isFeatured: true,
  tableOfContents: [
    { id: 'why-a11y-matters', title: 'أولاً: لماذا تعد إمكانية الوصول (Accessibility) معياراً إلزامياً في 2026؟', level: 2 },
    { id: 'wai-aria-five-rules', title: 'ثانياً: قواعد WAI-ARIA الذهبية الخمس', level: 2 },
    { id: 'aria-core-attributes', title: 'ثالثاً: أهم سمات ARIA: role و aria-label و aria-expanded و aria-live', level: 2 },
    { id: 'keyboard-focus-management', title: 'رابعاً: التنقل بلوحة المفاتيح وإدارة التركيز (Focus Traps)', level: 2 },
    { id: 'technical-seo-essentials', title: 'خامساً: أساسيات الـ Technical SEO: Canonical و Robots و Hreflang', level: 2 },
    { id: 'rich-social-cards', title: 'سادساً: بطاقات السوشيال المتقدمة: Open Graph و Twitter Cards', level: 2 },
    { id: 'structured-data-jsonld', title: 'سابعاً: البيانات المنظمة (Structured Data) بـ JSON-LD لتصدر نتائج جوجل', level: 2 },
  ],
  faq: [
    {
      question: 'ما هي القاعدة الأولى في استخدام WAI-ARIA؟',
      answer: 'القاعدة الأولى والرئيسية: إذا كان هناك عنصر HTML دلالي أصلي (مثل button أو a أو dialog) يؤدي الغرض، فلا تستخدم أبداً div مع سمات ARIA بدلاً منه.',
    },
    {
      question: 'ما فائدة رابط الـ Canonical URL؟',
      answer: 'يخبر جوجل بالرابط الأصلي المعتمد للصفحة، مما يمنع عقوبات تكرار المحتوى (Duplicate Content) إذا تم الوصول لنفس المقال عبر روابط مختلفة أو متغيرات بحث.',
    },
  ],
  relatedSlugs: [
    'html-docs-05-forms-and-native-validation',
    'html-docs-01-browser-dom-document-structure',
    'web-security-developer-guide-owasp-top-10',
  ],
  seo: {
    title: 'توثيق HTML5 الدرس 6: إمكانية الوصول A11y والـ Technical SEO',
    description: 'احترف معايير الوصول WAI-ARIA وقواعد WCAG 2.2، وبطاقات Open Graph، وهيكلة البيانات بـ JSON-LD لتصدر نتائج البحث في جوجل.',
    keywords: ['A11y', 'ARIA', 'WCAG', 'Technical SEO', 'JSON-LD', 'Open Graph', 'Canonical'],
  },
  content: `أهلاً بيك في **الدرس السادس والختامي من توثيق HTML5 المعتمد في خمسة برمجة بالبلدي**. 🌐

في هذا الدرس، ننتقل من مرحلة كتابة كود يعمل، إلى مرحلة **المهندس المحترف**: بناء صفحات ويب ترحب بجميع مستخدمي العالم، بمن فيهم ذوي الهمم، وتتصدر نتائج محركات البحث العالمية بفضل معايير الـ Technical SEO الصارمة.

---

## أولاً: لماذا تعد إمكانية الوصول (Accessibility) معياراً إلزامياً في 2026؟

إمكانية الوصول (يرمز لها بـ **A11y**) تعني أن موقعك مصمم ومبرمج بحيث يستطيع أي شخص استخدامه بسهولة، بما في ذلك:
- المكفوفون وضعاف البصر الذين يعتمدون على قراءات الشاشة (Screen Readers).
- أصحاب الإعاقات الحركية الذين يتصفحون الويب عبر لوحة المفاتيح فقط بدون ماوس.
- الأشخاص الذين يعانون من عمى الألوان أو الحساسية من الوميض الحركي.

في الشركات العالمية والجهات الحكومية، عدم تطبيق معايير **WCAG 2.2 AA** يعرض الشركة لغرامات مالية وقضايا قانونية ضخمة.

---

## ثانياً: قواعد WAI-ARIA الذهبية الخمس

مواصفات **WAI-ARIA** (Accessible Rich Internet Applications) هي سمات إضافية تُضاف لـ HTML لتوضيح دور وحالة المكونات لقراء الشاشة.

### القواعد الخمس:
1. **القاعدة الأولى (الأهم):** لا تستخدم ARIA إذا كان هناك عنصر HTML أصلي يؤدي نفس الوظيفة. (استخدم \`<button>\` بدلاً من \`<div role="button">\`).
2. **القاعدة الثانية:** لا تغير المعنى الدلالي لعنصر أصلي بدون داعٍ.
3. **القاعدة الثالثة:** كل عنصر تفاعلي مخصص يجب أن يدعم التنقل الكامل بلوحة المفاتيح (Keyboard Accessible).
4. **القاعدة الرابعة:** لا تستخدم \`role="presentation"\` أو \`aria-hidden="true"\` على عناصر يجب أن يراها أو يضغط عليها المستخدم.
5. **القاعدة الخامسة:** كل عنصر تفاعلي يجب أن يمتلك اسماً ميسراً (Accessible Name).

---

## ثالثاً: أهم سمات ARIA: role و aria-label و aria-expanded و aria-live

\`\`\`html
<!-- 1. زر أيقونة بدون نص مرئي (يحتاج aria-label إلزامي) -->
<button aria-label="إغلاق النافذة">
  <svg aria-hidden="true">...</svg>
</button>

<!-- 2. قائمة منسدلة توضح حالتها هل هي مفتوحة أم مغلقة -->
<button aria-expanded="false" aria-controls="userDropdownMenu" id="dropdownBtn">
  الملف الشخصي
</button>
<ul id="userDropdownMenu" aria-labelledby="dropdownBtn" hidden>
  <li><a href="/profile">الإعدادات</a></li>
  <li><a href="/logout">تسجيل الخروج</a></li>
</ul>

<!-- 3. إشعار حي للأخطاء (قارئ الشاشة يقرأه فور ظهوره بصوت مسموع) -->
<div aria-live="polite" class="alert-box">
  تم حفظ التغييرات بنجاح!
</div>
\`\`\`

---

## رابعاً: التنقل بلوحة المفاتيح وإدارة التركيز (Focus Traps)

المستخدم الذي لا يستعمل الماوس يتنقل بالزرار \`Tab\` و \`Shift + Tab\`.

### 1. رابط التخطي السريع (Skip to Content Link):
أول عنصر يجب أن يقابله المستخدم في كود الـ HTML هو رابط يتيح له تخطي عشرات روابط النافبار والذهاب للمحتوى الرئيسي مباشرة:
\`\`\`html
<a href="#main-content" class="skip-link">
  تخطي إلى المحتوى الرئيسي
</a>
\`\`\`

### 2. خاصية \`tabindex\`:
- \`tabindex="0"\`: يجعل العنصر قابلاً للتركيز بترتيب التدفق الطبيعي للصفحة.
- \`tabindex="-1"\`: يجعل العنصر قابلاً للتركيز برمجياً عبر جافاسكريبت (\`element.focus()\`) لكن لا يصله الـ Tab العادي.
- **تحذير هندسي:** تجنب تماماً استخدام \`tabindex="1"\` أو أرقام موجبة؛ لأنها تخرب الترتيب المنطقي للتركيز.

---

## خامساً: أساسيات الـ Technical SEO: Canonical و Robots و Hreflang

لضمان تصدر مقالك في جوجل:

\`\`\`html
<!-- الرابط الأساسي المعتمد للمقال لمنع تكرار المحتوى -->
<link rel="canonical" href="https://www.khamsaprogramming.com/articles/html-docs-06-accessibility-aria-technical-seo" />

<!-- توجيهات عناكب البحث (فهرس الصفحة واتبع الروابط) -->
<meta name="robots" content="index, follow, max-image-preview:large" />

<!-- اللغات والنسخ المترجمة للصفحة -->
<link rel="alternate" hreflang="ar" href="https://www.khamsaprogramming.com/articles/..." />
<link rel="alternate" hreflang="x-default" href="https://www.khamsaprogramming.com/articles/..." />
\`\`\`

---

## سادساً: بطاقات السوشيال المتقدمة: Open Graph و Twitter Cards

لما يشارك الزائر رابط مقالك على واتساب أو لينكد إن أو فيسبوك، البيانات دي هي المسؤولة عن ظهور كارت أنيق بصورة وعنوان جذاب:

\`\`\`html
<!-- Open Graph (Facebook, LinkedIn, WhatsApp) -->
<meta property="og:type" content="article" />
<meta property="og:title" content="توثيق HTML5: إمكانية الوصول والـ Technical SEO" />
<meta property="og:description" content="الدليل المرجعي لمعايير WAI-ARIA وتصدر نتائج محركات البحث." />
<meta property="og:url" content="https://www.khamsaprogramming.com/articles/..." />
<meta property="og:image" content="https://www.khamsaprogramming.com/og/html-docs-06.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<!-- Twitter / X Cards -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="توثيق HTML5: إمكانية الوصول والـ Technical SEO" />
<meta name="twitter:image" content="https://www.khamsaprogramming.com/og/html-docs-06.jpg" />
\`\`\`

---

## سابعاً: البيانات المنظمة (Structured Data) بـ JSON-LD لتصدر نتائج جوجل

محركات البحث الحديثة تحب البيانات المهيكلة بتنسيق Schema.org لأنها تتيح إظهار المقال في **نتائج البحث الثرية (Rich Results)** ومربعات الأسئلة المباشرة:

\`\`\`html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "headline": "توثيق HTML5: إمكانية الوصول والـ Technical SEO",
  "description": "دليل معايير WAI-ARIA و SEO للمطورين في خمسة برمجة بالبلدي",
  "author": {
    "@type": "Person",
    "name": "ربيع الزيات",
    "url": "https://www.khamsaprogramming.com/about"
  },
  "publisher": {
    "@type": "Organization",
    "name": "خمسة برمجة",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.khamsaprogramming.com/logo.png"
    }
  },
  "inLanguage": "ar"
}
</script>
\`\`\`

---

### 🎉 تهانينا! لقد أتممت توثيق HTML5 الكامل بنجاح!
الآن أصبحت تمتلك الفهم الهندسي الصارم لتشريح الصفحات، معالجة الوسائط المتجاوبة، جداول البيانات، النماذج، ومعايير الوصول والـ SEO.

في الخطوة التالية، ننتقل مباشرة إلى **توثيق CSS3 الكامل (Flexbox, CSS Grid, Responsive Architecture)**! 🚀`,
};
