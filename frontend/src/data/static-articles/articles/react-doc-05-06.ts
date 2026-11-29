import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleReactDoc05: StaticArticle = {
  id: 'static-react-doc-05',
  slug: 'react-docs-05-useeffect-lifecycle-data-fetching',
  title: 'توثيق React.js بالبلدي (الفصل 5): شرح useEffect ودورة حياة المكون وجلب البيانات بدون أخطاء',
  excerpt: 'إمتى تحتاج useEffect وإمتى تبقى غلطة معمارية، مصفوفة الاعتماديات، دالة التنظيف (Cleanup)، وحل مشاكل Race Conditions و AbortController عند جلب البيانات.',
  description: 'الدليل المعماري الشامل لخطاف useEffect في React، ومصفوفة الاعتماديات، ودوال التنظيف لمنع تسريب الذاكرة، وحل مشكلة Race Conditions و AbortController.',
  category: 'React',
  tags: ['React', 'useEffect', 'Side Effects', 'Data Fetching', 'AbortController', 'Front-End'],
  keywords: [
    'شرح useEffect بالتفصيل في react',
    'مصفوفة الاعتماديات dependency array',
    'دالة التنظيف cleanup function useEffect',
    'جلب البيانات fetch api في react',
    'حل مشكلة race conditions react',
    'استخدام AbortController مع useEffect',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-22T14:00:00.000Z',
  updatedAt: '2026-11-22T14:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/03-react-19-architecture.jpg',
  coverAlt: 'توثيق React.js بالبلدي الفصل 5 خطاف useEffect وجلب البيانات',
  isFeatured: true,
  tableOfContents: [
    { id: 'what-are-side-effects', title: 'أولاً: ما هو الأثر الجانبي (Side Effect) ولماذا لا ننفذه داخل جسم الدالة مباشرة؟', level: 2 },
    { id: 'three-flavors-of-dependencies', title: 'ثانياً: الحالات الثلاث لمصفوفة الاعتماديات (Dependencies Array)', level: 2 },
    { id: 'cleanup-function-vital', title: 'ثالثاً: دالة التنظيف (Cleanup Function): صمام الأمان لمنع تسريب الذاكرة (Memory Leaks)', level: 2 },
    { id: 'data-fetching-race-conditions', title: 'رابعاً: جلب البيانات من الـ API ومعضلة سباق البيانات (Race Conditions)', level: 2 },
    { id: 'abortcontroller-clean-pattern', title: 'خامساً: النمط القياسي لإلغاء الطلبات القديمة باستخدام AbortController', level: 2 },
    { id: 'you-might-not-need-an-effect', title: 'سادساً: المقال الرسمي الشهير: متى يكون استخدام useEffect خطأً معمارياً؟', level: 2 },
  ],
  faq: [
    {
      question: 'ليه useEffect بتشتغل بعد اكتمال الرندر مش أثنائه؟',
      answer: 'لأن رندر المكون في React يجب أن يكون دالة نقية (Pure Function) سريعة ترجع JSX فقط دون إيقاف المتصفح. العمليات الثقيلة (مثل الاتصال بالشبكة أو ضبط المؤقتات) تؤجل لما بعد ظهور الصفحة للمستخدم.',
    },
    {
      question: 'إيه هي مشكلة Race Condition في جلب البيانات وكيف يحلها AbortController؟',
      answer: 'لو المستخدم بحث عن كلمة "أحمد" ثم مسح بسرعة وبحث عن "محمد": طلب "أحمد" قد يتأخر في السيرفر ويرد بعد طلب "محمد"، فتعرض الشاشة نتائج "أحمد" القديمة عن طريق الخطأ! AbortController يلغي الطلب القديم فوراً لحظة كتابة بحث جديد.',
    },
  ],
  relatedSlugs: [
    'react-docs-04-events-lists-conditional-rendering',
    'react-docs-06-advanced-hooks-ref-reducer-memo',
    'react-19-architecture-server-components-advanced-hooks',
  ],
  seo: {
    title: 'توثيق React.js الفصل 5: شرح useEffect والـ Cleanup و AbortController',
    description: 'تعلم استخدام خطاف useEffect باحتراف، ومصفوفة الاعتماديات، ودالة التنظيف لمنع تسريبات الذاكرة، وجلب البيانات بأمان بـ AbortController.',
    keywords: ['useEffect', 'Dependencies', 'Cleanup', 'AbortController', 'Data Fetching', 'Race Conditions', 'React'],
  },
  content: `أهلاً بيك في **الفصل الخامس من توثيق React.js المعتمد في خمسة برمجة بالبلدي**. ⚡

خطاف **\`useEffect\`** هو أكثر خطاف يُساء استخدامه ويسبب أخطاء في تاريخ مجتمع React بالكامل!
المبتدئون يضعون فيه كل شيء عشوائياً، مما يتسبب في حلقات رندر لا نهائية وبطء مريع. في هذا الفصل، هنبني النموذج العقلي الصحيح لـ \`useEffect\`، ونفهم مصفوفة الاعتماديات ودالة التنظيف، ونكتب كود جلب بيانات قياسي ومؤمن ضد الـ Race Conditions بـ **\`AbortController\`**.

---

## أولاً: ما هو الأثر الجانبي (Side Effect) ولماذا لا ننفذه داخل جسم الدالة مباشرة؟

دالة المكون في React يجب أن تكون **دالة نقية (Pure Function)**:
- تأخذ الـ Props والـ State وترجع كود JSX.
- لا يجوز أن تغير أي شيء خارج نطاقها أثناء الرندر (مثل: الاتصال بسيرفر خارجي، تعديل عنوان التاب \`document.title\`، أو بدء مؤقت زمني \`setInterval\`).

لو وضعت استدعاء \`fetch()\` في جسم الدالة مباشرة: مع كل رندر للمكون، سيتم إرسال طلب جديد، والطلب سيغير الـ State، وتغيير الـ State سيعيد الرندر، ليدخل تطبيقك في **حلقة لا نهائية تدمر السيرفر والمتصفح!**

لذا، خطاف **\`useEffect\`** يقول لـ React:
> "دعي المكون يرسم الواجهة على الشاشة أولاً بسرعة، ثم نفذي هذا الكود في الخلفية بعد اكتمال الرندر."

---

## ثانياً: الحالات الثلاث لمصفوفة الاعتماديات (Dependencies Array)

المعامل الثاني لـ \`useEffect\` هو مصفوفة الاعتماديات:

### 1. بدون مصفوفة إطلاقاً (\`no array\`):
\`\`\`jsx
useEffect(() => {
  console.log("يعمل بعد كل رندر للمكون بلا استثناء!");
});
\`\`\`
- نادر الاستخدام جداً؛ لأنه ينفذ مع كل تغيير في أي State أو Prop.

### 2. مصفوفة فارغة (\`[]\`):
\`\`\`jsx
useEffect(() => {
  console.log("يعمل مرة واحدة فقط عند ولادة المكون على الشاشة (Mounting)!");
}, []);
\`\`\`
- مثالي لعمليات التأسيس الأولية (مثل بدء اتصال Socket أو قراءة إعدادات أولية).

### 3. مصفوفة بداخلها متغيرات (\`[userId, status]\`):
\`\`\`jsx
useEffect(() => {
  console.log("يعمل في البداية، ثم يعيد العمل فقط إذا تغيرت قيمة userId أو status!");
}, [userId, status]);
\`\`\`
- هذا هو الاستخدام الأساسي لتزامن المكون مع تغير البيانات.

---

## ثالثاً: دالة التنظيف (Cleanup Function): صمام الأمان لمنع تسريب الذاكرة (Memory Leaks)

لو شغلت مؤقت \`setInterval\` أو ربطت مستمع أحداث بـ \`window.addEventListener\`:
عندما يغادر المستخدم الصفحة ويختفي المكون من الشاشة (Unmount)، المؤقت سيفضل شغال في خلفية الرام للأبد ويستنزف بطارية الهاتف!

### الحل: إرجاع دالة تنظيف (Cleanup Function):
\`\`\`jsx
useEffect(() => {
  function handleResize() {
    console.log("عرض الشاشة الحالي:", window.innerWidth);
  }

  // ربط المستمع
  window.addEventListener("resize", handleResize);

  // دالة التنظيف: تعمل تلقائياً قبل تنفيذ الـ effect التالي وعند اختفاء المكون
  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
\`\`\`

---

## رابعاً: جلب البيانات من الـ API ومعضلة سباق البيانات (Race Conditions)

تخيل تطبيق يعرض بروفايل المستخدم بناءً على معرّف \`userId\`.
المستخدم نقر بسرعة على المستخدم 1، ثم نقر فوراً على المستخدم 2:
- طلب المستخدم 1 أخذ 3 ثوانٍ في الشبكة.
- طلب المستخدم 2 أخذ 0.5 ثانية فقط وعُرض على الشاشة.
- بعد ثانيتين إضافيتين، وصل رد المستخدم 1 القديم وعُرض مكانه!
المستخدم يشاهد الآن بيانات المستخدم 1 الخطأ وهو مختار المستخدم 2! هذه الكارثة اسمها **Race Condition**.

---

## خامساً: النمط القياسي لإلغاء الطلبات القديمة باستخدام AbortController

المتصفح يوفر واجهة معيارية اسمها **\`AbortController\`** لإلغاء أي طلب شبكة جاري إذا لم نعد بحاجة إليه:

\`\`\`tsx
import { useState, useEffect } from 'react';

function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. إنشاء متحكم الإلغاء
    const controller = new AbortController();
    const { signal } = controller;

    setLoading(true);

    fetch(\`/api/users/\${userId}\`, { signal })
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        // تجاهل الخطأ لو كان بسبب الإلغاء المتعمد
        if (err.name !== 'AbortError') {
          console.error('حدث خطأ في الشبكة:', err);
          setLoading(false);
        }
      });

    // 2. دالة التنظيف: ألغِ طلب الشبكة فوراً لو تغير الـ userId قبل اكتمال الرد!
    return () => {
      controller.abort();
    };
  }, [userId]);

  if (loading) return <p>جاري تحميل البيانات بأمان...</p>;
  return <div>{user?.name}</div>;
}
\`\`\`

---

## سادساً: المقال الرسمي الشهير: متى يكون استخدام useEffect خطأً معمارياً؟

فريق React الرسمي نشر دليلاً بعنوان **"You Might Not Need an Effect"**، وحدد فيه أخطاء شائعة يجب تجنبها:

1. **لا تستخدم useEffect لحساب حالة مشتقة (Derived State):**
   \`\`\`jsx
   // ❌ خطأ: استخدام state و effect لحساب الاسم الكامل
   const [fullName, setFullName] = useState('');
   useEffect(() => { setFullName(firstName + ' ' + lastName); }, [firstName, lastName]);

   // ✅ صحيح: احسبها مباشرة أثناء الرندر بدون أي Effect!
   const fullName = firstName + ' ' + lastName;
   \`\`\`
2. **لا تستخدم useEffect للرد على حدث نقرة زرار:** الكود الذي يحدث استجابة لتفاعل المستخدم المباشر يوضع داخل دالة \`onClick\`، وليس داخل Effect عام.

في الفصل القادم، سنتعلم ترسانة **الـ Hooks المتقدمة: useRef و useReducer و useMemo و useCallback**! 🚀`,
};

export const articleReactDoc06: StaticArticle = {
  id: 'static-react-doc-06',
  slug: 'react-docs-06-advanced-hooks-ref-reducer-memo',
  title: 'توثيق React.js بالبلدي (الفصل 6): الـ Hooks المتقدمة: useRef و useReducer و useMemo و useCallback',
  excerpt: 'متى تستخدم useRef بدون Re-render، الوصول للـ DOM الحقيقي، إدارة الحالات المعقدة بـ useReducer، ومتى تستخدم useMemo و useCallback و React.memo بوعي.',
  description: 'الدليل الهندسي للخطافات المتقدمة في React: حفظ القيم والوصول للـ DOM بـ useRef، وإدارة الحالات المعقدة بنمط Reducer بـ useReducer، وتحسين الأداء بـ useMemo و useCallback.',
  category: 'React',
  tags: ['React', 'useRef', 'useReducer', 'useMemo', 'useCallback', 'Performance'],
  keywords: [
    'شرح useRef في react',
    'الوصول لعناصر الـ DOM في react',
    'شرح useReducer في react بالتفصيل',
    'useMemo vs useCallback الفرق',
    'تحسين اداء react ومنع re-renders',
    'React.memo شرح',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-22T15:00:00.000Z',
  updatedAt: '2026-11-22T15:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/03-react-19-architecture.jpg',
  coverAlt: 'توثيق React.js بالبلدي الفصل 6 الخطافات المتقدمة useRef و useMemo',
  isFeatured: true,
  tableOfContents: [
    { id: 'useref-dual-superpowers', title: 'أولاً: خطاف useRef وقوتاه الخارقتان: صندوق القيم الصامتة والوصول للـ DOM', level: 2 },
    { id: 'usereducer-complex-state', title: 'ثانياً: خطاف useReducer: عندما يصبح useState عاجزاً عن إدارة الحالات المعقدة', level: 2 },
    { id: 'usememo-heavy-computations', title: 'ثالثاً: خطاف useMemo: تجميد نتائج العمليات الحسابية الثقيلة في الذاكرة', level: 2 },
    { id: 'usecallback-stable-functions', title: 'رابعاً: خطاف useCallback: تثبيت مراجع الدوال وحماية المكونات الأبناء', level: 2 },
    { id: 'react-memo-pure-components', title: 'خامساً: الدرع الحامي React.memo: متى تستخدمه ومتى يكون هدراً للوقت؟', level: 2 },
    { id: 'react-19-compiler-future', title: 'سادساً: نظرة للمستقبل: كيف يلغي React 19 Compiler الحاجة لـ useMemo؟', level: 2 },
  ],
  faq: [
    {
      question: 'إيه الفرق الجوهري بين useState و useRef؟',
      answer: 'تعديل useState يحفز إعادة رندر المكون وتحديث الشاشة فوراً. بينما تعديل useRef.current يحدث في صمت تام دون إعادة رندر المكون، مما يجعله مثالياً لحفظ أرقام المؤقتات (Timer IDs) ومراجع الـ DOM.',
    },
    {
      question: 'إيه الفرق بين useMemo و useCallback؟',
      answer: 'useMemo يحفظ ويعيد (نتيجة العملية الحسابية المخزنة)، بينما useCallback يحفظ ويعيد (مرجع الدالة نفسها دون إعادة إنشائها) لمنع إعادة رندر المكونات الأبناء الحساسة.',
    },
  ],
  relatedSlugs: [
    'react-docs-05-useeffect-lifecycle-data-fetching',
    'react-docs-07-custom-hooks-context-api',
    'react-19-architecture-server-components-advanced-hooks',
  ],
  seo: {
    title: 'توثيق React.js الفصل 6: الخطافات المتقدمة useRef و useReducer و useMemo',
    description: 'احترف خطافات React المتقدمة: حفظ المراجع بـ useRef، وإدارة الحالة المركبة بـ useReducer، وتحسين الأداء بـ useMemo و useCallback.',
    keywords: ['useRef', 'useReducer', 'useMemo', 'useCallback', 'React.memo', 'Performance', 'React'],
  },
  content: `أهلاً بيك في **الفصل السادس من توثيق React.js المعتمد في خمسة برمجة بالبلدي**. 🧠

بعد أن أتقنت الأساسيات، حان الوقت لدخول عالم **مهندسي React المحترفين**.
في هذا الفصل، هنتعرف على الأدوات التي تميز المطور العادي عن المهندس المتمرس: كيف تتحكم في الـ DOM مباشرة بـ \`useRef\`، كيف تنظم حالات النماذج الضخمة بنمط \`useReducer\`، وكيف تحمي تطبيقك من التباطؤ بإتقان خطافات الأداء \`useMemo\` و \`useCallback\`.

---

## أولاً: خطاف useRef وقوتاه الخارقتان: صندوق القيم الصامتة والوصول للـ DOM

خطاف **\`useRef\`** هو بمثابة "جيب سري" في المكون، وله استخدامان جوهريان:

### 1. الوصول المباشر لعناصر الـ DOM الحقيقية:
مثلاً: نقل التركيز (Focus) تلقائياً لحقل الإدخال عند فتح الصفحة:
\`\`\`tsx
import { useRef, useEffect } from 'react';

function SearchInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // تركيز فوري على حقل الإدخال بدون querySelector!
    inputRef.current?.focus();
  }, []);

  return <input ref={inputRef} type="text" placeholder="اكتب للبحث..." />;
}
\`\`\`

### 2. تخزين القيم الصامتة دون تحفيز Re-render:
مثلاً: حفظ معرّف المؤقت \`timerId\` لإيقافه لاحقاً:
\`\`\`tsx
const timerRef = useRef<number | null>(null);

function startTimer() {
  timerRef.current = window.setInterval(() => {
    console.log("تيك توك...");
  }, 1000);
}

function stopTimer() {
  if (timerRef.current) clearInterval(timerRef.current);
}
\`\`\`
تعديل \`timerRef.current\` لا يعيد رندر المكون إطلاقاً!

---

## ثانياً: خطاف useReducer: عندما يصبح useState عاجزاً عن إدارة الحالات المعقدة

لو عندك نموذج تسجيل يحتوي على 10 حقول، وتعديل حقل معين يؤثر على 3 حقول أخرى، استخدام 10 \`useState\` سيحول الكود لفوضى مشتتة!
خطاف **\`useReducer\`** هو تطبيق معماري لنمط Redux داخل المكون الواحد:

\`\`\`tsx
interface State {
  count: number;
  step: number;
}

type Action =
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'SET_STEP'; payload: number };

function counterReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + state.step };
    case 'DECREMENT':
      return { ...state, count: state.count - state.step };
    case 'SET_STEP':
      return { ...state, step: action.payload };
    default:
      return state;
  }
}

// الاستخدام في المكون:
const [state, dispatch] = useReducer(counterReducer, { count: 0, step: 1 });

<button onClick={() => dispatch({ type: 'INCREMENT' })}>زيادة بمقدار الخطوة</button>
\`\`\`
الميزة: كل منطق تعديل الحالة أصبح في دالة مركزية واحدة ونظيفة قابلة للاختبار (Unit Test) بمعزل تام عن الواجهة.

---

## ثالثاً: خطاف useMemo: تجميد نتائج العمليات الحسابية الثقيلة في الذاكرة

لو عندك مصفوفة فيها 10,000 عنصر، وتقوم بفرزها وتصفيتها بعملية رياضية ثقيلة تأخذ 150 مللي ثانية:
بدون \`useMemo\`، كل ما يتغير أي State في المكون (حتى لو زرار غير مرتبط)، الدالة الثقيلة ستُعاد حسابها من الصفر وتهنج الصفحة!

### الحل: \`useMemo\`:
\`\`\`tsx
const filteredProducts = useMemo(() => {
  console.log("جاري تصفية 10,000 منتج...");
  return products.filter(p => p.price <= maxPrice).sort((a, b) => a.rating - b.rating);
}, [products, maxPrice]); // لا يُعاد الحساب إلا لو تغيرت المنتجات أو الحد الأقصى للسعر!
\`\`\`

---

## رابعاً: خطاف useCallback: تثبيت مراجع الدوال وحماية المكونات الأبناء

في جافاسكريبت، \`function() {}\` جديدة تُنشأ بعنوان ذاكرة جديد تماماً مع كل رندر!
لو مررت دالة إلى مكون ابن محمي بـ \`React.memo\`: المكون الابن سيرى أن مرجع الدالة تغير وسيعيد رندر نفسه دون داعٍ!

### الحل: \`useCallback\`:
\`\`\`tsx
const handleDelete = useCallback((id: string) => {
  setItems(prev => prev.filter(item => item.id !== id));
}, []); // مرجع الدالة يظل ثابتاً في الذاكرة للأبد
\`\`\`

---

## خامساً: الدرع الحامي React.memo: متى تستخدمه ومتى يكون هدراً للوقت؟

مغلف **\`React.memo\`** يمنع المكون الابن من إعادة الرندر لو كانت الـ \`props\` الممررة إليه لم تتغير:

\`\`\`tsx
const HeavyChart = React.memo(function HeavyChart({ data }: { data: number[] }) {
  console.log("رسم المخطط البياني الثقيل...");
  return <canvas>...</canvas>;
});
\`\`\`

> **نصيحة المهندس:** لا تغلف كل مكون صغير بـ \`React.memo\`! فعملية مقارنة الـ Props القديمة بالجديدة لها تكلفة حسابية في الرام؛ استخدمه فقط مع المكونات الكبيرة ثقيلة الرندر.

---

## سادساً: نظرة للمستقبل: كيف يلغي React 19 Compiler الحاجة لـ useMemo؟

في **React 19**، أطلق فريق React مترجم الكود الرسمي **React Compiler (Forget)**.
هذا المترجم الذكي يحلل كودك تلقائياً وقت الـ Build ويقوم بحفظ المراجع والحسابات (Automatic Memoization) دون أن تحتاج لكتابة \`useMemo\` أو \`useCallback\` يدوياً!
لكن فهم هذه الخطافات يظل واجباً هندسياً أصيلاً لأن 99% من قواعد الكود الحالية في الشركات تعتمد عليها.

في الفصل القادم، سنتعلم **بناء Custom Hooks وإدارة الحالة الشاملة بـ Context API ومقارنتها بـ Zustand**! 🚀`,
};
