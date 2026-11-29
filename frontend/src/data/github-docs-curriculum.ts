export interface GitHubDocsChapter {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  topics: string[];
  readTimeMinutes: number;
}

export const GITHUB_DOCS_CURRICULUM: GitHubDocsChapter[] = [
  {
    number: 1,
    slug: 'github-docs-01-ecosystem-ssh-tokens-cli',
    title: 'توثيق GitHub بالبلدي (الدرس 1): بيئة GitHub السحابية، أمان الحسابات بـ SSH و Tokens، وأداة GitHub CLI (gh)',
    shortTitle: 'بيئة GitHub، مفاتيح SSH والتوكنز، وأداة gh CLI',
    summary:
      'بنية GitHub، الفرق بين الحسابات الشخصية والمنظمات (Organizations)، إعداد المصادقة الحديثة بمفاتيح SSH (ed25519) وتوكنز PATs الدقيقة، وإدارة المستودعات بالكامل من التيرمينال عبر أداة GitHub CLI الرسمية (gh).',
    topics: ['Personal vs Organization Accounts', 'SSH Key Authentication (ed25519)', 'Fine-Grained Personal Access Tokens (PATs)', '2FA & Passkey Security', 'GitHub CLI (gh) Command Mastery'],
    readTimeMinutes: 28,
  },
  {
    number: 2,
    slug: 'github-docs-02-issues-projects-v2-discussions',
    title: 'توثيق GitHub بالبلدي (الدرس 2): إدارة المشاريع الاحترافية: الـ Issues، لوحات Projects v2، والـ Discussions',
    shortTitle: 'إدارة المشاريع بـ Issues و Projects v2 ونماذج YAML',
    summary:
      'تنظيم وتتبع مهام الفريق: إنشاء وتخصيص نماذج المشكلات (Issue Templates بـ YAML)، إدارة المشاريع بـ GitHub Projects v2 (لوحات Kanban والجداول التفاعلية)، المعالم (Milestones)، ومنتديات GitHub Discussions.',
    topics: ['Issue Templates with YAML Forms', 'GitHub Projects v2 (Kanban & Table Views)', 'Milestones, Labels & Estimations', 'Automated Project Workflows', 'GitHub Discussions for Community'],
    readTimeMinutes: 30,
  },
  {
    number: 3,
    slug: 'github-docs-03-actions-ci-cd-automation-workflows',
    title: 'توثيق GitHub بالبلدي (الدرس 3): أتمتة الـ CI/CD الشاملة بـ GitHub Actions ومسارات العمل (Workflows)',
    shortTitle: 'أتمتة الـ CI/CD الشاملة بـ GitHub Actions ومسارات العمل',
    summary:
      'بناء مسارات التكامل والنشر المستمر (CI/CD): تشريح محرك GitHub Actions، المشغلات (Triggers)، الوظائف (Jobs) والخطوات، بناء Pipeline متكامل لاختبار وبناء كود React و Next.js، وإدارة المتغيرات السرية (Secrets & Variables).',
    topics: ['GitHub Actions Architecture (Triggers, Jobs, Runners)', 'Automated CI Pipeline (Lint, Typecheck, Test, Build)', 'Secrets & Environment Variables Management', 'Matrix Builds & Artifacts Upload', 'Action Marketplace & Custom Actions'],
    readTimeMinutes: 32,
  },
  {
    number: 4,
    slug: 'github-docs-04-pages-custom-domains-packages',
    title: 'توثيق GitHub بالبلدي (الدرس 4): الاستضافة المجانية بـ GitHub Pages، ربط النطاقات المخصصة، ومسجل Packages',
    shortTitle: 'استضافة GitHub Pages، ربط الدومين، ومسجل Packages',
    summary:
      'نشر مواقع وتطبيقات الواجهات مجاناً عبر GitHub Pages المؤتمت بـ Actions، إعداد النطاقات المخصصة (Custom Domains) وتفعيل شهادات HTTPS التلقائية وضبط سجلات DNS (A Records و CNAME)، واستضافة الحزم الخاصة بـ GitHub Packages.',
    topics: ['Automated Deployment to GitHub Pages', 'Custom Domain Configuration & HTTPS (DNS A/CNAME)', 'GitHub Packages Registry (npm & Docker)', 'Scoped Package Distribution with .npmrc', 'Static vs SPA Routing Solutions'],
    readTimeMinutes: 28,
  },
  {
    number: 5,
    slug: 'github-docs-05-security-dependabot-secret-scanning-codeql',
    title: 'توثيق GitHub بالبلدي (الدرس 5): ترسانة الأمان وسلاسل التوريد: Dependabot، و Secret Scanning، و CodeQL',
    shortTitle: 'ترسانة الأمان: Dependabot و Secret Scanning و CodeQL',
    summary:
      'تأمين كود المؤسسة: أتمتة تحديثات التبعيات وسد الثغرات بـ Dependabot، فحص الكود الساكن واكتشاف الثغرات بـ CodeQL (SAST)، حماية الأسرار ومنع تسريب الـ API Keys بـ Secret Scanning & Push Protection، وسياسات SECURITY.md.',
    topics: ['Automated Dependency Security with Dependabot', 'CodeQL Static Application Security Testing (SAST)', 'Secret Scanning & Push Protection Rules', 'Security Policies & Private Vulnerability Reporting', 'Software Bill of Materials (SBOM)'],
    readTimeMinutes: 30,
  },
  {
    number: 6,
    slug: 'github-docs-06-codespaces-copilot-open-source-mastery',
    title: 'توثيق GitHub بالبلدي (الدرس 6): التطوير السحابي بـ Codespaces، وأسرار المشاريع مفتوحة المصدر (Sponsors)',
    shortTitle: 'التطوير السحابي Codespaces وملفات المشاريع مفتوحة المصدر',
    summary:
      'تشغيل بيئات تطوير سحابية كاملة من المتصفح عبر GitHub Codespaces وملف .devcontainer.json، ملفات التوثيق القياسية (README تفاعلي، CONTRIBUTING، CODE_OF_CONDUCT)، تفعيل الرعاية والدعم بـ GitHub Sponsors، ومقارنة المنصة مع GitLab و Bitbucket.',
    topics: ['Cloud Dev Environments with GitHub Codespaces', 'Dev Containers Specification (.devcontainer.json)', 'Open Source Governance (README, CONTRIBUTING, LICENSE)', 'Monetization & GitHub Sponsors (.github/FUNDING.yml)', 'Enterprise Platform Comparison: GitHub vs GitLab vs Bitbucket'],
    readTimeMinutes: 30,
  },
];
