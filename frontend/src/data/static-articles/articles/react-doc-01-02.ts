import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleReactDoc01: StaticArticle = {
  id: 'static-react-doc-01',
  slug: 'react-docs-01-intro-components-virtual-dom',
  title: 'توثيق React.js بالبلدي (الفصل 1): المقدمة، فلسفة الـ Components، والـ Virtual DOM من الصفر',
  excerpt: 'افهم ليه React اتعملت أصلاً، الفرق بين البرمجة الأمرية والتصريحية، إزاي الـ Virtual DOM والـ Reconciliation بيشتغلوا من جوه، وإعداد أول مشروع بـ Vite خطوة بخطوة.',
  description: 'الدليل المعماري لفهم فلسفة مكتبة React.js، والفرق بين البرمجة التصريحية والأمرية، وخوارزمية Virtual DOM و React Fiber، وبناء أول تطبيق بـ Vite.',
  category: 'React',
  tags: ['React', 'Front-End', 'Virtual DOM', 'React Fiber', 'Vite', 'JavaScript'],
  keywords: [
    'شرح react للمبتدئين',
    'ما هو virtual dom',
    'خوارزمية react fiber',
    'البرمجة التصريحية declarative ui',
    'إنشاء مشروع react بـ vite',
    'مفهوم components في react',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-22T10:00:00.000Z',
  updatedAt: '2026-11-22T10:00:00.000Z',
  readTimeMinutes: 25,
  coverImage: '/images/articles/03-react-19-architecture.jpg',
  coverAlt: 'توثيق React.js بالبلدي الفصل 1 الـ Virtual DOM والمكونات',
  isFeatured: true,
  tableOfContents: [
    { id: 'why-react-imperative-vs-declarative', title: 'أولاً: لماذا ابتكرت فيسبوك React؟ الفرق بين البرمجة الأمرية والتصريحية', level: 2 },
    { id: 'components-tree-philosophy', title: 'ثانياً: فلسفة شجرة المكونات (Component-Driven Architecture)', level: 2 },
    { id: 'virtual-dom-and-fiber', title: 'ثالثاً: كيف يعمل الـ Virtual DOM وخوارزمية React Fiber في الكواليس؟', level: 2 },
    { id: 'render-vs-commit-phases', title: 'رابعاً: مرحلتا المعالجة: مرحلة الـ Render ومرحلة الـ Commit', level: 2 },
    { id: 'vite-project-setup-strict', title: 'خامساً: إعداد أول مشروع React احترافي باستخدام Vite وسر StrictMode', level: 2 },
  ],
  faq: [
    {
      question: 'إيه الفرق الحقيقي بين البرمجة الأمرية (Imperative) والتصريحية (Declarative)؟',
      answer: 'البرمجة الأمرية (مثل جافاسكريبت النقية مع DOM) تصف بالتفصيل كيف تنفذ الخطوات خطوة بخطوة: اختر الزر، أنشئ عنصر، غير النص. أما البرمجة التصريحية (في React) تصف فقط شكل الواجهة النهائي بناءً على البيانات (State)، وReact تتكفل بالوصول لهذا الشكل بأسرع طريقة.',
    },
    {
      question: 'ليه المكون بيرندر مرتين في بيئة التطوير (Development)؟',
      answer: 'بسبب <React.StrictMode>؛ ففي وضع التطوير فقط، React تعيد تشغيل المكونات عمداً مرتين للتأكد من أنها دوال نقية (Pure Functions) وخالية من الآثار الجانبية العشوائية التي تسبب أخطاء في الذاكرة.',
    },
  ],
  relatedSlugs: [
    'react-docs-02-jsx-and-props-deep-dive',
    'react-19-architecture-server-components-advanced-hooks',
    'modern-javascript-comprehensive-guide-es6-async',
  ],
  seo: {
    title: 'توثيق React.js الفصل 1: فلسفة المكونات والـ Virtual DOM ومحرك Fiber',
    description: 'تعلم أساسيات React.js والفرق بين البرمجة التصريحية والأمرية، وكيف تعمل خوارزمية Virtual DOM و React Fiber، وإعداد مشروع بـ Vite.',
    keywords: ['React', 'Virtual DOM', 'React Fiber', 'Declarative', 'Vite', 'Components'],
  },
  content: `أهلاً بيك في **الفصل الأول من توثيق React.js الرسمي المعتمد في خمسة برمجة بالبلدي**. ⚛️

React مش مجرد "مكتبة شائعة"، React هي نقلة فكرية وفلسفية غيرت طريقة تفكير المطورين في بناء واجهات المستخدم للأبد.
في هذا الفصل، هنبدأ من الجذور: ليه فيسبوك ابتكرت React في 2013؟ إيه هو الـ **Virtual DOM** الحقيقي؟ وكيف تدير خوارزمية **React Fiber** العمليات الحسابية بدون تعطيل تجربة المستخدم؟

---

## أولاً: لماذا ابتكرت فيسبوك React؟ الفرق بين البرمجة الأمرية والتصريحية

تخيل تطبيق شات زي فيسبوك مسنجر: رسالة جديدة بتوصل، عداد الإشعارات بيزيد 1، اسم الصديق بيتغير لـ "نشط الآن"، وصوت إشعار بيرن.
في جافاسكريبت القديمة (البرمجة الأمرية - **Imperative Programming**)، كنت بتكتب كود زي ده:

\`\`\`javascript
// ❌ البرمجة الأمرية: إرهاق ذهني وتعقيد مروع عند زيادة التفاعل
const counter = document.getElementById("unreadCounter");
let count = parseInt(counter.innerText);
counter.innerText = count + 1;
if (count + 1 > 0) {
  counter.classList.add("visible");
}
\`\`\`
لو الصفحة فيها 50 عنصر بيتفاعلوا مع بعض، تتبع مين بيغير إيه في الـ DOM بيتحول لكابوس من الأخطاء (Bugs) وتسريب الذاكرة!

### الحل العبقري: البرمجة التصريحية (**Declarative UI**):
في React، أنت لا تعدل الـ DOM يدوياً إطلاقاً!
أنت بتقول لـ React:
> **"الواجهة هي دالة في الحالة: UI = f(State)"**
أنت فقط بتحدد شكل الشاشة لما يكون عدد الرسائل \`unreadCount\`:
\`\`\`jsx
// ✅ البرمجة التصريحية في React: نظيفة وواضحة
function NotificationBadge({ count }) {
  if (count === 0) return null;
  return <span className="badge">{count}</span>;
}
\`\`\`
كل ما يتغير الـ \`count\`، React بذكائها الخارق هي اللي تروح تعدل الـ DOM في المكان المطلوب بالضبط!

---

## ثانياً: فلسفة شجرة المكونات (Component-Driven Architecture)

في React، الصفحة بالكامل مقسمة إلى قطع صغيرة مستقلة وقابلة لإعادة الاستخدام اسمها **المكونات (Components)**:

\`\`\`
App
├── Navbar
│   ├── Logo
│   └── UserMenu
├── Feed
│   ├── PostCard
│   │   ├── PostHeader
│   │   ├── PostImage
│   │   └── LikeButton
└── Sidebar
\`\`\`
- كل مكون مسؤول عن منطقته الخاصة ومستقل بحالته وتنسيقه.
- تستطيع استخدام كارت \`<PostCard />\` مليون مرة بتمرير بيانات مختلفة دون تكرار سطر كود واحد!

---

## ثالثاً: كيف يعمل الـ Virtual DOM وخوارزمية React Fiber في الكواليس؟

الـ DOM الحقيقي في المتصفح بطيء جداً، لأن تعديل أي عنصر فيه يجبر المتصفح على إعادة حسابات الـ Layout والـ Paint (Reflow).
لذلك، React أنشأت نسخة وهمية فائقة السرعة وخفيفة جداً في الذاكرة اسمها **Virtual DOM (VDOM)**:

### آلية العمل خطوة بخطوة:
1. لما البيانات (State) تتغير، React بتنشئ شجرة Virtual DOM جديدة بالكامل في الذاكرة (عبارة عن كائنات جافاسكريبت عادية خفيفة الوزن).
2. **المقارنة (Diffing Algorithm):** خوارزمية **Reconciliation** بتقارن الشجرة الجديدة بالشجرة القديمة لاكتشاف الفروق بدقة بكسل واحدة.
3. **محرك React Fiber:** يقوم بتجزئة العمليات الحسابية الطويلة إلى مهام صغيرة قابلة للتوقف والاستئناف، ويعطي أولوية قصوى لمدخلات المستخدم السريعة (مثل الكتابة في حقل البحث والنقر).
4. **التطبيق على الشاشة (Commit):** يطبق التعديلات الصغيرة فقط على الـ DOM الحقيقي دفعة واحدة (Batch update).

---

## رابعاً: مرحلتا المعالجة: مرحلة الـ Render ومرحلة الـ Commit

كل شاشة بتمر بمرحلتين:
1. **مرحلة الـ Render:** استدعاء دوال المكونات، حساب الـ Virtual DOM واكتشاف التغييرات (خالصة وبدون أي لمس للمتصفح).
2. **مرحلة الـ Commit:** التعديل الفعلي في شجرة الـ DOM الحقيقية في المتصفح.

---

## خامساً: إعداد أول مشروع React احترافي باستخدام Vite وسر StrictMode

في العصر الحديث، نبتعد تماماً عن أداة Create-React-App القديمة الميتة، ونستخدم **Vite** لسرعته الفائقة بفضل تقنية Hot Module Replacement:

\`\`\`bash
# إنشاء مشروع React حديث بـ Vite
npm create vite@latest my-react-app -- --template react-ts

cd my-react-app
npm install
npm run dev
\`\`\`

### سر \`<React.StrictMode>\`:
في ملف \`main.tsx\` ستجد المكون محاطاً بـ \`<StrictMode>\`:
\`\`\`tsx
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
\`\`\`
الوضع ده هو حارسك الأمين في مرحلة التطوير: بينبهك لو استخدمت APIs قديمة، وبيعيد تشغيل المكون مرتين للتأكد من إنه خالي من الـ Side Effects غير المقصودة.

في الفصل القادم، هنتعمق في **أسرار JSX الكاملة، وكيف يتحول في الكواليس، وتمرير الـ Props وتركيب المكونات (Composition)**! 🚀`,
};

export const articleReactDoc02: StaticArticle = {
  id: 'static-react-doc-02',
  slug: 'react-docs-02-jsx-and-props-deep-dive',
  title: 'توثيق React.js بالبلدي (الفصل 2): شرح JSX بالكامل وقواعده والـ Props وإعادة الاستخدام',
  excerpt: 'إزاي JSX بيتحول لكود JavaScript، قواعد كتابة JSX بدون أخطاء، تمرير الـ Props و children، والفرق بين الوراثة والـ Component Composition.',
  description: 'الدليل التفصيلي للغة JSX، وكيف يحولها المترجم إلى React.createElement، وقواعد كتابة JSX، واحتراف تمرير الـ Props و children، وفلسفة Composition over Inheritance.',
  category: 'React',
  tags: ['React', 'JSX', 'Props', 'Component Composition', 'Front-End'],
  keywords: [
    'شرح jsx في react',
    'props في react بالتفصيل',
    'خاصية children في react',
    'قواعد كتابة jsx',
    'react composition over inheritance',
    'react fragments <>',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-22T11:00:00.000Z',
  updatedAt: '2026-11-22T11:00:00.000Z',
  readTimeMinutes: 25,
  coverImage: '/images/articles/03-react-19-architecture.jpg',
  coverAlt: 'توثيق React.js بالبلدي الفصل 2 الـ JSX والـ Props',
  isFeatured: true,
  tableOfContents: [
    { id: 'what-is-jsx-compilation', title: 'أولاً: ما هو الـ JSX في الحقيقة؟ وكيف يترجمه Babel و SWC؟', level: 2 },
    { id: 'strict-jsx-rules', title: 'ثانياً: قواعد كتابة JSX الصارمة التي لا تقبل المساومة', level: 2 },
    { id: 'fragments-secret', title: 'ثالثاً: سر الأقواس الفارغة: الـ React Fragments (<>)', level: 2 },
    { id: 'props-data-pipeline', title: 'رابعاً: خط أنابيب البيانات: الـ Props وأحادية اتجاه التدفق (One-Way Data Flow)', level: 2 },
    { id: 'children-prop-power', title: 'خامساً: القوة الخارقة لخاصية children و Component Composition', level: 2 },
    { id: 'composition-vs-inheritance', title: 'سادساً: التركيب في مواجهة الوراثة: لماذا لا نستخدم الوراثة أبداً في React؟', level: 2 },
  ],
  faq: [
    {
      question: 'ليه لازم نرجع عنصر أب واحد فقط من أي مكون في JSX؟',
      answer: 'لأن كود JSX يتحول في الكواليس لاستدعاء دالة عادية (React.createElement). والدالة في جافاسكريبت لا يمكن أن ترجع قيمتين أو كائنين في نفس الوقت، بل يجب أن ترجع كائناً واحداً يحتوي على باقي العناصر.',
    },
    {
      question: 'هل يمكن تعديل قيمة الـ Props داخل المكون الابن؟',
      answer: 'ممنوع تماماً! الـ Props في React مقدسة ومغلقة للقراءة فقط (Read-Only / Pure). لو أردت تغيير قيمة يجب أن تنشئ حالة (State) داخل المكون.',
    },
  ],
  relatedSlugs: [
    'react-docs-01-intro-components-virtual-dom',
    'react-docs-03-state-usestate-rerendering',
    'react-19-architecture-server-components-advanced-hooks',
  ],
  seo: {
    title: 'توثيق React.js الفصل 2: شرح JSX بالكامل والـ Props والـ Composition',
    description: 'افهم كيف يعمل JSX في الكواليس، وقواعد كتابته، وتمرير الـ Props وخاصية children، وفلسفة التركيب Component Composition.',
    keywords: ['JSX', 'Props', 'children', 'Composition', 'Fragments', 'React', 'React.createElement'],
  },
  content: `أهلاً بيك في **الفصل الثاني من توثيق React.js المعتمد في خمسة برمجة بالبلدي**. 📦

لما تبص على كود React لأول مرة، هتتفاجأ: "إيه ده؟! هو إحنا بنكتب كود HTML جوه ملف جافاسكريبت؟!".
الحقيقة هي **لا**! الكود ده مش HTML، ده لغة تعبيرية اسمها **JSX** (JavaScript XML). في هذا الفصل، هنفك شفرة JSX ونفهم إزاي نمرر البيانات بين المكونات عبر الـ **Props** ونبني مكونات مرنة جداً بخاصية \`children\`.

---

## أولاً: ما هو الـ JSX في الحقيقة؟ وكيف يترجمه Babel و SWC؟

الـ JSX هو مجرد **Syntactic Sugar** (تسهيل كتابي) لاستدعاء دوال جافاسكريبت.
المتصفح مبيفهمش JSX إطلاقاً. مترجم الكود (Vite, Babel, أو SWC) بيمسك كود الـ JSX ويحوله في ثوانٍ لاستدعاء دالة:

\`\`\`jsx
// الكود اللي أنت بتكتبه بـ JSX
const element = <h1 className="title">خمسة برمجة</h1>;

// الكود الحقيقي اللي بيترجم له وينفذه المتصفح
const element = React.createElement(
  'h1',
  { className: 'title' },
  'خمسة برمجة'
);
\`\`\`
ودالة \`React.createElement\` دي بترجع كائن جافاسكريبت عادي (Object) يصف الشاشة، وهو ده نواة الـ Virtual DOM!

---

## ثانياً: قواعد كتابة JSX الصارمة التي لا تقبل المساومة

لكي تكتب كود JSX سليم يتنبه لـ 3 قواعد أساسية:

### 1. إرجاع عنصر جذر واحد دائماً (Single Root Element):
ممنوع ترجع عنصرين جنب بعض بدون حاوية تحضنهم:
\`\`\`jsx
// ❌ خطأ يكسر الكود
return (
  <h1>عنوان</h1>
  <p>فقرة</p>
);

// ✅ صحيح: محاط بحاوية واحدة
return (
  <div>
    <h1>عنوان</h1>
    <p>فقرة</p>
  </div>
);
\`\`\`

### 2. إغلاق جميع الوسوم ذاتياً (Self-Closing Tags):
عكس HTML القديمة اللي كانت تسمح بإهمال إغلاق \`<img>\`، في JSX كل وسم لازم ينتهي بـ \`/>\`:
\`\`\`jsx
<img src="/logo.png" alt="اللوجو" />
<input type="text" />
<br />
\`\`\`

### 3. استخدام أسماء الخصائص بنظام CamelCase:
لأن JSX بتتحول لكود جافاسكريبت، والكلمات المحجوزة في لغة جافاسكريبت لا يمكن استخدامها:
- بدلاً من \`class\` نكتب **\`className\`** (لأن class كلمة محجوزة للكلاسات).
- بدلاً من \`for\` في الـ label نكتب **\`htmlFor\`**.
- خصائص الأحداث بحروف جملية: \`onClick\`, \`onChange\`, \`onSubmit\`.

---

## ثالثاً: سر الأقواس الفارغة: الـ React Fragments (<>)

لو كل ما تفتح مكون تضيف \`<div>\` زيادة عشان تجمع العناصر، صفحتك هتتحول لكتلة من الـ Divs الزائدة (Div Soup) التي تكسر شبكات CSS Flexbox و Grid وتثقل شجرة الـ DOM!

### الحل: الـ Fragments:
\`\`\`jsx
return (
  <>
    <h1>عنوان الدرس</h1>
    <p>شرح محتوى الدرس...</p>
  </>
);
\`\`\`
الأقواس الفارغة \`<> ... </>\` بتجمع العناصر برمجياً في الذاكرة، والمتصفح بيتجاهلها تماماً ومبيرسمش أي div في الصفحة الحقيقية!

---

## رابعاً: خط أنابيب البيانات: الـ Props وأحادية اتجاه التدفق (One-Way Data Flow)

الـ **Props** (اختصار لـ Properties) هي وسيلة تمرير البيانات من المكون الأب إلى المكون الابن، مثل تمرير المعاملات (Arguments) إلى أي دالة رياضية:

\`\`\`tsx
interface UserCardProps {
  name: string;
  role: string;
  isOnline?: boolean;
}

function UserCard({ name, role, isOnline = false }: UserCardProps) {
  return (
    <div className="user-card">
      <h3>{name}</h3>
      <p className="role">{role}</p>
      {isOnline && <span className="online-badge">نشط الآن</span>}
    </div>
  );
}

// الاستخدام في المكون الأب:
<UserCard name="ربيع الزيات" role="Senior Software Engineer" isOnline={true} />
\`\`\`

> **قاعدة التدفق أحادي الاتجاه (One-Way Data Flow):**
> البيانات تتدفق في React دائماً من **الأعلى إلى الأسفل (الأب -> الابن)** فقط. هذا يضمن وضوح مسار أي تعديل وسهولة تتبع أصل البيانات في التطبيقات الضخمة.

---

## خامساً: القوة الخارقة لخاصية children و Component Composition

ماذا لو أردت إنشاء مكون صندوق منبثق (Modal) أو كارت يحتوي بداخله على أي عناصر عشوائية (نصوص، صور، أزرار) يحددها المكون الأب؟
هنا يأتي دور خاصية **\`children\`** السحرية:

\`\`\`tsx
interface CardProps {
  title: string;
  children: React.ReactNode;
}

function Card({ title, children }: CardProps) {
  return (
    <div className="card-container">
      <h2 className="card-title">{title}</h2>
      <div className="card-body">
        {children} {/* هنا ينزل أي محتوى يضعه الأب بالداخل */}
      </div>
    </div>
  );
}

// الاستخدام:
<Card title="مقدمة سريعة">
  <p>هذا نص مخصص يمر داخل الكارت بكل حرية!</p>
  <button className="btn">اضغط هنا</button>
</Card>
\`\`\`

---

## سادساً: التركيب في مواجهة الوراثة: لماذا لا نستخدم الوراثة أبداً في React؟

في البرمجة الكائنية التقليدية (OOP)، كنا نستخدم الوراثة (Inheritance) مثل:
\`class SpecialDialog extends BaseDialog\`
فريق React الرسمي أعلنها صراحة: **"لا نستخدم الوراثة في React أبداً"**.
السبب هو مبدأ **Component Composition (التركيب)**: المكونات في React يتم تجميعها وتركيبها معاً مثل قطع المكعبات (Lego) عبر تمرير المكونات كـ \`children\` أو \`props\`، وهذا يعطي مرونة غير محدودة بدون تعقيدات الوراثة المتعددة وسلاسل الـ Prototypes.

في الفصل القادم، سندخل في قلب React التفاعلي: **إدارة الحالة (State) و useState ولقطات البيانات وحل ألغاز الـ Re-rendering**! 🚀`,
};
