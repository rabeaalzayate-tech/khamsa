import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleMuiDoc05: StaticArticle = {
  id: 'static-mui-doc-05',
  slug: 'mui-docs-05-theming-create-theme-dark-mode',
  title: 'توثيق Material UI بالبلدي (الدرس 5): تخصيص الثيم بـ createTheme، تخصيص المكونات، والوضع الليلي (Dark Mode)',
  excerpt: 'إعادة صياغة شخصية MUI لعلامتك التجارية: تخصيص باليت الألوان palette، ضبط الخطوط العربية Typography، استبدال التنسيقات الافتراضية بـ component overrides، والوضع الليلي السلس.',
  description: 'دليل معماري لاحتراف نظام الثيمات في Material UI v6: كيفية استخدام createTheme، تخصيص ألوان البراند، ضبط الخطوط، تعديل المكونات عالمياً عبر styleOverrides، وتفعيل Dark Mode بالعامية المصرية.',
  category: 'React',
  tags: ['MUI', 'Material UI', 'Theming', 'Dark Mode', 'Design Tokens', 'React'],
  keywords: [
    'تخصيص ثيم ماتريال يو آي',
    'MUI createTheme palette',
    'MUI styleOverrides components',
    'MUI Dark Mode mode dark',
    'MUI Typography custom font',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/react-19-architecture.jpg',
  coverAlt: 'توثيق Material UI الدرس 5 تخصيص الثيم بـ createTheme و Dark Mode',
  isFeatured: true,
  tableOfContents: [
    { id: 'theming-architecture', title: 'أولاً: معمارية كائن الثيم المركزي ودالة createTheme في MUI v6', level: 2 },
    { id: 'palette-customization', title: 'ثانياً: تخصيص منظومة الألوان (Palette) وألوان علامتك التجارية', level: 2 },
    { id: 'typography-arabic-fonts', title: 'ثالثاً: ضبط الخطوط العربية ومقاييس النصوص (Typography Scale)', level: 2 },
    { id: 'component-style-overrides', title: 'رابعاً: استبدال التنسيقات والخصائص الافتراضية (Component Overrides & Default Props)', level: 2 },
    { id: 'dark-mode-engine', title: 'خامساً: محرك الوضع الليلي (Dark Mode) والتبديل التفاعلي بنظام المتغيرات الحديث', level: 2 },
    { id: 'complete-custom-theme-example', title: 'سادساً: مشروع تطبيقي: ملف ثيم إنتاجي كامل وجاهز لشركتك', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص تخصيص الثيم', level: 2 },
  ],
  faq: [
    {
      question: 'إزاي أغير شكل كل أزرار التطبيق لتكون بحواف كبسولية (Pill) بدون تعديل كل زرار لوحده؟',
      answer: 'داخل دالة createTheme، استخدم خاصية components ثم MuiButton ثم styleOverrides؛ واكتب root: { borderRadius: 9999 }؛ وسيقوم MUI بتطبيق الحواف الكبسولية على كافة أزرار الموقع فوراً.',
    },
    {
      question: 'ما الفرق بين الوضع الليلي بـ palette.mode="dark" ونظام CssVarsProvider الحديث في MUI؟',
      answer: 'palette.mode التقليدي يعيد حساب كائن الثيم بالكامل في الرام عند التبديل، بينما CssVarsProvider يعتمد على متغيرات CSS القياسية، فيبدل الثيم فورياً دون أي إعادة رسم أو وميض أبيض (FOUC) في المتصفح.',
    },
    {
      question: 'كيف أضيف لون مخصص جديد غير الألوان الدلالية الافتراضية في MUI مع TypeScript؟',
      answer: 'يمكنك استخدام تقنية TypeScript Module Augmentation وتوسيع واجهة PaletteOptions لإضافة ألوان مخصصة مثل brand: { main: "#..." } ليتعرف عليها محرك TypeScript ومكونات MUI بدقة.',
    },
  ],
  relatedSlugs: [
    'mui-docs-04-forms-inputs-select-validation',
    'mui-docs-06-rtl-arabic-performance-production',
    'tailwind-docs-06-dark-mode-rtl-production-optimization',
  ],
  seo: {
    title: 'توثيق Material UI الدرس 5: تخصيص الثيم بـ createTheme و Dark Mode',
    description: 'تعلم كيفية تطويع ثيم Material UI بالكامل لعلامتك التجارية: تخصيص Palette و Typography، وتعديل المكونات عالمياً عبر styleOverrides، وتفعيل Dark Mode.',
    keywords: ['MUI Theming', 'createTheme', 'MUI Dark Mode', 'styleOverrides', 'MUI Typography'],
  },
  content: `أهلاً بيك في **الدرس الخامس من توثيق Material UI بالبلدي**. 🎨

أكبر خطأ بيقع فيه مبرمجو الواجهات لما يستخدموا MUI هو ترك الموقع بشكله الأزرق الافتراضي لماتريال ديزاين! العميل لما يدخل يلاقي الموقع شكله كأنه تطبيق من تطبيقات جوجل بدون أي شخصية خاصة بالشركة.

MUI بتمتلك **نظام ثيمات (Theming Engine) فائق القوة والمرونة**. من خلال ملف مركزي واحد ودالة **\`createTheme()\`**، تقدر تعيد صياغة ألوان الموقع بالكامل، تغير الخطوط لخط عربي فخم، وتعديل استدارة الحواف وسلوك الأزرار عالمياً في كل المشروع دفعة واحدة!

---

## أولاً: معمارية كائن الثيم المركزي ودالة createTheme في MUI v6

كائن الثيم في MUI يتكون من 5 ركائز أساسية:
1. **\`palette\`**: الألوان (الأزرق، الأخضر، الأحمر، الخلفيات، ونمط النهار والليل).
2. **\`typography\`**: الخطوط، الأحجام، وأوزان النصوص (Font Weights).
3. **\`spacing\`**: المسافات وهوامش الشبكة (القيمة الافتراضية 8 بكسل لكل وحدة).
4. **\`shape\`**: استدارة الحواف الافتراضية (\`borderRadius\`).
5. **\`components\`**: استبدال التنسيقات والخصائص الافتراضية لكل مكون على حدة.

---

## ثانياً: تخصيص منظومة الألوان (Palette) وألوان علامتك التجارية

تستطيع تحديد الألوان الأساسية والثانوية بدرجاتها:

\`\`\`typescript
import { createTheme } from '@mui/material/styles';

export const appTheme = createTheme({
  palette: {
    primary: {
      main: '#4f46e5', // بنفسجي نيلي حديث
      light: '#818cf8',
      dark: '#3730a3',
      contrastText: '#ffffff', // لون النص المريح للعين فوق الخلفية
    },
    secondary: {
      main: '#06b6d4', // سماوي جذاب
    },
    background: {
      default: '#f8fafc', // خلفية الصفحة العامة
      paper: '#ffffff',   // خلفية الكروت والجداول
    },
  },
});
\`\`\`

---

## ثالثاً: ضبط الخطوط العربية ومقاييس النصوص (Typography Scale)

لجعل موقعك يتحدث بلغة عربية أنيقة، يمكنك ضبط خطوط Google Fonts (مثل خط **Cairo**):

\`\`\`typescript
export const appTheme = createTheme({
  typography: {
    fontFamily: ['Cairo', 'system-ui', 'sans-serif'].join(','),
    h1: { fontWeight: 900 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: {
      fontWeight: 700,
      textTransform: 'none', // إلغاء تحويل الحروف الإنجليزية لـ UPPERCASE المزعجة!
    },
  },
});
\`\`\`

---

## رابعاً: استبدال التنسيقات والخصائص الافتراضية (Component Overrides & Default Props)

لو العميل طلب منك: *"عايز كل الأزرار في الموقع تكون بحواف كبسولية ومفيهاش ظلال"* — بدل ما تلف على 200 زرار في مشروعك، بتعدلها في كائن الثيم في 4 أسطر فقط:

\`\`\`typescript
export const appTheme = createTheme({
  components: {
    // 1. تعديل الأزرار عالمياً
    MuiButton: {
      defaultProps: {
        disableElevation: true, // إلغاء الظلال الثقيلة افتراضياً
        variant: 'contained',   // جعل الزرار ممتلئاً تلقائياً
      },
      styleOverrides: {
        root: {
          borderRadius: 14,     // حواف ناعمة لكل أزرار الموقع
          padding: '8px 20px',
        },
      },
    },

    // 2. تعديل الكروت عالمياً
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        },
      },
    },
  },
});
\`\`\`

---

## خامساً: محرك الوضع الليلي (Dark Mode) والتبديل التفاعلي بنظام المتغيرات الحديث

### 1. الطريقة المباشرة بـ \`palette.mode\`:
\`\`\`typescript
const getTheme = (mode: 'light' | 'dark') =>
  createTheme({
    palette: {
      mode,
      ...(mode === 'dark'
        ? {
            background: { default: '#090d16', paper: '#111827' },
            text: { primary: '#f9fafb', secondary: '#9ca3af' },
          }
        : {
            background: { default: '#f8fafc', paper: '#ffffff' },
            text: { primary: '#0f172a', secondary: '#475569' },
          }),
    },
  });
\`\`\`

### 2. مكون تبديل الثيم في React:
\`\`\`tsx
import React, { useState, useMemo } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import IconButton from '@mui/material/IconButton';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

export function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<'light' | 'dark'>('light');

  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <IconButton onClick={() => setMode(mode === 'light' ? 'dark' : 'light')} color="inherit">
        {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
      </IconButton>
      {children}
    </ThemeProvider>
  );
}
\`\`\`

---

## سادساً: مشروع تطبيقي: ملف ثيم إنتاجي كامل وجاهز لشركتك

أنشئ ملف \`src/theme/index.ts\` واعتمد هذا الهيكل الاحترافي:

\`\`\`typescript
import { createTheme, responsiveFontSizes } from '@mui/material/styles';

let baseTheme = createTheme({
  palette: {
    primary: {
      main: '#6366f1',
      light: '#818cf8',
      dark: '#4f46e5',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#06b6d4',
    },
    success: { main: '#10b981' },
    error: { main: '#f43f5e' },
    warning: { main: '#f59e0b' },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: ['Cairo', 'system-ui', 'sans-serif'].join(','),
    button: {
      textTransform: 'none',
      fontWeight: 700,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 16,
        },
      },
    },
  },
});

// ميزة ذكية تجعل الخطوط تصغر وتكبر تلقائياً بحسب شاشة الموبايل والديسكتوب!
baseTheme = responsiveFontSizes(baseTheme);

export default baseTheme;
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص تخصيص الثيم

- استخدم \`createTheme\` لتحديد ألوان البراند والخطوط في ملف مركزي مستقل.
- عطل تحويل نصوص الأزرار لـ UPPERCASE عبر \`typography.button.textTransform = 'none'\`.
- استخدم \`components.styleOverrides\` لتطبيق هوية موحدة على كل الأزرار والكروت.
- استخدم دالة \`responsiveFontSizes(theme)\` لتجاوب أوتوماتيكي ذكي في مقاسات الخطوط.

في **الدرس السادس والأخير (الدرس 6)**، هنكشف أسرار: **الدعم العربي الكامل (RTL) بـ Stylis و Emotion Cache، تحسين الأداء للإنتاج، والمقارنة الهندسية الشاملة بين MUI و Tailwind.** 🚀
`,
};

export const articleMuiDoc06: StaticArticle = {
  id: 'static-mui-doc-06',
  slug: 'mui-docs-06-rtl-arabic-performance-production',
  title: 'توثيق Material UI بالبلدي (الدرس 6): الدعم العربي الكامل (RTL) بـ Stylis، تحسين الأداء، ومقارنة شاملة مع Tailwind',
  excerpt: 'الدليل الهندسي للإنتاج في MUI: إعداد دعم العربية الكامل RTL بـ stylis-plugin-rtl و Emotion CacheProvider، ضغط الكود و Tree-shaking، والمقارنة المعمارية الفاصلة بين MUI و Tailwind.',
  description: 'دليل عملي لتفعيل دعم العربية الكامل RTL في Material UI v6 عبر stylis-plugin-rtl، تحسين الأداء وحجم الحزمة للإنتاج، ومقارنة هندسية بين MUI و Tailwind بالعامية المصرية.',
  category: 'React',
  tags: ['MUI', 'Material UI', 'RTL', 'Performance', 'Production', 'Tailwind vs MUI'],
  keywords: [
    'ماتريال يو آي عربي rtl',
    'stylis-plugin-rtl mui',
    'Emotion CacheProvider RTL',
    'MUI bundle size optimization',
    'MUI vs Tailwind CSS',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/react-19-architecture.jpg',
  coverAlt: 'توثيق Material UI الدرس 6 دعم العربية RTL والأداء والمقارنة مع تيلويند',
  isFeatured: true,
  tableOfContents: [
    { id: 'why-rtl-needs-stylis', title: 'أولاً: لماذا لا تكفي خاصية dir="rtl" بمفردها مع MUI؟', level: 2 },
    { id: 'stylis-rtl-setup', title: 'ثانياً: خطوات إعداد RTL الكامل بـ stylis-plugin-rtl و Emotion CacheProvider', level: 2 },
    { id: 'bidirectional-theme-switch', title: 'ثالثاً: بناء محول لغات ثنائي الاتجاه (LTR <-> RTL) بدون وميض', level: 2 },
    { id: 'bundle-size-tree-shaking', title: 'رابعاً: تحسين الأداء وتخفيف الحجم: أسرار الـ Tree-shaking الصحيح للمكونات والأيقونات', level: 2 },
    { id: 'mui-vs-tailwind-architectural-showdown', title: 'خامساً: المقارنة المعمارية الفاصلة: متى تختار Material UI ومتى تختار Tailwind CSS؟', level: 2 },
    { id: 'production-checklist', title: 'سادساً: قائمة فحص الإطلاق للإنتاج (Production Readiness Checklist)', level: 2 },
    { id: 'curriculum-conclusion', title: 'سابعاً: الخاتمة وخارطة طريق مهندس الواجهات المتكامل', level: 2 },
  ],
  faq: [
    {
      question: 'ليه الـ Margins والـ Icons مش بتنعكس في MUI بمجرد كتابة dir="rtl" في HTML؟',
      answer: 'لأن محرك Emotion يولد كود CSS مسبقاً بقيم مثل margin-left: 16px، وتغيير dir في المتصفح يقلب اتجاه النصوص فقط ولا يعكس الخصائص الفيزيائية؛ لذلك يلزم إضافة إضافة stylis-plugin-rtl لعكس الخصائص أثناء توليد كود الـ CSS في الذاكرة.',
    },
    {
      question: 'كيف أتجنب تضخم حجم ملف الـ JavaScript الناتج عن استيراد أيقونات MUI؟',
      answer: 'استورد الأيقونات دائماً من المسار المباشر المحدد: import DeleteIcon from "@mui/icons-material/Delete"; بدلاً من import { Delete } from "@mui/icons-material"; لتمكين أدوات البناء مثل Vite من حذف الـ 2000 أيقونة الأخرى غير المستخدمة (Tree-shaking).',
    },
    {
      question: 'أيهما أفضل لبناء لوحة تحكم بنكية: MUI أم Tailwind؟',
      answer: 'MUI هي الخيار الأسرع والأكثر أماناً بنكياً نظراً لجداول البيانات الضخمة المدمجة واكتمال معايير الوصول (A11y)، بينما Tailwind تتفوق إذا كنت تبني موقعاً تسويقياً فريد المظهر أو تحتاج تحكماً بالبكسل فائق التخصيص.',
    },
  ],
  relatedSlugs: [
    'mui-docs-05-theming-create-theme-dark-mode',
    'tailwind-docs-06-dark-mode-rtl-production-optimization',
    'web-performance-core-web-vitals-speed-optimization',
  ],
  seo: {
    title: 'توثيق Material UI الدرس 6: دعم العربية RTL والأداء ومقارنة تيلويند',
    description: 'تعلم كيفية إعداد دعم العربية الكامل RTL في MUI v6 عبر stylis و Emotion Cache، وضغط كود الإنتاج بـ Tree-shaking ومقارنة شاملة مع Tailwind.',
    keywords: ['MUI RTL', 'stylis-plugin-rtl', 'Emotion CacheProvider', 'MUI Tree-shaking', 'MUI vs Tailwind'],
  },
  content: `أهلاً بيك في **الدرس السادس والأخير من مسار توثيق Material UI (MUI v6) بالبلدي**. 👑

وصلنا إلى الدرس الحاسم الذي يضمن لك:
1. أن يظهر تطبيقك باللغة العربية بقمة الأناقة دون أي تشوه أو انعكاسات خاطئة (**Full RTL Support**).
2. أن تحافظ على حجم حزمة مشروعك خفيفة وسريعة في التحميل (**Tree-shaking & Production Performance**).
3. أن تفهم المقارنة الهندسية الصريحة بين **MUI** و **Tailwind CSS** لتتخذ القرار الصحيح في أي شركة أو مشروع قادم.

---

## أولاً: لماذا لا تكفي خاصية dir="rtl" بمفردها مع MUI؟

لو اكتفيت بوضع \`<body dir="rtl">\` في الـ HTML، هتلاحظ مشاكل مزعجة:
- الهوامش (Margins) وبادينج الأيقونات مش بتنعكس.
- أسهم القوائم المنسدلة (Dropdowns) وأزرار التنقل بتشير للاتجاه المعاكس!
- النوافذ الجانبية (Drawers) بتفتح من الجهة الغلط!

**السبب المعماري:**
محرك الـ CSS-in-JS (Emotion) بيولد قواعد CSS صريحة مثل \`margin-left: 16px\`. المتصفح لوحده مش هيغير الكود ده إلا لو تم تمريره على **Plugin خاص باللغات من اليمين إلى اليسار**.

---

## ثانياً: خطوات إعداد RTL الكامل بـ stylis-plugin-rtl و Emotion CacheProvider

لحل المشكلة دي للأبد، مجتمع MUI بيعتمد على حزمتين رسميتين:

\`\`\`bash
npm install rtl-detect stylis stylis-plugin-rtl
\`\`\`

### خطوات الكود المعماري:
1. إنشاء **Emotion Cache** مخصص وموجه للعربية مع إضافة \`stylis-plugin-rtl\`.
2. تغليف التطبيق بـ \`<CacheProvider value={cacheRtl}>\`.
3. ضبط خاصية \`direction: 'rtl'\` في كائن الثيم.

\`\`\`tsx
import React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import CssBaseline from '@mui/material/CssBaseline';

// 1. إنشاء كاش Emotion مخصص لدعم العربية
const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

// 2. ضبط اتجاه الثيم إلى rtl
const rtlTheme = createTheme({
  direction: 'rtl',
  typography: {
    fontFamily: ['Cairo', 'system-ui', 'sans-serif'].join(','),
  },
});

export function RtlAppWrapper({ children }: { children: React.ReactNode }) {
  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={rtlTheme}>
        <div dir="rtl">
          <CssBaseline />
          {children}
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
}
\`\`\`

الآن، كل الهوامش، وكل الأيقونات، وكل القوائم الجانبية، وحتى أسهم الـ Accordion ستنعكس أوتوماتيكياً بنسبة 100% لتناسب القراءة العربية الطبيعية!

---

## ثالثاً: بناء محول لغات ثنائي الاتجاه (LTR <-> RTL) بدون وميض

لو تطبيقك متعدد اللغات (عربي وإنجليزي):
- لما المستخدم يختار العربية: استخدم \`cacheRtl\` و \`direction: 'rtl'\`.
- لما يختار الإنجليزية: استخدم الكاش الافتراضي و \`direction: 'ltr'\`.

\`\`\`tsx
import { useState, useMemo } from 'react';

export function LanguageToggle() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');

  const activeCache = useMemo(() => {
    return lang === 'ar'
      ? createCache({ key: 'muirtl', stylisPlugins: [prefixer, rtlPlugin] })
      : createCache({ key: 'mui' });
  }, [lang]);

  const activeTheme = useMemo(() => {
    return createTheme({
      direction: lang === 'ar' ? 'rtl' : 'ltr',
    });
  }, [lang]);

  return (
    <CacheProvider value={activeCache}>
      <ThemeProvider theme={activeTheme}>
        <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
            تبديل اللغة (الحالية: {lang})
          </button>
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
}
\`\`\`

---

## رابعاً: تحسين الأداء وتخفيف الحجم: أسرار الـ Tree-shaking الصحيح للمكونات والأيقونات

واحدة من أكبر مشاكل المبتدئين في MUI هي بطء تحميل الصفحة بسبب الاستيراد الخاطئ:

### 1. الاستيراد الخاطئ (يدمر الـ Tree-shaking):
\`\`\`tsx
// ❌ خطأ يثقل المشروع: يقوم أحياناً بتحميل مكتبة الأيقونات الضخمة بالكامل في الرام!
import { Button, TextField, Card } from '@mui/material';
import { Delete, Edit, Send } from '@mui/icons-material';
\`\`\`

### 2. الاستيراد المباشر القياسي (Tree-shaking بنسبة 100%):
\`\`\`tsx
// ✅ صح وخفيف جداً: يتم تضمين الكود المستخدم فقط في ملف الـ JS النهائي
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Card from '@mui/material/Card';

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SendIcon from '@mui/icons-material/Send';
\`\`\`

---

## خامساً: المقارنة المعمارية الفاصلة: متى تختار Material UI ومتى تختار Tailwind CSS؟

| وجه المقارنة | Material UI (MUI v6) | Tailwind CSS v4 |
| :--- | :--- | :--- |
| **نوع الأداة** | مكتبة مكونات جاهزة (Component Library) | أداة تنسيق ذرية (Utility-First CSS) |
| **سرعة بدء المشروع** | **فائقة وفورية** (كل شيء مبني مسبقاً) | تتطلب وقتاً لبناء الأزرار والكروت من الصفر |
| **حرية التصميم المخصص** | مقيدة نسبياً بقواعد Material Design | **حرية مطلقة بالبكسل بدون أي قيود** |
| **إمكانية الوصول (A11y)** | **مدمجة ومختبرة في كافة المكونات** | مسؤوليتك أنت كمهندس لضبط ARIA |
| **جداول البيانات والنماذج** | حزم عملاقة جاهزة (\`DataGrid\`, \`Select\`) | تحتاج دمج مكتبات إضافية يدوياً |
| **حجم حزمة الإنتاج** | أثقل نسبياً بسبب محرك Emotion | **بالغة الخفة (Zero-Runtime)** |
| **أفضل سيناريو للاستخدام** | **Dashboards, ERP, B2B SaaS, FinTech** | **Landing Pages, E-commerce, Consumer Apps** |

---

## سادساً: قائمة فحص الإطلاق للإنتاج (Production Readiness Checklist)

قبل رفع مشروعك للسيرفر، تأكد من الآتي:
- [ ] التأكد من وجود \`<CssBaseline />\` في قمة التطبيق.
- [ ] استيراد المكونات والأيقونات من المسار المباشر لدعم الـ Tree-shaking.
- [ ] تفعيل \`stylis-plugin-rtl\` و \`CacheProvider\` لو الموقع يدعم العربية.
- [ ] فحص حقول الإدخال والتأكد من ربطها بـ \`Controller\` من React Hook Form.
- [ ] إزالة أي كود تجريبي لـ \`console.log\` والتأكد من نجاح أمر \`npm run build\`.

---

## سابعاً: الخاتمة وخارطة طريق مهندس الواجهات المتكامل

مبروك يا صديقي! 🎓 لقد أتممت بنجاح **المسار الكامل لتوثيق Material UI (MUI v6) بالبلدي**:
1. فهمت معايير Google Material Design وثورة محرك Pigment CSS وتهيئة CssBaseline.
2. احترفت مكونات التخطيط: Box و Stack و Container وشبكة Grid v2 الحديثة.
3. بنيت المكونات المعيارية: Buttons و Cards و Tables و DataGrid و Chips.
4. صممت نماذج متقدمة ومحمية بـ Zod و React Hook Form.
5. طوعت شخصية الواجهة بالكامل عبر createTheme ودعمت Dark Mode بنعومة.
6. وأخيراً، أطلقت الدعم العربي الكامل RTL وتعرفت على استراتيجيات الأداء للإنتاج.

أنت الآن تمتلك في جعبتك أعتى أدوات الواجهات الأمامية: **HTML5 + CSS3 + Bootstrap 5 + Tailwind CSS v4 + Material UI + React 19**! 🚀
`,
};
