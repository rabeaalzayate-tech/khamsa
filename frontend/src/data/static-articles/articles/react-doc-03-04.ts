import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleReactDoc03: StaticArticle = {
  id: 'static-react-doc-03',
  slug: 'react-docs-03-state-usestate-rerendering',
  title: 'توثيق React.js بالبلدي (الفصل 3): إدارة الحالة (State) و useState والـ Immutability وفهم الـ Re-rendering',
  excerpt: 'إيه الفرق الجوهري بين المتغير العادي والـ State، إزاي React بتعمل Snapshot للبيانات، ليه بنعمل State Batching، وإزاي تحدث المصفوفات والكائنات بدون Mutation.',
  description: 'الدليل المعماري لفهم خطاف useState في React، ونموذج لقطة الحالة (State as a Snapshot)، وتحديثات الدُفعة (Batching)، وقواعد عدم التعديل المباشر (Immutability).',
  category: 'React',
  tags: ['React', 'useState', 'State Management', 'Immutability', 'Re-rendering'],
  keywords: [
    'شرح useState في react',
    'إدارة الحالة state في react',
    'مفهوم re-rendering في react',
    'state snapshot react',
    'تعديل المصفوفات والكائنات في react immutability',
    'state batching react 18 19',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-22T12:00:00.000Z',
  updatedAt: '2026-11-22T12:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/03-react-19-architecture.jpg',
  coverAlt: 'توثيق React.js بالبلدي الفصل 3 إدارة الحالة useState',
  isFeatured: true,
  tableOfContents: [
    { id: 'regular-variable-vs-state', title: 'أولاً: لماذا لا يعمل المتغير العادي (let) ونحتاج إلى useState؟', level: 2 },
    { id: 'state-as-a-snapshot', title: 'ثانياً: المفهوم الذهبي: الحالة كـ "لقطة فوتوغرافية" (State as a Snapshot)', level: 2 },
    { id: 'batching-automatic-updates', title: 'ثالثاً: تجميع التحديثات التلقائي (Automatic Batching) في React', level: 2 },
    { id: 'updater-functions-prev', title: 'رابعاً: دوال التحديث (Updater Functions): متى نستخدم setCount(prev => prev + 1)؟', level: 2 },
    { id: 'immutability-objects-arrays', title: 'خامساً: مبدأ الـ Immutability الصارم: تعديل الكائنات والمصفوفات بدون تدمير الذاكرة', level: 2 },
    { id: 'lifting-state-up-pattern', title: 'سادساً: نمط رفع الحالة للأعلى (Lifting State Up) لمشاركة البيانات بين الأخوة', level: 2 },
  ],
  faq: [
    {
      question: 'ليه لما بعمل setCount(count + 1) وبعدها console.log(count) في نفس السطر بلاقي القيمة القديمة؟',
      answer: 'لأن الحالة في React تعمل كـ Snapshot (لقطة ثابتة) لكل عملية رندر. استدعاء setCount لا يغير المتغير الحالي في نفس اللحظة، بل يطلب من React جدولة رندر جديد للمكون في المستقبل بالقيمة الجديدة.',
    },
    {
      question: 'ليه ممنوع أعمل array.push() أو object.key = value في React State؟',
      answer: 'لأن React تقارن مراجع الذاكرة (Object References) لمعرفة هل البيانات تغيرت أم لا. التعديل المباشر (Mutation) يغير المحتوى الداخلي بنفس عنوان الذاكرة، فـ React تظن أن لا شيء تغير وتفشل في إعادة رندر الشاشة.',
    },
  ],
  relatedSlugs: [
    'react-docs-02-jsx-and-props-deep-dive',
    'react-docs-04-events-lists-conditional-rendering',
    'react-19-architecture-server-components-advanced-hooks',
  ],
  seo: {
    title: 'توثيق React.js الفصل 3: إدارة الحالة useState والـ Immutability والـ Re-render',
    description: 'افهم خطاف useState بدقة، ولماذا تعتبر الحالة لقطة ثابتة، ودوال التحديث، وكيف تعدل الكائنات والمصفوفات باحتراف بدون Mutation.',
    keywords: ['useState', 'State', 'Immutability', 'Re-rendering', 'State Snapshot', 'Batching', 'React'],
  },
  content: `أهلاً بيك في **الفصل الثالث من توثيق React.js المعتمد في خمسة برمجة بالبلدي**. 🔄

في هذا الفصل، هندخل في محرك التفاعل الأساسي لـ React: **الـ State (الحالة)**.
الـ State هي ذاكرة المكون: المكان اللي بيحفظ هل النافذة مفتوحة ولا مقفولة؟ المستخدم كتب إيه في حقل البحث؟ وإيه المنتجات اللي في سلة المشتريات؟ هنفهم إزاي نستخدم \`useState\` كالمحترفين، وليه مبدأ **Immutability** هو أهم قاعدة برمجية في React كلها.

---

## أولاً: لماذا لا يعمل المتغير العادي (let) ونحتاج إلى useState؟

لو جربت تكتب الكود ده:
\`\`\`jsx
function Counter() {
  let count = 0;

  function handleClick() {
    count = count + 1;
    console.log(count); // الرقم بيزيد في الكونسول!
  }

  return <button onClick={handleClick}>{count}</button>; // الشاشة بتفضل 0 ومبتتغيرش!
}
\`\`\`
ليه الرقم بيتغير في الكونسول والشاشة مش راضية تتحدث؟!
لسببين معماريين:
1. **المتغيرات العادية لا تحفز إعادة الرندر:** المتصفح وReact ميعرفوش إنك غيرت متغير محلي في دالة!
2. **إعادة تشغيل الدالة تمسح الذاكرة:** حتى لو المكون اتعاد تشغيله، الدالة بتبدأ من أول سطر وتصفر المتغير \`let count = 0\` من جديد!

### الحل: خطاف \`useState\`:
\`\`\`jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      عدد الضغطات: {count}
    </button>
  );
}
\`\`\`
خطاف \`useState\` بيعمل حاجتين سحريتين:
1. **بيحفظ القيمة في الذاكرة الخارجية لـ React** عبر كل عمليات الرندر المتتالية.
2. **بيحفز React (Triggers a Re-render)** لإعادة تشغيل المكون ورسم القيمة الجديدة على الشاشة فوراً!

---

## ثانياً: المفهوم الذهبي: الحالة كـ "لقطة فوتوغرافية" (State as a Snapshot)

واحدة من أكبر الصدمات للمبتدئين في React:
\`\`\`jsx
function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
\`\`\`
لو كان \`count = 0\`، وضغطت على الزرار: هل القيمة تصبح 3؟
**الإجابة: لا! القيمة ستصبح 1 فقط!**

### ليه؟!
لأن قيمة \`count\` داخل تنفيذ الدالة الحالي هي عبارة عن **Snapshot ثابتة (لقطة فوتوغرافية جامدة)** التقطتها React لحظة بدء الرندر!
في اللقطة الحالية: \`count\` قيمتها \`0\`.
أنت استدعيت:
- \`setCount(0 + 1)\`
- \`setCount(0 + 1)\`
- \`setCount(0 + 1)\`
أنت طلبت من React 3 مرات متتالية أن تجعل القيمة في الرندر القادم تساوي 1!

---

## ثالثاً: تجميع التحديثات التلقائي (Automatic Batching) في React

تخيل لو عندك دالة بتغير 5 حالات مختلفة: هل يعقل أن React تعيد رندر الشاشة 5 مرات متتالية وتهدر موارد الجهاز؟!
بالتأكيد لا! React تطبق خوارزمية **Automatic Batching**:
المتصفح يجمع كل تعديلات الـ State داخل معالج الحدث الواحد، وينفذها جميعاً في **عملية رندر واحدة مجمعة** في النهاية لتوفير الأداء.

---

## رابعاً: دوال التحديث (Updater Functions): متى نستخدم setCount(prev => prev + 1)؟

لو أردت تحديث الحالة بناءً على أحدث قيمة حقيقية في قائمة الانتظار بدون الاعتماد على لقطة الرندر الحالي:
نمرر **دالة تحديث (Updater Function)** تأخذ القيمة السابقة:

\`\`\`jsx
function handleClick() {
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
}
\`\`\`
هنا الناتج سيكون **3 بالتأكيد!**؛ لأن كل دالة تستلم القيمة المحدثة في طابور المعالجة وتزيد عليها 1.

---

## خامساً: مبدأ الـ Immutability الصارم: تعديل الكائنات والمصفوفات بدون تدمير الذاكرة

في جافاسكريبت، الكائنات (Objects) والمصفوفات (Arrays) بتمرر بالمرجع (By Reference).

### 1. تعديل الكائنات بالأمان التام (Spread Operator):
\`\`\`jsx
const [user, setUser] = useState({ name: "أحمد", age: 25, city: "القاهرة" });

// ❌ خطأ فادح: تعديل مباشر في نفس عنوان الذاكرة (Mutation)
user.age = 26;
setUser(user); // React لن تعيد رندر الشاشة لأن عنوان الذاكرة لم يتغير!

// ✅ الطريقة الهندسية القياسية: نسخ الكائن وتعديل الخاصية
setUser({
  ...user, // انسخ كل الخصائص القديمة
  age: 26  // عدل الخاصية المطلوبة فقط
});
\`\`\`

### 2. تعديل المصفوفات (إضافة، حذف، تعديل):
\`\`\`jsx
const [todos, setTodos] = useState(["مهمة 1", "مهمة 2"]);

// ✅ الإضافة: عبر الـ Spread
setTodos([...todos, "مهمة 3"]);

// ✅ الحذف: عبر filter
setTodos(todos.filter(item => item !== "مهمة 1"));

// ✅ التعديل: عبر map
setTodos(todos.map(item => item === "مهمة 2" ? "مهمة معدلة" : item));
\`\`\`

---

## سادساً: نمط رفع الحالة للأعلى (Lifting State Up) لمشاركة البيانات بين الأخوة

ماذا لو كان لديك مكونين أخوين (مثل شريط بحث وقائمة نتائج) ويحتاجان مشاركة نفس الحالة؟
الحل هو **رفع الحالة للمكون الأب المشترك (Lifting State Up)**:
الأب يحمل الـ State ويمرر القيمة كـ prop للمكون الأول، ويمرر دالة التحديث كـ prop للمكون الثاني!

في الفصل القادم، هنتعلم أسرار **أحداث React الاصطناعية (Synthetic Events)، ورسم القوائم بـ Keys، والعرض الشرطي النظيف**! 🚀`,
};

export const articleReactDoc04: StaticArticle = {
  id: 'static-react-doc-04',
  slug: 'react-docs-04-events-lists-conditional-rendering',
  title: 'توثيق React.js بالبلدي (الفصل 4): الأحداث (Events)، القوائم (Lists & Keys)، والعرض الشرطي',
  excerpt: 'التعامل مع Synthetic Events ومنع الأخطاء الشائعة في الـ Event Handlers، رسم القوائم بـ map()، سر اختيار الـ key الصح، وأنماط Conditional Rendering النظيفة.',
  description: 'دليل شامل للأحداث في React ونظام الأحداث الاصطناعية SyntheticEvent، ورسم القوائم الديناميكية بـ map() ولماذا يعتبر index كأسوأ key، وأنماط العرض الشرطي النظيفة.',
  category: 'React',
  tags: ['React', 'Events', 'SyntheticEvent', 'Lists and Keys', 'Conditional Rendering'],
  keywords: [
    'الأحداث في react events onClick',
    'ما هو SyntheticEvent في react',
    'رسم القوائم map في react',
    'سر خاصية key في react lists',
    'لماذا لا نستخدم index كـ key',
    'العرض الشرطي conditional rendering react',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-22T13:00:00.000Z',
  updatedAt: '2026-11-22T13:00:00.000Z',
  readTimeMinutes: 25,
  coverImage: '/images/articles/03-react-19-architecture.jpg',
  coverAlt: 'توثيق React.js بالبلدي الفصل 4 الأحداث والقوائم',
  isFeatured: true,
  tableOfContents: [
    { id: 'syntheticevents-cross-browser', title: 'أولاً: نظام الأحداث الاصطناعية (SyntheticEvent): توحيد المتصفحات وتفويض الأحداث', level: 2 },
    { id: 'event-handlers-common-traps', title: 'ثانياً: الفخاخ الشائعة في كتابة الـ Event Handlers (تجنب الاستدعاء الفوري)', level: 2 },
    { id: 'lists-rendering-map-magic', title: 'ثالثاً: رسم القوائم الديناميكية بدالة map(): تحويل مصفوفات البيانات إلى واجهات', level: 2 },
    { id: 'the-mystery-of-keys', title: 'رابعاً: لغز الـ key الإلزامي: لماذا يعاقبك React لو استخدمت الـ index؟', level: 2 },
    { id: 'clean-conditional-rendering', title: 'خامساً: أنماط العرض الشرطي الأربعة: من Ternary Operator إلى حماية الـ &&', level: 2 },
  ],
  faq: [
    {
      question: 'ليه onClick={handleClick()} خطأ شائع قاتل؟',
      answer: 'لأن إضافة القوسين () تعني استدعاء الدالة فوراً أثناء رندر المكون وليس عند نقر المستخدم! الطريقة الصحيحة هي تمرير مرجع الدالة فقط onClick={handleClick} أو كتابة دالة سهمية onClick={() => handleClick(id)}.',
    },
    {
      question: 'ليه استخدام index كـ key في القوائم يسبب كوارث عند الحذف وإعادة الترتيب؟',
      answer: 'لأن الـ index يتغير موقعه إذا حذفت عنصراً أو أضفت عنصراً في البداية. فيظن محرك Reconciliation أن العنصر لم يتغير ويحتفظ بحالة المدخلات القديمة (Input state bugs). الـ key يجب أن يكون معرّفاً ثابتاً وفريداً لكل عنصر (مثل id).',
    },
  ],
  relatedSlugs: [
    'react-docs-03-state-usestate-rerendering',
    'react-docs-05-useeffect-lifecycle-data-fetching',
    'react-19-architecture-server-components-advanced-hooks',
  ],
  seo: {
    title: 'توثيق React.js الفصل 4: الأحداث وقوائم map والـ key والعرض الشرطي',
    description: 'تعلم التعامل مع الأحداث SyntheticEvent في React، ورسم القوائم بدقة وسر خاصية key الثابتة، وأنماط العرض الشرطي النظيفة.',
    keywords: ['SyntheticEvent', 'onClick', 'Lists and Keys', 'map', 'Conditional Rendering', 'React key index'],
  },
  content: `أهلاً بيك في **الفصل الرابع من توثيق React.js المعتمد في خمسة برمجة بالبلدي**. 📋

تطبيقات الويب الحقيقية مبنية على أمرين: **تفاعل المستخدم بالأحداث** (نقر، كتابة، تمرير)، و**عرض قوائم بيانات ديناميكية** (قوائم مقالات، منتجات، رسائل).
في هذا الفصل، هنفهم نظام الأحداث فائق التطور في React، ونتعلم إزاي نرسم القوائم بدقة خوارزمية عالية ونتفادى الكوارث الناتجة عن اختيار \`key\` خاطئ.

---

## أولاً: نظام الأحداث الاصطناعية (SyntheticEvent): توحيد المتصفحات وتفويض الأحداث

لما بتكتب \`onClick\` في React، أنت لا تتعامل مع كائن الحدث الخام لمتصفح الويب (Native DOM Event) مباشرة!
React تغلف الحدث في كائن موحد اسمه **\`SyntheticEvent\`**:
1. **التوافق التام (Cross-Browser Consistency):** الكود يعمل بنفس السلوك الدقيق على Safari و Chrome و Firefox والموبايل.
2. **تفويض الأحداث التلقائي (Event Delegation):** React لا تربط مستمع أحداث لكل زرار فردي على حدة، بل تربط مستمعاً واحداً في جذر الصفحة وتفوض الأحداث بكفاءة فائقة لتوفير الرام.

\`\`\`tsx
function SearchBox() {
  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    console.log("النص المكتوب:", e.target.value);
  }

  return <input type="text" onChange={handleInput} placeholder="ابحث في الدروس..." />;
}
\`\`\`

---

## ثانياً: الفخاخ الشائعة في كتابة الـ Event Handlers (تجنب الاستدعاء الفوري)

واحدة من أشهر أخطاء المبتدئين التي تسبب حلقة رندر لا نهائية (Infinite Render Loop):

\`\`\`jsx
// ❌ خطأ فادح: الدالة تُستدعى فوراً أثناء قراءة الكود!
<button onClick={deleteUser(user.id)}>حذف</button>

// ✅ الطريقة الصحيحة: نمرر دالة سهمية تستدعى فقط وقت النقر
<button onClick={() => deleteUser(user.id)}>حذف</button>

// ✅ لو الدالة لا تأخذ معاملات، نمرر اسمها فقط كمرجع
<button onClick={handleSave}>حفظ</button>
\`\`\`

---

## ثالثاً: رسم القوائم الديناميكية بدالة map(): تحويل مصفوفات البيانات إلى واجهات

في React، لا نستخدم حلقات \`for\` التقليدية لرسم القوائم، بل نستخدم الدالة النقية **\`map()\`** التي تحول مصفوفة بيانات إلى مصفوفة مكونات JSX:

\`\`\`jsx
const lessons = [
  { id: 'l1', title: 'تشريح HTML5', duration: '20 دقيقة' },
  { id: 'l2', title: 'محرك CSS3', duration: '25 دقيقة' },
  { id: 'l3', title: 'أساسيات جافاسكريبت', duration: '30 دقيقة' },
];

function LessonsList() {
  return (
    <ul className="lessons-list">
      {lessons.map(lesson => (
        <li key={lesson.id} className="lesson-item">
          <h4>{lesson.title}</h4>
          <span>{lesson.duration}</span>
        </li>
      ))}
    </ul>
  );
}
\`\`\`

---

## رابعاً: لغز الـ key الإلزامي: لماذا يعاقبك React لو استخدمت الـ index؟

لو نسيت تكتب \`key={lesson.id}\`، المتصفح هيطلع تحذير أحمر فوري في الكونسول:
\`Warning: Each child in a list should have a unique "key" prop.\`

### وظيفة الـ key لخوارزمية React:
الـ **key** هو الهوية الفريدة الثابتة (Identity) للعنصر في شجرة الـ Virtual DOM.
لو حذفت عنصراً من منتصف القائمة، أو أعدت ترتيب العناصر من الأحدث للأقدم:
- **لو عندك معرّف ثابت (\`item.id\`):** React تعرف أن هذا هو نفس العنصر بالضبط وتنقل مكانه في الشاشة بسلاسة.
- **لو استخدمت الـ index (\`key={index}\`):** الـ index يتغير موقعه! فيظن محرك React أن العنصر الأول تم تعديله والعنصر الأخير حُذف، مما يسبب خلطاً كارثياً في محتويات حقول الإدخال والـ Checkboxes وظهور بيانات غير صحيحة للمستخدم!

> **القاعدة الصارمة:** استخدم دائماً المعرّف الفريد القادم من قاعدة البيانات (\`id\`) كـ key، وتجنب استخدام \`index\` إلا في القوائم الثابتة تماماً التي لا تُفرز ولا تُحذف.

---

## خامساً: أنماط العرض الشرطي الأربعة: من Ternary Operator إلى حماية الـ &&

### 1. الإرجاع المشروط المبكر (Early Return):
\`\`\`jsx
if (isLoading) return <LoadingSpinner />;
if (hasError) return <ErrorMessage />;
return <DashboardData />;
\`\`\`

### 2. العامل الثلاثي (Ternary Operator \`condition ? a : b\`):
\`\`\`jsx
<span className={isOnline ? "badge-green" : "badge-gray"}>
  {isOnline ? "متصل الآن" : "غير متاح"}
</span>
\`\`\`

### 3. المشغل المنطقي \`&&\` وفخ الصفر الشهير:
\`\`\`jsx
// ❌ فخ خطير: لو messagesCount = 0، الشاشة ستطبع الرقم 0 للمستخدم!
{messagesCount && <Badge count={messagesCount} />}

// ✅ الطريقة الآمنة هندسياً: تحويل الشرط إلى Boolean حقيقي
{messagesCount > 0 && <Badge count={messagesCount} />}
\`\`\`

في الفصل القادم، سندخل في أعمق وأهم خطاف في React: **شرح خطاف useEffect، ودورة حياة المكون، وجلب البيانات من الـ API بأمان**! 🚀`,
};
