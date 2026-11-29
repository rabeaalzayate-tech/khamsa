import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleBootstrapDoc05: StaticArticle = {
  id: 'static-bootstrap-doc-05',
  slug: 'bootstrap-docs-05-navbars-forms-validation',
  title: 'توثيق Bootstrap 5 بالبلدي (الدرس 5): أشرطة التنقل الذكية (Navbar)، القوائم المنسدلة، والنماذج والتحقق',
  excerpt: 'بناء أشرطة تنقل متجاوبة وقابلة للطي (Responsive Navbar)، القوائم المنسدلة Dropdowns، حقول الإدخال العصرية بـ Floating Labels، والتحقق التفاعلي من النماذج Form Validation.',
  description: 'دليل شامل لبناء أشرطة التنقل Navbar المتجاوبة، القوائم المنسدلة، النماذج وحقول الإدخال العصرية، والتأكد من صحة المدخلات Client-side Validation في Bootstrap 5 بالعامية المصرية.',
  category: 'CSS',
  tags: ['Bootstrap', 'CSS', 'Front-End', 'Navbar', 'Forms', 'Form Validation', 'Responsive UI'],
  keywords: [
    'نافبار بوتستراب bootstrap navbar',
    'قوائم منسدلة dropdowns',
    'فلوتنج ليبل floating labels',
    'فورم بوتستراب bootstrap forms',
    'تحقق النماذج form validation',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق Bootstrap 5 الدرس 5 أشرطة التنقل والنماذج والتحقق',
  isFeatured: true,
  tableOfContents: [
    { id: 'responsive-navbar', title: 'أولاً: تشريح شريط التنقل المتجاوب (Responsive Navbar)', level: 2 },
    { id: 'dropdowns-menu', title: 'ثانياً: القوائم المنسدلة (Dropdowns) الذكية داخل النافبار وخارجها', level: 2 },
    { id: 'form-controls-floating-labels', title: 'ثالثاً: حقول الإدخال العصرية والعناوين الطافية (Floating Labels)', level: 2 },
    { id: 'checks-radios-switches', title: 'رابعاً: مربعات الاختيار (Checks)، الأزرار الشعاعية (Radios)، والمفاتيح (Switches)', level: 2 },
    { id: 'client-validation', title: 'خامساً: التحقق الأصلي من النماذج (Client-Side Form Validation)', level: 2 },
    { id: 'complete-registration-form', title: 'سادساً: مشروع تطبيقي متكامل: نموذج تسجيل مستخدم كامل مع التحقق', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص النماذج والنافبار', level: 2 },
  ],
  faq: [
    {
      question: 'إزاي أخلي الـ Navbar يفضل ثابت في قمة الشاشة أثناء النزول بالصفحة؟',
      answer: 'أضف كلاس sticky-top أو fixed-top على وسم <nav> الرئيسي. fixed-top يثبته بشكل مطلق، بينما sticky-top يثبته عند وصول شريط التمرير إلى موضعه.',
    },
    {
      question: 'إيه فايدة الـ Floating Labels مقارنة بالعناوين العادية؟',
      answer: 'تمنح الواجهة مظهراً عصرياً شبيهاً بـ Google Material Design؛ حيث يظهر الـ Label كـ Placeholder داخل الحقل، وعند الكتابة أو الفوكس يرتفع بسلاسة للأعلى، مما يوفر المساحة الرأسية.',
    },
    {
      question: 'ليه بنضيف needs-validation و novalidate على وسم الـ Form؟',
      answer: 'خاصية novalidate تلغي فقاعات المتصفح الافتراضية القبيحة، وكلاس needs-validation يخبر كود جافاسكريبت وبوتستراب بتفعيل كلاسات التلوين الدلالية was-validated ورسائل الخطأ والنجاح المخصصة.',
    },
  ],
  relatedSlugs: [
    'bootstrap-docs-04-interactive-modals-offcanvas',
    'bootstrap-docs-06-customization-sass-rtl-darkmode',
    'html-docs-04-forms-inputs-validation',
  ],
  seo: {
    title: 'توثيق Bootstrap 5 الدرس 5: النافبار والنماذج والتحقق من البيانات',
    description: 'تعلم بناء أشرطة تنقل Navbar متجاوبة، وتصميم النماذج مع Floating Labels، وتفعيل التحقق الأصلي Form Validation في بوتستراب 5.',
    keywords: ['Bootstrap Navbar', 'Floating Labels', 'Form Validation', 'Bootstrap Dropdown', 'Input Groups'],
  },
  content: `أهلاً بيك في **الدرس الخامس من توثيق Bootstrap 5 بالبلدي**. 🧭

لو سألت أي عميل أو مدير مشروع عن أهم جزأين في الموقع، الإجابة دائماً: **شريط التنقل (Navbar)** لأنه البوصلة التي توجه الزوار، و**النماذج (Forms)** لأنها المكان الوحيد اللي بيتحول فيه الزائر لمشتري، مشترك، أو عميل مسجل.

في هذا الدرس، هنتعلم إزاي نبني نافبار متجاوب ينهار بسلاسة لقائمة هامبورجر في الهواتف، ونماذج عصرية بـ Floating Labels ونظام تحقق هندسي صارم يمنع إرسال البيانات الخاطئة.

---

## أولاً: تشريح شريط التنقل المتجاوب (Responsive Navbar)

الـ Navbar في بوتستراب 5 بيحتوي على عدة أجزاء منسقة هندسياً بواسطة Flexbox:
- \`.navbar\`: الغلاف الأساسي.
- \`.navbar-expand-lg\`: نقطة التجاوب التي يتحول عندها النافبار من قائمة كاملة إلى زر قائمة هامبورجر مطوية (على الشاشات الأصغر من lg).
- \`.navbar-brand\`: شعار الموقع أو النص التعريفي.
- \`.navbar-toggler\`: زر فتح القائمة على الهواتف.
- \`.collapse.navbar-collapse\`: الحاوية التي تختفي على الهواتف وتظهر كأكورديون منزلق.

\`\`\`html
<nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom sticky-top">
  <div class="container">
    <!-- شعار المنصة -->
    <a class="navbar-brand fw-bold text-primary" href="#">خمسة برمجة</a>

    <!-- زر الهامبورجر للموبايل -->
    <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="تبديل القائمة">
      <span class="navbar-toggler-icon"></span>
    </button>

    <!-- روابط التنقل القابلة للطي -->
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">الرئيسية</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">المسارات البرمجية</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">المقالات</a>
        </li>
      </ul>

      <!-- أزرار الإجراء والبحث في الطرف الآخر -->
      <div class="d-flex gap-2">
        <button class="btn btn-outline-primary btn-sm">تسجيل دخول</button>
        <button class="btn btn-primary btn-sm">حساب جديد</button>
      </div>
    </div>
  </div>
</nav>
\`\`\`

---

## ثانياً: القوائم المنسدلة (Dropdowns) الذكية داخل النافبار وخارجها

لإضافة قائمة منسدلة داخل النافبار أو مع أي زرار مستقل:

\`\`\`html
<li class="nav-item dropdown">
  <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
    المسارات المتقدمة
  </a>
  <ul class="dropdown-menu shadow-sm border-0">
    <li><a class="dropdown-item" href="#">مسار Frontend Engineer</a></li>
    <li><a class="dropdown-item" href="#">مسار Backend Node.js</a></li>
    <li><hr class="dropdown-divider"></li>
    <li><a class="dropdown-item text-danger" href="#">تحديات الكود الشهرية</a></li>
  </ul>
</li>
\`\`\`

---

## ثالثاً: حقول الإدخال العصرية والعناوين الطافية (Floating Labels)

في Bootstrap 5 تم إدخال مكون \`.form-floating\` الخرافي، الذي يرفع الليبل لأعلى بمجرد الضغط داخل الحقل:

\`\`\`html
<!-- حقل بريد إلكتروني بـ Floating Label -->
<div class="form-floating mb-3">
  <input type="email" class="form-control" id="floatingInput" placeholder="name@example.com">
  <label for="floatingInput">البريد الإلكتروني المعتمد</label>
</div>

<!-- حقل كلمة المرور -->
<div class="form-floating mb-3">
  <input type="password" class="form-control" id="floatingPassword" placeholder="كلمة المرور">
  <label for="floatingPassword">كلمة المرور السرية</label>
</div>
\`\`\`

> [!IMPORTANT]
> **قاعدة عمل الـ Floating Label الصارمة:**
> عنصر الـ \`<input>\` **يجب** أن يحتوي على خاصية \`placeholder\` (حتى لو كانت فارغة) لكي يتعرف محرك CSS على حالة التركيز والملء (\`:placeholder-shown\`) ويعرف متى يرفع النص للأعلى!

---

## رابعاً: مربعات الاختيار (Checks)، الأزرار الشعاعية (Radios)، والمفاتيح (Switches)

كل أشكال الاختيار في بوتستراب 5 تم توحيدها تحت فئة \`.form-check\`:

\`\`\`html
<!-- مربع اختيار عادي (Checkbox) -->
<div class="form-check mb-2">
  <input class="form-check-input" type="checkbox" value="" id="agreeCheck">
  <label class="form-check-label" for="agreeCheck">
    أوافق على الشروط والأحكام وسياسة الخصوصية
  </label>
</div>

<!-- مفتاح سويتش عصري (Switch Toggle) -->
<div class="form-check form-switch mb-3">
  <input class="form-check-input" type="checkbox" role="switch" id="emailNotifications" checked>
  <label class="form-check-label" for="emailNotifications">
    تفعيل التنبيهات الفورية عبر البريد
  </label>
</div>
\`\`\`

---

## خامساً: التحقق الأصلي من النماذج (Client-Side Form Validation)

بوتستراب بيمتلك نظام تحقق فائق الأناقة والاحترافية:
1. بنضيف \`novalidate\` على الـ \`<form>\` لإلغاء رسائل المتصفح البدائية.
2. بنضيف \`needs-validation\` على الـ \`<form>\`.
3. بنحط رسائل النجاح والخطأ باستخدام \`.valid-feedback\` و \`.invalid-feedback\`.
4. بنكتب 5 سطور جافاسكريبت قياسية تطبق كلاس \`.was-validated\`.

\`\`\`html
<form class="needs-validation" novalidate id="contactForm">
  <div class="mb-3">
    <label for="userName" class="form-label">الاسم بالكامل</label>
    <input type="text" class="form-control" id="userName" required minlength="3">
    <div class="valid-feedback">اسم ممتاز وصحيح!</div>
    <div class="invalid-feedback">يرجى كتابة الاسم الثلاثي بحد أدنى 3 حروف.</div>
  </div>

  <button class="btn btn-primary" type="submit">إرسال البيانات</button>
</form>

<script>
  // كود تفعيل التحقق الرسمي من بوتستراب
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (event) => {
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    }
    form.classList.add('was-validated');
  }, false);
</script>
\`\`\`

---

## سادساً: مشروع تطبيقي متكامل: نموذج تسجيل مستخدم كامل مع التحقق

تعال نجمع كل التقنيات في شاشة تسجيل حساب أنيقة:

\`\`\`html
<div class="container py-5">
  <div class="row justify-content-center">
    <div class="col-12 col-md-8 col-lg-6">
      <div class="card border-0 shadow-lg rounded-4 p-4 p-md-5">
        <h2 class="fw-black text-center text-primary mb-2">إنشاء حساب مهندس جديد</h2>
        <p class="text-secondary text-center small mb-4">انضم لمجتمع خمسة برمجة بالبلدي مجاناً</p>

        <form class="needs-validation" novalidate>
          <div class="form-floating mb-3">
            <input type="text" class="form-control rounded-3" id="fullName" placeholder="الاسم" required>
            <label for="fullName">الاسم بالكامل</label>
            <div class="invalid-feedback">الاسم مطلوب للتسجيل.</div>
          </div>

          <div class="form-floating mb-3">
            <input type="email" class="form-control rounded-3" id="emailAddress" placeholder="الإيميل" required>
            <label for="emailAddress">البريد الإلكتروني</label>
            <div class="invalid-feedback">يرجى إدخال بريد إلكتروني صالح.</div>
          </div>

          <div class="form-floating mb-3">
            <input type="password" class="form-control rounded-3" id="userPass" placeholder="كلمة المرور" required minlength="8">
            <label for="userPass">كلمة المرور (8 أحرف على الأقل)</label>
            <div class="invalid-feedback">كلمة المرور يجب ألا تقل عن 8 خانات.</div>
          </div>

          <div class="form-check mb-4">
            <input class="form-check-input" type="checkbox" id="termsCheck" required>
            <label class="form-check-label small" for="termsCheck">
              أقر بأنني قرأت وأوافق على ميثاق الاستخدام المهني
            </label>
            <div class="invalid-feedback">يجب الموافقة على الشروط للمتابعة.</div>
          </div>

          <button class="btn btn-primary btn-lg w-100 rounded-3 fw-bold" type="submit">
            إنشاء الحساب الآن
          </button>
        </form>
      </div>
    </div>
  </div>
</div>
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص النماذج والنافبار

- استخدم \`.navbar-expand-{breakpoint}\` لتحديد وقت انهيار القائمة لشاشات الهواتف.
- استخدم \`.form-floating\` لإضفاء مظهر عصري وتوفير المساحة، مع تذكر كتابة \`placeholder\`.
- عطل تحقق المتصفح بـ \`novalidate\` واستخدم \`.was-validated\` لتفعيل نظام ألوان بوتستراب.
- استخدم فئات \`.valid-feedback\` و \`.invalid-feedback\` لتوجيه المستخدم بلباقة ووضوح.

في **الدرس السادس والأخير (الدرس 6)**، هنكشف أسرار التخصيص الاحترافي للشركات: **تخصيص Sass، ومتغيرات CSS، وتفعيل الوضع الليلي (Dark Mode) بضغطة زر، والدعم الكامل للغة العربية (RTL).** 🚀
`,
};

export const articleBootstrapDoc06: StaticArticle = {
  id: 'static-bootstrap-doc-06',
  slug: 'bootstrap-docs-06-customization-sass-rtl-darkmode',
  title: 'توثيق Bootstrap 5 بالبلدي (الدرس 6): التخصيص عبر Sass، الوضع الليلي (Dark Mode)، ودعم العربية الكامل (RTL)',
  excerpt: 'تعديل متغيرات Sass لإعادة صياغة هوية بوتستراب لعلامتك التجارية، استغلال CSS Custom Properties في v5.3، تفعيل Dark Mode بـ data-bs-theme، والتحويل للغة العربية عبر RTL.',
  description: 'الدليل الهندسي المتقدم لتخصيص Bootstrap 5 عبر Sass، متغيرات CSS الحديثة، تفعيل الوضع الليلي Dark Mode، والدعم العربي الكامل RTL وتحسين الأداء للإنتاج بالعامية المصرية.',
  category: 'CSS',
  tags: ['Bootstrap', 'Sass', 'CSS Variables', 'Dark Mode', 'RTL', 'Web Performance'],
  keywords: [
    'تخصيص بوتستراب sass',
    'bootstrap dark mode الوضع الليلي',
    'بوتستراب عربي rtl support',
    'متغيرات css في بوتستراب 5',
    'override bootstrap variables',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/modern-css-tailwind.jpg',
  coverAlt: 'توثيق Bootstrap 5 الدرس 6 تخصيص Sass و Dark Mode و RTL',
  isFeatured: true,
  tableOfContents: [
    { id: 'breaking-default-look', title: 'أولاً: كسر المظهر الافتراضي: لماذا التخصيص هو فارق المهندس المحترف؟', level: 2 },
    { id: 'sass-architecture-override', title: 'ثانياً: معمارية Sass وكيفية إعادة تعريف المتغيرات دون لمس ملفات المصدر', level: 2 },
    { id: 'css-variables-revolution', title: 'ثالثاً: ثورة متغيرات CSS (CSS Custom Properties) في Bootstrap 5.3', level: 2 },
    { id: 'native-dark-mode-engine', title: 'رابعاً: محرك الوضع الليلي الأصلي (Native Dark Mode) وكود التبديل الحي', level: 2 },
    { id: 'full-rtl-arabic-mastery', title: 'خامساً: الدعم العربي الكامل (Full RTL Support) وأسرار bootstrap.rtl.css', level: 2 },
    { id: 'production-optimization', title: 'سادساً: تجهيز المشروع للإنتاج وتخفيف الحجم (Selective Imports & PurgeCSS)', level: 2 },
    { id: 'curriculum-conclusion', title: 'سابعاً: الخاتمة وخارطة طريقك القادمة بعد إتقان Bootstrap 5', level: 2 },
  ],
  faq: [
    {
      question: 'إزاي أغير اللون الأزرق الافتراضي للـ Primary إلى لون شركتي الخاص؟',
      answer: 'في ملف custom.scss الخاص بك، قم بتعريف المتغير $primary: #8b5cf6; قبل سطر @import "bootstrap/scss/bootstrap";، ومحرك Sass سيستبدل اللون في كافة المكونات والأزرار تلقائياً.',
    },
    {
      question: 'هل الوضع الليلي Dark Mode في Bootstrap 5.3 يتطلب كتابة ملفات CSS منفصلة؟',
      answer: 'لا نهائياً! الإصدار 5.3 أضاف دعماً مدمجاً عبر السمة data-bs-theme="dark"؛ مجرد وضعها على وسم <html> أو أي قسم مستقل يحول كافة المكونات والألوان فوراً إلى نمط داكن عالي التباين.',
    },
    {
      question: 'ليه ملف bootstrap.rtl.min.css ضروري بدلاً من مجرد كتابة dir="rtl" في HTML؟',
      answer: 'خاصية dir="rtl" تقلب النصوص ومحاذاة الفقرات فقط، لكنها لا تعكس الهوامش والمواضع المطلقة وأسهم الـ Dropdowns وقوائم الأوف كانفاس؛ ملف RTL يقوم بعكس كل هذه الخصائص هندسياً عبر RTLCSS.',
    },
  ],
  relatedSlugs: [
    'bootstrap-docs-05-navbars-forms-validation',
    'modern-css-mastery-tailwind-design-systems-responsive-ui',
    'css-docs-08-responsive-modern-workflow',
  ],
  seo: {
    title: 'توثيق Bootstrap 5 الدرس 6: Sass و Dark Mode ودعم العربية RTL',
    description: 'تعلم تخصيص هوية بوتستراب عبر Sass، تفعيل الوضع الليلي Dark Mode، والدعم الكامل للغة العربية RTL مع أفضل ممارسات الإنتاج.',
    keywords: ['Bootstrap Sass', 'Bootstrap Dark Mode', 'Bootstrap RTL', 'CSS Variables', 'Theming'],
  },
  content: `أهلاً بيك في **الدرس السادس والأخير من توثيق Bootstrap 5 بالبلدي**. 👑

أكبر انتقاد كان بيتوجه لمشاريع بوتستراب زمان هو: *"المواقع كلها شبه بعض والزرار الأزرق محفوظ من أول نظرة!"*

النهارده هنتعلم إزاي نكسر الصورة النمطية دي تماماً. بوتستراب 5 تم تصميمه كـ **قالب مفتوح وقابل للتخصيص الكامل**. هنشوف إزاي نبني نظام هوية كامل لشركتك باستخدام **Sass**، إزاي نتحكم في ألوان الواجهة لحظياً بـ **CSS Custom Properties**، إزاي نشغل **الوضع الليلي (Dark Mode)** بسطر HTML واحد، وإزاي نضبط **الدعم الكامل للغة العربية (RTL)** بأعلى المعايير العالمية.

---

## أولاً: كسر المظهر الافتراضي: لماذا التخصيص هو فارق المهندس المحترف؟

في بيئات العمل الحقيقية، العميل مش عايز موقع "شكله بوتستراب"، العميل عايز:
- ألوانه الخاصة بهوية البراند (Brand Primary & Secondary).
- خطوط مخصصة (Custom Arabic Typography).
- استدارة حواف فريدة (مثل حواف حادة بالكامل أو حواف مستديرة للغاية كالكبسولات).
- حجم ملف خفيف لا يحمل ما لا تحتاجه الواجهة.

تحقيق ده في بوتستراب مش بيتم بكتابة \`!important\` فوق الكلاسات القديمة، بل بيتم من المنبع: عبر **محرك Sass**.

---

## ثانياً: معمارية Sass وكيفية إعادة تعريف المتغيرات دون لمس ملفات المصدر

بوتستراب مكتوب بلغة Sass، وكل متغيراته بتنتهي بكلمة مفتاحية اسمها \`!default\`.
معنى \`!default\` في لغة Sass: *"لو المطور كتب قيمة للمتغير ده قبلي، استخدم قيمته هو وتجاهل القيمة الافتراضية لبوتستراب!"*

### هيكل مجلد المشروع الاحترافي:
\`\`\`
my-project/
├── scss/
│   ├── _custom-variables.scss  <-- متغيرات علامتك التجارية
│   └── main.scss               <-- الملف المجمع الرئيسي
└── node_modules/bootstrap/     <-- كود بوتستراب الأصلي (لا نلمسه أبداً)
\`\`\`

### كود ملف \`main.scss\`:
\`\`\`scss
// 1. تعريف متغيرات البراند المخصصة
$primary: #6366f1;       // بنفسجي نيلي حديث
$secondary: #64748b;     // رمادي مزرق أنيق
$enable-rounded: true;   // تفعيل استدارة الحواف
$border-radius: 1rem;    // جعل الكروت والأزرار أكثر نعومة

// 2. استدعاء ملفات دوال وميكسينز بوتستراب الإلزامية
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";
@import "bootstrap/scss/maps";
@import "bootstrap/scss/mixins";
@import "bootstrap/scss/root";

// 3. استدعاء باقي ملفات البناء
@import "bootstrap/scss/reboot";
@import "bootstrap/scss/type";
@import "bootstrap/scss/images";
@import "bootstrap/scss/containers";
@import "bootstrap/scss/grid";
@import "bootstrap/scss/tables";
@import "bootstrap/scss/forms";
@import "bootstrap/scss/buttons";
@import "bootstrap/scss/card";
@import "bootstrap/scss/navbar";
@import "bootstrap/scss/utilities";
\`\`\`

بمجرد ترجمة ملف Sass ده إلى CSS، كل زرار، وكل تنبيه، وكل كارت في موقعك هيتولد بألوانك الجديدة تلقائياً وبأقصى درجات التناسق!

---

## ثالثاً: ثورة متغيرات CSS (CSS Custom Properties) في Bootstrap 5.3

في الإصدار 5.3، قام فريق بوتستراب بنقل جميع القيم إلى متغيرات CSS تعمل في زمن التشغيل (Runtime):

\`\`\`css
:root {
  --bs-primary: #6366f1;
  --bs-primary-rgb: 99, 102, 241;
  --bs-body-font-family: 'Cairo', system-ui, sans-serif;
  --bs-border-radius: 12px;
}
\`\`\`

ده معناه إنك تقدر تغير ثيم أي صفحة أو قسم أو كارت بدون حتى إعادة ترجمة الـ Sass:
\`\`\`html
<!-- كارت بمتغيرات خاصة به فقط -->
<div class="card" style="--bs-card-border-color: #f59e0b; --bs-card-bg: #fffbeb;">
  <div class="card-body">كارت ذهبي خاص بصفقة مميزة!</div>
</div>
\`\`\`

---

## رابعاً: محرك الوضع الليلي الأصلي (Native Dark Mode) وكود التبديل الحي

ابتداءً من Bootstrap 5.3، تم بناء نظام Dark Mode كامل داخل الكور.

### 1. التفعيل الثابت لصفحة كاملة:
\`\`\`html
<html lang="ar" dir="rtl" data-bs-theme="dark">
  <!-- كل عناصر بوتستراب ستتحول للوضع الليلي فوراً -->
</html>
\`\`\`

### 2. التفعيل لقسم مخصص فقط (Dark Card inside Light Page):
\`\`\`html
<div class="card" data-bs-theme="dark">
  <div class="card-body">
    هذا الكارت سيظهر بستايل ليلي داكن حتى لو كان باقي الموقع نهارياً!
  </div>
</div>
\`\`\`

### 3. كود جافاسكريبت احترافي لتبديل الوضع وحفظ اختيار المستخدم:
\`\`\`javascript
// دالة تبديل الثيم وحفظه في LocalStorage
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-bs-theme');
  const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-bs-theme', targetTheme);
  localStorage.setItem('theme_preference', targetTheme);
}

// قراءة الثيم المفضل عند فتح الصفحة
(function initTheme() {
  const saved = localStorage.getItem('theme_preference');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = saved || (systemPrefersDark ? 'dark' : 'light');
  
  document.documentElement.setAttribute('data-bs-theme', initialTheme);
})();
\`\`\`

---

## خامساً: الدعم العربي الكامل (Full RTL Support) وأسرار bootstrap.rtl.css

بوتستراب بيوفر نسخة مخصصة ومترجمة بالكامل للغات التي تقرأ من اليمين إلى اليسار (RTL) مثل العربية والفارسية.

### خطوات العمل العربي القياسي:
1. تأكد من ضبط سمات لغة المستند: \`<html lang="ar" dir="rtl">\`.
2. استدعي دائماً ملف الـ RTL الرسمي: \`bootstrap.rtl.min.css\`.

\`\`\`html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>واجهة عربية كاملة</title>
  
  <!-- خط عربي أنيق من Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap">
  
  <!-- ملف CSS المخصص لدعم العربية -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css">
  
  <style>
    body {
      font-family: 'Cairo', system-ui, sans-serif;
    }
  </style>
</head>
\`\`\`

---

## سادساً: تجهيز المشروع للإنتاج وتخفيف الحجم (Selective Imports & PurgeCSS)

ملف بوتستراب الكامل بعد الضغط (Gzip) بيكون حوالي 40KB. لكن لو عايز تصل لأقصى درجات سرعة الـ Core Web Vitals في منصة خمسة برمجة:
1. **الاستيراد الانتقائي (Selective Imports):** استورد في ملف \`main.scss\` فقط المكونات اللي مشروعك بيستخدمها (مثلاً لو مش محتاج Carousel أو Toasts احذف أسطر الاستدعاء الخاصة بها).
2. **استخدام أدوات تنظيف الـ CSS (مثل PurgeCSS أو UnCSS):** ستقوم بفحص ملفات الـ HTML والـ React وحذف أي فئة مساعدة غير مستخدمة فعلياً في صفحاتك، لينخفض حجم الملف إلى أقل من 10KB!

---

## سابعاً: الخاتمة وخارطة طريقك القادمة بعد إتقان Bootstrap 5

تهانينا يا صديقي! 🎓 لقد أتممت بنجاح **المسار الكامل لتوثيق Bootstrap 5 بالبلدي**:
1. فهمت شبكة الـ 12 عمود ونقاط التجاوب الستة (Breakpoints).
2. احترفت فئات المساعدة (Utilities) وحسابات المسافات المنطقية لدعم العربية.
3. بنيت المكونات المعيارية (Cards, Buttons, Tables, Alerts).
4. تحكمت في التفاعل البرمجي بـ Modals و Offcanvas و Tooltips و Popper.js.
5. صممت أشرطة تنقل متجاوبة ونماذج إدخال مع التحقق الصارم.
6. وأخيراً، طوعت هوية الإطار بالكامل عبر Sass و CSS Variables ودعمت Dark Mode و RTL.

أنت الآن مهندس واجهات أمامية قادر على بناء وتطوير أعتى لوحات التحكم والأنظمة التجارية بثقة وسرعة قياسية. 

**الخطوة التالية الموصى بها في رحلتك:**
- لو عايز تحكم مخصص أكتر بالبكسل: ادخل في **مسار Tailwind CSS**.
- لو عايز تحول الواجهات دي لتطبيقات تفاعلية متطورة: ادخل مباشرة في **مسار React.js و Next.js بالبلدي**! 🚀
`,
};
