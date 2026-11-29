import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleCssDoc03: StaticArticle = {
  id: 'static-css-doc-03',
  slug: 'css-docs-03-display-positioning-stacking-context',
  title: 'توثيق CSS3 بالبلدي (الدرس 3): الـ Display والـ Positioning وسر z-index و Stacking Context',
  excerpt: 'الفرق الدقيق بين block و inline و inline-block، كل أوضاع position الخمسة، وحل لغز z-index الذي لا يعمل عبر فهم الـ Stacking Context و isolation.',
  description: 'دليل عميق لفهم تدفق العناصر الطبيعي في CSS، والفرق بين relative و absolute و fixed و sticky، وحل لغز z-index وشجرة الـ Stacking Context.',
  category: 'CSS',
  tags: ['CSS3', 'Front-End', 'Positioning', 'Stacking Context', 'Z-Index'],
  keywords: [
    'display block inline inline-block',
    'position sticky absolute relative',
    'حل مشكلة z-index لا يعمل',
    'stacking context css شرح',
    'خاصية isolation isolate',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-21T12:00:00.000Z',
  updatedAt: '2026-11-21T12:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق CSS3 بالبلدي الدرس 3 التموضع والـ z-index',
  isFeatured: true,
  tableOfContents: [
    { id: 'display-fundamental-modes', title: 'أولاً: أسرار الـ Display: الفرق الحاسم بين block و inline و inline-block', level: 2 },
    { id: 'normal-flow-breakdown', title: 'ثانياً: التدفق الطبيعي للصفحة (Normal Document Flow)', level: 2 },
    { id: 'five-position-modes', title: 'ثالثاً: أوضاع التموضع الخمسة: static و relative و absolute و fixed و sticky', level: 2 },
    { id: 'sticky-position-gotchas', title: 'رابعاً: فخاخ position: sticky ولماذا يتوقف فجأة عن العمل؟', level: 2 },
    { id: 'z-index-stacking-context-mystery', title: 'خامساً: لغز z-index الأكبر: ما هو الـ Stacking Context؟', level: 2 },
    { id: 'isolation-isolate-modern', title: 'سادساً: سلاح المهندسين السري: خاصية isolation: isolate', level: 2 },
  ],
  faq: [
    {
      question: 'ليه z-index: 999999 مش راضي يطلع فوق عنصر تاني واخد z-index: 1؟',
      answer: 'لأن العنصرين يقعان في سياقي تكديس مختلفين (Stacking Contexts). العنصر الأول يقع داخل أب له سياق تكديس أضعف من أب العنصر الثاني، ومهما زادت قيمة z-index لن يستطيع العنصر كسر حدود الأب الحاوي له.',
    },
    {
      question: 'ليه position: sticky مش بيثبت معايا أثناء التمرير أحياناً؟',
      answer: 'غالباً بسبب وجود أحد العناصر الآباء واخد خاصية overflow: hidden أو auto، أو بسبب نسيان تحديد شرط الالتصاق الإلزامي مثل top: 0.',
    },
  ],
  relatedSlugs: [
    'css-docs-02-box-model-units-typography-colors',
    'css-docs-04-flexbox-complete-guide',
    'css-tutorial-for-beginners',
  ],
  seo: {
    title: 'توثيق CSS3 الدرس 3: التموضع والـ Stacking Context وسر z-index',
    description: 'افهم الفرق بين block و inline، وأوضاع التموضع الخمسة، ولماذا لا يعمل z-index، وحل المشكلة بـ isolation: isolate.',
    keywords: ['display', 'position', 'sticky', 'absolute', 'relative', 'z-index', 'Stacking Context', 'isolation'],
  },
  content: `أهلاً بيك في **الدرس الثالث من توثيق CSS3 المعتمد في خمسة برمجة بالبلدي**. 📍

كم مرة كتبت \`z-index: 9999\` ولقيت العنصر لسه مستخبي ورا عنصر تاني؟!
وكم مرة حاولت تعمل شريط تثبيت بـ \`position: sticky\` وفضل يجري مع الصفحة ومثبتش؟!
المشاكل دي مش صدفة، دي سببها قواعد خفية في محرك المتصفح اسمها **Normal Flow** و **Stacking Context**. النهاردة هنفك كل أسرارها.

---

## أولاً: أسرار الـ Display: الفرق الحاسم بين block و inline و inline-block

| الخاصية | هل يبدأ في سطر جديد؟ | هل يقبل \`width\` و \`height\`؟ | سلوك الـ Margin والـ Padding |
| :--- | :--- | :--- | :--- |
| **\`block\`** | ✅ نعم (يأخذ عرض السطر بالكامل تلقائياً) | ✅ نعم بالكامل | يعمل أفقياً ورأسياً بشكل كامل |
| **\`inline\`** | ❌ لا (يجلس بجانب النصوص) | ❌ لا يقبل أي أبعاد إطلاقاً | يعمل أفقياً فقط، ورأسياً يعبر فوق السطور دون إبعادها |
| **\`inline-block\`** | ❌ لا (يجلس بجانب العناصر الأخرى) | ✅ نعم يقبل الأبعاد بدقة | يعمل أفقياً ورأسياً بشكل كامل |

\`\`\`css
/* جعل الرابط يقبل حشوات وأبعاد كاملة دون النزول لسطر جديد */
a.custom-btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
}
\`\`\`

---

## ثانياً: التدفق الطبيعي للصفحة (Normal Document Flow)

بشكل افتراضي، المتصفح بيرتب العناصر زي الكلمات في كتاب:
- عناصر الـ Block بتنزل تحت بعضها رأسياً.
- عناصر الـ Inline بتمشي جنب بعضها أفقياً حسب اتجاه الصفحة (\`dir="rtl"\` من اليمين للشمال).
لما بنستخدم خاصية **\`position\`**، بنتحكم في هل العنصر هيفضل جوه التدفق الطبيعي ده ولا هنطلعه براه تماماً!

---

## ثالثاً: أوضاع التموضع الخمسة: static و relative و absolute و fixed و sticky

1. **\`static\` (الافتراضي):** العنصر يتبع التدفق الطبيعي تماماً، ولا يتأثر بخصائص \`top\` أو \`left\` أو \`z-index\`.
2. **\`relative\`:** العنصر بيفضل في مكانه بالتدفق الطبيعي، لكن بنقدر نزحزحه بصرياً بـ \`top\` أو \`right\`. والميزة الأهم: **بيتحول لمرجع قياس (Anchor)** لأي عنصر ابن واخد \`absolute\`.
3. **\`absolute\`:** بيخرج العنصر تماماً بره التدفق الطبيعي (المتصفح بيعتبره مش موجود ومكانه بيتلاشى)، وبيتموضع بالنسبة لأقرب عنصر أب واخد \`position\` غير \`static\`.
4. **\`fixed\`:** بيخرج بره التدفق ويتموضع بالنسبة لشاشة المتصفح بالكامل (Viewport)، ويفضل ثابت حتى لو مررت الصفحة لأسفل (مثل أزرار الواتساب العائمة وشات الدعم).
5. **\`sticky\`:** هجين عبقري بين \`relative\` و \`fixed\`. بيمشي طبيعي مع الصفحة، وأول ما يوصل لنقطة معينة (مثلاً \`top: 0\`) بيلتزق ويفضل ثابت طالما والده الحاوي له لسه معروض على الشاشة!

\`\`\`css
/* نمط الكارت الاحترافي والشارة العائمة */
.card {
  position: relative; /* مرجع الأب */
  border-radius: 1rem;
}

.card .badge {
  position: absolute; /* يتموضع بالنسبة للكارت */
  top: 1rem;
  left: 1rem;
}
\`\`\`

---

## رابعاً: فخاخ \`position: sticky\` ولماذا يتوقف فجأة عن العمل؟

لو كتبت \`position: sticky\` ومثبتش، افحص الحالتين دول فوراً:
1. **نسيان نقطة الارتكاز:** لازم تكتب معه \`top: 0\` أو \`bottom: 0\`، بدونه مش هيعرف يلتصق عند أي مسافة!
2. **فخ الـ \`overflow\`:** لو أي عنصر أب له في الشجرة واخد \`overflow: hidden\` أو \`auto\`، الـ sticky بيموت فوراً لأن مجال التمرير بيتحبس داخل الأب.

---

## خامساً: لغز z-index الأكبر: ما هو الـ Stacking Context؟

الـ \`z-index\` مش رقم مطلق لكل الصفحة. الصفحة مقسمة إلى **طبقات معزولة اسمها Stacking Contexts**.
تخيل عمارة سكنية:
- ساكن في الدور التالت حاطط رتبة "رئيس مجلس إدارة" لنفسه جوه شقته (z-index: 99999).
- ساكن تاني في الدور العاشر حاطط رتبة "موظف عادي" (z-index: 1).
مين الأعلى في العمارة؟ بالتأكيد ساكن الدور العاشر!
نفس الشيء في المتصفح: العنصر الابن عمره ما هيطلع فوق عنصر تاني لو الأب بتاعه في سياق تكديس أدنى!

### إيه الحاجات اللي بتخلق Stacking Context جديد؟
- عنصر واخد \`position: relative/absolute\` ومعه \`z-index\` غير \`auto\`.
- عنصر واخد \`opacity\` أقل من \`1\`.
- عنصر واخد \`transform\` أو \`filter\` أو \`perspective\`.
- عنصر واخد الخاصية السحرية الحديثة **\`isolation: isolate\`**.

---

## سادساً: سلاح المهندسين السري: خاصية \`isolation: isolate\`

بدلاً من القتال مع أرقام الـ z-index العشوائية في أنحاء الموقع، خاصية **\`isolation: isolate\`** بتسمح لك تحبس سياق التكديس داخل المكون الواحد:

\`\`\`css
.modal-component, .navbar-component {
  isolation: isolate; /* احبس كل عناصر المكون الداخلية في سياق مستقل */
}
\`\`\`
هنا مهما كان جوه المكون أزرار واخدة \`z-index: 100\`، عمرها ما هتسرب ولا تتعارض مع عناصر تانية بره المكون!

في الدرس القادم، هندخل في ملك التنسيقات الأفقية: **احتراف Flexbox بالكامل (تخطيط البعد الواحد 1D)**! 🚀`,
};

export const articleCssDoc04: StaticArticle = {
  id: 'static-css-doc-04',
  slug: 'css-docs-04-flexbox-complete-guide',
  title: 'توثيق CSS3 بالبلدي (الدرس 4): احتراف Flexbox بالكامل (تخطيط البعد الواحد 1D)',
  excerpt: 'فهم المحاور الرئيسية والفرعية، خصائص الحاوية والعناصر (flex-grow, flex-shrink, flex-basis, gap, order)، وتطبيقات عملية لـ Navbar و Cards وتوسيط مثالي.',
  description: 'الدليل العملي الشامل لاحتراف Flexbox في CSS3، وفهم المحاور Main Axis و Cross Axis، وأسرار flex-grow و flex-shrink و flex-basis، وبناء مكونات متجاوبة.',
  category: 'CSS',
  tags: ['CSS3', 'Flexbox', 'Front-End', 'Layouts', 'Responsive UI'],
  keywords: [
    'شرح flexbox بالكامل',
    'justify-content align-items شرح',
    'flex-grow flex-shrink flex-basis',
    'gap في flexbox',
    'توسيط العناصر في css',
    'flex direction row column',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-21T13:00:00.000Z',
  updatedAt: '2026-11-21T13:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/css-tutorial-for-beginners.jpg',
  coverAlt: 'توثيق CSS3 بالبلدي الدرس 4 احتراف Flexbox',
  isFeatured: true,
  tableOfContents: [
    { id: 'flexbox-mental-model', title: 'أولاً: النموذج العقلي لـ Flexbox: لماذا هو نظام أحادي البعد (1D)؟', level: 2 },
    { id: 'axes-main-cross', title: 'ثانياً: لغز المحاور: المحور الرئيسي (Main Axis) والمحور المتقاطع (Cross Axis)', level: 2 },
    { id: 'container-properties', title: 'ثالثاً: ترسانة خصائص الحاوية الأب (Flex Container)', level: 2 },
    { id: 'holy-grail-centering', title: 'رابعاً: حل معضلة التوسيط التاريخية في سطرين كود', level: 2 },
    { id: 'item-properties-trinity', title: 'خامساً: ثالوث العناصر الأبناء: flex-grow و flex-shrink و flex-basis', level: 2 },
    { id: 'real-world-ui-patterns', title: 'سادساً: أنماط واجهات واقعية: Navbar مرن وكروت متساوية الارتفاع', level: 2 },
  ],
  faq: [
    {
      question: 'إيه الفرق الحقيقي بين justify-content و align-items؟',
      answer: 'justify-content يتحكم في محاذاة العناصر على المحور الرئيسي (Main Axis)، بينما align-items يتحكم في محاذاتهم على المحور العمودي المتقاطع (Cross Axis).',
    },
    {
      question: 'ليه flex: 1 بتخلي العناصر كلها متساوية في العرض؟',
      answer: 'لأن flex: 1 هي اختصار لـ flex: 1 1 0%، ومعناها: اجعل الأساس الأولي للعنصر صفر (flex-basis: 0%) واقسم المساحة المتاحة بالتساوي على كل الأبناء.',
    },
  ],
  relatedSlugs: [
    'css-docs-03-display-positioning-stacking-context',
    'css-docs-05-css-grid-complete-guide',
    'css-tutorial-for-beginners',
  ],
  seo: {
    title: 'توثيق CSS3 الدرس 4: احتراف Flexbox بالكامل والأنماط المعمارية',
    description: 'دليل عملي لفهم Flexbox وخصائص المحاذاة وثالوث flex-basis و grow و shrink وحل التوسيط وأنماط النافبار المتجاوبة.',
    keywords: ['Flexbox', 'justify-content', 'align-items', 'flex-grow', 'flex-basis', 'gap', 'CSS layout'],
  },
  content: `أهلاً بيك في **الدرس الرابع من توثيق CSS3 المعتمد في خمسة برمجة بالبلدي**. 📐

قبل ظهور **Flexbox**، كان مطورو الويب يعيشون في جحيم اسمه \`float\` و \`clearfix\` ومحاولة توسيط العناصر رأسياً بـ \`margin\` عشوائي!
جاء Flexbox ليحل مشاكل التوزيع أحادي البعد بالكامل. في هذا الدرس، هنفهم المنطق الرياضي لـ Flexbox علشان توزع أي عناصر في العالم بثقة وبدون أي صدف.

---

## أولاً: النموذج العقلي لـ Flexbox: لماذا هو نظام أحادي البعد (1D)؟

بنسمي Flexbox **أحادي البعد (One-Dimensional)** لأنه مصمم للتعامل مع صف واحد (Row) **أو** عمود واحد (Column) في المرة الواحدة.
- لو عايز ترتب عناصر شريط التنقل أفقياً: **Flexbox هو الحل المثالي**.
- لو عايز ترتب صفحة كاملة بشبكة صفوف وأعمدة متزامنة: **CSS Grid هو الأنسب** (وهنتعلمه في الدرس القادم).

---

## ثانياً: لغز المحاور: المحور الرئيسي (Main Axis) والمحور المتقاطع (Cross Axis)

سر إتقان Flexbox يكمن في فهم المحورين:

1. **المحور الرئيسي (Main Axis):**
   - بشكل افتراضي (\`flex-direction: row\`) يمتد أفقياً من البداية للنهاية.
   - لو غيرته لـ \`flex-direction: column\`، المحور الرئيسي يتحول ليكون رأسياً من أعلى لأسفل!
2. **المحور المتقاطع (Cross Axis):**
   - هو المحور العمودي دائماً على المحور الرئيسي بزاوية 90 درجة.

> **قاعدة ذهبية:**
> - خاصية **\`justify-content\`** تحرك العناصر على **المحور الرئيسي**.
> - خاصية **\`align-items\`** تحرك العناصر على **المحور المتقاطع**.

---

## ثالثاً: ترسانة خصائص الحاوية الأب (Flex Container)

بمجرد كتابة \`display: flex;\` على العنصر الأب، يتحول لحاوية مرنة وتصبح كل العناصر داخله أبناء مرنين (Flex Items).

\`\`\`css
.nav-container {
  display: flex;
  flex-direction: row; /* أو column للرأسي */
  flex-wrap: wrap; /* اسمح للعناصر بالنزول لسطر جديد لو المساحة ضاقت */
  justify-content: space-between; /* توزيع المسافات على المحور الرئيسي */
  align-items: center; /* توسيط العناصر عمودياً على المحور المتقاطع */
  gap: 1.5rem; /* المسافة النظيفة بين العناصر بدون هوامش مكسورة */
}
\`\`\`

### خيارات \`justify-content\`:
- \`flex-start\`: العناصر تتجمع في البداية.
- \`flex-end\`: العناصر تتجمع في النهاية.
- \`center\`: العناصر تتوسط معاً.
- \`space-between\`: أول عنصر يلتصق باليمين، وآخر عنصر بالشمال، والمسافة تتوزع بالتساوي بينهم.
- \`space-around\`: مسافة متساوية حول كل عنصر.
- \`space-evenly\`: المسافات بين العناصر وعلى الحواف متطابقة بالبكسل.

---

## رابعاً: حل معضلة التوسيط التاريخية في سطرين كود

المعضلة التي حيرت أجيالاً من المبرمجين تُحل في Flexbox ببساطة مطلقة:

\`\`\`css
.center-box {
  display: flex;
  justify-content: center; /* توسيط أفقي */
  align-items: center;     /* توسيط رأسي */
}
\`\`\`
مكونك الآن سيتوسط الشاشة بدقة متناهية مهما تغير حجم الشاشة أو طول النص!

---

## خامساً: ثالوث العناصر الأبناء: flex-grow و flex-shrink و flex-basis

الخصائص دي بتحدد سلوك العنصر الابن نفسه لما المساحة تزيد أو تنقص:

1. **\`flex-basis\` (الحجم الأولي):** الحجم المبدئي للعنصر قبل توزيع المساحات الزائدة (مثلاً: \`flex-basis: 250px\`).
2. **\`flex-grow\` (معامل التمدد):** لو فيه مساحة فارغة في الحاوية، كم حصة هياخدها العنصر ده من المساحة الزائدة؟ (\`0\` يعني لا يتمدد، \`1\` يعني يتمدد بالتساوي).
3. **\`flex-shrink\` (معامل الانكماش):** لو الشاشة صغرت والمساحة لا تكفي، هل العنصر ده ينكمش (\`1\`) ولا يرفض الانكماش تماماً (\`0\`)؟

\`\`\`css
/* الاختصار المعياري المستخدم في 95% من المشاريع */
.sidebar {
  /* grow: 0 (لا يتمدد), shrink: 0 (لا ينكمش), basis: 280px (عرض ثابت) */
  flex: 0 0 280px;
}

.main-content {
  /* grow: 1 (خذ كل المساحة المتبقية بالتمدد), shrink: 1, basis: 0 */
  flex: 1;
}
\`\`\`

---

## سادساً: أنماط واجهات واقعية: Navbar مرن وكروت متساوية الارتفاع

### 1. شريط التنقل الحديث (Navbar Pattern):
\`\`\`html
<nav class="navbar">
  <div class="logo">خمسة برمجة</div>
  <ul class="nav-links">
    <li><a href="/">الرئيسية</a></li>
    <li><a href="/courses">المسارات</a></li>
  </ul>
  <div class="cta-actions">
    <button class="btn">تسجيل الدخول</button>
  </div>
</nav>

<style>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
}
.nav-links {
  display: flex;
  gap: 1.5rem;
  list-style: none;
}
</style>
\`\`\`

### 2. ميزة البطاقات متساوية الارتفاع تلقائياً:
بشكل افتراضي، خاصية \`align-items\` قيمتها الافتراضية هي **\`stretch\`**!
ده معناه إن كل البطاقات في نفس الصف ستتمدد تلقائياً لتأخذ نفس ارتفاع أطول بطاقة فيهم بدون أي جافاسكريبت!

في الدرس القادم، هنتعلم العملاق ثنائي الأبعاد: **احتراف CSS Grid و Subgrid بالكامل (تخطيط 2D)**! 🚀`,
};
