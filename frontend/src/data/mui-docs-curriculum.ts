export interface MuiDocChapter {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  topics: string[];
  readTimeMinutes: number;
}

export const MUI_DOCS_CURRICULUM: MuiDocChapter[] = [
  {
    number: 1,
    slug: 'mui-docs-01-intro-setup-emotion-pigment',
    title: 'توثيق Material UI بالبلدي (الدرس 1): المقدمة، التثبيت مع Vite، محرك Emotion و Pigment CSS، وتجهيز CssBaseline',
    shortTitle: 'المقدمة وتثبيت MUI v6 ومحركات التنسيق و CssBaseline',
    summary:
      'فلسفة تصميم Google Material Design، تثبيت حزم @mui/material، محرك Emotion ومحرك Pigment CSS الجديد للـ Zero-Runtime، وتهيئة ThemeProvider و CssBaseline في React.',
    topics: ['Google Material Design Principles', 'MUI v6 Package Installation', 'Emotion vs Pigment CSS (Zero-Runtime)', 'CssBaseline Setup', 'ThemeProvider Wrapping'],
    readTimeMinutes: 26,
  },
  {
    number: 2,
    slug: 'mui-docs-02-layout-grid-box-stack-container',
    title: 'توثيق Material UI بالبلدي (الدرس 2): عناصر التخطيط والهيكل: Box و Stack و Container وشبكة Grid v2',
    shortTitle: 'عناصر التخطيط: Box و Stack و Container و Grid v2',
    summary:
      'تشريح المكون متعدد الأشكال Box مع خاصية sx، إدارة التوزيع الرأسي والأفقي بـ Stack، سنترة المحتوى بـ Container، وبناء التجاوب عبر شبكة Grid v2 الحديثة.',
    topics: ['Box Component & sx Prop', 'Stack Alignment & Spacing', 'Container MaxWidth', 'Grid v2 Responsive System', 'Breakpoints (xs..xl)'],
    readTimeMinutes: 25,
  },
  {
    number: 3,
    slug: 'mui-docs-03-core-components-buttons-cards-tables',
    title: 'توثيق Material UI بالبلدي (الدرس 3): مكونات الواجهات الأساسية: الأزرار، البطاقات، الجداول، والشارات',
    shortTitle: 'المكونات الأساسية: Buttons و Cards و Tables و Badges',
    summary:
      'بناء الأزرار بأنماطها (contained, outlined, text) مع الأيقونات، تشريح كروت Card مع CardHeader و CardActions، الجداول المعيارية و DataGrid، وشارات Badges و Chips.',
    topics: ['Button Variants & Loading States', 'Card, CardContent & CardActions', 'Table, TableHead & TableRow', 'Badges & Interactive Chips', 'MUI Icons Integration'],
    readTimeMinutes: 28,
  },
  {
    number: 4,
    slug: 'mui-docs-04-forms-inputs-select-validation',
    title: 'توثيق Material UI بالبلدي (الدرس 4): النماذج وحقول الإدخال والتحقق مع React Hook Form و Zod',
    shortTitle: 'النماذج و TextField والتحقق مع React Hook Form',
    summary:
      'احتراف حقل TextField بأنماطه الثلاثة (outlined, filled, standard)، القوائم المنسدلة Select، مربعات الاختيار Checkbox و Switch، والتحقق الصارم مع React Hook Form و Zod.',
    topics: ['TextField (Outlined vs Filled vs Standard)', 'Select & MenuItem Dropdowns', 'Checkbox, RadioGroup & Switch', 'InputAdornment for Icons', 'Integration with React Hook Form & Zod'],
    readTimeMinutes: 28,
  },
  {
    number: 5,
    slug: 'mui-docs-05-theming-create-theme-dark-mode',
    title: 'توثيق Material UI بالبلدي (الدرس 5): تخصيص الثيم بـ createTheme، تخصيص المكونات، والوضع الليلي (Dark Mode)',
    shortTitle: 'تخصيص الثيم بـ createTheme و Dark Mode',
    summary:
      'إعادة تشكيل ألوان البراند بـ palette، تخصيص الخطوط Typography، استبدال التنسيقات الافتراضية عبر component overrides، وتفعيل الوضع الليلي السلس التلقائي واليدوي.',
    topics: ['createTheme Function Architecture', 'Palette & Semantic Colors Customization', 'Typography Scale & Custom Arabic Fonts', 'Component Overrides & Default Props', 'Native Dark Mode with CssVarsProvider'],
    readTimeMinutes: 28,
  },
  {
    number: 6,
    slug: 'mui-docs-06-rtl-arabic-performance-production',
    title: 'توثيق Material UI بالبلدي (الدرس 6): الدعم العربي الكامل (RTL) بـ Stylis، تحسين الأداء، ومقارنة شاملة مع Tailwind',
    shortTitle: 'دعم العربية RTL، تحسين الأداء للإنتاج، ومقارنة مع Tailwind',
    summary:
      'تهيئة دعم العربية RTL باستخدام stylis-plugin-rtl و Emotion CacheProvider، تقنيات Tree-shaking لضغط كود الإنتاج، والمقارنة الهندسية الشاملة بين MUI و Tailwind CSS.',
    topics: ['Full Arabic RTL Setup with stylis-plugin-rtl', 'Emotion CacheProvider Configuration', 'Bundle Size Optimization & Tree-shaking', 'MUI vs Tailwind CSS Comparative Architecture', 'Summary & Production Checklist'],
    readTimeMinutes: 30,
  },
];
