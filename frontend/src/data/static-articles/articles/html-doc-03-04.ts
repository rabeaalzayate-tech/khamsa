import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleHtmlDoc03: StaticArticle = {
  id: 'static-html-doc-03',
  slug: 'html-docs-03-responsive-images-multimedia-iframe',
  title: 'توثيق HTML5 بالبلدي (الدرس 3): الصور المتجاوبة، الصوت، الفيديو، والـ SVG و Iframe',
  excerpt: 'اتقان img و alt و CLS و loading=lazy، الصور المتجاوبة بـ srcset و sizes و picture (WebP/AVIF)، وسائط video و audio مع الترجمة track، و SVG المضمن وتأمين iframe.',
  description: 'دليل شامل لاحتراف الصور المتجاوبة srcset و sizes و picture في HTML5، وحل مشكلة Layout Shift (CLS)، وتضمين الفيديو والصوت و SVG وتأمين iframe sandbox.',
  category: 'HTML',
  tags: ['HTML5', 'Front-End', 'Responsive Images', 'SVG', 'Web Performance'],
  keywords: [
    'الصور المتجاوبة في html',
    'srcset and sizes شرح',
    'picture tag webp avif',
    'loading lazy html',
    'audio video tags',
    'svg في html',
    'iframe sandbox security',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T12:00:00.000Z',
  updatedAt: '2026-11-20T12:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/html-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق HTML5 بالبلدي الدرس 3 الصور المتجاوبة والوسائط و SVG',
  isFeatured: true,
  tableOfContents: [
    { id: 'img-cls-prevention', title: 'أولاً: أسرار <img> ومنع قفزات الصفحة الكارثية (Cumulative Layout Shift)', level: 2 },
    { id: 'responsive-images-srcset', title: 'ثانياً: ثورة الصور المتجاوبة: srcset و sizes بدقة بكسل واحدة', level: 2 },
    { id: 'picture-element-modern', title: 'ثالثاً: عنصر <picture> الحديث وتنسيقات الجيل القادم (AVIF / WebP)', level: 2 },
    { id: 'video-audio-subtitles', title: 'رابعاً: الوسائط المتعددة: <video> و <audio> وملفات الترجمة <track>', level: 2 },
    { id: 'inline-svg-vector', title: 'خامساً: رسومات الـ SVG المضمنة وكيف تتحكم فيها عبر CSS', level: 2 },
    { id: 'iframe-sandbox-security', title: 'سادساً: تأمين إطارات الـ <iframe> عبر خاصية sandbox', level: 2 },
  ],
  faq: [
    {
      question: 'ليه كتابة width و height على الصورة مهمة حتى لو بغير حجمها في CSS؟',
      answer: 'المتصفح بيستخدم width و height لحساب نسبة العرض للارتفاع (Aspect Ratio) وحجز مساحة الصورة مسبقاً قبل تحميلها، وده بيمنع قفزة الصفحة (CLS) التي تعاقب عليها جوجل.',
    },
    {
      question: 'إيه الفرق بين استخدام srcset في img واستخدام عنصر picture؟',
      answer: 'الـ srcset بيسيب المتصفح يختار الحجم الأنسب لنفس الصورة حسب دقة الشاشة وسرعة النت. أما عنصر picture بيستخدم للتحكم الإجباري (Art Direction) مثل تقديم صورة مقصوصة بالموبايل، أو تقديم صيغ حديثة مثل AVIF مع fallback لـ JPEG.',
    },
  ],
  relatedSlugs: [
    'html-docs-02-typography-links-lists',
    'html-docs-04-tables-semantic-html5',
    'web-performance-core-web-vitals-speed-optimization',
  ],
  seo: {
    title: 'توثيق HTML5 الدرس 3: الصور المتجاوبة srcset و picture والفيديو',
    description: 'احترف تضمين الصور المتجاوبة وصيغ WebP و AVIF، وحل أخطاء CLS، وتضمين ملفات الفيديو و SVG و iframe الآمن.',
    keywords: ['srcset', 'picture', 'CLS', 'loading lazy', 'video', 'iframe sandbox'],
  },
  content: `أهلاً بيك في **الدرس الثالث من توثيق HTML5 المعتمد في خمسة برمجة بالبلدي**. 🖼️

الصور والوسائط بتمثل أكتر من 60% من حجم أي صفحة ويب في العالم. لو أدرتها باحتراف، موقعك هيكون صاروخ في التحميل ويحقق 100% في مؤشرات Core Web Vitals؛ ولو اتعاملت معاها بعشوائية، الصفحة هتهتز وتبطأ والزوار هيغادروا فوراً.

---

## أولاً: أسرار \`<img>\` ومنع قفزات الصفحة الكارثية (Cumulative Layout Shift)

الصورة البسيطة \`<img src="..." alt="..." />\` وراها أسرار معمارية خطيرة:

### 1. حل مشكلة الـ Layout Shift (CLS):
زمان كان المبرمجين يشيلوا \`width\` و \`height\` من الـ HTML ويعتمدوا على CSS. ده كان بيخلي المتصفح ميعرفش حجم الصورة لحد ما تنزل بالكامل من النت! فأول ما تنزل الصورة فجأة، المحتوى اللي تحتها يقفز لتحت (Layout Shift)، وده بيعصب المستخدم وجوجل بتعاقب الموقع بتخفيض ترتيبه في البحث.

**الحل القياسي:** اكتب أبعاد الصورة الأصلية دائماً في HTML، وخلي CSS يتحكم في المرونة:
\`\`\`html
<img
  src="/images/hero.jpg"
  alt="فريق خمسة برمجة يشرح هندسة الويب"
  width="1200"
  height="630"
  loading="lazy"
  decoding="async"
/>
\`\`\`
- \`width="1200" height="630"\`: المتصفح بيحسب Aspect Ratio مسبقاً ويحجز المساحة فوراً.
- \`loading="lazy"\`: الصورة لا يتم تنزيلها إلا لما يقترب المستخدم من مكانها أثناء التمرير (يوفر باقة المستخدم).
- \`decoding="async"\`: فك ضغط الصورة بيتم في الخفاء على خيط معالجة مستقل لتفادي تعليق الشاشة.

---

## ثانياً: ثورة الصور المتجاوبة: srcset و sizes بدقة بكسل واحدة

هل من المنطقي تبعت صورة بدقة 4K وحجم 5 ميجابايت لشخص بيتصفح من موبايل شاشته صغيرة وشغال بباقة نت محدودة؟ بالتأكيد لا!
خاصية **\`srcset\`** و **\`sizes\`** بتسمح لك توفر عدة مقاسات لنفس الصورة، والمتصفح الذكي هو اللي يختار الحجم الأنسب:

\`\`\`html
<img
  src="/images/banner-800.jpg"
  srcset="
    /images/banner-400.jpg  400w,
    /images/banner-800.jpg  800w,
    /images/banner-1200.jpg 1200w
  "
  sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 800px"
  alt="دليل تعلم الفرونت إند"
  width="800"
  height="450"
/>
\`\`\`
- \`400w, 800w, 1200w\`: دي أحجام الصور الحقيقية بالبكسل.
- \`sizes\`: بنقول للمتصفح: لو الشاشة أقل من 600px الصورة هتاخد عرض الشاشة بالكامل (\`100vw\`)، لو أقل من 1200px هتاخد نص الشاشة (\`50vw\`). المتصفح يضرب الحجم في كثافة البكسلات (Device Pixel Ratio) وينزل أصغر صورة واضحة!

---

## ثالثاً: عنصر \`<picture>\` الحديث وتنسيقات الجيل القادم (AVIF / WebP)

صيغ الصور الحديثة زي **AVIF** و **WebP** بتوفر ضغط أعلى بـ 40% إلى 70% من JPEG القديم بنفس الجودة، لكن بعض المتصفحات القديمة قد لا تدعمها.
عنصر **\`<picture>\`** هو الحل المثالي لتقديم التنسيقات الحديثة مع توفير بديل آمن (Fallback):

\`\`\`html
<picture>
  <!-- 1. الخيار الأفضل: AVIF (أعلى جودة وأقل حجم) -->
  <source srcset="/images/feature.avif" type="image/avif" />
  
  <!-- 2. الخيار الثاني: WebP (لو المتصفح لا يدعم AVIF) -->
  <source srcset="/images/feature.webp" type="image/webp" />
  
  <!-- 3. الخيار الاحتياطي الإلزامي لجميع المتصفحات -->
  <img src="/images/feature.jpg" alt="واجهة تطبيق حديثة" width="800" height="500" />
</picture>
\`\`\`

---

## رابعاً: الوسائط المتعددة: \`<video>\` و \`<audio>\` وملفات الترجمة \`<track>\`

في HTML5، استغنينا عن الفلاش والمكتبات الخارجية لتشغيل الصوت والفيديو:

\`\`\`html
<video controls poster="/images/video-thumbnail.jpg" preload="metadata" width="800">
  <source src="/videos/intro.mp4" type="video/mp4" />
  <source src="/videos/intro.webm" type="video/webm" />
  
  <!-- ملف الترجمة أو الشرح لذوي الهمم (Accessibility) -->
  <track src="/subtitles/ar.vtt" kind="subtitles" srclang="ar" label="العربية" default />
  
  متصفحك لا يدعم تشغيل الفيديو مباشرة.
</video>
\`\`\`

- \`poster\`: صورة الغلاف قبل التشغيل.
- \`preload="metadata"\`: نزل فقط مدة الفيديو وأبعاده ولا تنزل ملف الفيديو الضخم حتى يضغط المستخدم زر التشغيل.
- \`<track>\`: ملف ترجمة بتنسيق WebVTT لسهولة الوصول والفهرسة.

---

## خامساً: رسومات الـ SVG المضمنة وكيف تتحكم فيها عبر CSS

ملفات **SVG** (Scalable Vector Graphics) مش صور عادية مكونة من بكسلات، دي معادلات رياضية وأشكال هندسية بتفضل فائقة الوضوح مهما كبرت الشاشة.

### ميزة تضمين الـ SVG المباشر (Inline SVG):
لو ضمنت كود الـ SVG مباشرة في صفحة HTML، تقدر تغير لونه وتتحكم في حركته عبر CSS بخصائص \`fill\` و \`stroke\`:

\`\`\`html
<button class="favorite-btn">
  <svg viewBox="0 0 24 24" class="heart-icon" width="24" height="24" aria-hidden="true">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
  <span>أضف للمفضلة</span>
</button>
\`\`\`

---

## سادساً: تأمين إطارات الـ \`<iframe>\` عبر خاصية sandbox

عنصر \`<iframe>\` بيسمح لك بعرض صفحة موقع آخر داخل صفحتك (مثل فيديو يوتيوب أو خرائط جوجل). لكن لو الصفحة المضمنة دي مش موثوقة بنسبة 100%، ممكن تشغل سكربتات خبيثة أو تحاول تسرق الكوكيز!

### جدار الحماية: خاصية \`sandbox\`:
\`\`\`html
<iframe
  src="https://maps.example.com/embed"
  width="600"
  height="400"
  loading="lazy"
  sandbox="allow-scripts allow-same-origin"
  referrerpolicy="no-referrer-when-downgrade"
  title="خريطة موقع المقر الرئيسي"
></iframe>
\`\`\`
- \`sandbox\`: بيجرد الصفحة المضمنة من كل الصلاحيات الخطيرة (تمنع فتح Popups أو تعديل صفحتك).
- \`allow-scripts\`: بيسمح للسكربتات بالعمل داخل الإطار فقط.
- \`title\`: إلزامي لمعايير الوصول A11y ليعرف المكفوفين محتوى الإطار قبل دخوله.

في الدرس القادم، هنتعلم أسرار **الجداول الاحترافية وهيكلة الصفحة الدلالية الكاملة بـ Semantic HTML5**! 🚀`,
};

export const articleHtmlDoc04: StaticArticle = {
  id: 'static-html-doc-04',
  slug: 'html-docs-04-tables-semantic-html5',
  title: 'توثيق HTML5 بالبلدي (الدرس 4): الجداول الاحترافية وهيكلة الصفحة الدلالية (Semantic HTML5)',
  excerpt: 'بناء الجداول السليمة بـ caption و thead و tbody و tfoot و scope، وهيكلة الصفحات الحديثة بـ header و nav و main و article و section و aside و footer و dialog و details.',
  description: 'دليل شامل لهيكلة صفحات الويب الدلالية بـ Semantic HTML5، وبناء الجداول الميسرة لقراء الشاشة، واستخدام وسوم dialog و details الحديثة بدون مكتبات.',
  category: 'HTML',
  tags: ['HTML5', 'Front-End', 'Semantic Web', 'Accessible Tables', 'Web Architecture'],
  keywords: [
    'جداول html احترافية',
    'table thead tbody scope',
    'semantic html5 شرح',
    'article vs section',
    'dialog tag html5',
    'details summary html',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T13:00:00.000Z',
  updatedAt: '2026-11-20T13:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/html-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق HTML5 بالبلدي الدرس 4 الجداول الدلالية وهيكل الصفحة',
  isFeatured: true,
  tableOfContents: [
    { id: 'accessible-tables-anatomy', title: 'أولاً: تشريح الجداول الاحترافية: caption و thead و tbody و scope', level: 2 },
    { id: 'semantic-landmarks-architecture', title: 'ثانياً: معمارية المعالم الدلالية (Semantic Landmarks): header و nav و main', level: 2 },
    { id: 'article-vs-section-dilemma', title: 'ثالثاً: حل اللغز الأبدي: إمتى تستخدم <article> وإمتى <section>؟', level: 2 },
    { id: 'aside-footer-anatomy', title: 'رابعاً: دور <aside> وتذييل الصفحة <footer>', level: 2 },
    { id: 'native-dialog-details', title: 'خامساً: ثورة العناصر التفاعلية الأصلية: <dialog> و <details>', level: 2 },
    { id: 'anti-div-soup-rules', title: 'سادساً: قواعد محاربة حساء الـ Divs (Anti Div-Soup)', level: 2 },
  ],
  faq: [
    {
      question: 'إيه الفرق الحقيقي بين article و section؟',
      answer: 'الـ article محتوى مستقل بذاته تماماً لو فصلته ونشرته في موقع تاني يفضل مفهوم (مثل مقال، بوست سوشيال، كارت منتج). أما section فهو مجرد تقسيم أو فصل داخلي ضمن سياق الصفحة الأكبر ويحتاج عنوان يوضحه.',
    },
    {
      question: 'ليه لازم أكتب خاصية scope="col" أو scope="row" في عناوين الجدول <th>؟',
      answer: 'بدون scope، برامج قراءة الشاشة للمكفوفين مش هتعرف الخلية دي بتوصف العمود الرأسي ولا الصف الأفقي، وده بيخلي الجدول مبهم وغير مفهوم صوتياً.',
    },
  ],
  relatedSlugs: [
    'html-docs-03-responsive-images-multimedia-iframe',
    'html-docs-05-forms-and-native-validation',
    'html-tutorial-for-beginners',
  ],
  seo: {
    title: 'توثيق HTML5 الدرس 4: الجداول الميسرة وهيكلة Semantic HTML5',
    description: 'تعلم بناء جداول بيانات سليمة وميسرة ومعمارية الصفحة الدلالية والفرق بين article و section واستخدام dialog الأصلي.',
    keywords: ['table', 'thead', 'tbody', 'scope', 'article vs section', 'dialog', 'details'],
  },
  content: `أهلاً بيك في **الدرس الرابع من توثيق HTML5 المعتمد في خمسة برمجة بالبلدي**. 🏛️

في الدرس ده، هنبني الهيكل العظمي المتين للصفحة. هنتعلم إزاي نبني جداول بيانات محترمة وميسرة للجميع، وإزاي نقسم الصفحة دلالياً وفق معايير Semantic HTML5 الحديثة، ونتعرف على الوسوم التفاعلية الجديدة زي \`<dialog>\` و \`<details>\`.

---

## أولاً: تشريح الجداول الاحترافية: caption و thead و tbody و scope

الجداول في HTML اتعملت لعرض **البيانات المجدولة (Tabular Data)** فقط، ومحرم تماماً استخدامها لتنسيق الصفحات كما كان يحدث قديماً.

### الجدول القياسي الكامل:
\`\`\`html
<table>
  <caption>مقارنة أداء محركات الرندر في متصفحات الويب 2026</caption>
  <thead>
    <tr>
      <th scope="col">المحرك</th>
      <th scope="col">المتصفحات الداعمة</th>
      <th scope="col">سرعة البدء</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Blink</th>
      <td>Chrome, Edge, Brave</td>
      <td>فائقة السرعة</td>
    </tr>
    <tr>
      <th scope="row">Gecko</th>
      <td>Firefox, Zen</td>
      <td>ممتازة</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="3">المصدر: اختبارات مختبر خمسة برمجة المعتمدة</td>
    </tr>
  </tfoot>
</table>
\`\`\`

- \`<caption>\`: عنوان وصفي رسمي للجدول، قارئ الشاشة بيقرأه أول حاجة.
- \`<thead>\`: ترويسة الجدول.
- \`<tbody>\`: المحتوى الرئيسي للبيانات.
- \`<tfoot>\`: التذييل أو الملخص الحسابي.
- \`scope="col"\`: بيعرف قارئ الشاشة إن الخلية دي هي عنوان لكل الخلايا اللي تحتها رأسياً في نفس العمود.
- \`scope="row"\`: بيعرفه إن الخلية دي هي عنوان لكل الخلايا اللي جنبها أفقياً في نفس الصف.

---

## ثانياً: معمارية المعالم الدلالية (Semantic Landmarks): header و nav و main

المكفوفين لما بيدخلوا موقع ويب باستخدام قراءات الشاشة، بيدوسوا على اختصار للكيبورد يعرض لهم **قائمة المعالم (Landmarks Menu)** علشان يقفزوا فوراً للقسم اللي هما عايزينه.

### المعالم الأساسية الثلاثة:
1. **\`<header>\`**: رأس الصفحة أو بداية القسم، يحتوي عادة على اللوجو وشريط التنقل.
2. **\`<nav>\`**: شريط التنقل الرئيسي. لا تضع أي قائمة روابط في \`<nav>\`، فقط الروابط الملاحية الرئيسية للتطبيق.
3. **\`<main>\`**: المحتوى الفريد والأساسي للصفحة. **القاعدة الصارمة: \`<main>\` واحد فقط لكل صفحة ويب!**

\`\`\`html
<body>
  <header>
    <a href="/" class="logo">خمسة برمجة</a>
    <nav aria-label="التنقل الرئيسي">
      <ul>
        <li><a href="/frontend">الفرونت إند</a></li>
        <li><a href="/articles">المقالات</a></li>
      </ul>
    </nav>
  </header>

  <main id="main-content">
    <!-- المحتوى الفريد الخاص بهذه الصفحة فقط -->
  </main>
</body>
\`\`\`

---

## ثالثاً: حل اللغز الأبدي: إمتى تستخدم \`<article>\` وإمتى \`<section>\`؟

السؤال اللي بيحير 90% من مطوري الويب:

### 1. عنصر \`<article>\` (المحتوى المستقل):
عنصر \`<article>\` معناه: محتوى مستقل بذاته تماماً، ينفع تقصه وتنشره في موقع تاني، أو في Feed للأخبار، أو تبعته في إيميل ويفضل محتفظ بمعناه الكامل.
- **أمثلة:** مقال مدونة، بوست على فيسبوك، تغريدة، كارت منتج في متجر، كارت درس في كورس.

### 2. عنصر \`<section>\` (التقسيم الموضوعي):
عنصر \`<section>\` معناه: جزء أو فصل موضوعي داخل سياق أكبر. مش مستقل بذاته، ودائماً وأبداً لازم يبدأ بعنوان \`<h2>\` أو \`<h3>\`.
- **أمثلة:** قسم "من نحن"، قسم "المميزات الرئيسية"، قسم "آراء العملاء"، قسم "الأسئلة الشائعة".

\`\`\`html
<main>
  <!-- هذا المقال مستقل بذاته تماماً -->
  <article>
    <h1>شرح Semantic HTML5</h1>
    
    <!-- هذه أقسام موضوعية داخل نفس المقال -->
    <section>
      <h2>مفهوم المعالم الدلالية</h2>
      <p>شرح المعالم...</p>
    </section>
    
    <section>
      <h2>أهمية الـ SEO</h2>
      <p>شرح تحسين محركات البحث...</p>
    </section>
  </article>
</main>
\`\`\`

---

## رابعاً: دور \`<aside>\` وتذييل الصفحة \`<footer>\`

- **\`<aside>\`**: للمحتوى المرتبط بالسياق بشكل ثانوي (Tangentially related). زي الشريط الجانبي (Sidebar)، إعلانات ذات صلة، أو اقتباس جانبي (Pull quote).
- **\`<footer>\`**: تذييل الصفحة أو المقال، يحتوي على حقوق النشر، روابط سياسة الخصوصية، معلومات الكاتب، أو روابط التعيين.

---

## خامساً: ثورة العناصر التفاعلية الأصلية: \`<dialog>\` و \`<details>\`

في HTML5 الحديثة، المتصفح وفر لنا مكونات تفاعلية جاهزة كانت زمان بتحتاج مكتبات جافاسكريبت ثقيلة:

### 1. عنصر \`<dialog>\` (النوافذ المنبثقة Modal):
\`\`\`html
<dialog id="confirmModal">
  <h3>هل أنت متأكد من الحذف؟</h3>
  <p>هذا الإجراء نهائي ولا يمكن التراجع عنه.</p>
  <form method="dialog">
    <button value="cancel">إلغاء</button>
    <button value="confirm" class="danger">تأكيد الحذف</button>
  </form>
</dialog>

<button onclick="document.getElementById('confirmModal').showModal()">
  افتح النافذة المنبثقة
</button>
\`\`\`
- \`showModal()\`: بيفتح نافذة مشروطة (Modal) مع خلفية معتمة (Backdrop) ويقفل التركيز تلقائياً (Focus Trap) ويقفل بزرار Escape بدون كتابة سطر كود واحد!

### 2. عنصر \`<details>\` و \`<summary>\` (الأكورديون Accordion):
\`\`\`html
<details>
  <summary>ما هي مواعيد الدعم الفني في المنصة؟</summary>
  <p>فريق الدعم الفني متاح يومياً من 9 صباحاً وحتى 11 مساءً بتوقيت القاهرة.</p>
</details>
\`\`\`
المتصفح بيفتح ويقفل المحتوى بسلاسة مع دعم كامل للوحة المفاتيح وقراءات الشاشة تلقائياً!

---

## سادساً: قواعد محاربة حساء الـ Divs (Anti Div-Soup)

1. إذا وُجد وسم دلالي يصف المحتوى (\`main\`, \`header\`, \`nav\`, \`article\`, \`section\`, \`aside\`)، فاستخدامه فرض هندسي.
2. استخدام \`<div>\` مسموح به ومقبول في حالة واحدة فقط: **حاوية لأغراض التنسيق البصري (Styling Wrapper)** لا معنى لها دلالياً.
3. كل جدول لازم يحتوي على \`<caption>\` و \`scope\` ليكون ميسراً للجميع.

في الدرس القادم، هنتعلم أسرار **النماذج الاحترافية (Forms) وقواعد التحقق المدمجة بدون جافاسكريبت**! 🚀`,
};
