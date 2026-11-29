import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleGitHubDoc03: StaticArticle = {
  id: 'static-github-docs-03-actions-ci-cd-automation-workflows',
  slug: 'github-docs-03-actions-ci-cd-automation-workflows',
  title: "توثيق GitHub بالبلدي (الدرس 3): أتمتة الـ CI/CD الشاملة بـ GitHub Actions ومسارات العمل (Workflows)",
  excerpt: "معمارية محرك GitHub Actions، بناء مسار CI متكامل لاختبار وبناء كود React و Next.js، وإدارة المتغيرات السرية وحماية الفروع.",
  description: "دليل شامل لبناء خطوط الإنتاج السحابية CI/CD بـ GitHub Actions: أتمتة الاختبارات، إدارة Secrets، وحماية الفروع بالعامية المصرية.",
  category: 'Front-End',
  tags: ['GitHub', 'SSH', 'CLI', 'Security', 'DevOps', 'Tooling'],
  keywords: [
    'github شرح عربي',
    'ربط ssh مع github',
    'ما هي توكنز github pats',
    'شرح github cli gh',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: "توثيق GitHub بالبلدي (الدرس 3): أتمتة الـ CI/CD الشاملة بـ GitHub Actions ومسارات العمل (Workflows)",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "actions-architecture-triggers",
        "title": "أولاً: معمارية GitHub Actions: المشغلات (Triggers)، الوظائف (Jobs)، والـ Runners",
        "level": 2
    },
    {
        "id": "workflow-syntax-anatomy",
        "title": "ثانياً: تشريح ملف مسار العمل بـ YAML (.github/workflows) خطوة بخطوة",
        "level": 2
    },
    {
        "id": "building-react-ci-pipeline",
        "title": "ثالثاً: حماية المستودع بربط الـ CI مع فحص الفروع (Required Status Checks)",
        "level": 2
    },
    {
        "id": "secrets-and-environments",
        "title": "رابعاً: إدارة المتغيرات السرية والبيئات (Secrets & Variables)",
        "level": 2
    },
    {
        "id": "matrix-builds-caching",
        "title": "خامساً: تسريع المسارات بـ Matrix Builds والكاش الذكي",
        "level": 2
    },
    {
        "id": "artifacts-marketplace",
        "title": "سادساً: رفع المخرجات (Artifacts Upload)",
        "level": 2
    },
    {
        "id": "summary-ci-best-practices",
        "title": "سابعاً: الخلاصة وقواعد أتمتة الـ CI/CD للشركات",
        "level": 2
    }
],
  faq: [
    {
        "question": "كيف تحمي كود الإنتاج من الانهيار باستخدام GitHub Actions؟",
        "answer": "بربط مسار العمل بخاصية Required Status Checks في الفروع، بحيث يُقفل زر دمج الـ PR تلقائياً إذا فشل أي اختبار أو فحص للأنواع."
    },
    {
        "question": "كيف يتعامل GitHub مع المفاتيح المخزنة في Secrets؟",
        "answer": "يقوم بتشفيرها بأمان تام، ويحقنها في بيئة التشغيل كمتغيرات سرية، ويخفي قيمتها تلقائياً من شاشات السجلات (Logs) برمز ***."
    }
],
  relatedSlugs: [
    'git-docs-01-architecture-internals-object-database',
    'git-docs-05-github-workflows-prs-code-reviews-ci',
  ],
  seo: {
    title: "توثيق GitHub بالبلدي (الدرس 3): أتمتة الـ CI/CD الشاملة بـ GitHub Actions ومسارات العمل (Workflows)",
    description: "دليل شامل لبناء خطوط الإنتاج السحابية CI/CD بـ GitHub Actions: أتمتة الاختبارات، إدارة Secrets، وحماية الفروع بالعامية المصرية.",
    keywords: ['GitHub ecosystem', 'SSH ed25519 setup', 'GitHub CLI gh', 'Personal Access Tokens'],
  },
  content: `أهلاً بيك في **الدرس الثالث من توثيق GitHub الكامل بالبلدي**. ⚡

في عالم البرمجيات الحديث، لا يمكن الوثوق بالذاكرة البشرية وحدها:
- "هل شغلت الاختبارات قبل ما تعمل push؟ نسيت!"
- "هل الكود متوافق مع معايير TypeScript؟ نسيت أعمل build!"
- "مين هينشر النسخة الجديدة على السيرفر؟ فلان واخد إجازة النهاردة!"

هنا بتظهر أعظم قوة تمتلكها منصة GitHub: **GitHub Actions**.
محرك سحابي فائق القوة للأتمتة والـ **CI/CD** (التكامل المستمر والنشر المستمر - Continuous Integration & Continuous Deployment).

في هذا الدرس، هنشرح معمارية GitHub Actions بالتفصيل، إزاي تبني مسار فحص واختبار كامل لتطبيقات React / Next.js، إزاي تدير الأسرار والمتغيرات البيئية بأمان، وإزاي توفر ساعات من وقت البناء باستخدام الكاش الذكي.

---

## أولاً: معمارية GitHub Actions: المشغلات (Triggers)، الوظائف (Jobs)، والـ Runners

أي مسار عمل (Workflow) في GitHub Actions يتكون من 4 أركان أساسية:

\`\`\`text
[ 1. المشغل (Event / Trigger) ]
  └── حدث يقع على GitHub (مثل: git push، فتح Pull Request، أو موعد زمني)
                   │
                   ▼
[ 2. مسار العمل (Workflow) ]
  └── ملف YAML موجود داخل مجلد .github/workflows/
                   │
                   ▼
[ 3. الوظائف (Jobs) ]
  └── مجموعات من الخطوات تنفذ على أجهزة افتراضية (تعمل بالتوازي أو التتالي)
                   │
                   ▼
[ 4. الخطوات (Steps) والخوادم (Runners) ]
  └── سيرفر سحابي حقيقي (Ubuntu أو Windows أو macOS) يشغل الأوامر خطوة بخطوة
\`\`\`

### 1. المشغلات الشائعة (Triggers):
- **\`on: push\`:** يعمل عند رفع كود على فروع معينة (مثل \`main\`).
- **\`on: pull_request\`:** يعمل عند فتح أو تحديث أي Pull Request لاختبار الكود قبل الدمج.
- **\`on: schedule\`:** يعمل في مواعيد محددة بنظام Cron (مثلاً كل يوم الساعة 2 صباحاً).
- **\`on: workflow_dispatch\`:** يضع لك زراً في صفحة GitHub لتشغيل المسار يدوياً متى أردت!

### 2. الخوادم السحابية (Runners):
سيرفرات حقيقية توفرها لك GitHub مجاناً (أو بخطط مدفوعة) لتنفيذ كودك:
- \`ubuntu-latest\` (الأسرع والأكثر استخداماً للويب).
- \`windows-latest\` (لتطبيقات .NET و Windows).
- \`macos-latest\` (لبناء تطبيقات iOS و macOS بـ Xcode).

---

## ثانياً: تشريح ملف مسار العمل بـ YAML (.github/workflows) خطوة بخطوة

كل مسار عمل يتم تعريفه في ملف بصيغة YAML داخل مسار: **\`.github/workflows/<workflow-name>.yml\`**.

### الهيكل الأساسي النموذجي:

\`\`\`yaml
name: CI Quality Pipeline

# 1. متى يعمل المسار؟
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

# 2. الصلاحيات الأمنية للمسار
permissions:
  contents: read

# 3. الوظائف التي سيتم تنفيذها
jobs:
  verify:
    name: Run Tests and Typecheck
    runs-on: ubuntu-latest

    steps:
      # الخطوة 1: استنساخ كود المستودع داخل السيرفر السحابي
      - name: Checkout repository
        uses: actions/checkout@v4

      # الخطوة 2: تثبيت بيئة Node.js
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm' # كاش تلقائي لحزم npm لتسريع البناء!

      # الخطوة 3: تثبيت الحزم بدقة وبسرعة
      - name: Install dependencies
        run: npm ci

      # الخطوة 4: فحص الكود بالـ Linter
      - name: Run ESLint
        run: npm run lint

      # الخطوة 5: فحص الأنواع بـ TypeScript
      - name: Verify TypeScript types
        run: npx tsc --noEmit

      # الخطوة 6: تشغيل اختبارات الوحدة
      - name: Run Unit Tests
        run: npm test

      # الخطوة 7: بناء الكود النهائي للإنتاج
      - name: Build Application
        run: npm run build
\`\`\`

---

## ثالثاً: حماية المستودع بربط الـ CI مع فحص الفروع (Required Status Checks)

بمجرد إنشاء الملف السابق ورفعه للمستودع:
1. أي زميل يفتح Pull Request جديد، سيظهر له في أسفل الـ PR قسم تفاعلي: **CI Quality Pipeline is running...**.
2. يقوم سيرفر Ubuntu بتشغيل الخطوات السبع.
3. إذا نجحت جميع الخطوات -> تظهر علامة الصح الخضراء الموثوقة (**All checks have passed**).
4. إذا فشل اختبار واحد أو كان هناك خطأ في TypeScript -> تظهر علامة خطأ حمراء ويتم **قفل زر الدمج تلقائياً** لحماية كود الإنتاج من الانهيار!

---

## رابعاً: إدارة المتغيرات السرية والبيئات (Secrets & Variables)

في تطبيقاتك الحقيقية، تحتاج للتعامل مع مفاتيح حساسة:
- مفاتيح قواعد البيانات (Database Connection Strings).
- توكنز Stripe أو Supabase أو AWS.
- مفاتيح الـ API السرية.

> ⚠️ **كارثة كبرى:** إياك أن تضع أي مفتاح سري كنص مباشر (Hardcoded) داخل ملف الـ YAML أو كود المشروع!

### الطريقة الصحيحة عبر GitHub Secrets:
1. اذهب لإعدادات المستودع: \`Settings -> Secrets and variables -> Actions\`.
2. اضغط على **New repository secret**.
3. ضع اسم المفتاح وقيمته (مثلاً: الاسم \`DATABASE_URL\` والقيمة السرية).
4. بمجرد الحفظ، تقوم GitHub بتشفير المفتاح ولن يتمكن أي شخص (حتى أنت) من قراءة قيمته مجدداً!

### كيف تستخدم السر داخل ملف الـ Workflow؟
\`\`\`yaml
      - name: Deploy to Cloud
        run: npm run deploy
        env:
          DATABASE_URL: \${{ secrets.DATABASE_URL }}
          STRIPE_SECRET_KEY: \${{ secrets.STRIPE_SECRET_KEY }}
\`\`\`
يقوم GitHub بحقن القيمة داخل المتغير البيئي أثناء التشغيل فقط، وفي شاشات السجلات (Logs)، إذا حاول أي أمر طباعة القيمة، يقوم GitHub بإخفائها تلقائياً واستبدالها بنجوم (\`***\`) لحمايتك من أي تسريب!

---

## خامساً: تسريع المسارات بـ Matrix Builds والكاش الذكي

### 1. ميزة الـ Matrix Builds:
هل تريد التأكد من أن مكتبتك تعمل بشكل مثالي على عدة إصدارات من Node.js (مثلاً Node 18 و 20 و 22) وعلى عدة أنظمة تشغيل (Ubuntu و Windows و macOS) في نفس الوقت؟
بدل كتابة 9 مسارات عمل، سطرين فقط يصنعون المعجزة:

\`\`\`yaml
    strategy:
      matrix:
        node-version: [18.x, 20.x, 22.x]
        os: [ubuntu-latest, windows-latest]
\`\`\`
يقوم GitHub بتشغيل **6 سيرفرات افتراضية بالتوازي في نفس اللحظة** لاختبار كل التوليفات دفعة واحدة!

---

## سادساً: رفع المخرجات (Artifacts Upload)

إذا قام مسار العمل ببناء ملفات الإنتاج (\`dist/\`) أو تقارير تغطية الاختبارات (Coverage Reports)، يمكنك جعل GitHub يحتفظ بهذه الملفات وتنزيلها كملف \`.zip\` من صفحة الـ Actions:

\`\`\`yaml
      - name: Upload build artifacts
        uses: actions/upload-artifact@v4
        with:
          name: production-build
          path: dist/
          retention-days: 14
\`\`\`

---

## سابعاً: الخلاصة وقواعد أتمتة الـ CI/CD للشركات

\`\`\`text
قواعد ذهبية لمهندس الـ CI/CD:
  1. اجعل مسار الـ CI يعمل على كل Pull Request لمنع تسرب الأكواد المكسورة.
  2. استخدم npm ci بدلاً من npm install لضمان التثبيت الدقيق من lockfile.
  3. خزّن المفاتيح الحساسة دائماً في GitHub Secrets.
  4. استغل ميزة cache: 'npm' لتسريع وقت تنفيذ المسار وتوفير دقائق السيرفرات.
\`\`\`

في الدرس القادم، هنتعلم **الاستضافة المجانية بـ GitHub Pages، ربط النطاقات المخصصة، ومسجل الحزم GitHub Packages**! 🚀`,
};

export const articleGitHubDoc04: StaticArticle = {
  id: 'static-github-docs-04-pages-custom-domains-packages',
  slug: 'github-docs-04-pages-custom-domains-packages',
  title: "توثيق GitHub بالبلدي (الدرس 4): الاستضافة المجانية بـ GitHub Pages، ربط النطاقات المخصصة، ومسجل Packages",
  excerpt: "النشر التلقائي لتطبيقات الواجهات على GitHub Pages بـ Actions، ربط الدومين المخصص مع HTTPS و DNS، وحل فخ 404، ومسجل GitHub Packages.",
  description: "دليل استضافة مواقع الفرونت إند مجاناً بـ GitHub Pages، إعداد النطاقات الخاصة، وحل مشاكل توجيه SPA، ومشاركة الحزم بـ Packages بالعامية المصرية.",
  category: 'Front-End',
  tags: ['GitHub', 'Projects', 'Issues', 'Kanban', 'Management'],
  keywords: [
    'github issues شرح عربي',
    'شرح github projects v2',
    'نماذج issue template yaml',
    'إدارة المشاريع على github',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: "توثيق GitHub بالبلدي (الدرس 4): الاستضافة المجانية بـ GitHub Pages، ربط النطاقات المخصصة، ومسجل Packages",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "github-pages-architecture",
        "title": "أولاً: كيف تعمل استضافة GitHub Pages؟",
        "level": 2
    },
    {
        "id": "automated-pages-deployment",
        "title": "ثانياً: النشر التلقائي لتطبيقات Vite و Next.js بـ GitHub Actions",
        "level": 2
    },
    {
        "id": "custom-domains-dns-https",
        "title": "ثالثاً: ربط النطاقات المخصصة (Custom Domains) وضبط سجلات DNS",
        "level": 2
    },
    {
        "id": "spa-routing-solution",
        "title": "رابعاً: حل فخ صفحة 404 الشهيرة في تطبيقات الصفحة الواحدة (SPA Routing)",
        "level": 2
    },
    {
        "id": "github-packages-registry",
        "title": "خامساً: مسجل حزم GitHub Packages: استضافة حزم npm الخاصة بمؤسستك",
        "level": 2
    },
    {
        "id": "authenticating-packages",
        "title": "سادساً: الخلاصة وقائمة فحص النشر السحابي",
        "level": 2
    }
],
  faq: [
    {
        "question": "ليه بيظهر خطأ 404 عند عمل Refresh في تطبيق React على GitHub Pages؟",
        "answer": "لأن خادم Pages يبحث عن ملف HTML بالمسار المطلوب ولا يجده؛ ويحل ذلك بوضع ملف 404.html يعيد توجيه الرابط تلقائياً لـ index.html."
    },
    {
        "question": "ما فائدة مسجل GitHub Packages للمؤسسات؟",
        "answer": "يتيح استضافة حزم npm وحاويات Docker الخاصة بالشركة مجاناً وبأمان ومشاركتها بين تطبيقات الفريق بضوابط صلاحيات دقيقة."
    }
],
  relatedSlugs: [
    'github-docs-03-actions-ci-cd-automation-workflows',
    'git-docs-05-github-workflows-prs-code-reviews-ci',
  ],
  seo: {
    title: "توثيق GitHub بالبلدي (الدرس 4): الاستضافة المجانية بـ GitHub Pages، ربط النطاقات المخصصة، ومسجل Packages",
    description: "دليل استضافة مواقع الفرونت إند مجاناً بـ GitHub Pages، إعداد النطاقات الخاصة، وحل مشاكل توجيه SPA، ومشاركة الحزم بـ Packages بالعامية المصرية.",
    keywords: ['GitHub Projects v2', 'GitHub Issue Forms YAML', 'Milestones', 'GitHub Discussions'],
  },
  content: `أهلاً بيك في **الدرس الرابع من توثيق GitHub الكامل بالبلدي**. 🌐

بعد ما بنيت تطبيق الواجهات الأمامية بتاعك بـ React أو Next.js أو HTML/CSS، الخطوة الطبيعية هي أنك عايز ترفعه على الإنترنت عشان العالم يشوفه، أو تشاركه في الـ Portfolio بتاعك، أو توري العميل النتيجة الحية!

منصة GitHub بتقدم لك خدمة استضافة سحابية مجانية فائقة السرعة اسمها **GitHub Pages**، تدعم شهادات الأمان (HTTPS) تلقائياً، وتسمح لك بربط دومين مخصص باسمك (Custom Domain).
كمان بتقدم لك خدمة ثانية غاية في الأهمية اسمها **GitHub Packages** لاستضافة حزم npm وحاويات Docker الخاصة بمؤسستك بأمان تام.

في هذا الدرس، هنتعلم إزاي تؤتمت نشر تطبيقاتك على GitHub Pages عبر GitHub Actions، إزاي تربط دومين خاص بضبط سجلات DNS، إزاي تحل فخ صفحة 404 الشهير في تطبيقات SPA، وإزاي تنشر حزمك الخاصة على GitHub Packages.

---

## أولاً: كيف تعمل استضافة GitHub Pages؟

**GitHub Pages** هي خدمة استضافة للمواقع الثابتة (Static Sites).
- تأخذ ملفات الـ HTML و CSS و JavaScript والصور وتضعها على شبكة توزيع محتوى سحابية سريعة جداً (CDN).
- عنوان الموقع الافتراضي يكون بالصيغة:
  \`https://<username>.github.io/<repository-name>/\`
- تدعم شهادات الأمان SSL/TLS المجانية تلقائياً ليعمل موقعك بـ \`https://\` دون أي تكلفة.

---

## ثانياً: النشر التلقائي لتطبيقات Vite و Next.js بـ GitHub Actions

في الماضي، كان المطورون يضطرون لبناء الكود يدوياً ورفعه على فرع اسمه \`gh-pages\`.
اليوم، المعيار الرسمي المعتمد من GitHub هو **نشر مخرجات البناء السحابية مباشرة عبر GitHub Actions** دون الحاجة لإنشاء أي فروع إضافية!

### خطوات إعداد النشر التلقائي:
1. اذهب لإعدادات المستودع: \`Settings -> Pages\`.
2. في قسم **Build and deployment -> Source**، اختر: **GitHub Actions**.
3. أنشئ ملف مسار العمل في مشروعك (\`.github/workflows/deploy-pages.yml\`):

\`\`\`yaml
name: Deploy Frontend to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: true

jobs:
  build-and-deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build Application
        run: npm run build

      - name: Setup GitHub Pages
        uses: actions/configure-pages@v5

      - name: Upload Pages Artifact
        uses: actions/upload-pages-artifact@v3
        with:
          # حدد مجلد ناتج البناء (dist لتطبيقات Vite، أو out لتطبيقات Next.js Export)
          path: './dist'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
\`\`\`

بمجرد عمل Push لفرع \`main\`، سيقوم GitHub ببناء التطبيق ونشره على الإنترنت في ثوانٍ معدودة، وستجد رابط موقعك الحي يظهر تلقائياً في صفحة المشروع!

---

## ثالثاً: ربط النطاقات المخصصة (Custom Domains) وضبط سجلات DNS

بدلاً من العنوان الافتراضي \`myuser.github.io/myapp\`، يمكنك ربط موقعك بنطاقك الخاص (مثلاً: \`portfolio.myname.dev\` أو \`www.mycoolsite.com\`).

### خطوات ربط الدومين في لوحة إدارة الـ DNS (مثل Cloudflare أو GoDaddy أو Namecheap):

1. **إذا كان نطاقاً فرعياً (Subdomain مثل \`portfolio.myname.dev\`):**
   - أضف سجل من نوع **CNAME**:
     - **Name / Host:** \`portfolio\`
     - **Target / Value:** \`<username>.github.io\`
2. **إذا كان نطاقاً رئيسياً (Apex Domain مثل \`mycoolsite.com\`):**
   - أضف 4 سجلات من نوع **A Records** تشير إلى عناوين IP الرسمية لـ GitHub Pages:
     - \`185.199.108.153\`
     - \`185.199.109.153\`
     - \`185.199.110.153\`
     - \`185.199.111.153\`

### في إعدادات GitHub:
1. اذهب إلى \`Settings -> Pages -> Custom domain\`.
2. اكتب الدومين واضغط **Save**.
3. سيقوم GitHub بالتحقق من سجلات الـ DNS، وتوليد ملف \`CNAME\` تلقائياً.
4. فعّل خيار **Enforce HTTPS** لضمان التشفير الإجباري الآمن لموقعك.

---

## رابعاً: حل فخ صفحة 404 الشهيرة في تطبيقات الصفحة الواحدة (SPA Routing)

في تطبيقات React أو Vue التي تستخدم التوجيه من جانب العميل (Client-Side Routing زي React Router)، إذا دخل المستخدم على رابط داخلي مباشر مثل \`mysite.com/dashboard\` وضغط Refresh:
سيرفر GitHub Pages سيبحث عن ملف اسمه \`dashboard.html\` ولن يجده، فيعرض للمستخدم صفحة **404 Not Found**!

### حل المشكلة المعماري:
سيرفر GitHub Pages مصمم للبحث عن ملف اسمه \`404.html\`.
يمكنك وضع سكربت إعادة التوجيه الشهير داخل \`404.html\` في مجلد \`public/\` ليعيد توجيه المستخدم تلقائياً إلى \`index.html\` مع الحفاظ على مسار الصفحة، لتقوم مكتبة React Router باستعادة الصفحة بسلاسة دون أي خطأ!

---

## خامساً: مسجل حزم GitHub Packages: استضافة حزم npm الخاصة بمؤسستك

إذا كانت شركتك تطور مكتبة مكونات UI مشتركة ولا ترغب في نشرها للعامة على npmjs.com، أو كانت تكلفة حسابات npm الخاصة مرتفعة:
منصة **GitHub Packages** توفر لك مسجل حزم مدمج مجاناً داخل مستودع مؤسستك!

### 1. تسمية الحزمة بنطاق المنظمة في \`package.json\`:
\`\`\`json
{
  "name": "@mycompany/ui-core",
  "version": "1.0.0",
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  }
}
\`\`\`

### 2. إعداد ملف \`.npmrc\` للمصادقة:
\`\`\`ini
# توجيه حزم المنظمة إلى مسجل GitHub
@mycompany:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=\${GITHUB_TOKEN}
\`\`\`

### 3. نشر الحزمة بأمر واحد:
\`\`\`bash
npm publish
\`\`\`
ستظهر الحزمة فوراً في تبويب **Packages** داخل مستودع مؤسستك، ويمكن لأي مشروع آخر في الشركة تثبيتها واستيرادها بأمان تام!

---

## سادساً: الخلاصة وقائمة فحص النشر السحابي

\`\`\`text
قائمة فحص المهندس للاستضافة والنشر:
  [ ] استخدم مسار GitHub Actions الحديث لنشر GitHub Pages بدلاً من فرع gh-pages القديم.
  [ ] تأكد من تحديد المسار الأساسي (base path) في ملف vite.config.ts إذا لم تكن تستخدم Custom Domain.
  [ ] فعّل خيار Enforce HTTPS بعد ربط الدومين المخصص.
  [ ] استغل GitHub Packages لاستضافة حزم المنظمة الخاصة دون تكاليف إضافية.
\`\`\`

في الدرس القادم، هنتعمق في **ترسانة الأمان وسلاسل التوريد: Dependabot، و Secret Scanning، وفحص الكود بـ CodeQL**! 🚀`,
};
