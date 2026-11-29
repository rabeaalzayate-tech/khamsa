export interface YarnDocsChapter {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  topics: string[];
  readTimeMinutes: number;
}

export const YARN_DOCS_CURRICULUM: YarnDocsChapter[] = [
  {
    number: 1,
    slug: 'yarn-docs-01-classic-to-berry-corepack-setup',
    title: 'توثيق Yarn بالبلدي (الدرس 1): من Yarn Classic (v1) إلى Modern Yarn (Berry v4+) وثورة Corepack',
    shortTitle: 'تطور Yarn من Classic لـ Berry v4 وتفعيل Corepack',
    summary:
      'تاريخ Yarn، عيوب Yarn Classic والـ Hoisting، الانتقال إلى Yarn Berry الحديث، تفعيل Corepack المدمج في Node.js، وضبط ملفات الإعداد .yarnrc.yml و yarn.lock الجديد.',
    topics: ['History of Yarn (v1 vs Modern Berry)', 'Why yarn-global is deprecated', 'Corepack Activation & Version Pinning', '.yarnrc.yml Configuration', 'Modern yarn.lock Format'],
    readTimeMinutes: 28,
  },
  {
    number: 2,
    slug: 'yarn-docs-02-plug-and-play-pnp-no-node-modules',
    title: 'توثيق Yarn بالبلدي (الدرس 2): ثورة الـ PnP (Plug\'n\'Play) والتخلص التام من كابوس node_modules',
    shortTitle: 'ثورة الـ PnP والاستغناء عن node_modules وضبط المحررات',
    summary:
      'كيف تلغي تقنية Plug\'n\'Play ملايين الملفات الصغيرة بملف .pnp.cjs واحد، حل اختناق I/O في القرص، إعداد محرر VS Code بـ @yarnpkg/sdks، ومتى تختار PnP مقابل nodeLinker: node-modules.',
    topics: ['Plug\'n\'Play Architecture & .pnp.cjs', 'Eliminating node_modules Disk Bloat', 'Configuring VS Code & TypeScript SDKs', 'nodeLinker Fallback Options', 'PnP Resolution Algorithm'],
    readTimeMinutes: 30,
  },
  {
    number: 3,
    slug: 'yarn-docs-03-zero-installs-offline-cache-ci-cd',
    title: 'توثيق Yarn بالبلدي (الدرس 3): التثبيت الصفري (Zero-Installs)، التخزين المؤقت، وتسريع CI/CD',
    shortTitle: 'التثبيت الصفري Zero-Installs وتسريع CI/CD بدون نت',
    summary:
      'مفهوم Zero-Installs الثوري: تخزين حزم zip في .yarn/cache، الاستنساخ والتشغيل الفوري بدون yarn install، توفير دقائق البناء في GitHub Actions، وضبط ملفات .gitignore.',
    topics: ['Zero-Installs Concept & Workflow', 'Zipped Package Cache (.yarn/cache)', 'Instant Git Clone & Run', 'Optimizing CI/CD Build Times', '.gitignore Rules for Zero-Installs'],
    readTimeMinutes: 26,
  },
  {
    number: 4,
    slug: 'yarn-docs-04-modern-cli-dlx-plugins-system',
    title: 'توثيق Yarn بالبلدي (الدرس 4): أوامر CLI الحديثة، بديل npx عبر yarn dlx، ونظام الـ Plugins المعماري',
    shortTitle: 'أوامر Yarn الحديثة، yarn dlx، ونظام الـ Plugins',
    summary:
      'أوامر Yarn اليومية (yarn up التفاعلي للترقيات)، تشغيل المولدات السحابية بـ yarn dlx، ونظام إضافات Yarn Plugins مثل plugin-interactive-tools وكيفية كتابة إضافات مخصصة.',
    topics: ['Yarn Modern CLI Essentials', 'Interactive Upgrades with yarn up -i', 'Instant Executables with yarn dlx', 'Modular Architecture of Yarn Plugins', 'Custom Team Plugins'],
    readTimeMinutes: 28,
  },
  {
    number: 5,
    slug: 'yarn-docs-05-workspaces-monorepo-turborepo-integration',
    title: 'توثيق Yarn بالبلدي (الدرس 5): مشاريع المونوريبو العملاقة بـ Yarn Workspaces والتكامل مع Turborepo',
    shortTitle: 'مشاريع Monorepo بـ Yarn Workspaces و Turborepo',
    summary:
      'بناء مستودع موحد متعدد الحزم بـ Yarn Workspaces، أوامر yarn workspaces foreach المتوازية، بروتوكولات الربط المحلي workspace:*، والدمج مع Turborepo لسرعة خارقة.',
    topics: ['Yarn Workspaces Setup', 'Parallel Execution with foreach', 'Local Package Protocols (workspace:*)', 'Turborepo & Yarn Integration', 'Monorepo Best Practices'],
    readTimeMinutes: 30,
  },
  {
    number: 6,
    slug: 'yarn-docs-06-constraints-security-publishing-comparison',
    title: 'توثيق Yarn بالبلدي (الدرس 6): فرض سياسات الفريق بـ Constraints، أمان الحزم، النشر، والمقارنة الشاملة',
    shortTitle: 'سياسات الفريق Constraints، الأمان، والنشر المقارن',
    summary:
      'ميزة Yarn Constraints الحصرية لفرض سياسات التبعيات عبر المشروع، فحص الثغرات بـ yarn npm audit، نشر الحزم عبر yarn npm publish، ومقارنة معمارية حاسمة بين Yarn و npm و pnpm و Bun.',
    topics: ['Yarn Constraints Engine (yarn constraints)', 'Security Audits with yarn npm audit', 'Publishing with yarn npm publish', 'Comparative Benchmark: Yarn vs npm vs pnpm vs Bun', 'Engineering Decision Guide'],
    readTimeMinutes: 30,
  },
];
