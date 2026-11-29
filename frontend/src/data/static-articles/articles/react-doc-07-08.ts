import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleReactDoc07: StaticArticle = {
  id: 'static-react-doc-07',
  slug: 'react-docs-07-custom-hooks-context-api',
  title: 'توثيق React.js بالبلدي (الفصل 7): بناء Custom Hooks وإدارة الحالة العامة بـ Context API',
  excerpt: 'إزاي تستخرج منطق متكرر في Custom Hook احترافي، حل مشكلة Prop Drilling بـ Context API، منع إعادة الرسم الزائدة في Context، ومقارنة Context بـ Zustand.',
  description: 'الدليل العملي لبناء الخطافات المخصصة Custom Hooks وإعادة استخدام المنطق، وحل مشكلة تمرير الخصائص Prop Drilling بـ Context API ومقارنتها بمكتبة Zustand.',
  category: 'React',
  tags: ['React', 'Custom Hooks', 'Context API', 'State Management', 'Zustand'],
  keywords: [
    'بناء custom hooks في react',
    'شرح context api بالتفصيل',
    'حل مشكلة prop drilling react',
    'مقارنة context api مع zustand',
    'useContext hook شرح',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-22T16:00:00.000Z',
  updatedAt: '2026-11-22T16:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/03-react-19-architecture.jpg',
  coverAlt: 'توثيق React.js بالبلدي الفصل 7 الخطافات المخصصة و Context API',
  isFeatured: true,
  tableOfContents: [
    { id: 'custom-hooks-reusability', title: 'أولاً: فن استخراج المنطق المتكرر: كيف تبني Custom Hook احترافي؟', level: 2 },
    { id: 'practical-hooks-usedebounce-usefetch', title: 'ثانياً: خطافات عملية جاهزة للإنتاج: useDebounce و useLocalStorage', level: 2 },
    { id: 'prop-drilling-headache', title: 'ثالثاً: صداع تمرير الخصائص (Prop Drilling) وكيف يحلها Context API؟', level: 2 },
    { id: 'context-api-architecture', title: 'رابعاً: المعمارية الثلاثية لـ Context: Create و Provide و Consume', level: 2 },
    { id: 'context-performance-trap', title: 'خامساً: فخ الأداء القاتل في Context: كيف تتفادى إعادة رندر كل الشاشة؟', level: 2 },
    { id: 'context-vs-zustand-redux', title: 'سادساً: المقارنة المعمارية: متى تكتفي بـ Context ومتى تستعين بـ Zustand؟', level: 2 },
  ],
  faq: [
    {
      question: 'ما هي قواعد تسمية واستخدام الـ Custom Hooks؟',
      answer: 'يجب أن يبدأ اسم الدالة دائماً بكلمة use (مثل useAuth أو useWindowSize). ويجب استدعاؤها في المستوى الأعلى للمكون فقط، ولا يجوز استدعاؤها داخل شروط if أو حلقات for.',
    },
    {
      question: 'ليه Context API مش دايماً بديل كامل لمكتبات إدارة الحالة زي Zustand أو Redux؟',
      answer: 'لأن Context لا يدعم التصفية الجزئية للتحديثات (Fine-grained Selectors)؛ فأي تغيير في قيمة الـ Context يجبر كل المكونات المستهلكة له على إعادة الرندر بالكامل حتى لو كانت تحتاج جزءاً صغيراً لم يتغير.',
    },
  ],
  relatedSlugs: [
    'react-docs-06-advanced-hooks-ref-reducer-memo',
    'react-docs-08-forms-validation-rhf-zod',
    'react-19-architecture-server-components-advanced-hooks',
  ],
  seo: {
    title: 'توثيق React.js الفصل 7: بناء Custom Hooks وإدارة الحالة بـ Context API',
    description: 'تعلم استخراج المنطق المتكرر في Custom Hooks، وحل مشكلة Prop Drilling بـ Context API، ومقارنتها بـ Zustand.',
    keywords: ['Custom Hooks', 'Context API', 'useContext', 'Prop Drilling', 'Zustand', 'React state'],
  },
  content: `أهلاً بيك في **الفصل السابع من توثيق React.js المعتمد في خمسة برمجة بالبلدي**. 🧩

لما تطبيقك يكبر ويكون فيه بيانات عامة محتاجها في كل ركن في التطبيق — زي بيانات المستخدم المسجل، الثيم الحالي (Dark/Light)، وسلة المشتريات — تكتشف أن تمرير البيانات عبر 7 مستويات من المكونات الأبناء كابوس اسمه **Prop Drilling**.
في هذا الفصل، هنتعلم إزاي نبني **Custom Hooks** أنيقة، ونحل مشكلة تمرير البيانات نهائياً بـ **Context API**، ونعرف إمتى نحتاج نستخدم حلول خفيفة زي **Zustand**.

---

## أولاً: فن استخراج المنطق المتكرر: كيف تبني Custom Hook احترافي؟

الـ Custom Hook في حقيقته هو دالة جافاسكريبت عادية جداً، لكن ميزتها العبقرية أنها تقدر تستدعي بداخلها خطافات React الأصلية (مثل \`useState\`, \`useEffect\`).

### القاعدة الصارمة:
يجب أن يبدأ اسم الدالة بكلمة **\`use\`** (مثل \`useAuth\`, \`useOnlineStatus\`).

---

## ثانياً: خطافات عملية جاهزة للإنتاج: useDebounce و useLocalStorage

### 1. خطاف \`useDebounce\` (تأخير البحث لمنع إرهاق السيرفر):
\`\`\`tsx
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
\`\`\`

### 2. خطاف \`useLocalStorage\` (مزامنة الـ State مع ذاكرة المتصفح):
\`\`\`tsx
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    setStoredValue(value);
    window.localStorage.setItem(key, JSON.stringify(value));
  };

  return [storedValue, setValue] as const;
}
\`\`\`

---

## ثالثاً: صداع تمرير الخصائص (Prop Drilling) وكيف يحلها Context API؟

تخيل عندك شجرة مكونات:
\`App -> Dashboard -> Sidebar -> UserProfileMenu -> Avatar\`
لو الـ \`App\` هو اللي معاه بيانات المستخدم، وأنت محتاجها في \`Avatar\`:
كنت تضطر تمرر \`user={user}\` كـ prop في كل المكونات الوسيطة في النص، مع إن المكونات دي مش محتاجة البيانات في حاجة! ده اسمه **Prop Drilling**.

---

## رابعاً: المعمارية الثلاثية لـ Context: Create و Provide و Consume

Context API بتبني "تليسكوب" أو خط اتصال مباشر من أعلى الشجرة لأسفلها متجاوزة كل المكونات الوسيطة:

\`\`\`tsx
import { createContext, useContext, useState } from 'react';

// 1. إنشاء السياق (Create)
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}
const ThemeContext = createContext<ThemeContextType | null>(null);

// 2. موفر السياق (Provider)
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. الاستهلاك النظيف عبر Custom Hook مخصص (Consume)
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}
\`\`\`

الآن في أي مكون في أعماق التطبيق، كل ما تحتاجه هو:
\`\`\`tsx
function DarkToggleBtn() {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>الثيم الحالي: {theme}</button>;
}
\`\`\`

---

## خامساً: فخ الأداء القاتل في Context: كيف تتفادى إعادة رندر كل الشاشة؟

لو حطيت في سياق واحد بيانات المستخدم + سلة المشتريات + الإشعارات:
كل ما المستخدم يضيف منتج للسلة، كل المكونات التي تقرأ اسم المستخدم ستُعاد رندرتها بالكامل دون داعٍ!

### الحل الهندسي: تجزئة السياقات (Splitting Contexts):
- \`AuthContext\`: لبيانات الدخول والجلسة فقط (نادراً ما تتغير).
- \`CartContext\`: لسلة المشتريات فقط.

---

## سادساً: المقارنة المعمارية: متى تكتفي بـ Context ومتى تستعين بـ Zustand؟

- **Context API:** مثالية للبيانات العامة منخفضة التغير (الثيم، اللغة، بيانات المستخدم المسجل).
- **Zustand:** الحل المعياري الحديث لتطبيقات الويب الكبيرة التي تحتاج أداء فائق وسرعة بدون فخاخ الـ Re-renders، مع دعم مدمج لحفظ البيانات LocalStorage وأدوات Redux DevTools بخمسة أسطر كود فقط.

في الفصل القادم، سنتعلم **إدارة النماذج المعقدة والتحقق الصارم بـ React Hook Form و Zod**! 🚀`,
};

export const articleReactDoc08: StaticArticle = {
  id: 'static-react-doc-08',
  slug: 'react-docs-08-forms-validation-rhf-zod',
  title: 'توثيق React.js بالبلدي (الفصل 8): إدارة النماذج (Forms) والتحقق (Validation) بـ React Hook Form و Zod',
  excerpt: 'الفرق بين Controlled و Uncontrolled Inputs، بناء نماذج سريعة بدون Re-renders باستخدام React Hook Form، وكتابة Validation Schemas قوية بـ Zod.',
  description: 'الدليل العملي لبناء النماذج الاحترافية في React، والفرق بين المكونات المضبوطة وغير المضبوطة، واحتراف React Hook Form وتأمين البيانات بمخططات التحقق Zod.',
  category: 'React',
  tags: ['React', 'React Hook Form', 'Zod', 'Forms', 'Validation', 'TypeScript'],
  keywords: [
    'النماذج في react forms',
    'controlled vs uncontrolled inputs react',
    'شرح react hook form بالتفصيل',
    'التحقق من البيانات بمكتبة zod',
    'ربط react hook form مع zod resolver',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-22T17:00:00.000Z',
  updatedAt: '2026-11-22T17:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/03-react-19-architecture.jpg',
  coverAlt: 'توثيق React.js بالبلدي الفصل 8 النماذج و React Hook Form و Zod',
  isFeatured: true,
  tableOfContents: [
    { id: 'controlled-vs-uncontrolled-dilemma', title: 'أولاً: المعضلة الكبرى: المدخلات المضبوطة (Controlled) مقابل غير المضبوطة (Uncontrolled)', level: 2 },
    { id: 'why-controlled-forms-lag', title: 'ثانياً: لماذا تبطئ النماذج التقليدية التطبيق؟ مشكلة Re-render مع كل حرف', level: 2 },
    { id: 'react-hook-form-revolution', title: 'ثالثاً: ثورة React Hook Form: الأداء الفائق بفضل الـ Uncontrolled Refs', level: 2 },
    { id: 'zod-schema-validation-strict', title: 'رابعاً: تأمين النماذج بمخططات التحقق الصارمة بـ Zod Schemas', level: 2 },
    { id: 'hookform-zod-production-example', title: 'خامساً: مثال إنتاجي كامل: نموذج تسجيل مستخدم مع أخطاء ميسرة', level: 2 },
  ],
  faq: [
    {
      question: 'ليه React Hook Form أسرع بمراحل من Formik أو النماذج اليدوية؟',
      answer: 'لأن React Hook Form تعتمد على Uncontrolled Inputs ومراجع الـ DOM الداخلية، فلا تعيد رندر المكون بالكامل مع كل حرف يكتبه المستخدم في الحقل، مما يحافظ على استجابة 60fps حتى في النماذج التي تحتوي على عشرات الحقول.',
    },
    {
      question: 'ما هي ميزة Zod مع TypeScript في النماذج؟',
      answer: 'مكتبة Zod تتيح لك كتابة كود التحقق في مكان واحد، وتستخرج منه تلقائياً أنواع TypeScript المطابقة بنسبة 100% عبر z.infer<typeof schema> دون تكرار كتابة الـ Types يدوياً.',
    },
  ],
  relatedSlugs: [
    'react-docs-07-custom-hooks-context-api',
    'react-docs-09-routing-and-tanstack-query',
    'react-19-architecture-server-components-advanced-hooks',
  ],
  seo: {
    title: 'توثيق React.js الفصل 8: إدارة النماذج بـ React Hook Form ومكتبة Zod',
    description: 'تعلم بناء نماذج فائقة السرعة بـ React Hook Form، والتحقق الصارم بمكتبة Zod، وحل مشكلة بطء Re-renders في المدخلات.',
    keywords: ['React Hook Form', 'Zod', 'Forms', 'Validation', 'Controlled Components', 'TypeScript', 'React'],
  },
  content: `أهلاً بيك في **الفصل الثامن من توثيق React.js المعتمد في خمسة برمجة بالبلدي**. 📋

النماذج هي قلب كل تطبيق تجاري: شاشات التسجيل، checkout المتاجر، ولوحات التحكم.
لو بنيت النماذج بالطريقة التقليدية (\`useState\` لكل حقل)، هتلاقي المكون بيعيد رندر نفسه 50 مرة مع كل كلمة يكتبها المستخدم فيحصل بطء وتهنيج!
في هذا الفصل، هنتعلم إزاي نبني نماذج فائقة السرعة بمعيار الشركات العالمية بـ **React Hook Form** ونؤمن البيانات بمكتبة **Zod**.

---

## أولاً: المعضلة الكبرى: المدخلات المضبوطة (Controlled) مقابل غير المضبوطة (Uncontrolled)

- **المدخل المضبوط (Controlled Input):** قيمة الحقل مخزنة في \`useState\` وتتحدث مع كل نقرة كيبورد (\`value={val}\` و \`onChange\`). ميزته تحكم كامل، وعيبه إعادة رندر المكون مع كل حرف!
- **المدخل غير المضبوط (Uncontrolled Input):** نترك المتصفح والـ DOM يحفظ النص بنفسه، ونقرأ القيمة فقط لحظة ضغط زرار الإرسال (Submit) عبر \`useRef\`.

---

## ثانياً: لماذا تبطئ النماذج التقليدية التطبيق؟ مشكلة Re-render مع كل حرف

تخيل نموذج تسجيل فيه: الاسم، الإيميل، الباسورد، العنوان، ورقم الهاتف.
لو مستخدم كتب إيميل من 30 حرف:
المكون الأب وكافة الحقول والأزرار داخله أعيد رندرتهم **30 مرة في ثانيتين**! هذا إهدار كارثي لطاقة المعالج.

---

## ثالثاً: ثورة React Hook Form: الأداء الفائق بفضل الـ Uncontrolled Refs

مكتبة **React Hook Form (RHF)** جمعت أفضل ما في العالمين:
تعتمد على مراجع الـ DOM المباشرة فتمنحك **أداءً فائقاً بصفر عمليات إعادة رندر (Zero Re-renders)**، وفي نفس الوقت توفر لك التحقق الفوري والرسائل التحذيرية بسلاسة.

---

## رابعاً: تأمين النماذج بمخططات التحقق الصارمة بـ Zod Schemas

مكتبة **Zod** هي أقوى أداة للتحقق من البيانات (Schema Validation) المتوافقة مع TypeScript في العالم:

\`\`\`tsx
import { z } from 'zod';

// تعريف المخطط الصارم
export const registerSchema = z.object({
  fullName: z.string().min(3, 'الاسم يجب ألا يقل عن 3 حروف'),
  email: z.string().email('صيغة البريد الإلكتروني غير صحيحة'),
  password: z.string().min(8, 'كلمة المرور يجب أن تتكون من 8 خانات على الأقل'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'كلمتا المرور غير متطابقتين',
  path: ['confirmPassword'],
});

// استخراج نوع تايب سكريبت تلقائياً بدون تكرار!
export type RegisterFormData = z.infer<typeof registerSchema>;
\`\`\`

---

## خامساً: مثال إنتاجي كامل: نموذج تسجيل مستخدم مع أخطاء ميسرة

\`\`\`tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, RegisterFormData } from './schema';

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterFormData) {
    console.log('البيانات المفحوصة والسليمة 100%:', data);
    // إرسال للباك إند...
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label>الاسم الكامل:</label>
        <input {...register('fullName')} className="input-field" />
        {errors.fullName && <p className="error-msg">{errors.fullName.message}</p>}
      </div>

      <div>
        <label>البريد الإلكتروني:</label>
        <input type="email" {...register('email')} className="input-field" />
        {errors.email && <p className="error-msg">{errors.email.message}</p>}
      </div>

      <div>
        <label>كلمة المرور:</label>
        <input type="password" {...register('password')} className="input-field" />
        {errors.password && <p className="error-msg">{errors.password.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary">
        {isSubmitting ? 'جاري التسجيل...' : 'إنشاء حساب جديد'}
      </button>
    </form>
  );
}
\`\`\`

في الفصل القادم، سنتعلم **التوجيه بالصفحات بـ React Router وإدارة كاش السيرفر بـ TanStack Query v5**! 🚀`,
};
