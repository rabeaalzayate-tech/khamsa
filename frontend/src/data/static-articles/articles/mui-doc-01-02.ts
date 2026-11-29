import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleMuiDoc01: StaticArticle = {
  id: 'static-mui-doc-01',
  slug: 'mui-docs-01-intro-setup-emotion-pigment',
  title: 'توثيق Material UI بالبلدي (الدرس 1): المقدمة، التثبيت مع Vite، محرك Emotion و Pigment CSS، وتجهيز CssBaseline',
  excerpt: 'كل ما تحتاج معرفته عن Material UI v6: فلسفة Google Material Design، التثبيت في مشاريع Vite الحديثة، الفرق بين Emotion ومحرك Pigment CSS الجديد للـ Zero-Runtime، وتهيئة ThemeProvider و CssBaseline.',
  description: 'دليل عملي مفصل يشرح تثبيت وتجهيز Material UI v6 مع React و Vite، محركات التنسيق Emotion و Pigment CSS، ودور CssBaseline و ThemeProvider بالعامية المصرية.',
  category: 'React',
  tags: ['MUI', 'Material UI', 'React', 'Front-End', 'Component Library', 'Design System'],
  keywords: [
    'ماتريال يو آي بالبلدي',
    'Material UI v6 Vite setup',
    'تثبيت mui مع رياكت',
    'Emotion vs Pigment CSS',
    'CssBaseline mui',
    'ThemeProvider mui',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/react-19-architecture.jpg',
  coverAlt: 'توثيق Material UI الدرس 1 التثبيت ومحركات التنسيق و CssBaseline',
  isFeatured: true,
  tableOfContents: [
    { id: 'why-material-ui', title: 'أولاً: إيه هي Material UI وليه هي الخيار الأول لأنظمة الشركات و Dashboards؟', level: 2 },
    { id: 'material-design-philosophy', title: 'ثانياً: فلسفة Google Material Design 3 في تجربة المستخدم', level: 2 },
    { id: 'vite-installation', title: 'ثالثاً: تثبيت حزم MUI v6 الرسمية مع Vite و React خطوة بخطوة', level: 2 },
    { id: 'emotion-vs-pigment', title: 'رابعاً: محركات التنسيق: من Emotion التقليدي إلى ثورة Pigment CSS (Zero-Runtime)', level: 2 },
    { id: 'css-baseline-role', title: 'خامساً: الدور الهندسي الإلزامي لـ CssBaseline في تصفير التنسيقات', level: 2 },
    { id: 'themeprovider-setup', title: 'سادساً: تهيئة ThemeProvider وهيكل نقطة الدخول (Entry Point)', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص المهندس', level: 2 },
  ],
  faq: [
    {
      question: 'هل تثبيت @emotion/react و @emotion/styled إلزامي مع Material UI؟',
      answer: 'نعم في الوضع الافتراضي؛ لأن MUI مبنية تاريخياً على محرك Emotion لتوليد كلاسات CSS-in-JS الديناميكية، أما في MUI v6 فبدأ تقديم محرك Pigment CSS الجديد كبديل بدون وقت تشغيل.',
    },
    {
      question: 'إيه اللي بيحصل لو نسيت أضيف <CssBaseline /> في تطبيقي؟',
      answer: 'ستعاني من فروقات وهوامش متضاربة بين المتصفحات، ولن يتم تفعيل خلفية الثيم والخطوط العالمية المحددة في ThemeProvider بشكل كامل وصحيح.',
    },
    {
      question: 'هل MUI مناسبة للمواقع التسويقية الخفيفة أم للوحات التحكم الضخمة؟',
      answer: 'MUI هي الملك غير المتوج في لوحات التحكم (Admin Dashboards)، وتطبيقات الـ SaaS والشركات والبنوك، نظراً لامتلاكها مئات المكونات المكتملة وجداول البيانات المعقدة وإمكانية الوصول A11y المدمجة.',
    },
  ],
  relatedSlugs: [
    'mui-docs-02-layout-grid-box-stack-container',
    'react-docs-01-mental-model-virtual-dom',
    'tailwind-docs-01-v4-vite-setup-architecture',
  ],
  seo: {
    title: 'توثيق Material UI الدرس 1: التثبيت ومحرك Pigment و CssBaseline',
    description: 'تعلم كيفية تثبيت Material UI v6 مع React و Vite، وفهم محركات التنسيق Emotion و Pigment CSS وتهيئة ThemeProvider باحترافية.',
    keywords: ['Material UI', 'MUI v6', 'React Vite', 'CssBaseline', 'Emotion', 'Pigment CSS'],
  },
  content: `أهلاً بيك في **الدرس الأول من توثيق Material UI (MUI v6) الرسمي بالبلدي على منصة خمسة برمجة**. 🏛️

لو بتشتغل على لوحة تحكم إدارية (Admin Dashboard)، نظام تخطيط موارد شركات (ERP)، تطبيق بنكي، أو منصة SaaS معقدة، فغالباً **Material UI هي أول خيار تبحث عنه في سوق العمل**.

بينما Tailwind CSS بتديك أدوات خام وأنت اللي بتبني منها كل زرار وكارت، MUI بتديك **مكتبة مكونات مكتملة وجاهزة بنسبة 100%**: أزرار، كروت، حقول إدخال، جداول، نوافذ حوارية، وتنبيهات مبنية على معايير شركة جوجل العالمية (Google Material Design).

في هذا الدرس، هنتعلم إزاي نثبت MUI v6 مع React و Vite، وهنفهم محركات التنسيق وتحت الغطاء، ودور \`CssBaseline\` و \`ThemeProvider\` الإلزامي.

---

## أولاً: إيه هي Material UI وليه هي الخيار الأول لأنظمة الشركات و Dashboards؟

Material UI (وتعرف اختصاراً بـ **MUI**) هي أقدم وأشهر مكتبة مكونات في تاريخ React (أكثر من 94,000 نجمة على GitHub).

### مميزاتها الحصرية:
1. **وفرة المكونات المكتملة:** فيها أكثر من 60 مكوناً جاهزاً للاستخدام الفوري ومختبر ضد ملايين السيناريوهات.
2. **إمكانية الوصول (Accessibility A11y):** كل المكونات تدعم قارئات الشاشة والملاحة بلوحة المفاتيح ومعايير WAI-ARIA دون أي مجهود إضافي منك.
3. **نظام ثيمات عملاق (Theming Engine):** يمكنك إعادة تلوين وتغيير شخصية التطبيق بالكامل من خلال كائن ثيم مركزي واحد.
4. **جداول بيانات خارقة (Data Grid):** قدرة على عرض وفرز وتصفية ملايين الصفوف بمرونة وكفاءة.

---

## ثانياً: فلسفة Google Material Design 3 في تجربة المستخدم

MUI مبنية وفق فلسفة **Material Design**:
- العناصر ليها إحساس بالعمق المادي والفيزيائي (Elevation و Shadows و Surfaces).
- تفاعلات حية ناعمة عند النقر عبر تأثير **Ripple Effect** (أمواج الماء المنبثقة عند الضغط على الزرار).
- ألوان دلالية واضحة ومتباينة تريح العين وتوجه انتباه المستخدم للمهام الأساسية.

---

## ثالثاً: تثبيت حزم MUI v6 الرسمية مع Vite و React خطوة بخطوة

في مشروع React مبني بـ Vite:

\`\`\`bash
npm install @mui/material @emotion/react @emotion/styled
\`\`\`

لو عايز تستخدم حزمة الأيقونات الرسمية الضخمة (MUI Icons) التي تضم أكثر من 2,000 أيقونة:
\`\`\`bash
npm install @mui/icons-material
\`\`\`

> [!NOTE]
> حزمتا \`@emotion/react\` و \`@emotion/styled\` هما محرك الـ CSS-in-JS الافتراضي الذي يستخدمه MUI لتوليد وحقن التنسيقات في المتصفح.

---

## رابعاً: محركات التنسيق: من Emotion التقليدي إلى ثورة Pigment CSS (Zero-Runtime)

في الإصدارات السابقة (MUI v4 و v5)، كان الاعتماد كاملاً على **Emotion**:
- **ميزته:** مرونة مطلقة في تمرير متغيرات React props للتنسيق في زمن التشغيل.
- **عيبه:** يستهلك موارد المعالج (Runtime Overhead) في حساب التنسيقات داخل المتصفح، ولا يتوافق بسلاسة مع React Server Components (RSC) في Next.js.

### ثورة Pigment CSS في MUI v6:
في الإصدار السادس v6، قدم فريق MUI محركاً جديداً تماماً اسمه **Pigment CSS**:
- يستخرج التنسيقات في وقت الـ Build مسبقاً (**Zero-Runtime CSS**).
- متوافق 100% مع خوادم React الحديثة.
- يخفف استهلاك الرام في المتصفح ويسرع زمن أول رسم للمحتوى (FCP).

---

## خامساً: الدور الهندسي الإلزامي لـ CssBaseline في تصفير التنسيقات

كل متصفح (كروم، سفاري، فايرفوكس) بيمتلك هوامش وبادينج افتراضي مشوه.
عنصر \`<CssBaseline />\` من MUI هو بمثابة **Modern CSS Reset**:
1. يصفر هوامش الـ \`<body>\`.
2. يضبط حساب الأبعاد بنظام \`box-sizing: border-box\` لكل العناصر.
3. يطبق خط النظام والألوان الخلفية المحددة في الثيم بشكل متناسق.

\`\`\`tsx
import CssBaseline from '@mui/material/CssBaseline';

function App() {
  return (
    <>
      <CssBaseline />
      {/* باقي محتوى تطبيقك هنا */}
    </>
  );
}
\`\`\`

---

## سادساً: تهيئة ThemeProvider وهيكل نقطة الدخول (Entry Point)

الهيكل المعماري السليم لأي تطبيق React يستخدم MUI يبدأ بتغليف التطبيق داخل \`ThemeProvider\`:

\`\`\`tsx
import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Button from '@mui/material/Button';

// 1. إنشاء كائن الثيم
const theme = createTheme({
  palette: {
    primary: {
      main: '#2563eb', // لون أزرق نيلي عصري
    },
    secondary: {
      main: '#06b6d4',
    },
  },
  typography: {
    fontFamily: ['Cairo', 'sans-serif'].join(','),
  },
});

// 2. المكون الرئيسي
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>مرحباً بيك في عالم Material UI v6!</h1>
        <Button variant="contained" color="primary">
          زرار تفاعلي مع تأثير Ripple
        </Button>
      </div>
    </ThemeProvider>
  );
}
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص المهندس

- ثبت دائماً \`@mui/material\` مع محرك التنسيق المناسب.
- لا تبدأ تطبيق MUI بدون وضع \`<CssBaseline />\` في قمة الشجرة.
- غلف تطبيقك بـ \`<ThemeProvider theme={theme}>\` لتمتلك تحكماً مركزياً في ألوان وخطوط المشروع.
- ثبت \`@mui/icons-material\` للوصول لآلاف الأيقونات الرسمية المتناسقة مع أحجام الخطوط.

في **الدرس القادم (الدرس 2)**، هنتعلم: **عناصر التخطيط والهيكل: تشريح Box وخاصية sx، التوزيع السريع بـ Stack، التوسيط بـ Container، وبناء التجاوب عبر شبكة Grid v2 الحديثة.** 🚀
`,
};

export const articleMuiDoc02: StaticArticle = {
  id: 'static-mui-doc-02',
  slug: 'mui-docs-02-layout-grid-box-stack-container',
  title: 'توثيق Material UI بالبلدي (الدرس 2): عناصر التخطيط والهيكل: Box و Stack و Container وشبكة Grid v2',
  excerpt: 'عناصر الهيكلة والتخطيط في MUI: المكون متعدد الأشكال Box مع قوة خاصية sx، تنظيم العناصر بـ Stack، سنترة المحتوى بـ Container، وبناء التجاوب الحديث بشبكة Grid v2.',
  description: 'دليل عملي يشرح مكونات التخطيط Layout في Material UI v6: كيفية استخدام Box وخاصية sx، التوزيع المرن بـ Stack، واستخدام Grid v2 لبناء شبكات متجاوبة بالعامية المصرية.',
  category: 'React',
  tags: ['MUI', 'Material UI', 'React', 'Layout', 'Grid v2', 'Flexbox'],
  keywords: [
    'تخطيط ماتريال يو آي',
    'MUI Box component sx',
    'MUI Stack spacing',
    'MUI Grid v2 responsive',
    'MUI Container maxWidth',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 25,
  coverImage: '/images/articles/react-19-architecture.jpg',
  coverAlt: 'توثيق Material UI الدرس 2 عناصر التخطيط Box و Stack و Grid v2',
  isFeatured: true,
  tableOfContents: [
    { id: 'box-component-sx', title: 'أولاً: المكون متعدد الأشكال Box وقوة خاصية sx السحرية', level: 2 },
    { id: 'stack-component', title: 'ثانياً: مكون Stack: التوزيع الرأسي والأفقي السريع مع الفواصل والفراغات', level: 2 },
    { id: 'container-component', title: 'ثالثاً: مكون Container وسنترة المحتوى وفق نقاط التجاوب', level: 2 },
    { id: 'grid2-revolution', title: 'رابعاً: شبكة Grid v2 الحديثة: 12 عمود متجاوب بنظام Mobile-First', level: 2 },
    { id: 'responsive-sx-values', title: 'خامساً: التجاوب الذكي داخل خاصية sx عبر الكائنات والمصفوفات', level: 2 },
    { id: 'layout-composition-example', title: 'سادساً: مشروع تطبيقي: بناء هيكل لوحة تحكم متكامل (Dashboard Layout)', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة ومقارنة سريعة بين عناصر التخطيط', level: 2 },
  ],
  faq: [
    {
      question: 'إيه الفرق الحقيقي بين خاصية style العادية وخاصية sx في MUI؟',
      answer: 'خاصية style تقبل كود CSS نقي فقط، بينما sx ترتبط مباشرة بالثيم: فتتيح لك كتابة bgcolor: "primary.main" واستخدام أرقام المسافات p: 3 (التي تعني 24 بكسل)، وكتابة نقاط التجاوب داخل الكائن مباشرة.',
    },
    {
      question: 'ليه المكون Box بيعتبر Polymorphic Component؟',
      answer: 'لأنه يمكن أن يتحول لأي عنصر HTML عبر خاصية component؛ فكتابة <Box component="section"> تولد <section> في DOM بدلاً من <div> الافتراضية مع الاحتفاظ بكافة مميزات sx.',
    },
    {
      question: 'ما الفرق بين Grid v1 القديم و Grid v2 الحديث في MUI؟',
      answer: 'Grid v2 حل مشاكل الهوامش السالبة المتداخلة تماماً، وأصبح يعتمد على CSS Grid و Flexbox الحديث بمعدل كود أقل بكثير واستغناء عن مفهوم item المربك.',
    },
  ],
  relatedSlugs: [
    'mui-docs-01-intro-setup-emotion-pigment',
    'mui-docs-03-core-components-buttons-cards-tables',
    'css-docs-05-flexbox-deep-dive',
  ],
  seo: {
    title: 'توثيق Material UI الدرس 2: عناصر التخطيط Box و Stack و Grid v2',
    description: 'تعلم بناء هياكل وتخطيطات متجاوبة في React باستخدام MUI v6: تشريح Box و sx prop، التوزيع بـ Stack، وشبكة الأعمدة الحديثة Grid v2.',
    keywords: ['MUI Layout', 'MUI Box sx', 'MUI Stack', 'MUI Grid v2', 'Material Design Layout'],
  },
  content: `أهلاً بيك في **الدرس الثاني من توثيق Material UI بالبلدي**. 📐

في تطبيقات الـ React الحقيقية، أنت نادراً ما تحتاج تكتب وسوم \`<div>\` فارغة وتنسقها يدوياً. MUI بتقدملك حزمة متكاملة من **مكونات التخطيط (Layout Components)** المصممة لحل أعقد مشكلات التوزيع والتجاوب بأسطر معدودة.

النهارده هنتعرف على الأربعة الكبار: **\`Box\`**، **\`Stack\`**، **\`Container\`**، والجيل الجديد كلياً **\`Grid v2\`**.

---

## أولاً: المكون متعدد الأشكال Box وقوة خاصية sx السحرية

الـ **\`Box\`** هو اللبنة الأساسية لأي شيء في MUI. في الأصل هو عنصر \`<div>\`، لكنه يمتلك قدرات خارقة:

### 1. خاصية التحول (Polymorphism):
تقدر تخليه يتحول لأي وسم HTML تريده لدعم المعايير الدلالية (Semantic HTML):
\`\`\`tsx
<Box component="section">أنا وسم section دلالي</Box>
<Box component="nav">أنا شريط تنقل</Box>
<Box component="footer">أنا تذييل الصفحة</Box>
\`\`\`

---

### 2. قوة خاصية \`sx\`:
خاصية \`sx\` هي قلب MUI النابض. بتسمحلك تكتب تنسيقات ترتبط مباشرة بكائن الثيم:

\`\`\`tsx
<Box
  sx={{
    p: 3,                  // Padding: 3 * 8px = 24px
    mb: 2,                 // Margin Bottom: 2 * 8px = 16px
    bgcolor: 'primary.main', // لون من باليت الثيم مباشرة
    color: 'primary.contrastText', // لون النص المتباين المريح للعين
    borderRadius: 3,       // استدارة الحواف المتناسقة مع الثيم
    boxShadow: 2,          // مستوى الظل الثاني
    '&:hover': {           // دعم الحالات التفاعلية مباشرة!
      bgcolor: 'primary.dark',
    },
  }}
>
  صندوق مهندس بدقة فائقة
</Box>
\`\`\`

---

## ثانياً: مكون Stack: التوزيع الرأسي والأفقي السريع مع الفواصل والفراغات

لو عندك مجموعة عناصر (مثل صف أزرار أو قائمة كروت رأسية) وعايز ترتبها بمسافات متساوية بدون ما تحسب Margin لكل عنصر، مكون **\`Stack\`** هو الحل السحري المعتمد على Flexbox:

\`\`\`tsx
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';

export function ActionToolbar() {
  return (
    // direction="row" للتوزيع الأفقي (أو "column" للرأسي)
    // spacing={2} مسافة 16 بكسل بين كل عنصر والتالي
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      divider={<Divider orientation="vertical" flexItem />}
      alignItems="center"
    >
      <Button variant="contained">تأكيد الإجراء</Button>
      <Button variant="outlined">حفظ كمسودة</Button>
      <Button variant="text" color="error">إلغاء</Button>
    </Stack>
  );
}
\`\`\`

---

## ثالثاً: مكون Container وسنترة المحتوى وفق نقاط التجاوب

الـ **\`Container\`** هو الصندوق الحاوي الكبير لصفحتك. هو اللي بيضمن إن المحتوى ميمتش لآخر الشاشة على شاشات الديسكتوب العريضة ويفضل مسنتر في منتصف الرؤية:

\`\`\`tsx
import Container from '@mui/material/Container';

export function PageWrapper() {
  return (
    // maxWidth="lg" تعني عرض أقصى 1200px
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <h1>محتوى الصفحة الرئيسي المسنتر بعناية</h1>
    </Container>
  );
}
\`\`\`

خيارات \`maxWidth\` تشمل: \`'xs'\` (444px), \`'sm'\` (600px), \`'md'\` (900px), \`'lg'\` (1200px), \`'xl'\` (1536px), أو \`false\` للعرض الكامل.

---

## رابعاً: شبكة Grid v2 الحديثة: 12 عمود متجاوب بنظام Mobile-First

في MUI v6، تم إطلاق **Grid v2** كبديل نهائي لشبكة Grid v1 القديمة.
ميزتها الأساسية إنك مش محتاج تكتب \`container\` على الأب و \`item\` على الابن؛ كل عنصر بقى ذكي تلقائياً:

\`\`\`tsx
import Grid from '@mui/material/Grid2';
import Paper from '@mui/material/Paper';

export function ResponsiveDashboard() {
  return (
    // container يحدد الحاوية، و spacing={3} يحدد المسافات البينية (24px)
    <Grid container spacing={3}>
      
      {/* كارت يأخذ الشاشة كاملة على الموبايل (12) ونصفها على التابلت والديسكتوب (6) */}
      <Grid size={{ xs: 12, md: 6 }}>
        <Paper sx={{ p: 3, textAlign: 'center' }}>التقرير المالي</Paper>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Paper sx={{ p: 3, textAlign: 'center' }}>إحصائيات المستخدمين</Paper>
      </Grid>

      {/* 3 كروت في الصف على الشاشات الكبيرة (كل كارت 4 من 12) */}
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <Paper sx={{ p: 2 }}>مبيعات اليوم</Paper>
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <Paper sx={{ p: 2 }}>الطلبات المعلقة</Paper>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 4 }}>
        <Paper sx={{ p: 2 }}>معدل التحويل</Paper>
      </Grid>

    </Grid>
  );
}
\`\`\`

---

## خامساً: التجاوب الذكي داخل خاصية sx عبر الكائنات والمصفوفات

تقدر تغير أي قيمة تنسيقية بحسب حجم الشاشة داخل \`sx\` مباشرة دون كتابة أي Media Queries:

\`\`\`tsx
<Box
  sx={{
    // على الموبايل: عرض كامل، على التابلت: 400px، على الديسكتوب: 600px
    width: { xs: '100%', sm: 400, md: 600 },
    // على الموبايل: خط 14px، على الشاشات الكبيرة: 18px
    fontSize: { xs: '0.875rem', md: '1.125rem' },
    // إخفاء العنصر على الموبايل وإظهاره كـ block على الديسكتوب
    display: { xs: 'none', md: 'block' },
  }}
>
  مربع يتكيف تلقائياً مع أبعاد الشاشة
</Box>
\`\`\`

---

## سادساً: مشروع تطبيقي: بناء هيكل لوحة تحكم متكامل (Dashboard Layout)

تعال نجمع المكونات الأربعة في هيكل صفحة إدارية:

\`\`\`tsx
import React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';

export function DashboardHeader() {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }} dir="rtl">
      
      {/* 1. رأس الصفحة بـ Stack */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" color="text.primary">
            لوحة الإدارة والتحكم
          </Typography>
          <Typography variant="body2" color="text.secondary">
            مرحباً بك مجدداً في منصة خمسة برمجة بالبلدي
          </Typography>
        </Box>
        <Button variant="contained" color="primary">
          + إضافة مقال جديد
        </Button>
      </Stack>

      {/* 2. شبكة الإحصائيات بـ Grid v2 */}
      <Grid container spacing={3}>
        {[
          { title: 'الدروس المنشورة', value: '122 درس' },
          { title: 'الطلاب النشطين', value: '14,250' },
          { title: 'المشاريع المكتملة', value: '10 مشاريع' },
          { title: 'نسبة الإنجاز', value: '98.4%' },
        ].map((stat, idx) => (
          <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={idx}>
            <Paper elevation={1} sx={{ p: 3, borderRadius: 3, textAlign: 'right' }}>
              <Typography variant="caption" color="text.secondary" fontWeight="bold">
                {stat.title}
              </Typography>
              <Typography variant="h5" fontWeight="black" color="primary.main" sx={{ mt: 1 }}>
                {stat.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

    </Container>
  );
}
\`\`\`

---

## سابعاً: الخلاصة ومقارنة سريعة بين عناصر التخطيط

| المكون | وظيفته المعمارية | متى تستخدمه؟ |
| :--- | :--- | :--- |
| **\`Box\`** | حاوية عامة متعددة الأشكال مدعومة بـ \`sx\` | لتنسيق أي عنصر فريد بديل لـ \`<div>\` |
| **\`Stack\`** | تنظيم عناصر في بعد واحد (صف أو عمود) | للأزرار، القوائم، وتوزيع البطاقات البسيطة |
| **\`Container\`** | تحديد العرض الأقصى وتوسيط الصفحة | كغلاف رئيسي لكل صفحة في موقعك |
| **\`Grid v2\`** | شبكة ثنائية الأبعاد بنظام 12 عمود | للوحات التحكم والكروت المعقدة متعددة الأعمدة |

في **الدرس القادم (الدرس 3)**، هنبني المكونات التفاعلية: **الأزرار Button بأنماطها، تشريح كروت Card، الجداول التفاعلية مع DataGrid، وشارات Badges و Chips.** 🚀
`,
};
