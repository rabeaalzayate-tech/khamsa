export interface BootstrapDocChapter {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  topics: string[];
  readTimeMinutes: number;
}

export const BOOTSTRAP_DOCS_CURRICULUM: BootstrapDocChapter[] = [
  {
    number: 1,
    slug: 'bootstrap-docs-01-intro-grid-system',
    title: 'توثيق Bootstrap 5 بالبلدي (الدرس 1): المقدمة، التثبيت، والـ Grid System والـ Breakpoints من الصفر',
    shortTitle: 'المقدمة وشبكة الـ Grid System والـ Breakpoints الستة',
    summary:
      'إيه هو Bootstrap وليه لسه مطلوب في سوق العمل، طرق التثبيت عبر CDN و NPM، تشريح شبكة الـ 12 عمود، الـ Container والـ Row والـ Col، نقاط التجاوب Breakpoints، والمسافات البينية Gutters.',
    topics: ['CDN vs NPM Setup', '12-Column Grid', 'Container vs Container-Fluid', 'Breakpoints (sm..xxl)', 'Gutters (g-*, gx-*, gy-*)'],
    readTimeMinutes: 26,
  },
  {
    number: 2,
    slug: 'bootstrap-docs-02-utilities-spacing-colors',
    title: 'توثيق Bootstrap 5 بالبلدي (الدرس 2): فئات المساعدة (Utilities)، المسافات، الألوان، ونظام Flexbox',
    shortTitle: 'فئات المساعدة Utilities والمسافات والألوان و Flexbox',
    summary:
      'قواعد تسمية أدوات المسافات (m, p, mx, my)، منظومة الألوان الدلالية (primary, success, danger)، أدوات العرض Display، محاذاة وتوزيع Flexbox الجاهزة، وأدوات الظلال والحدود.',
    topics: ['Spacing Syntax (m-*, p-*)', 'Theme Colors & Text/Bg', 'Display & Visibility', 'Flexbox Utilities', 'Borders & Shadows'],
    readTimeMinutes: 25,
  },
  {
    number: 3,
    slug: 'bootstrap-docs-03-components-cards-buttons-tables',
    title: 'توثيق Bootstrap 5 بالبلدي (الدرس 3): مكونات الواجهات الأساسية: الأزرار، البطاقات، الجداول، والتنبيهات',
    shortTitle: 'مكونات الواجهة: Buttons و Cards و Tables و Alerts',
    summary:
      'بناء وتخصيص الأزرار مع الحالات والمقاسات، تشريح الكروت الحديثة (Cards) مع الرأس والتذييل والمجموعات، الجداول الميسرة المتجاوبة، شارات Badges، وتنبيهات Alerts قابلة للإغلاق.',
    topics: ['Buttons & Button Groups', 'Cards Architecture', 'Responsive & Striped Tables', 'Badges & Alerts', 'Close Button'],
    readTimeMinutes: 28,
  },
  {
    number: 4,
    slug: 'bootstrap-docs-04-interactive-modals-offcanvas',
    title: 'توثيق Bootstrap 5 بالبلدي (الدرس 4): المكونات التفاعلية وجافاسكريبت: Modals و Offcanvas و Accordion و Tooltips',
    shortTitle: 'المكونات التفاعلية: Modals و Offcanvas و Accordion',
    summary:
      'التحكم في النوافذ المنبثقة Modal بالـ HTML Data Attributes وبـ JavaScript API، القوائم الجانبية المنزلقة Offcanvas، الأكورديون القابل للطي، وتفعيل Popper.js للـ Tooltips و Popovers.',
    topics: ['Modal Data Attributes & JS API', 'Offcanvas Sidebar', 'Accordion & Collapse', 'Tooltips & Popovers', 'Toast Notifications'],
    readTimeMinutes: 28,
  },
  {
    number: 5,
    slug: 'bootstrap-docs-05-navbars-forms-validation',
    title: 'توثيق Bootstrap 5 بالبلدي (الدرس 5): أشرطة التنقل الذكية (Navbar)، القوائم المنسدلة، والنماذج والتحقق',
    shortTitle: 'أشرطة التنقل (Navbar) والنماذج والتحقق (Validation)',
    summary:
      'بناء أشرطة تنقل متجاوبة قابلة للطي (Responsive Collapsible Navbar)، القوائم المنسدلة Dropdowns، تنسيق النماذج بـ Floating Labels، التحقق الأصلي، ورسائل الخطأ والنجاح.',
    topics: ['Responsive Navbar', 'Dropdowns Integration', 'Form Controls & Floating Labels', 'Input Groups & Checks/Radios', 'Bootstrap Client-Side Validation'],
    readTimeMinutes: 28,
  },
  {
    number: 6,
    slug: 'bootstrap-docs-06-customization-sass-rtl-darkmode',
    title: 'توثيق Bootstrap 5 بالبلدي (الدرس 6): التخصيص عبر Sass، الوضع الليلي (Dark Mode)، ودعم العربية الكامل (RTL)',
    shortTitle: 'تخصيص Sass، ومتغيرات CSS، و Dark Mode، والدعم الكامل لـ RTL',
    summary:
      'تعديل متغيرات Sass لإعادة تشكيل Bootstrap بما يناسب علامتك التجارية، استخدام متغيرات CSS في الإصدار 5.3، تفعيل الوضع الليلي بـ data-bs-theme، والتحويل للغة العربية عبر bootstrap.rtl.min.css.',
    topics: ['Sass Theming & Override', 'CSS Custom Properties v5.3', 'Native Dark Mode Engine', 'Full RTL Arabic Support', 'Production Optimization'],
    readTimeMinutes: 30,
  },
];
