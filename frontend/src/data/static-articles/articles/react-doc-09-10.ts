import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleReactDoc09: StaticArticle = {
  id: 'static-react-doc-09',
  slug: 'react-docs-09-routing-and-tanstack-query',
  title: 'توثيق React.js بالبلدي (الفصل 9): التوجيه بـ React Router وإدارة بيانات السيرفر بـ TanStack Query',
  excerpt: 'بناء تطبيقات SPA متعددة الصفحات بـ React Router (Nested Routes, Protected Routes, Loaders)، واحتراف Caching و Optimistic Updates بـ TanStack Query.',
  description: 'الدليل المعماري لبناء تطبيقات الويب متعددة الصفحات بـ React Router، واحتراف إدارة كاش وبيانات السيرفر بـ TanStack Query v5 ومزامنة الخلفية بنظام SWR.',
  category: 'React',
  tags: ['React', 'React Router', 'TanStack Query', 'Server State', 'Caching', 'Optimistic UI'],
  keywords: [
    'شرح react router v6 v7',
    'توجيه الصفحات في react',
    'شرح tanstack query react query v5',
    'إدارة كاش السيرفر server state caching',
    'التحديث المتفائل optimistic updates react',
    'حماية المسارات protected routes',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-22T18:00:00.000Z',
  updatedAt: '2026-11-22T18:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/03-react-19-architecture.jpg',
  coverAlt: 'توثيق React.js بالبلدي الفصل 9 التوجيه و TanStack Query',
  isFeatured: true,
  tableOfContents: [
    { id: 'spa-routing-philosophy', title: 'أولاً: فلسفة التوجيه في تطبيقات الصفحة الواحدة (SPA Routing)', level: 2 },
    { id: 'react-router-nested-layouts', title: 'ثانياً: التوجيه المتداخل والمسارات المشروطة (Nested & Protected Routes)', level: 2 },
    { id: 'client-state-vs-server-state', title: 'ثالثاً: الفصل المعماري الحاسم: حالة العميل (Client State) مقابل حالة السيرفر (Server State)', level: 2 },
    { id: 'tanstack-query-core-engine', title: 'رابعاً: محرك TanStack Query v5: نموذج Stale-While-Revalidate والإلغاء الذكي', level: 2 },
    { id: 'mutations-and-optimistic-ui', title: 'خامساً: تعديل البيانات بالعمليات (Mutations) والتحديث المتفائل اللحظي (Optimistic UI)', level: 2 },
  ],
  faq: [
    {
      question: 'ليه TanStack Query أفضل بكثير من useEffect لجلب البيانات؟',
      answer: 'لأن useEffect يتطلب منك كتابة كود يدوي للتحميل والخطأ، ولا يحتوي على ذاكرة كاش ذكية، ويعيد جلب البيانات من الصفر مع كل تنقل. بينما TanStack Query يوفر كاش تلقائي، وتحديث في الخلفية، وإلغاء التكرار، وإعادة المحاولة التلقائية عند انقطاع النت.',
    },
    {
      question: 'يعني إيه Stale-While-Revalidate؟',
      answer: 'استراتيجية كاش فائقة السرعة: اعرض للمستخدم البيانات المخزنة فوراً في جزء من الثانية (حتى لو كانت قديمة Stale) وفي نفس الوقت اطلب أحدث نسخة من السيرفر في الخلفية لتحديث الشاشة بنعومة دون شاشات انتظار مملة.',
    },
  ],
  relatedSlugs: [
    'react-docs-08-forms-validation-rhf-zod',
    'react-docs-10-performance-architecture-react-19',
    'nextjs-app-router-engineering-guide-production-performance',
  ],
  seo: {
    title: 'توثيق React.js الفصل 9: التوجيه بـ React Router وكاش TanStack Query',
    description: 'تعلم التوجيه المتداخل بـ React Router، واحتراف إدارة حالة السيرفر وتخزين الكاش والتحديث المتفائل بـ TanStack Query v5.',
    keywords: ['React Router', 'TanStack Query', 'React Query', 'Server State', 'Caching', 'Optimistic UI', 'SPA'],
  },
  content: `أهلاً بيك في **الفصل التاسع من توثيق React.js المعتمد في خمسة برمجة بالبلدي**. 🧭

في هذا الفصل، هننقل تطبيقنا إلى مستوى المشروعات الضخمة:
1. إزاي نعمل تطبيق متعدد الصفحات بدون إعادة تحميل المتصفح باستخدام **React Router**.
2. إزاي ندير بيانات السيرفر بأقوى مكتبة كاش في العالم: **TanStack Query (React Query v5)**، ونلغي آلاف الأسطر من كود \`useEffect\` المعقد.

---

## أولاً: فلسفة التوجيه في تطبيقات الصفحة الواحدة (SPA Routing)

في المواقع التقليدية القديمة:
كل ما تدوس على رابط، المتصفح يبعت طلب للسيرفر، الشاشة تبيض بالكامل، وينزل ملف HTML جديد من الصفر!
في تطبيقات **React SPA (Single Page Application)**:
الصفحة نزلت مرة واحدة. لما تدوس على رابط، مكتبة التوجيه تغير رابط الـ URL في المتصفح عبر HTML5 History API وتبدل المكون المعروض على الشاشة في أجزاء من الملي ثانية بدون أي وميض أو إعادة تحميل!

---

## ثانياً: التوجيه المتداخل والمسارات المشروطة (Nested & Protected Routes)

\`\`\`tsx
import { createBrowserRouter, RouterProvider, Outlet, Navigate } from 'react-router-dom';

// قالب مشترك (Layout) يحتوي على النافبار وتتغير المساحة الداخلية فقط
function RootLayout() {
  return (
    <div>
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </div>
  );
}

// حماية مسارات لوحة التحكم (Protected Route)
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'courses', element: <CoursesPage /> },
      {
        path: 'dashboard',
        element: <ProtectedRoute><DashboardPage /></ProtectedRoute>,
      },
    ],
  },
]);
\`\`\`

---

## ثالثاً: الفصل المعماري الحاسم: حالة العميل (Client State) مقابل حالة السيرفر (Server State)

أكبر خطأ يقع فيه المطور هو محاولة تخزين بيانات السيرفر في Redux أو Context!
- **حالة العميل (Client State):** بيانات تملكها الواجهة فقط ولا توجد في السيرفر (مثل: هل القائمة الجانبية مفتوحة؟ هل الدارك مود مفعل؟).
- **حالة السيرفر (Server State):** بيانات تعيش في قاعدة بيانات السيرفر، وأنت تأخذ منها لقطة مؤقتة (مثل: قائمة المستخدمين، المنتجات). تتطلب كاش، إعادة محاولة، وإلغاء التكرار.

---

## رابعاً: محرك TanStack Query v5: نموذج Stale-While-Revalidate والإلغاء الذكي

مكتبة **TanStack Query** تتولى كل تعقيدات جلب البيانات والتخزين المؤقت:

\`\`\`tsx
import { useQuery } from '@tanstack/react-query';

interface Article {
  id: string;
  title: string;
}

function ArticlesList() {
  const { data, isLoading, error } = useQuery<Article[]>({
    queryKey: ['articles'], // مفتاح الكاش الفريد
    queryFn: async () => {
      const res = await fetch('/api/articles');
      if (!res.ok) throw new Error('فشل جلب المقالات');
      return res.json();
    },
    staleTime: 1000 * 60 * 5, // اعتبر البيانات طازجة لمدة 5 دقائق كاملة بدون طلبات شبكة جديدة!
  });

  if (isLoading) return <p>جاري قراءة البيانات من الكاش أو السيرفر...</p>;
  if (error) return <p>حدث خطأ في الاتصال</p>;

  return (
    <ul>
      {data?.map(art => <li key={art.id}>{art.title}</li>)}
    </ul>
  );
}
\`\`\`

---

## خامساً: تعديل البيانات بالعمليات (Mutations) والتحديث المتفائل اللحظي (Optimistic UI)

لما المستخدم يدوس على زرار "إعجاب" (Like):
- الطريقة القديمة البطيئة: أرسل الطلب للسيرفر، انتظر ثانية كاملة، ثم أعد جلب البيانات لتحديث العداد.
- **الطريقة الاحترافية المتفائلة (Optimistic UI):** حدث العداد فوراً على الشاشة في نفس اللحظة! وأرسل الطلب للسيرفر في الخلفية. لو السيرفر فشل، يتم التراجع عن الزيادة تلقائياً بنعومة (Rollback).

في الفصل القادم والختامي لتوثيق React، سنتعلم **معمارية الأداء الفائق، وتقسيم الكود بـ React.lazy و Suspense، وميزات React 19 الرسمية**! 🚀`,
};

export const articleReactDoc10: StaticArticle = {
  id: 'static-react-doc-10',
  slug: 'react-docs-10-performance-architecture-react-19',
  title: 'توثيق React.js بالبلدي (الفصل 10): تحسين الأداء، تقسيم الكود، Error Boundaries، ومزايا React 19',
  excerpt: 'استخدام React DevTools Profiler لاكتشاف بطء التطبيق، React.lazy و Suspense، حماية التطبيق بـ Error Boundaries، وأهم إضافات React 19 مثل useActionState و Server Components.',
  description: 'الدليل المعماري النهائي لتوثيق React.js: تشخيص الأداء بـ Profiler، وتقسيم الحزم بـ React.lazy و Suspense، وبناء Error Boundaries، والتعرف على ميزات React 19 الرسمية.',
  category: 'React',
  tags: ['React', 'React 19', 'Performance', 'Suspense', 'Code Splitting', 'Error Boundaries'],
  keywords: [
    'ميزات react 19 الجديدة بالتفصيل',
    'useActionState react 19',
    'useOptimistic react 19',
    'use hook react 19',
    'react lazy suspense code splitting',
    'error boundaries في react',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-22T19:00:00.000Z',
  updatedAt: '2026-11-22T19:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/03-react-19-architecture.jpg',
  coverAlt: 'توثيق React.js بالبلدي الفصل 10 تحسين الأداء وميزات React 19',
  isFeatured: true,
  tableOfContents: [
    { id: 'profiler-performance-diagnostics', title: 'أولاً: تشخيص بطء الواجهات باستخدام React DevTools Profiler', level: 2 },
    { id: 'code-splitting-lazy-suspense', title: 'ثانياً: تقسيم الحزم البرمجية (Code Splitting) بـ React.lazy و Suspense', level: 2 },
    { id: 'error-boundaries-safety-net', title: 'ثالثاً: شبكة الأمان المعمارية: عوازل الأخطاء (Error Boundaries) لمنع الشاشة البيضاء', level: 2 },
    { id: 'react-19-new-era', title: 'رابعاً: عصر React 19 الجديد: ثورة الـ Actions والخطافات الرسمية الجديدة', level: 2 },
    { id: 'react-19-use-hook', title: 'خامساً: خطاف use() الثوري: قراءة الوعود (Promises) والسياق مباشرة', level: 2 },
    { id: 'fullstack-evolution-rsc', title: 'سادساً: نحو المعمارية الكاملة: مكونات السيرفر (React Server Components)', level: 2 },
  ],
  faq: [
    {
      question: 'ما هي ميزة خطاف use() في React 19 مقارنة بالـ Hooks العادية؟',
      answer: 'خطاف use() هو أول خطاف في تاريخ React يمكن استدعاؤه داخل الشروط (if statements) والحلقات التكرارية! كما يستطيع قراءة الوعود (Promises) والسياق (Context) مباشرة بالتكامل مع Suspense.',
    },
    {
      question: 'لماذا تعتبر عوازل الأخطاء (Error Boundaries) ضرورية في الإنتاج؟',
      answer: 'بدون Error Boundary، أي خطأ جافاسكريبت غير متوقع في مكون فرعي صغير سيتسبب في انهيار شجرة المكونات بأكملها وظهور شاشة بيضاء فارغة للمستخدم. عازل الأخطاء يحصر الخطأ في مكانه ويعرض شاشة بديلة أنيقة بينما يظل باقي التطبيق يعمل.',
    },
  ],
  relatedSlugs: [
    'react-docs-09-routing-and-tanstack-query',
    'react-19-architecture-server-components-advanced-hooks',
    'nextjs-app-router-engineering-guide-production-performance',
  ],
  seo: {
    title: 'توثيق React.js الفصل 10: تحسين الأداء وميزات React 19 وعوازل الأخطاء',
    description: 'احترف معمارية React المتقدمة: تقسيم الكود بـ React.lazy، وعوازل الأخطاء Error Boundaries، وثورة React 19 ومكونات السيرفر RSC.',
    keywords: ['React 19', 'Performance', 'Suspense', 'React.lazy', 'Error Boundaries', 'useActionState', 'useOptimistic', 'use()'],
  },
  content: `أهلاً بيك في **الفصل العاشر والختامي من توثيق React.js الرسمي المعتمد في خمسة برمجة بالبلدي**. 🏆

لقد قطعت شوطاً هندسياً مبهراً! في هذا الفصل الأخير، سنضع مسك الختام:
كيف تؤمن تطبيقك ضد الانهيار بشاشات بيضاء باستخدام **Error Boundaries**، كيف تقسم كود التطبيق لقطع خفيفة بـ **React.lazy و Suspense**، ونتعرف على ثورة **React 19** ومستقبل الواجهات الأمامية.

---

## أولاً: تشخيص بطء الواجهات باستخدام React DevTools Profiler

قبل أن تكتب كود تحسين أداء، يجب أن تقيس أولاً!
إضافة **React DevTools** تحتوي على أداة **Profiler**:
- اضغط زر التسجيل (Record) وتفاعل مع تطبيقك.
- الأداة ستظهر لك مخططاً شلالياً (Flamegraph) يوضح:
  - كم ملي ثانية استغرق رندر كل مكون؟
  - لماذا أُعيد رندر هذا المكون؟ (هل تغير الـ Prop أم الـ State أم الأب؟).
هذا يمنع التخمين العشوائي ويوجهك لمكان العلة بدقة.

---

## ثانياً: تقسيم الحزم البرمجية (Code Splitting) بـ React.lazy و Suspense

لو كان تطبيقك يحتوي على لوحة تحكم إدارية ضخمة (Dashboard) لا يدخلها إلا 1% من المستخدمين:
لماذا تجبر جميع زوار الصفحة الرئيسية على تنزيل كود لوحة التحكم في الحزمة الأولية (Initial Bundle) وإبطاء موقعك؟!

### الحل: التحميل الكسول بـ \`React.lazy\`:
\`\`\`tsx
import { lazy, Suspense } from 'react';

// تنزيل كود الداشبورد فقط عندما يقرر المستخدم زيارتها!
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

function App() {
  return (
    <Suspense fallback={<div className="loading-spinner">جاري تحميل لوحة التحكم...</div>}>
      <AdminDashboard />
    </Suspense>
  );
}
\`\`\`

---

## ثالثاً: شبكة الأمان المعمارية: عوازل الأخطاء (Error Boundaries) لمنع الشاشة البيضاء

في React، أي خطأ غير معالج داخل دالة رندر المكون يقتل التطبيق بالكامل ويترك المستخدم أمام شاشة بيضاء فارغة!
**Error Boundary** هو مكون خاص يمسك الأخطاء في شجرته الفرعية ويعرض واجهة بديلة راقية (Fallback UI):

\`\`\`tsx
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props { children: ReactNode; }
interface State { hasError: boolean; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('تم تسجيل الخطأ بأمان:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback p-6 text-center">
          <h3>عذراً، حدث خطأ غير متوقع في هذا الجزء من الصفحة.</h3>
          <button onClick={() => window.location.reload()} className="btn">
            إعادة المحاولة
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
\`\`\`

---

## رابعاً: عصر React 19 الجديد: ثورة الـ Actions والخطافات الرسمية الجديدة

في **React 19**، تم تبسيط التعامل مع البيانات غير المتزامنة والنماذج بشكل جذري عبر مفهوم **Actions**:

### 1. خطاف \`useActionState\` (إدارة النماذج والعمليات السيرفرية):
\`\`\`tsx
import { useActionState } from 'react';

async function updateNameAction(previousState: any, formData: FormData) {
  const name = formData.get("name") as string;
  const res = await api.updateName(name);
  return res.success ? { name } : { error: 'فشل التحديث' };
}

function ProfileForm() {
  const [state, formAction, isPending] = useActionState(updateNameAction, null);

  return (
    <form action={formAction}>
      <input type="text" name="name" disabled={isPending} />
      <button type="submit" disabled={isPending}>
        {isPending ? 'جاري الحفظ...' : 'تحديث الاسم'}
      </button>
      {state?.error && <p className="text-red-500">{state.error}</p>}
    </form>
  );
}
\`\`\`

### 2. خطاف \`useOptimistic\` (التحديث اللحظي الفوري):
لتحديث الشاشة فوراً قبل انتظار رد السيرفر، مع التراجع التلقائي لو فشلت العملية.

---

## خامساً: خطاف use() الثوري: قراءة الوعود (Promises) والسياق مباشرة

في React 19، يمكنك قراءة أي Promise مباشرة داخل كود المكون بالتكامل مع Suspense:

\`\`\`tsx
import { use } from 'react';

function UserData({ userPromise }: { userPromise: Promise<User> }) {
  // يقرأ الوعد مباشرة ويعلق المكون في Suspense حتى يكتمل الرد!
  const user = use(userPromise);
  return <h2>{user.name}</h2>;
}
\`\`\`

---

## سادساً: نحو المعمارية الكاملة: مكونات السيرفر (React Server Components)

الآن بعد أن أتقنت React 19 بالكامل، أصبحت جاهزاً للارتقاء إلى القمة:
**React Server Components (RSC)** و **Next.js 15 App Router**؛ حيث يتم تشغيل كود المكونات على السيرفر مباشرة بصفر كيلوبايت جافاسكريبت للعميل، وهو ما يفصل بين مطور الواجهات العادي ومهندس الـ Fullstack Senior الحقيقي.

---

### 🎓 مبارك عليك إتمام توثيق React.js الرسمي بالكامل!
لقد أنهيت الفصول العشرة كاملة بأسلوب هندسي رصين. أنت الآن مؤهل تماماً لبناء وإدارة أضخم تطبيقات الويب العالمية! 🚀`,
};
