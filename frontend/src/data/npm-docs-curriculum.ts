export interface NpmDocChapter {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  topics: string[];
  readTimeMinutes: number;
}

export const NPM_DOCS_CURRICULUM: NpmDocChapter[] = [
  {
    number: 1,
    slug: 'npm-docs-01-intro-architecture-package-json',
    title: 'توثيق npm بالبلدي (الدرس 1): كيف يعمل مدير الحزم، تشريح package.json، وأنواع الـ Dependencies',
    shortTitle: 'كيف يعمل npm وتشريح package.json وأنواع التبعيات',
    summary:
      'إيه هو npm وليه هو عصب الويب، رحلة تثبيت الحزم من السيرفر لمجلد node_modules، تشريح package.json، والفرق الحاسم بين dependencies و devDependencies و peerDependencies.',
    topics: ['NPM Registry Architecture', 'node_modules & Dependency Tree', 'package.json Anatomy', 'dependencies vs devDependencies', 'peerDependencies & optionalDependencies'],
    readTimeMinutes: 26,
  },
  {
    number: 2,
    slug: 'npm-docs-02-semantic-versioning-semver-lockfile',
    title: 'توثيق npm بالبلدي (الدرس 2): الترميز الدلالي للإصدارات (SemVer): لغز الـ Caret والـ Tilde، وسر package-lock.json',
    shortTitle: 'الترميز الدلالي (SemVer) وسر package-lock.json',
    summary:
      'قواعد SemVer الثلاثية (MAJOR.MINOR.PATCH)، فك لغز الـ Caret (^) والـ Tilde (~)، شجرة التبعيات الدقيقة، وبصمات التشفير SHA-512 في package-lock.json لمنع هجمات التسميم.',
    topics: ['Semantic Versioning (MAJOR.MINOR.PATCH)', 'Caret (^) vs Tilde (~)', 'Lockfile Integrity & Hashes', 'npm ci vs npm install', 'Deterministic Builds in CI/CD'],
    readTimeMinutes: 25,
  },
  {
    number: 3,
    slug: 'npm-docs-03-cli-scripts-npx-execution',
    title: 'توثيق npm بالبلدي (الدرس 3): احتراف أوامر CLI، تشغيل السكربتات (npm run)، وقوة أداة npx',
    shortTitle: 'أوامر CLI وسكربتات npm run وقوة npx',
    summary:
      'أهم أوامر CLI اليومية (install, update, uninstall, prune, link)، أسرار قسم scripts وخطافات pre و post، والمتغيرات البيئية، وتشغيل الحزم السحابية الفورية دون تنصيب عبر npx.',
    topics: ['Essential NPM CLI Commands', 'Custom npm scripts & Hooks', 'Life-cycle hooks (pre/post)', 'Cross-platform Scripts with cross-env', 'NPX Instant Package Execution'],
    readTimeMinutes: 28,
  },
  {
    number: 4,
    slug: 'npm-docs-04-security-audits-vulnerabilities-overrides',
    title: 'توثيق npm بالبلدي (الدرس 4): أمان الحزم، فحص الثغرات بـ npm audit، وحل تعارضات الشجرة بـ overrides',
    shortTitle: 'أمان الحزم وفحص الثغرات (npm audit) وخاصية overrides',
    summary:
      'فهم مستويات خطورة الثغرات (Low, Moderate, High, Critical)، متى تستخدم npm audit fix ومتى تتجنبها، وحل التبعيات المكسورة وتثبيت إصدارات مكتبات الأبناء عبر overrides.',
    topics: ['npm audit & Vulnerability Severity', 'npm audit fix & Breaking Changes', 'Supply Chain Attacks & Typosquatting', 'Dependency Overrides (overrides field)', 'Resolving Peer Dependency Conflicts'],
    readTimeMinutes: 28,
  },
  {
    number: 5,
    slug: 'npm-docs-05-workspaces-monorepo-modern-alternatives',
    title: 'توثيق npm بالبلدي (الدرس 5): إدارة المشاريع العملاقة بـ npm Workspaces (Monorepo) ومقارنة pnpm و Yarn و Bun',
    shortTitle: 'مشاريع Monorepo بـ npm Workspaces ومقارنة pnpm و Bun',
    summary:
      'بناء مستودع واحد يضم عدة تطبيقات ومكتبات مشتركة عبر npm Workspaces، مشاركة الأكواد المحلية، ومقارنة هندسية شاملة مع مديري الحزم الحديثة (pnpm مع Hard Links، و Bun فائق السرعة).',
    topics: ['Monorepo Concept & Benefits', 'npm Workspaces Configuration', 'Local Package Linking', 'Symlinks vs Hard Links', 'Comparative Breakdown: npm vs pnpm vs Yarn vs Bun'],
    readTimeMinutes: 28,
  },
  {
    number: 6,
    slug: 'npm-docs-06-publishing-packages-npmrc-ci-cd',
    title: 'توثيق npm بالبلدي (الدرس 6): إنشاء ونشر أول حزمة مفتوحة المصدر على npmjs.com، ضبط .npmrc، والـ CI/CD',
    shortTitle: 'نشر حزمتك على npmjs.com، ملف .npmrc، وأتمتة CI/CD',
    summary:
      'خطوات بناء مكتبة قابلة للاستيراد بـ TypeScript و ESM/CJS، إنشاء حساب npm، نشر الحزم العامة والمحمية بنطاق Scoped (@myorg/pkg)، إعدادات .npmrc، وأتمتة النشر عبر GitHub Actions.',
    topics: ['Building Publishable Library (TSup/Rollup)', 'package.json exports (ESM & CJS)', 'Scoped Packages (@org/pkg)', '.npmrc Configuration & Auth Tokens', 'Automated Publishing with GitHub Actions'],
    readTimeMinutes: 30,
  },
];
