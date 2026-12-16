import { FRONTEND_EXTRA_SERIES } from './frontend-practice-extra';
export interface PracticeLesson {
  slug: string;
  title: string;
  intro: string;
  explanation: string[];
  code: string[];
  exercise: string;
  check: string;
}

export interface PracticeSeries {
  id: string;
  title: string;
  stage: string;
  prerequisites: string;
  project: string;
  requirements: string[];
  lessons: PracticeLesson[];
}

export const FRONTEND_PRACTICE_SERIES: PracticeSeries[] = [
  ...FRONTEND_EXTRA_SERIES,
  {
    id: "typescript", title: "TypeScript من الصفر لواجهات React", stage: "بعد JavaScript وقبل React",
    prerequisites: "الدوال والكائنات والمصفوفات وPromises في JavaScript",
    project: "كتالوج منتجات بأنواع آمنة",
    requirements: ["عرّف نوع المنتج وحالات التحميل والخطأ", "أضف فلترة للأسعار ومكون بطاقة يستقبل props محددة", "شغّل فحص الأنواع وتأكد أن السعر النصي يُرفض"],
    lessons: [
      {
        slug: "frontend-practice-ts-01-types", title: "TypeScript للمبتدئين: الأنواع والتضييق والتحقق من البيانات",
        intro: "لو السعر وصل من API كنص، جمعه مع الضريبة ممكن يطلع نتيجة غلط. الأنواع تساعدك تكتشف الخطأ أثناء التطوير، لكن البيانات الخارجية تفضل محتاجة فحص وقت التشغيل.",
        explanation: ["ابدأ بأنواع string وnumber وboolean، واستخدم unknown للقيم اللي لسه مش متأكد منها. النوع any بيسمح بعمليات من غير فحص، فخليه استثناء واضح.", "الاتحاد بيمثل الحالات الممكنة. لما تفحص typeof أو خاصية مشتركة، المترجم يضيّق النوع داخل الفرع. تقدر تمثل التحميل والنجاح والفشل بحقل kind وتتعامل مع كل حالة.", "تعريف interface لا يحوّل JSON تلقائيًا لنوع صحيح. افحص الحقول عند حدود التطبيق، وحدد كيف تعرض رسالة لو الاستجابة غير صالحة."],
        code: ["type Result = { kind: 'ok'; price: number } | { kind: 'error'; message: string };", "function label(result: Result): string {", "  return result.kind === 'ok' ? result.price.toFixed(2) : result.message;", "}", "function isPrice(value: unknown): value is number {", "  return typeof value === 'number' && Number.isFinite(value) && value >= 0;", "}", "console.log(isPrice(12)); // true", "console.log(isPrice('12')); // false"],
        exercise: "أضف حالة loading إلى Result وعدّل الدالة عشان تعرض رسالة مناسبة. جرّب null وسعرًا سالبًا ونصًا.",
        check: "كل حالة لها نتيجة واضحة، والقيم غير الرقمية تُرفض عند فحص السعر."
      },
      {
        slug: "frontend-practice-ts-02-react", title: "TypeScript مع React: خصائص المكونات وواجهات API",
        intro: "بطاقة المنتج بتتكرر في الكتالوج والسلة. تحديد عقد props واضح يمنع تمرير بيانات ناقصة ويخلّي إعادة استخدام البطاقة أسهل.",
        explanation: ["عرّف نوع props للبيانات والدوال الراجعة. لو الخاصية اختيارية استخدم علامة الاستفهام وتعامل مع احتمال undefined.", "استخدم generics لما العلاقة بين نوع المدخل والمخرج مهمة، زي قائمة تعرض عناصر من نوع محدد. مفتاح React لازم يكون ثابتًا للعنصر داخل القائمة.", "فعّل strict في tsconfig وراجع أخطاء الأنواع بدل إخفائها بتحويلات عشوائية. التحقق من استجابة الشبكة يفضل خطوة مستقلة."],
        code: ["type Product = { id: string; name: string; price: number };", "type CardProps = { product: Product; onAdd: (id: string) => void };", "function ProductCard({ product, onAdd }: CardProps) {", "  return <button onClick={() => onAdd(product.id)}>", "    {product.name} — {product.price.toFixed(2)}", "  </button>;", "}"],
        exercise: "اكتب قائمة Products تستخدم ProductCard، ومرّر دالة تضيف معرّف المنتج للسلة. جرّب حذف price من منتج.",
        check: "فحص TypeScript يرفض المنتج الناقص، والضغط يرسل id الصحيح مرة واحدة."
      }
    ]
  },
  {
    id: "accessibility", title: "إمكانية الوصول واختبار الواجهات", stage: "بالتوازي مع HTML وReact",
    prerequisites: "HTML الدلالي وCSS وأساسيات DOM",
    project: "نموذج تسجيل قابل للاستخدام بالكيبورد",
    requirements: ["اربط كل حقل بتسمية ظاهرة ورسالة خطأ", "اختبر التنقل بـ Tab وShift+Tab وEscape عند وجود نافذة", "اختبر النموذج بقارئ شاشة وسجّل النتائج"],
    lessons: [
      {
        slug: "frontend-practice-a11y-01-semantic", title: "إمكانية الوصول عمليًا: العناصر الدلالية والكيبورد",
        intro: "زر معمول بـ div ممكن يشتغل بالماوس ويقف تمامًا قدام مستخدم الكيبورد. العنصر الأصلي بيوفر سلوك التركيز والتفعيل تلقائيًا.",
        explanation: ["استخدم button للإجراء وa للانتقال لرابط. حافظ على ترتيب منطقي للعناوين وعناصر main وnav عشان أدوات المساعدة تقدر تتنقل بينها.", "اختبر الصفحة من غير ما تلمس الماوس. لازم مؤشر التركيز يبقى ظاهر وكل إجراء قابل للوصول. في نافذة حوار، انقل التركيز إليها عند الفتح وأعده للزر عند الإغلاق.", "استخدم ARIA عند الحاجة لتوضيح الحالة، وراجع الاسم الذي يعلنه قارئ الشاشة. إضافة role وحدها لا تنفذ سلوك الكيبورد."],
        code: ["<button type=\"button\" aria-expanded=\"false\" aria-controls=\"details\">", "  تفاصيل الطلب", "</button>", "<section id=\"details\" hidden>تفاصيل الطلب</section>"],
        exercise: "اربط الزر بتغيير hidden وaria-expanded، ثم جرّب تشغيله باستخدام Enter وSpace.",
        check: "الحالة المعلنة تتغير مع ظهور التفاصيل، والتركيز واضح أثناء التنقل."
      },
      {
        slug: "frontend-practice-a11y-02-forms", title: "اختبار النماذج بقارئ الشاشة ومعالجة رسائل الخطأ",
        intro: "رسالة حمراء تحت الحقل لا تكفي لو المستخدم مش شايف اللون أو قارئ الشاشة مش عارف علاقتها بالحقل.",
        explanation: ["اربط label بالحقل عبر for وid. استخدم aria-describedby لربط التعليمات ورسالة الخطأ، وحدد aria-invalid عند وجود خطأ فعلي.", "بعد الإرسال الفاشل، اعرض ملخصًا مفهومًا وروابط للحقول المطلوبة. حافظ على البيانات التي أدخلها المستخدم ووجّهه لأول خطأ حسب تصميم النموذج.", "اختبر بلوحة المفاتيح ثم بقارئ شاشة متاح مثل NVDA أو VoiceOver. الأدوات الآلية تكتشف بعض المشكلات فقط، ومراجعة تجربة الاستخدام تظل ضرورية."],
        code: ["<label for=\"email\">البريد الإلكتروني</label>", "<input id=\"email\" type=\"email\" required aria-describedby=\"email-error\" aria-invalid=\"true\">", "<p id=\"email-error\">اكتب بريدًا مثل name@example.com</p>"],
        exercise: "اعرض الخطأ بعد محاولة الإرسال فقط، وأزله عند التصحيح. سجّل ما يعلنه قارئ الشاشة في الحالتين.",
        check: "اسم الحقل ورسالة الخطأ مسموعان، ويمكن تصحيح القيمة وإرسال النموذج بالكيبورد."
      }
    ]
  },
  {
    id: "responsive", title: "التصميم المتجاوب وCSS Container Queries", stage: "بعد أساسيات CSS",
    prerequisites: "Box Model وFlexbox وGrid وMedia Queries",
    project: "بطاقات منتجات تتكيف مع مساحة الحاوية",
    requirements: ["اعرض البطاقة في عمود ضيق وفي مساحة واسعة", "اختبر عند 320 و768 و1440 بكسل", "ادعم النص العربي الطويل واتجاه RTL دون تمرير أفقي"],
    lessons: [
      {
        slug: "frontend-practice-css-01-containers", title: "CSS Container Queries: تصميم مكونات حسب مساحة الحاوية",
        intro: "نفس بطاقة المنتج ممكن تظهر في شريط جانبي ضيق أو في شبكة واسعة. عرض الشاشة وحده مش بيقولك المساحة المتاحة للبطاقة.",
        explanation: ["عرّف الحاوية بـ container-type: inline-size، ثم اكتب @container على العناصر الداخلية لتغيير توزيعها حسب عرض الحاوية.", "ابدأ بتخطيط عمودي للمساحات الضيقة، وبعدها غيّر الاتجاه عند توفر مساحة كافية. الحاوية المقاسة يجب أن تكون سلفًا للعنصر الذي تغير تنسيقه.", "اختبر البطاقة داخل أكثر من سياق. استخدم min-width: 0 للنصوص الطويلة وخصائص CSS المنطقية لدعم العربية. راجع دعم المتصفحات المستهدفة قبل الاعتماد عليها."],
        code: [" .product-slot { container-type: inline-size; }", ".card { display: grid; gap: 1rem; }", "@container (min-width: 32rem) {", "  .card { grid-template-columns: 10rem minmax(0, 1fr); }", "}", ".card img { max-width: 100%; height: auto; }"],
        exercise: "ضع البطاقة في عمودين بعرضين مختلفين داخل نفس الصفحة. غيّر عرض العمود الضيق ولاحظ نقطة التحول.",
        check: "البطاقتان تغيران التخطيط حسب حاويتهما حتى عندما يظل عرض الشاشة ثابتًا."
      },
      {
        slug: "frontend-practice-css-02-fluid", title: "تخطيط مرن للموبايل والتابلت ودعم RTL",
        intro: "صفحة شغالة على شاشة 1440 بكسل ممكن تقطع اسم المنتج على موبايل صغير. اختبر المساحة الفعلية للمحتوى قبل اختيار نقاط التحول.",
        explanation: ["استخدم شبكة مرنة بـ auto-fit وminmax، مع حد أقصى يمنع الحد الأدنى من تجاوز عرض الشاشة. خلّي الصور تستجيب لعرض الحاوية.", "الدالة clamp تحدد حجمًا بين حد أدنى وأقصى. اختبر تكبير النص إلى 200% وتأكد أن الأزرار لا تختفي وأن المحتوى يظل مقروءًا.", "استخدم margin-inline وpadding-inline بدل افتراض اليمين واليسار. افحص عناصر مختلطة العربية والإنجليزية، ووجّه الأكواد إلى ltr عند الحاجة."],
        code: [".grid { display: grid; gap: 1rem;", "  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); }", "h1 { font-size: clamp(1.6rem, 4vw, 3rem); }", ".card { min-width: 0; padding-inline: 1rem; overflow-wrap: anywhere; }"],
        exercise: "أضف اسمًا طويلًا بلا مسافات إلى بطاقة، ثم اختبر الشبكة عند تكبير النص وعند تغيير اتجاه الصفحة.",
        check: "لا يظهر تمرير أفقي للصفحة، وتظل النصوص والأزرار قابلة للقراءة والاستخدام."
      }
    ]
  },

  {
    id: "devtools", title: "Browser DevTools وتشخيص الأخطاء", stage: "من أول صفحة HTML وبالتوازي مع JavaScript",
    prerequisites: "HTML وCSS وأساسيات المتصفح",
    project: "تقرير تشخيص صفحة متجر بطيئة",
    requirements: ["أعد إنتاج خطأ في الواجهة بخطوات واضحة", "سجّل طلب الشبكة وأصلح السبب", "قارن القياس قبل الإصلاح وبعده"],
    lessons: [
      {
        slug: "frontend-practice-tools-01-inspect", title: "DevTools عمليًا: فحص HTML وCSS وتتبع التنسيق",
        intro: "لو لون الزر مش بيتغير، افتح Elements وحدد الزر. تبويب Styles بيعرض القواعد المطبقة والقواعد اللي اتغلب عليها تنسيق أقوى.",
        explanation: ["اختَر العنصر من أداة الفحص وراجع Computed لمعرفة القيمة النهائية. جرّب تغيير الخاصية مؤقتًا لتختبر فرضيتك.", "افحص نموذج الصندوق والمسافات، وبعدها قارن المحددات وترتيب الطبقات. تعديل DevTools مؤقت وبيختفي عند إعادة التحميل.", "انقل الإصلاح للملف الأصلي ثم أعد التحميل. اكتب سبب المشكلة والقاعدة التي أصلحتها لتقدر تراجعها لاحقًا."],
        code: [".button { color: white; }", ".checkout .button { color: black; }", "/* داخل checkout القاعدة الثانية أكثر تحديدًا */", ".checkout .button { color: white; background: #234; }"],
        exercise: "أنشئ زرًا داخل checkout وافحص القاعدتين. غيّر اللون من Styles ثم انقل التعديل إلى ملف CSS.",
        check: "اللون الصحيح يظل ظاهرًا بعد إعادة تحميل الصفحة."
      },
      {
        slug: "frontend-practice-tools-02-network", title: "تشخيص طلبات الشبكة والأخطاء باستخدام Network وSources",
        intro: "لو قائمة المنتجات فضلت فاضية، افتح Network وأعد الطلب. حالة الاستجابة وتوقيتها بتساعدك تحدد هل المشكلة في الشبكة أو معالجة البيانات.",
        explanation: ["فلتر Fetch/XHR واقرأ URL وStatus وResponse. استجابة 404 تختلف عن انقطاع الشبكة، وfetch لا يرفض الوعد تلقائيًا لكل حالة HTTP فاشلة.", "في Sources ضع breakpoint قبل معالجة الاستجابة. راقب القيم خطوة بخطوة واختبر حالة النجاح والفشل.", "استخدم محاكاة اتصال بطيء لتشوف حالات التحميل. تجنب نشر رموز الدخول أو بيانات المستخدم عند مشاركة ملف تشخيص."],
        code: ["async function loadProducts(url) {", "  const response = await fetch(url);", "  if (!response.ok) throw new Error('HTTP ' + response.status);", "  return response.json();", "}", "loadProducts('/api/products').catch(error => console.error(error.message));"],
        exercise: "جرّب مسارًا غير موجود، ثم عطّل الشبكة مؤقتًا. سجّل اختلاف رسالة الخطأ في كل حالة.",
        check: "تعرض الواجهة رسالة مفهومة مع إمكانية إعادة المحاولة بعد فشل الطلب."
      }
    ]
  },
  {
    id: "forms", title: "النماذج والتحقق من البيانات بـ Zod", stage: "بعد JavaScript وTypeScript وداخل React",
    prerequisites: "أحداث النماذج وTypeScript وحالات React",
    project: "نموذج طلب خدمة يتحقق من البيانات",
    requirements: ["تحقق من الاسم والبريد والكمية", "اعرض الخطأ بجوار الحقل واحتفظ بالمدخلات", "أعد التحقق على الخادم قبل الحفظ"],
    lessons: [
      {
        slug: "frontend-practice-forms-01-schema", title: "بناء مخطط Zod والتحقق من بيانات النماذج",
        intro: "حقل الكمية في HTML قد يرجع نصًا حتى لو نوعه number. قبل إرسال الطلب حدد التحويل والحدود المطلوبة بوضوح.",
        explanation: ["اكتب مخططًا لكل حقل ثم استخدم safeParse للحصول على نتيجة نجاح أو أخطاء قابلة للعرض. حدّد معنى القيمة الفارغة قبل تحويلها.", "التحويل الرقمي يحتاج انتباهًا لأن Number للقيمة الفارغة يرجع صفرًا. افحص النص أولًا ثم حوّله وتأكد من أنه عدد صحيح موجب.", "المخطط يحدد شكل البيانات المقبولة ويمكن اشتقاق نوع TypeScript منه باستخدام z.infer. احتفظ برسائل الخطأ قريبة من الحقول."],
        code: ["import { z } from 'zod';", "const schema = z.object({", "  email: z.string().email(),", "  quantity: z.string().regex(/^[1-9]\\d*$/).transform(Number)", "    .refine(Number.isSafeInteger)", "});", "const result = schema.safeParse({ email: 'a@example.com', quantity: '2' });", "if (result.success) console.log(result.data.quantity);"],
        exercise: "اختبر كمية فارغة و0 و2 و2.5. أضف حدًا أقصى للكمية مناسبًا للمشروع.",
        check: "الكمية الصحيحة تتحول لعدد، والقيم غير المقبولة تظهر كأخطاء."
      },
      {
        slug: "frontend-practice-forms-02-submit", title: "إرسال نموذج React ومعالجة حالات الانتظار والفشل",
        intro: "ضغط المستخدم مرتين على زر الإرسال قد ينشئ طلبين. صمّم حالات النموذج قبل ربطه بالخادم.",
        explanation: ["احتفظ بالقيم والأخطاء وحالة الإرسال. بعد التحقق من البيانات، عطّل زر الإرسال أثناء الطلب مع إبقاء رسالة الحالة واضحة.", "أرسل البيانات المقبولة للخادم وأعد التحقق منها هناك. فحص المتصفح يفيد تجربة المستخدم ويمكن تجاوزه.", "عند الفشل احتفظ بالقيم واعرض خيار المحاولة. لمنع تكرار العمليات الحساسة صمّم دعمًا مناسبًا لمفاتيح idempotency على الخادم."],
        code: ["async function submitOrder(data, setStatus) {", "  setStatus('sending');", "  try {", "    const response = await fetch('/api/orders', {", "      method: 'POST', headers: { 'Content-Type': 'application/json' },", "      body: JSON.stringify(data)", "    });", "    if (!response.ok) throw new Error('تعذر الحفظ');", "    setStatus('success');", "  } catch { setStatus('error'); }", "}"],
        exercise: "اربط الدالة بنموذج بعد safeParse. اختبر نجاح الطلب وفشله والضغط المتكرر.",
        check: "لا يتكرر الإرسال أثناء الانتظار، وتبقى القيم متاحة بعد الفشل."
      }
    ]
  },
  {
    id: "seo", title: "Frontend SEO وفهرسة صفحات الويب", stage: "بعد HTML ومع Next.js",
    prerequisites: "عناصر HTML وHTTP ومسارات Next.js الأساسية",
    project: "صفحات منتجات قابلة للفهرسة",
    requirements: ["أنشئ عنوانًا ووصفًا فريدين لكل منتج", "اضبط canonical وروابط داخلية وخريطة موقع", "افحص HTML وحالات الصفحات المحذوفة"],
    lessons: [
      {
        slug: "frontend-practice-seo-01-html", title: "تهيئة HTML للبحث: العناوين والروابط وبيانات الصفحة",
        intro: "صفحتان لهما العنوان نفسه تجعلانهما صعبتي التمييز في نتائج البحث. اكتب لكل صفحة عنوانًا يصف محتواها الفعلي.",
        explanation: ["ضع عنوان الصفحة في title ووصفًا موجزًا في meta description. محرك البحث قد يختار نصًا مختلفًا لعرض النتيجة.", "استخدم h1 واضحًا وتسلسل عناوين منطقيًا وروابط href قابلة للزحف. اكتب نصًا بديلًا للصور التي تحمل معنى.", "حدد عنوانًا أساسيًا canonical عندما تتوفر نسخ متشابهة. استخدم حالات HTTP صحيحة للصفحات المفقودة، وتحقق من أن الصفحة المقصودة قابلة للفهرسة."],
        code: ["<title>حامل شاشة مكتبي | متجر الأدوات</title>", "<meta name=\"description\" content=\"حامل شاشة قابل لضبط الارتفاع مع أبعاد المنتج.\">", "<link rel=\"canonical\" href=\"https://example.com/products/stand\">", "<main><h1>حامل شاشة مكتبي</h1></main>"],
        exercise: "أنشئ صفحتين لمنتجين مختلفين واكتب عنوانًا ووصفًا لكل واحدة. اربطهما من صفحة الكتالوج.",
        check: "كل صفحة لها عنوان ووصف ورابط أساسي مناسب لمحتواها."
      },
      {
        slug: "frontend-practice-seo-02-next", title: "SEO مع Next.js: Metadata وSitemap وحالات 404",
        intro: "في كتالوج ديناميكي، بيانات المنتج نفسها تقدر تولّد منها metadata وروابط خريطة الموقع عشان المعلومات ما تتعارضش.",
        explanation: ["استخدم generateMetadata لقراءة بيانات المسار على الخادم. تأكد من أن عنوان canonical يشير للرابط العام الصحيح.", "أنشئ sitemap من الصفحات المنشورة فقط. راجع robots.txt ووسوم robots لأن منع الزحف وحده لا يضمن إزالة الصفحة من الفهرس.", "استدع notFound عند غياب المنتج. اختبر HTML الناتج وروابط المشاركة وحالة الاستجابة، مع مراعاة أن البث قد يؤثر في توقيت إرسال الحالة."],
        code: ["import type { Metadata } from 'next';", "export async function generateMetadata({ params }: {", "  params: Promise<{ slug: string }>", "}): Promise<Metadata> {", "  const { slug } = await params;", "  return { title: 'منتج: ' + slug, alternates: {", "    canonical: 'https://example.com/products/' + encodeURIComponent(slug)", "  } };", "}"],
        exercise: "استبدل الاسم المبني على slug بعنوان من بيانات المنتج. أضف مسار sitemap واستبعد المنتجات غير المنشورة.",
        check: "تتطابق بيانات الصفحة مع المنتج، والمنتج غير الموجود يعرض صفحة 404."
      }
    ]
  },
  {
    id: "pwa", title: "تطبيقات الويب التقدمية وService Workers", stage: "بعد JavaScript والشبكات",
    prerequisites: "Fetch وHTTP وملفات المتصفح وPromises",
    project: "تطبيق ملاحظات بواجهة تعمل دون اتصال",
    requirements: ["أضف manifest وأيقونات مناسبة", "خزّن ملفات الواجهة الأساسية بإصدار واضح", "اختبر فتح الواجهة دون شبكة وتحديث الإصدار"],
    lessons: [
      {
        slug: "frontend-practice-pwa-01-manifest", title: "إعداد PWA: ملف Manifest وقابلية التثبيت",
        intro: "الـ manifest يصف اسم التطبيق وأيقوناته ونقطة البداية للمتصفح. تجربة التثبيت تختلف حسب المتصفح ونظام التشغيل.",
        explanation: ["أنشئ ملف manifest بصيغة JSON واربطه بالصفحة. استخدم أيقونات مناسبة بالأحجام المطلوبة للمنصات المستهدفة.", "حدد start_url وdisplay بما يناسب التطبيق. اختبر الروابط والأيقونات من نفس النطاق، واستخدم HTTPS في الإنتاج.", "افحص تبويب Application في DevTools واقرأ التحذيرات. وجود manifest لا يعني أن التطبيق يعمل دون اتصال تلقائيًا."],
        code: ["{", "  \"name\": \"ملاحظاتي\",", "  \"short_name\": \"ملاحظات\",", "  \"start_url\": \"/\",", "  \"display\": \"standalone\",", "  \"icons\": [{ \"src\": \"/icons/app-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\" }]", "}"],
        exercise: "أضف أيقونات فعلية للمقاسات المطلوبة، واربط الملف باستخدام link rel=manifest. افحصه في المتصفح.",
        check: "يقرأ المتصفح الاسم ونقطة البداية والأيقونات دون أخطاء في ملف manifest."
      },
      {
        slug: "frontend-practice-pwa-02-cache", title: "Service Worker: تخزين الواجهة والعمل دون اتصال",
        intro: "لو انقطع الإنترنت بعد أول زيارة، يمكن لعامل الخدمة تقديم ملفات واجهة سبق تخزينها. البيانات الشخصية تحتاج سياسة تخزين منفصلة.",
        explanation: ["سجّل العامل من صفحة آمنة أو localhost. في install خزّن ملفات عامة معروفة، وفي activate نظّف الإصدارات القديمة التي يملكها التطبيق.", "اعترض طلبات GET المسموح بها فقط. افصل الأصول الثابتة عن طلبات الحساب والبيانات الحساسة، ولا تخزّن كل الاستجابات عشوائيًا.", "اختبر أول زيارة ثم أعد التحميل دون اتصال. دورة حياة العامل قد تؤخر تفعيل نسخة جديدة، فحدد طريقة إبلاغ المستخدم بالتحديث."],
        code: ["// service-worker.js", "const CACHE = 'notes-shell-v1';", "self.addEventListener('install', event => {", "  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(['/offline.html'])));", "});", "self.addEventListener('fetch', event => {", "  if (event.request.mode === 'navigate') {", "    event.respondWith(fetch(event.request).catch(() => caches.match('/offline.html')));", "  }", "});"],
        exercise: "أنشئ offline.html وسجّل العامل عبر navigator.serviceWorker.register. جرّب وضع Offline بعد تثبيته.",
        check: "تظهر صفحة عدم الاتصال عند فشل طلب التنقل، وتظل الطلبات الحساسة خارج الكاش."
      }
    ]
  },
  {
    id: "testing", title: "اختبار الواجهات بـ Vitest وPlaywright", stage: "مع JavaScript وReact وقبل النشر",
    prerequisites: "الدوال والمكونات وتدفقات المستخدم الأساسية",
    project: "حزمة اختبارات لسلة مشتريات",
    requirements: ["اختبر حساب الإجمالي والحالات الحدية", "اختبر إضافة منتج وإزالته من الواجهة", "شغّل الاختبارات في CI عند كل طلب دمج"],
    lessons: [
      {
        slug: "frontend-practice-test-01-vitest", title: "اختبارات الوحدات بـ Vitest: من المدخلات للنتائج",
        intro: "دالة الخصم التي تنجح مع 100 جنيه قد تفشل مع الصفر أو قيمة سالبة. اكتب أمثلة تحدد السلوك المطلوب قبل تعديل الدالة.",
        explanation: ["اختبر الدالة الصغيرة بمدخلات واضحة ونتيجة متوقعة. افصل تجهيز البيانات عن التنفيذ والتحقق.", "حدد قواعد التعامل مع الحدود والقيم غير الصالحة. اختبار السلوك العام يجعل إعادة ترتيب الكود أسهل.", "شغّل الاختبارات محليًا بعد كل تعديل. عند فشل اختبار اقرأ الفرق بين المتوقع والفعلي قبل تغيير التوقع."],
        code: ["import { expect, it } from 'vitest';", "import { discount } from './discount';", "it('applies a 10% discount', () => {", "  expect(discount(100, 10)).toBe(90);", "});", "it('handles a zero total', () => {", "  expect(discount(0, 10)).toBe(0);", "});"],
        exercise: "اكتب دالة discount واختبر نسبة 0 و100. قرر كيف تتعامل مع نسبة خارج الحدود واختبر القرار.",
        check: "تنجح الحالات الصحيحة، ويفشل الاختبار إذا غيّرت معادلة الخصم بالخطأ."
      },
      {
        slug: "frontend-practice-test-02-playwright", title: "اختبار رحلة المستخدم بـ Playwright",
        intro: "اختبار المتصفح يقدر يكشف أن زر السلة موجود لكنه لا يحدّث الإجمالي. اختبر النتيجة التي يراها المستخدم.",
        explanation: ["شغّل التطبيق ببيانات اختبار مستقرة واضبط baseURL في إعداد Playwright. استخدم getByRole للوصول للعناصر بأسمائها المتاحة.", "انتظر توقعات Playwright التي تعيد المحاولة بدل تأخيرات ثابتة. استخدم حسابات اختبار وبيانات معزولة عن الإنتاج.", "احتفظ بتقرير أو trace عند الفشل في CI لتعرف أين توقفت الرحلة. اختبر مسارًا ناجحًا وحالة فشل أساسية."],
        code: ["import { test, expect } from '@playwright/test';", "test('إضافة منتج للسلة', async ({ page }) => {", "  await page.goto('/products');", "  await page.getByRole('button', { name: 'أضف للسلة' }).first().click();", "  await expect(page.getByRole('status')).toContainText('تمت الإضافة');", "});"],
        exercise: "اضبط baseURL وشغّل الاختبار على تطبيقك. أضف اختبار إزالة المنتج والتحقق من تحديث الإجمالي.",
        check: "تنجح رحلة الإضافة والإزالة مع بيانات اختبار معروفة."
      }
    ]
  },
  {
    id: "delivery", title: "النشر وCI/CD ومراقبة أخطاء الإنتاج", stage: "بعد أول تطبيق React أو Next.js",
    prerequisites: "Git وGitHub وnpm وتشغيل الاختبارات محليًا",
    project: "نشر تطبيق واجهة مع فحوص تلقائية",
    requirements: ["شغّل فحص الأنواع والاختبارات والبناء في طلب الدمج", "انشر نسخة تجريبية واضبط متغيرات البيئة", "اختبر تسجيل خطأ غير حساس وخطة الرجوع للإصدار السابق"],
    lessons: [
      {
        slug: "frontend-practice-ci-01-actions", title: "إعداد CI للواجهة باستخدام GitHub Actions",
        intro: "نجاح البناء على جهازك لا يضمن نجاحه عند زميلك. شغّل الفحوص على بيئة نظيفة باستخدام ملف القفل.",
        explanation: ["ابدأ بسير عمل عند pull_request. اختر إصدار Node المتوافق مع المشروع واستخدم npm ci عندما يوجد package-lock.json صالح.", "شغّل فحص الأنواع والاختبارات والبناء حسب سكربتات المشروع. لو المشروع يستخدم مدير حزم آخر استخدم أمر التثبيت المقفل الخاص به.", "اجعل نتائج الفحوص ظاهرة في طلب الدمج، واضبط حماية الفرع بعد التأكد من أسماء الفحوص. احتفظ بالأسرار في إعدادات الخدمة ولا تطبعها في السجلات."],
        code: ["name: frontend-checks", "on: [pull_request]", "jobs:", "  checks:", "    runs-on: ubuntu-latest", "    steps:", "      - uses: actions/checkout@v4", "      - uses: actions/setup-node@v4", "        with:", "          node-version: 22", "      - run: npm ci", "      - run: npx tsc --noEmit", "      - run: npm run build"],
        exercise: "أضف خطوة الاختبارات المتاحة في مشروعك واضبط working-directory إذا كان التطبيق داخل مجلد. افتح طلب دمج تجريبي.",
        check: "يظهر الفحص في طلب الدمج ويفشل عند وجود خطأ أنواع مقصود."
      },
      {
        slug: "frontend-practice-ci-02-monitor", title: "مراقبة أخطاء الواجهة وخطة التعامل مع إصدار معطّل",
        intro: "لو صفحة الدفع تعطلت بعد النشر، أول سؤال هو أي إصدار تأثر وأي إجراء فشل. سجّل سياقًا يكفي للتشخيص دون بيانات حساسة.",
        explanation: ["اربط الأخطاء بمعرّف الإصدار والمسار ونوع الخطأ. امنع إرسال كلمات المرور والرموز وبيانات الدفع في السجلات.", "راقب معدل الأخطاء ووقت الاستجابة، وحدد من يتلقى التنبيه وكيف يتحقق منه. اختبر قناة المراقبة بخطأ تجريبي في بيئة آمنة.", "جهّز طريقة رجوع إلى إصدار معروف واستعرض أثر أي تغيير في البيانات. بعد الاستعادة وثّق السبب واختبار منع التكرار."],
        code: ["function reportError(error, release) {", "  const message = error instanceof Error ? error.name : 'UnknownError';", "  console.error({ event: 'ui_error', release, type: message });", "}", "// اربط التقرير بخدمة مراقبة موثوقة بعد تنقية البيانات", "reportError(new Error('demo'), 'test-release');"],
        exercise: "في بيئة اختبار، سجّل خطأً تجريبيًا وتأكد من ظهور الإصدار. اكتب خطوات الرجوع وراجعها مع سجل النشر.",
        check: "يمكن تتبع الخطأ للإصدار المعني دون كشف أسرار، وخطوات الاستعادة موثقة."
      }
    ]
  }
];
