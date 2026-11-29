export interface TailwindDocChapter {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  topics: string[];
  readTimeMinutes: number;
}

export const TAILWIND_DOCS_CURRICULUM: TailwindDocChapter[] = [
  {
    number: 1,
    slug: 'tailwind-docs-01-v4-vite-setup-architecture',
    title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 1): معمارية الإصدار الجديد والتكامل المباشر مع Vite و React',
    shortTitle: 'معمارية Tailwind v4 والتكامل مع Vite و React',
    summary:
      'محرك Oxide المبني بـ Rust، تثبيت @tailwindcss/vite بدون PostCSS، الاستغناء عن tailwind.config.js، كتابة @import "tailwindcss" وسر الـ @theme الجديد في CSS.',
    topics: ['Tailwind v4 vs v3 Architecture', 'Oxide Engine (Rust)', 'Vite Plugin Setup (@tailwindcss/vite)', 'Zero-Config Philosophy', '@theme Directives in CSS'],
    readTimeMinutes: 26,
  },
  {
    number: 2,
    slug: 'tailwind-docs-02-core-utility-system-design-tokens',
    title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 2): منظومة الـ Utilities، مقياس المسافات، الألوان والتجاوب',
    shortTitle: 'منظومة Utilities ومقياس المسافات والألوان والتجاوب',
    summary:
      'فلسفة Utility-First، حسابات المسافات Spacing الرياضية، منظومة الألوان وتعديلها بمتغيرات CSS، القيم المخصصة Arbitrary Values [120px]، ونقاط التجاوب Mobile-First.',
    topics: ['Utility-First Philosophy', 'Spacing Scale Math (p-*, m-*)', 'Color Palette & Semantic Tokens', 'Arbitrary Values [value]', 'Responsive Breakpoints (sm..2xl)'],
    readTimeMinutes: 25,
  },
  {
    number: 3,
    slug: 'tailwind-docs-03-react-dynamic-classes-cn-pattern',
    title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 3): التعامل مع كلاسات React الديناميكية وحل دالة cn السحرية',
    shortTitle: 'الكلاسات الديناميكية في React ودالة cn السحرية',
    summary:
      'فخ الـ Content Scanner ومخاطر تجزيء النصوص، صياغة جداول الـ Lookup Tables الآمنة، واستخدام clsx مع tailwind-merge لبناء دالة cn() القياسية لمنع تضارب التنسيق.',
    topics: ['Content Scanner & Purging Traps', 'Why Dynamic String Interpolation Fails', 'Lookup Objects Pattern', 'clsx & tailwind-merge Integration', 'The cn() Utility Function'],
    readTimeMinutes: 28,
  },
  {
    number: 4,
    slug: 'tailwind-docs-04-cva-reusable-component-architecture',
    title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 4): بناء أنظمة التصميم ومكتبات المكونات بـ cva (زي shadcn/ui)',
    shortTitle: 'معمارية المكونات وأنظمة التصميم بـ cva',
    summary:
      'هندسة المكونات القابلة لإعادة الاستخدام بـ Class Variance Authority، بناء أزرار Buttons وحقول إدخال وكروت بكافة أشكالها ومقاساتها، وتمرير الـ Refs و className باحترافية.',
    topics: ['Class Variance Authority (cva)', 'Variants & Compound Variants', 'Building Production Button & Input', 'Forwarding Refs & Prop Typing', 'shadcn/ui Architecture Principles'],
    readTimeMinutes: 28,
  },
  {
    number: 5,
    slug: 'tailwind-docs-05-interactive-states-group-peer-animations',
    title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 5): حالات التفاعل المتقدمة في React: group و peer والتحريك',
    shortTitle: 'حالات التفاعل المتقدمة: group و peer والأنيميشن',
    summary:
      'ربط تفاعل العناصر الأب والأبناء بـ group و group-hover، النماذج المتقدمة والعناوين التفاعلية Floating Labels بـ peer، والانتقالات الناعمة Transitions والتحريك بـ Keyframes.',
    topics: ['Hover, Focus-Visible, Active & Disabled', 'Parent-Child Interactions with group', 'Sibling Form Styling with peer', 'Floating Labels in React', 'Transitions & Custom Keyframe Animations'],
    readTimeMinutes: 28,
  },
  {
    number: 6,
    slug: 'tailwind-docs-06-dark-mode-rtl-production-optimization',
    title: 'توثيق Tailwind CSS v4 بالبلدي (الدرس 6): الوضع الليلي (Dark Mode)، دعم العربية RTL، وضغط الإنتاج',
    shortTitle: 'الوضع الليلي Dark Mode، دعم العربية RTL، والإنتاج',
    summary:
      'محرك Dark Mode في React عبر سياق الحالة Context والتخزين المحلي، القواعد الذهبية للغة العربية واستخدام Start و End، وفحص الأداء وتحسين كود الإنتاج بأحدث الممارسات.',
    topics: ['Dark Mode System with dark: Variant', 'React Dark Mode Context & LocalStorage', 'Full RTL Arabic Alignment (ms/me/ps/pe)', 'Production Optimization & Zero-Runtime CSS', 'Summary & Frontend Architect Roadmap'],
    readTimeMinutes: 30,
  },
];
