import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleBootstrapDoc03: StaticArticle = {
  id: 'static-bootstrap-doc-03',
  slug: 'bootstrap-docs-03-components-cards-buttons-tables',
  title: 'توثيق Bootstrap 5 بالبلدي (الدرس 3): مكونات الواجهات الأساسية: الأزرار، البطاقات، الجداول، والتنبيهات',
  excerpt: 'بناء وتخصيص المكونات الأساسية في بوتستراب 5: أزرار btn وحالاتها، تشريح كروت cards الحديثة، جداول البيانات المتجاوبة مع table-responsive، وتنبيهات alerts التفاعلية.',
  description: 'دليل عملي يشرح مكونات Bootstrap 5 الأساسية: الأزرار ومجموعاتها، تشريح الكروت مع الصور والرؤوس والتذييل، الجداول المتجاوبة على شاشات الموبايل، والشارات والتنبيهات بالعامية المصرية.',
  category: 'CSS',
  tags: ['Bootstrap', 'CSS', 'Front-End', 'UI Components', 'Responsive Tables', 'Cards'],
  keywords: [
    'مكونات بوتستراب 5',
    'كروت بوتستراب bootstrap cards',
    'أزرار بوتستراب buttons',
    'جداول متجاوبة table-responsive',
    'تنبيهات bootstrap alerts',
    'شارات badges',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق Bootstrap 5 الدرس 3 مكونات الواجهات الأساسية',
  isFeatured: true,
  tableOfContents: [
    { id: 'buttons-and-groups', title: 'أولاً: الأزرار ومجموعاتها (Buttons & Button Groups)', level: 2 },
    { id: 'cards-anatomy', title: 'ثانياً: تشريح البطاقات (Cards Architecture): الهيكل والصور والتذييل', level: 2 },
    { id: 'responsive-tables', title: 'ثالثاً: جداول البيانات الحديثة وحل أزمة الشاشات الصغيرة (table-responsive)', level: 2 },
    { id: 'badges-indicators', title: 'رابعاً: الشارات (Badges) ومؤشرات الإشعارات الرقمية', level: 2 },
    { id: 'alerts-dismissible', title: 'خامساً: صناديق التنبيه (Alerts) القابلة للإغلاق الذاتي', level: 2 },
    { id: 'component-composition', title: 'سادساً: تجميع المكونات لبناء واجهة لوحة تحكم (Dashboard Widget)', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص المكونات', level: 2 },
  ],
  faq: [
    {
      question: 'إزاي أحل مشكلة كسر الجداول العريضة على شاشات الموبايل في بوتستراب؟',
      answer: 'قم بلف وسم الجدول <table> دائماً داخل حاوية <div class="table-responsive">، وده هيسمح بالتمرير الأفقي السلس دون كسر تخطيط الصفحة العام.',
    },
    {
      question: 'ما الفرق بين كلاس btn-primary و btn-outline-primary؟',
      answer: 'btn-primary يعطي زراً بخلفية ملونة بالكامل، بينما btn-outline-primary يعطي زراً شفافاً بحدود ملونة فقط تملأ الخلفية عند تمرير الماوس (Hover).',
    },
    {
      question: 'هل يمكن عمل كروت متساوية في الارتفاع تلقائياً في Bootstrap 5؟',
      answer: 'نعم، لأن شبكة الأعمدة مبنية على Flexbox، بمجرد وضع كلاس h-100 على كل كارت داخل العمود، ستتساوى ارتفاعات جميع الكروت تلقائياً بحسب أطول كارت في الصف.',
    },
  ],
  relatedSlugs: [
    'bootstrap-docs-02-utilities-spacing-colors',
    'bootstrap-docs-04-interactive-modals-offcanvas',
    'css-docs-04-box-model-margin-collapse',
  ],
  seo: {
    title: 'توثيق Bootstrap 5 الدرس 3: الأزرار والكروت والجداول والتنبيهات',
    description: 'تعلم تشريح مكونات بوتستراب 5 الأساسية: Cards و Buttons و Responsive Tables و Alerts باحترافية عملية وأمثلة كاملة.',
    keywords: ['Bootstrap Cards', 'Bootstrap Buttons', 'table-responsive', 'Bootstrap Alerts', 'Badges'],
  },
  content: `أهلاً بيك في **الدرس الثالث من توثيق Bootstrap 5 بالبلدي**. 🧱

في أول درسين ركزنا على التخطيط (Grid) وأدوات المساعدة (Utilities). النهاردة هنبني قطع الليجو الحقيقية اللي بتشوفها في كل موقع ولوحة تحكم: **المكونات الأساسية (Components)**.

بوتستراب مش بيجبرك تعيد اختراع العجلة. المكونات دي تم اختبارها على ملايين الأجهزة لتضمن تناسق الهوامش، إمكانية الوصول (A11y)، ودعم شاشات اللمس والماوس بكفاءة. يلا بينا!

---

## أولاً: الأزرار ومجموعاتها (Buttons & Button Groups)

الزرار في بوتستراب بيحتاج كلاسين معاً: الأساس \`.btn\` والنوع الدلالي \`.btn-{color}\`.

\`\`\`html
<!-- أزرار الخلفية الممتلئة -->
<button type="button" class="btn btn-primary">رئيسي</button>
<button type="button" class="btn btn-success">تأكيد</button>
<button type="button" class="btn btn-danger">حذف</button>

<!-- أزرار الحدود الشفافة (Outline Buttons) -->
<button type="button" class="btn btn-outline-primary">تعديل</button>
<button type="button" class="btn btn-outline-secondary">إلغاء</button>
\`\`\`

### 1. المقاسات والأزرار العريضة:
\`\`\`html
<button class="btn btn-primary btn-lg">زرار كبير للـ Hero</button>
<button class="btn btn-primary btn-sm">زرار صغير للجداول</button>

<!-- زر ممتد بعرض الشاشة بالكامل عبر فئات Utilities -->
<div class="d-grid gap-2">
  <button class="btn btn-primary" type="button">تسجيل الدخول</button>
</div>
\`\`\`

### 2. مجموعات الأزرار (Button Groups):
لو عايز أزرار ملتصقة ببعض لخيارات التصفية (Filters):
\`\`\`html
<div class="btn-group" role="group" aria-label="أزرار التصفية">
  <button type="button" class="btn btn-outline-primary active">الكل</button>
  <button type="button" class="btn btn-outline-primary">المعلقة</button>
  <button type="button" class="btn btn-outline-primary">المكتملة</button>
</div>
\`\`\`

---

## ثانياً: تشريح البطاقات (Cards Architecture): الهيكل والصور والتذييل

الكارت (\`.card\`) هو أشهر وأهم مكون في تصميمات الويب الحديثة. في Bootstrap 5، الكارت بيستبدل مفاهيم قديمة (Panel و Well و Thumbnail) بهيكل مرن متكامل:

\`\`\`html
<div class="card shadow-sm h-100">
  <!-- رأس الكارت -->
  <div class="card-header bg-transparent d-flex justify-content-between align-items-center">
    <h6 class="mb-0 fw-bold">تقرير الأداء الشهري</h6>
    <span class="badge bg-success-subtle text-success">مكتمل</span>
  </div>

  <!-- صورة الكارت العلوية -->
  <img src="/images/chart.png" class="card-img-top" alt="رسم بياني">

  <!-- جسم الكارت الداخلي -->
  <div class="card-body">
    <h5 class="card-title text-primary">زيادة المبيعات بنسبة 28%</h5>
    <p class="card-text text-secondary">
      تم تحقيق الهدف الربعي قبل الموعد المحدد بفضل تحسين تجربة المستخدم وسرعة الموقع.
    </p>
    <a href="#" class="btn btn-primary">عرض التقرير الكامل</a>
  </div>

  <!-- تذييل الكارت -->
  <div class="card-footer text-body-secondary text-end small">
    آخر تحديث منذ 10 دقائق
  </div>
</div>
\`\`\`

> [!TIP]
> **سر توحيد أطوال الكروت في الصف:**
> لما تعرض كروت في شبكة أعمدة، ضيف كلاس \`h-100\` على الـ \`.card\`. بكده كل الكروت في نفس الصف هتتمدد لنفس الارتفاع الرأسي بدون تفاوت مزعج في نهاية الصف!

---

## ثالثاً: جداول البيانات الحديثة وحل أزمة الشاشات الصغيرة (table-responsive)

جداول البيانات ضرورية في لوحات التحكم، لكنها دائماً بتكسر التصميم على شاشات الموبايل بسبب كثرة الأعمدة.
حل بوتستراب الذهبي هو لف الجدول داخل \`.table-responsive\`:

\`\`\`html
<div class="table-responsive">
  <table class="table table-hover table-striped align-middle border">
    <thead class="table-light">
      <tr>
        <th scope="col">#</th>
        <th scope="col">الاسم</th>
        <th scope="col">البريد الإلكتروني</th>
        <th scope="col">الحالة</th>
        <th scope="col" class="text-end">الإجراءات</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">1</th>
        <td class="fw-bold">أحمد محمود</td>
        <td>ahmed@example.com</td>
        <td><span class="badge bg-success">نشط</span></td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-primary">تعديل</button>
        </td>
      </tr>
      <tr>
        <th scope="row">2</th>
        <td class="fw-bold">سارة إبراهيم</td>
        <td>sara@example.com</td>
        <td><span class="badge bg-warning text-dark">معلق</span></td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-primary">تعديل</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
\`\`\`

| كلاس الجدول | الوظيفة الهندسية |
| :--- | :--- |
| **.table** | تفعيل تنسيقات بوتستراب الأساسية وهوامش الخلايا |
| **.table-striped** | تلوين الصفوف الفردية بدرجة متبادلة (Zebra-striping) لسهولة القراءة |
| **.table-hover** | تمييز الصف بلون مميز عند تمرير مؤشر الفأرة فوقه |
| **.table-responsive** | تفعيل شريط تمرير أفقي سلس على الشاشات الصغيرة فقط |
| **.align-middle** | سنترة نصوص وخلايا الجدول رأسياً بشكل مثالي |

---

## رابعاً: الشارات (Badges) ومؤشرات الإشعارات الرقمية

الشارات تُستخدم لتمييز الحالات أو أعداد الرسائل:

\`\`\`html
<!-- شارات دلالية بحواف مستديرة بالكامل -->
<span class="badge bg-primary rounded-pill">جديد</span>
<span class="badge bg-danger rounded-pill">99+</span>

<!-- شارة تنبيه رقمية مثبتة في زاوية الزر (Notification Bell) -->
<button type="button" class="btn btn-secondary position-relative">
  الإشعارات
  <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
    5
    <span class="visually-hidden">رسائل غير مقروءة</span>
  </span>
</button>
\`\`\`

---

## خامساً: صناديق التنبيه (Alerts) القابلة للإغلاق الذاتي

التنبيهات بتعرض رسائل سريعة للمستخدم بنجاح العملية أو فشلها، ويمكن جعلها قابلة للإغلاق بنقرة واحدة:

\`\`\`html
<!-- تنبيه نجاح قابل للإغلاق بنقرة على علامة X -->
<div class="alert alert-success alert-dismissible fade show" role="alert">
  <div class="d-flex align-items-center gap-2">
    <strong>مبروك!</strong> تم تحديث بياناتك بنجاح في قاعدة البيانات.
  </div>
  <!-- زر الإغلاق الرسمي في بوتستراب 5 -->
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="إغلاق"></button>
</div>
\`\`\`

---

## سادساً: تجميع المكونات لبناء واجهة لوحة تحكم (Dashboard Widget)

تعال نجمع كل اللي اتعلمناه في هذا الدرس داخل كارت احترافي لمتجر إلكتروني:

\`\`\`html
<div class="card border-0 shadow-sm rounded-4 overflow-hidden">
  <div class="card-body p-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <span class="badge bg-primary-subtle text-primary fw-bold px-3 py-2 rounded-pill">
        الطلبات الجديدة
      </span>
      <span class="text-secondary small">اليوم، 10:30 صباحاً</span>
    </div>

    <h3 class="fw-black text-foreground mb-1">1,420 طلب</h3>
    <p class="text-success small mb-4">
      ↑ زيادة 14% مقارنة بنفس اليوم من الأسبوع الماضي
    </p>

    <div class="d-flex gap-2">
      <button class="btn btn-primary flex-grow-1">تصدير التقرير</button>
      <button class="btn btn-outline-secondary">التفاصيل</button>
    </div>
  </div>
</div>
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص المكونات

- استخدم \`.btn\` دائماً مقترناً بلون دلالي مثل \`.btn-primary\`.
- استخدم \`.card\` مع تقسيماته (\`.card-header\`, \`.card-body\`, \`.card-footer\`) لتصميم أي عنصر مستقل.
- لا تضع جدولاً في صفحة دون لفه بـ \`.table-responsive\` لضمان التجاوب على الهواتف.
- استخدم \`.btn-close\` مع \`data-bs-dismiss="alert"\` لإغلاق التنبيهات بمرونة.

في **الدرس القادم (الدرس 4)**، هندخل في عالم التفاعل والحركة وجافاسكريبت: **النوافذ المنبثقة (Modals)، القوائم الجانبية (Offcanvas)، الأكورديون (Accordion)، وتفعيل تلميحات الشاشة (Tooltips & Popovers).** 🚀
`,
};

export const articleBootstrapDoc04: StaticArticle = {
  id: 'static-bootstrap-doc-04',
  slug: 'bootstrap-docs-04-interactive-modals-offcanvas',
  title: 'توثيق Bootstrap 5 بالبلدي (الدرس 4): المكونات التفاعلية وجافاسكريبت: Modals و Offcanvas و Accordion و Tooltips',
  excerpt: 'تحكم في تفاعلية بوتستراب 5 بدون jQuery: تشريح النوافذ المنبثقة Modals و Offcanvas، الأكورديون Collapse، وتفعيل Tooltips عبر Popper.js مع معالجة أحداث الجافاسكريبت.',
  description: 'دليل عملي لاحتراف مكونات Bootstrap 5 المعتمدة على جافاسكريبت: النوافذ المنبثقة Modals، القوائم الجانبية Offcanvas، الأكورديون Accordion، وإشعارات Toasts وتلميحات Tooltips بالعامية المصرية.',
  category: 'CSS',
  tags: ['Bootstrap', 'JavaScript', 'Front-End', 'Modals', 'Offcanvas', 'Interactive UI'],
  keywords: [
    'بوتستراب 5 جافاسكريبت',
    'مودال بوتستراب bootstrap modal',
    'أوف كانفاس offcanvas sidebar',
    'أكورديون accordion collapse',
    'تول تيب bootstrap tooltips',
    'توست toast notifications',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/javascript-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق Bootstrap 5 الدرس 4 المكونات التفاعلية وجافاسكريبت',
  isFeatured: true,
  tableOfContents: [
    { id: 'data-attributes-vs-js', title: 'أولاً: فلسفة التفاعل: Data Attributes مقابل كود JavaScript المباشر', level: 2 },
    { id: 'modals-deep-dive', title: 'ثانياً: تشريح النوافذ المنبثقة (Modals): التمركز والتمرير وخلفية الحماية', level: 2 },
    { id: 'modal-js-events', title: 'ثالثاً: التحكم البرمجي في الـ Modal والاستماع لأحداث دورة الحياة', level: 2 },
    { id: 'offcanvas-sidebar', title: 'رابعاً: القوائم الجانبية المنزلقة (Offcanvas): السايدبار الحديث للهواتف', level: 2 },
    { id: 'accordion-collapse', title: 'خامساً: القوائم المطوية والأسئلة الشائعة (Accordion & Collapse)', level: 2 },
    { id: 'tooltips-popovers-popper', title: 'سادساً: تلميحات الشاشة (Tooltips & Popovers) وتفعيل Popper.js الإلزامي', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص المكونات التفاعلية', level: 2 },
  ],
  faq: [
    {
      question: 'ليه الـ Tooltips والـ Popovers مش بتشتغل تلقائياً بمجرد كتابة HTML في بوتستراب؟',
      answer: 'لأسباب تتعلق بالأداء (Performance). عناصر Popper.js تتطلب عمليات حسابية لموقع العنصر في المتصفح، لذلك يطلب Bootstrap تفعيلها اختيارياً بكود جافاسكريبت قصير للعناصر المرادة فقط.',
    },
    {
      question: 'إزاي أمنع المستخدم من إغلاق الـ Modal بالضغط خارج النافذة؟',
      answer: 'أضف الخاصية data-bs-backdrop="static" و data-bs-keyboard="false" على عنصر الـ modal الرئيسي، وبكده مش هيتقفل إلا لو ضغط المستخدم على زر الإغلاق أو الإلغاء.',
    },
    {
      question: 'إيه الفرق بين Modal و Offcanvas؟',
      answer: 'الـ Modal يظهر في منتصف الشاشة كنافذة حوارية منبثقة، بينما الـ Offcanvas ينزلق من أطراف الشاشة (يمين، يسار، أعلى، أسفل) كدرج أو شريط جانبي.',
    },
  ],
  relatedSlugs: [
    'bootstrap-docs-03-components-cards-buttons-tables',
    'bootstrap-docs-05-navbars-forms-validation',
    'modern-javascript-comprehensive-guide-es6-async',
  ],
  seo: {
    title: 'توثيق Bootstrap 5 الدرس 4: التفاعل بـ Modals و Offcanvas و Tooltips',
    description: 'تحكم في مكونات بوتستراب التفاعلية عبر Vanilla JS و Data Attributes، وقم بإعداد المودالز، والسايدبار، والتلميحات باحترافية.',
    keywords: ['Bootstrap Modal', 'Offcanvas Sidebar', 'Accordion', 'Bootstrap Tooltips', 'Vanilla JS'],
  },
  content: `أهلاً بيك في **الدرس الرابع من توثيق Bootstrap 5 بالبلدي**. ⚡

النهارده هنتعلم إزاي نبث الحياة في الواجهة! كل المكونات اللي هنتعامل معها النهارده معتمدة على **حزمة الجافاسكريبت الرسمية لبوتستراب (\`bootstrap.bundle.min.js\`)**.

أفضل ميزة في Bootstrap 5 إنك مش محتاج تكون خبير جافاسكريبت علشان تفتح نافذة منبثقة أو شريط جانبي منزلق؛ تقدر تعمل 90% من الشغل بمجرد **خصائص HTML بسيطة (Data Attributes)**، ولو احتجت تحكم كامل في السيرفر أو التحقق من البيانات، هتقدر تستخدم **الـ JavaScript API الرسمي**.

---

## أولاً: فلسفة التفاعل: Data Attributes مقابل كود JavaScript المباشر

عندك طريقتين لتشغيل أي مكون تفاعلي:

### 1. طريقة خصائص الـ HTML (Declarative Approach)
أسهل وأسرع طريقة بدون ما تكتب سطر جافاسكريبت واحد:
- \`data-bs-toggle="..."\`: بتحدد نوع المكون (modal, offcanvas, collapse, dropdown).
- \`data-bs-target="#id"\`: بتحدد معرف العنصر المستهدف بالفتح أو الإغلاق.

### 2. طريقة الـ JavaScript API (Imperative Approach)
بتستخدمها لما تحتاج تفتح المكون برمجياً بعد عملية Fetch من السيرفر أو بعد نجاح فورم:
\`\`\`javascript
const myModalEl = document.getElementById('myModal');
const modalInstance = new bootstrap.Modal(myModalEl);
modalInstance.show(); // فتح النافذة
modalInstance.hide(); // إغلاق النافذة
\`\`\`

---

## ثانياً: تشريح النوافذ المنبثقة (Modals): التمركز والتمرير وخلفية الحماية

الـ Modal بيتكون من 4 طبقات هيكلية أساسية:
\`modal -> modal-dialog -> modal-content -> (header + body + footer)\`

\`\`\`html
<!-- زر فتح المودال -->
<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#userDeleteModal">
  حذف الحساب
</button>

<!-- هيكل المودال -->
<div class="modal fade" id="userDeleteModal" tabindex="-1" aria-labelledby="userDeleteModalLabel" aria-hidden="true" data-bs-backdrop="static">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content border-0 shadow-lg rounded-4">
      
      <!-- رأس المودال -->
      <div class="modal-header border-0 pb-0">
        <h1 class="modal-title fs-5 text-danger fw-bold" id="userDeleteModalLabel">
          تأكيد حذف الحساب نهائياً
        </h1>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="إغلاق"></button>
      </div>

      <!-- جسم المودال -->
      <div class="modal-body py-4">
        <p class="text-secondary mb-0">
          هل أنت متأكد من رغبتك في حذف هذا الحساب؟ هذا الإجراء لا يمكن التراجع عنه وسيتم مسح كافة البيانات المرتبطة.
        </p>
      </div>

      <!-- تذييل المودال بأزرار الإجراء -->
      <div class="modal-footer border-0 pt-0">
        <button type="button" class="btn btn-light" data-bs-dismiss="modal">إلغاء</button>
        <button type="button" class="btn btn-danger">نعم، احذف الحساب</button>
      </div>

    </div>
  </div>
</div>
\`\`\`

| الخاصية أو الكلاس | التأثير الهندسي |
| :--- | :--- |
| **.modal-dialog-centered** | سنترة المودال رأسياً في منتصف الشاشة بدلاً من أعلى الشاشة |
| **.modal-dialog-scrollable** | جعل جسم المودال فقط هو القابل للتمرير في حال النصوص الطويلة |
| **data-bs-backdrop="static"** | منع إغلاق المودال عند النقر على الخلفية المظلمة |
| **data-bs-keyboard="false"** | منع إغلاق المودال عند الضغط على زر Esc في لوحة المفاتيح |

---

## ثالثاً: التحكم البرمجي في الـ Modal والاستماع لأحداث دورة الحياة

تقدر تتابع كل خطوة في عمر المودال من خلال الـ Events الرسمية:

\`\`\`javascript
const deleteModalEl = document.getElementById('userDeleteModal');

// حدث يُطلق لحظة البدء في فتح المودال
deleteModalEl.addEventListener('show.bs.modal', (event) => {
  console.log('المودال بدأ يفتح...');
});

// حدث يُطلق بعد اكتمال ظهور المودال وتأثير الـ CSS Transition
deleteModalEl.addEventListener('shown.bs.modal', () => {
  // تركيز الفوكس على زر التأكيد تلقائياً
  document.getElementById('confirmBtn')?.focus();
});

// حدث يُطلق فور إغلاق المودال
deleteModalEl.addEventListener('hidden.bs.modal', () => {
  console.log('المودال اتقفل تماماً');
});
\`\`\`

---

## رابعاً: القوائم الجانبية المنزلقة (Offcanvas): السايدبار الحديث للهواتف

الـ **Offcanvas** هو البديل العصري للقوائم الجانبية وسلال التسوق المنزلقة. بينزلق بسلاسة من أي حافة في الشاشة:

\`\`\`html
<!-- زر فتح السايدبار -->
<button class="btn btn-outline-primary" type="button" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas" aria-controls="cartOffcanvas">
  سلة المشتريات (3)
</button>

<!-- السايدبار المنزلق من البداية (اليمين في العربية) -->
<div class="offcanvas offcanvas-start" tabindex="-1" id="cartOffcanvas" aria-labelledby="cartOffcanvasLabel">
  <div class="offcanvas-header border-bottom">
    <h5 class="offcanvas-title fw-bold" id="cartOffcanvasLabel">سلة التسوق</h5>
    <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="إغلاق"></button>
  </div>
  <div class="offcanvas-body">
    <p>محتويات سلة المشتريات الخاصة بك جاهزة للمعاينة...</p>
    <div class="d-grid mt-auto">
      <button class="btn btn-primary btn-lg">متابعة الدفع</button>
    </div>
  </div>
</div>
\`\`\`

> [!NOTE]
> اتجاهات الـ Offcanvas بتشمل:
> - \`offcanvas-start\`: ينزلق من البداية (اليمين في واجهات RTL العربية، واليسار في LTR).
> - \`offcanvas-end\`: ينزلق من النهاية.
> - \`offcanvas-top\` / \`offcanvas-bottom\`: ينزلق من الأعلى أو الأسفل (ممتاز لـ Action Sheets في الموبايل).

---

## خامساً: القوائم المطوية والأسئلة الشائعة (Accordion & Collapse)

مكون الأكورديون هو الحل القياسي لعرض صفحات الأسئلة الشائعة (FAQ) لتوفير المساحة الرأسية:

\`\`\`html
<div class="accordion" id="faqAccordion">
  <!-- السؤال الأول -->
  <div class="accordion-item border rounded-3 mb-2 overflow-hidden">
    <h2 class="accordion-header">
      <button class="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
        هل يقدم كورس خمسة برمجة شهادات معتمدة؟
      </button>
    </h2>
    <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
      <div class="accordion-body text-secondary">
        نعم، بعد إتمام جميع المشاريع العملية واجتياز كود ريفيو مباشر مع المدربين يتم منحك شهادة إتقان هندسية معتمدة.
      </div>
    </div>
  </div>

  <!-- السؤال الثاني -->
  <div class="accordion-item border rounded-3 mb-2 overflow-hidden">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        هل المنهج متوافق مع أحدث إصدارات 2026؟
      </button>
    </h2>
    <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
      <div class="accordion-body text-secondary">
        جميع الدروس محدثة باستمرار لتغطي Bootstrap 5.3+، React 19، و Next.js بأحدث المعايير.
      </div>
    </div>
  </div>
</div>
\`\`\`

---

## سادساً: تلميحات الشاشة (Tooltips & Popovers) وتفعيل Popper.js الإلزامي

عكس باقي المكونات، التلميحات **لا تعمل تلقائياً** ويجب تفعيلها بسطر جافاسكريبت سريع:

### 1. كود التفعيل في ملف الـ JS:
\`\`\`javascript
// تفعيل جميع التلميحات في الصفحة دفعة واحدة
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
const tooltipList = [...tooltipTriggerList].map(el => new bootstrap.Tooltip(el));
\`\`\`

### 2. كود الـ HTML:
\`\`\`html
<button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="حفظ المسودة في الذاكرة السحابية">
  حفظ كمسودة
</button>
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص المكونات التفاعلية

- استخدم \`data-bs-toggle\` و \`data-bs-target\` للربط السريع بدون كتابة JS.
- استخدم الـ JavaScript API الرسمي عند الرغبة في إطلاق المودالز بعد شروط تحقق برمجية.
- في واجهات RTL العربية، استخدم \`offcanvas-start\` لينزلق السايدبار من اليمين الطبيعي.
- لا تنس استدعاء \`bootstrap.bundle.min.js\` لأنها تحتوي على محرك **Popper.js** المدمج.

في **الدرس القادم (الدرس 5)**، هنبني قلب أي موقع تجاري: **أشرطة التنقل الذكية (Navbar)، القوائم المنسدلة (Dropdowns)، وتصميم النماذج مع التحقق الأصلي (Form Validation).** 🚀
`,
};
