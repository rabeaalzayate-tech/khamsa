import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleNpmDoc05: StaticArticle = {
  id: 'static-npm-doc-05',
  slug: 'npm-docs-05-workspaces-monorepo-modern-alternatives',
  title: 'توثيق npm بالبلدي (الدرس 5): إدارة المشاريع العملاقة بـ npm Workspaces (Monorepo) ومقارنة pnpm و Yarn و Bun',
  excerpt: 'بناء وإدارة مشاريع المونوريبو العملاقة باستخدام npm Workspaces، مشاركة الأكواد المحلية بـ Symlinks، ومقارنة هندسية شاملة مع بدائل العصر الحديث (pnpm, Yarn, Bun).',
  description: 'دليل شامل لاحتراف بنية المونوريبو Monorepo بـ npm Workspaces، تنظيم مكتبات الكود المشترك، وفهم الفروق التقنية مع pnpm و Bun بالعامية المصرية.',
  category: 'Front-End',
  tags: ['npm', 'Workspaces', 'Monorepo', 'pnpm', 'Bun', 'Architecture'],
  keywords: [
    'npm workspaces شرح عربي',
    'ما هو المونوريبو monorepo',
    'الفرق بين npm و pnpm',
    'مقارنة pnpm و bun و npm',
    'مشاركة الكود بين المشاريع npm',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: 'توثيق npm الدرس 5 مساحات العمل Workspaces والمونوريبو ومقارنة pnpm و Bun',
  isFeatured: true,
  tableOfContents: [
    { id: 'monorepo-concept', title: 'أولاً: ما هو مفهوم المونوريبو (Monorepo) ولماذا تحتاجه الشركات الكبرى؟', level: 2 },
    { id: 'npm-workspaces-setup', title: 'ثانياً: تهيئة npm Workspaces خطوة بخطوة في ملف package.json الرئيسي', level: 2 },
    { id: 'internal-package-linking', title: 'ثالثاً: ربط الحزم الداخلية وتطوير مكتبة مشتركة واستيرادها محلياً', level: 2 },
    { id: 'running-workspace-scripts', title: 'رابعاً: تشغيل الأوامر والسكربتات عبر مساحات العمل بذكاء (--workspace / --workspaces)', level: 2 },
    { id: 'symlinks-vs-hardlinks', title: 'خامساً: كيف يدير npm الروابط الرمزية (Symlinks) وتحديات استهلاك المساحة', level: 2 },
    { id: 'modern-alternatives-comparison', title: 'سادساً: مقارنة هندسية حاسمة: npm vs pnpm vs Yarn Modern vs Bun', level: 2 },
    { id: 'summary-decision-tree', title: 'سابعاً: الخلاصة وشجرة اتخاذ القرار: متى تختار كل أداة؟', level: 2 },
  ],
  faq: [
    {
      question: 'يعني إيه Monorepo وإيه الفرق بينه وبين Multi-repo؟',
      answer: 'المونوريبو هو وضع عدة مشاريع وتطبيقات ومكتبات مشتركة في مستودع Git واحد لتسهيل مشاركة الكود ومزامنة التحديثات، بينما Multi-repo يضع كل تطبيق في مستودع مستقل تماماً.',
    },
    {
      question: 'ليه بنضيف private: true في ملف package.json الرئيسي في المونوريبو؟',
      answer: 'لمنع نشر المجلد الجذري للمونوريبو بالخطأ إلى مسجل npm العام، لأن الـ Root وظيفته فقط إدارة مساحات العمل الداخلية وتوحيد التبعيات.',
    },
    {
      question: 'ليه pnpm بيوفر مساحة ضخمة على الهارد ديسك مقارنة بـ npm؟',
      answer: 'لأن pnpm يستخدم نظام الـ Hard Links مع متجر مركزي واحد في جهازك، حيث يتم تحميل إصدار الحزمة مرة واحدة فقط مهما تكرر استخدامها عبر مئات المشاريع.',
    },
  ],
  relatedSlugs: [
    'npm-docs-01-intro-architecture-package-json',
    'npm-docs-03-cli-scripts-npx-execution',
    'npm-docs-06-publishing-packages-npmrc-ci-cd',
  ],
  seo: {
    title: 'توثيق npm الدرس 5: مشاريع Monorepo بـ npm Workspaces ومقارنة pnpm و Bun',
    description: 'تعلم إدارة المشاريع العملاقة باستخدام npm Workspaces، ربط الحزم المشتركة بدون نشر، ومقارنة هندسية شاملة مع pnpm و Bun.',
    keywords: ['npm workspaces', 'monorepo', 'pnpm vs npm', 'bun package manager', 'symlinks', 'hard links'],
  },
  content: `أهلاً بيك في **الدرس الخامس من توثيق npm بالبلدي**. 🏗️

في المشاريع الكبيرة (Enterprise Applications)، نادراً ما بنبني المشروع ككتلة واحدة ضخمة (Monolith) في مجلد واحد، أو بنفصل كل جزء في مستودع مستقل تماماً (Multi-repo) يعذب الفريق في مزامنة التحديثات. هنا بيظهر حل هندسي قوي جداً اسمه **المونوريبو (Monorepo)**، و npm بيوفر ميزة مدمجة اسمها **npm Workspaces**.

كمان في رحلتنا كمهندسين برمجيات حديثين، لازم نكون عارفين البدائل المنافسة لـ npm زي **pnpm** و **Yarn** و **Bun**، وليه ناس كتير بتفضلهم في مشاريع معينة.

في هذا الدرس، هنتعلم بالبلدي إزاي تبني Monorepo متكامل بـ npm Workspaces، تشارك الأكواد محلياً بين تطبيقاتك بدون نشر على الإنترنت، وهنقارن هندسياً بين أحدث مديري الحزم في العالم.

---

## أولاً: ما هو مفهوم المونوريبو (Monorepo) ولماذا تحتاجه الشركات الكبرى؟

### 1. الفرق بين Monolith و Multi-repo و Monorepo

- **المونوليث (Monolith):** مشروع واحد فيه كل حاجة (الفرونت إند والباك إند واللوحة الإدارية) مدمجين في كود واحد و Dependencies واحدة. المشكلة هنا: تضارب الحزم، بطء الـ Build، وصعوبة العمل لفرق متعددة.
- **تعدد المستودعات (Multi-repo):** كل تطبيق أو مكتبة لها مستودع Git خاص ومستقل. المشكلة: لو عندك مكتبة UI مشتركة بين تطبيق الموبايل وموقع الويب، أي تعديل في زرار أو لون بيتطلب: تعديل المكتبة -> رفعها لـ npm -> انتظار الـ CI/CD -> تحديث الـ version في التطبيق الأول -> تحديثه في التطبيق الثاني. كابوس مزامنة وتكرار مجهود!
- **المونوريبو (Monorepo):** مستودع Git واحد يضم مشاريع وحزم متعددة ومنفصلة منطقياً، مع إمكانية مشاركة التبعيات وتطوير الحزم المشتركة معاً في نفس الوقت بـ Local Symlinks!

### 2. مميزات العمل بنظام Workspaces
1. **كود مشترك فوري (Instant Code Sharing):** بتعدل في دالة أو كومبوننت في حزمة الـ \`ui\` المشتركة، تلاقي التعديل ظهر في نفس اللحظة في تطبيق الـ Web وتطبيق الـ Admin Dashboard بدون أي Build خارجي أو نشر على npm.
2. **إدارة مركزية للتبعيات (Single Root lockfile):** ملف \`package-lock.json\` واحد في جذر المشروع يضمن توافق كافة التطبيقات والحزم مع بعضها.
3. **أمر واحد لبناء الكل (Orchestration):** تقدر تشغل سكربت الاختبارات أو الـ Linting لكل التطبيقات والحزم بأمر واحد: \`npm run test --workspaces\`.

---

## ثانياً: تهيئة npm Workspaces خطوة بخطوة في ملف package.json الرئيسي

لإنشاء هيكل Monorepo بـ npm، بنعمل مجلد رئيسي بنسميه مثلاً \`my-enterprise-monorepo\`، وبننشئ جواه ملف \`package.json\` في الـ Root:

\`\`\`json
{
  "name": "my-enterprise-monorepo",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev:web": "npm run dev --workspace=web",
    "dev:admin": "npm run dev --workspace=admin",
    "build": "npm run build --workspaces",
    "lint": "npm run lint --workspaces"
  },
  "devDependencies": {
    "prettier": "^3.4.0",
    "typescript": "^5.7.0"
  }
}
\`\`\`

> 💡 **قاعدة أمان مهمة:** لازم تضيف \`"private": true\` في الـ Root \`package.json\` لمنع نشر المونوريبو بالخطأ كحزمة عامة على npmjs.com!

### هيكل المجلدات النموذجي:

\`\`\`text
my-enterprise-monorepo/
├── package.json          (Root package.json يحدد workspaces)
├── package-lock.json     (ملف القفل الموحد لكل مساحات العمل)
├── node_modules/         (الحزم المشتركة والروابط الرمزية للحزم الداخلية)
├── apps/
│   ├── web/              (مشروع Next.js أو Vite للمستخدمين)
│   │   ├── package.json  (name: "@myrepo/web")
│   │   └── src/
│   └── admin/            (مشروع React للوحة الإدارة)
│       ├── package.json  (name: "@myrepo/admin")
│       └── src/
└── packages/
    ├── ui/               (مكتبة الكومبوننتات المشتركة)
    │   ├── package.json  (name: "@myrepo/ui")
    │   └── src/
    └── utils/            (دوال رياضية وتنسيق تواريخ مشتركة)
        ├── package.json  (name: "@myrepo/utils")
        └── src/
\`\`\`

---

## ثالثاً: ربط الحزم الداخلية وتطوير مكتبة مشتركة واستيرادها

إزاي تطبيق \`@myrepo/web\` يستورد الكود من مكتبة \`@myrepo/utils\` بدون ما ننشرها على الإنترنت؟

### 1. إعداد حزمة الـ Utils (\`packages/utils/package.json\`):

\`\`\`json
{
  "name": "@myrepo/utils",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc"
  },
  "dependencies": {
    "date-fns": "^4.1.0"
  }
}
\`\`\`

وفي ملف الكود (\`packages/utils/src/index.ts\`):
\`\`\`ts
import { format } from 'date-fns';

export function formatEgpCurrency(amount: number): string {
  return new Intl.NumberFormat('ar-EG', {
    style: 'currency',
    currency: 'EGP',
  }).format(amount);
}

export function formatArabicDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}
\`\`\`

### 2. تثبيت الحزمة الداخلية في التطبيق:

في مسار الـ Root، بتشغل أمر npm الموجه لتطبيق الويب:

\`\`\`bash
npm install @myrepo/utils --workspace=@myrepo/web
\`\`\`

هتلاحظ إن ملف \`apps/web/package.json\` اتحدث وأضاف:

\`\`\`json
{
  "name": "@myrepo/web",
  "dependencies": {
    "@myrepo/utils": "*",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}
\`\`\`

> 💡 **علامة النجمة \`*\`:** تعني استخدام الإصدار المحلي الموجود في المونوريبو دائماً.

### 3. الاستيراد في تطبيق الويب:

دلوقتي في أي ملف داخل \`apps/web/src/App.tsx\`، تقدر تستورد الدوال بشكل مباشر وكأنها مكتبة عالمية منشورة:

\`\`\`tsx
import { formatEgpCurrency } from '@myrepo/utils';

export function CheckoutSummary({ total }: { total: number }) {
  return (
    <div className="summary-card">
      <h3>إجمالي الطلب:</h3>
      <span className="price">{formatEgpCurrency(total)}</span>
    </div>
  );
}
\`\`\`

---

## رابعاً: تشغيل الأوامر والسكربتات عبر مساحات العمل بذكاء

مدير الحزم npm بيوفر لك أعلام تحكم ذكية لتشغيل المهام دون الحاجة للتنقل بـ \`cd\` بين المجلدات:

### 1. تشغيل أمر في حزمة واحدة محددة (\`--workspace\`)

\`\`\`bash
# تشغيل خادم التطوير لتطبيق الويب فقط
npm run dev --workspace=web

# تشغيل البناء لحزمة الـ UI فقط
npm run build --workspace=@myrepo/ui

# إضافة حزمة lodash لتطبيق الأدمن فقط
npm install lodash --workspace=admin
\`\`\`

### 2. تشغيل أمر في جميع مساحات العمل دفعة واحدة (\`--workspaces\`)

\`\`\`bash
# بناء جميع التطبيقات والمكتبات الموجودة في المشروع
npm run build --workspaces

# تشغيل جميع الاختبارات في كل المجلدات بالتوازي أو التتالي
npm run test --workspaces

# فحص كود المشروع كاملاً بـ ESLint
npm run lint --workspaces
\`\`\`

### 3. تمرير المعاملات لحزم معينة

\`\`\`bash
# تشغيل الاختبارات وتمرير علم المراقبة
npm run test --workspaces -- --watch
\`\`\`

---

## خامساً: كيف يدير npm الروابط الرمزية (Symlinks) وتحديات استهلاك المساحة

لما بتشغل \`npm install\` في مشروع Monorepo، الـ npm بيعمل خوارزمية رفع الحزم **(Hoisting)**:
1. أي حزمة مشتركة بيحتاجها أكتر من تطبيق (زي \`typescript\` أو \`prettier\`) بتترفع للمجلد الرئيسي \`node_modules/\` في الجذر (Root).
2. الحزم الداخلية المحلية (زي \`@myrepo/utils\` و \`@myrepo/ui\`) بيتم إنشاء **Symlink (رابط رمزي)** لها داخل \`node_modules/@myrepo/\` يشاور مباشرة على المسار الحقيقي للمجلد في القرص الصلب (\`../../packages/utils\`).

### التحدي الذي واجه مجتمع المطورين:
مع أن نظام npm ممتاز ومدمج ولا يحتاج تثبيت أدوات إضافية، إلا أنه:
- خوارزمية الـ Hoisting قد تؤدي إلى ظاهرة اسمها **Phantom Dependencies** (تطبيق يستورد حزمة غير مذكورة في \`package.json\` بتاعه لأنها مرفوعة في الـ Root من حزمة تانية، ولما يتم نشر التطبيق منفرداً يفشل بالإنتاج!).
- مساحة التخزين على القرص الصلب تتضاعف لأن كل مشروع خارج المونوريبو يعيد تحميل نفس الحزم من جديد.

وهنا ظهرت الجيل الجديد من مديري الحزم: **pnpm** و **Bun**!

---

## سادساً: مقارنة هندسية حاسمة: npm vs pnpm vs Yarn Modern vs Bun

| وجه المقارنة | npm (الإصدار 10+) | pnpm (الجيل الأحدث) | Yarn (Berry v4+) | Bun (مكتوب بـ Zig) |
| :--- | :--- | :--- | :--- | :--- |
| **طريقة التخزين في القرص** | Flat node_modules + Hoisting | **Global Content-Addressable Store + Hard Links** | PnP (Plug'n'Play) بدون node_modules أو Isolated node_modules | Flat Cache مدمج + محرك Zig فائق السرعة |
| **استهلاك المساحة على الهارد** | عالي (تكرار الحزم في كل مشروع) | **فائق التوفير (الحزمة تُحفظ مرة واحدة فقط في جهازك)** | متوسط إلى ممتاز | متوسط |
| **سرعة التثبيت (Install Speed)** | جيدة | **سريعة جداً (أسرع بـ 2-3 أضعاف من npm)** | سريعة جداً | **الأسرع على الإطلاق عالمياً (10-25 ضعف)** |
| **حل معضلة Phantom Dependencies** | غير محمي افتراضياً | **محمي 100% عبر Symlinked Nested Structure** | محمي 100% مع PnP | مشابه لـ npm |
| **دعم Workspaces Monorepo** | مدمج وممتاز للمشاريع المتوسطة | **المعيار الذهبي لشركات التقنية الكبرى** | ممتاز وقوي جداً | مدعوم وممتاز |
| **الحاجة لتثبيت أدوات خارجية** | **لا يحتاج (مدمج في Node.js)** | يحتاج تثبيت (\`npm i -g pnpm\` أو corepack) | يحتاج تثبيت (\`corepack enable\`) | يتطلب تثبيت بيئة تشغيل Bun كاملة |

### نظرة سريعة على pnpm وسحر Hard Links:
في pnpm، لو عندك 50 مشروع على جهازك بيستخدموا \`react@19.0.0\`، نسخة واحدة فقط يتم تخزينها في القرص الصلب في مكان مركزي (\`~/.local/share/pnpm/store\`)، وكل المشاريع بتعمل **Hard Link** لنفس الملفات، مما يوفر عشرات الجيجابايتات من مساحة الهارد ديسك ويجعل التثبيت فوري في ثوانٍ معدودة.

---

## سابعاً: الخلاصة وشجرة اتخاذ القرار

\`\`\`text
                 هل تبني مشروعاً بسيطاً إلى متوسط بمفردك أو في فريق يعتمد Node.js القياسي؟
                                  │
                   ┌──────────────┴──────────────┐
                   ▼                             ▼
                [ نعم ]                       [ لا ]
                   │                             │
                   ▼                             ▼
      اعتمد npm Workspaces المدمج     هل تحتاج سرعة خارقة وتوفير جيجابايتات
     بدون أي إعدادات خارجية أو تعقيد    وضمان عدم تسرب الحزم (Phantom Deps)؟
                                                 │
                                  ┌──────────────┴──────────────┐
                                  ▼                             ▼
                               [ نعم ]                    هل تريد بيئة تشغيل
                                  │                       بديلة كاملة لـ Node؟
                                  ▼                             │
                           استخدم pnpm                          ▼
                      (الاختيار الاحترافي الأول)             استخدم Bun
\`\`\`

### نصائح مهندس محترف لمشاريع المونوريبو:
1. **استخدم TypeScript Project References:** عشان الـ Editor يقدر يقدم لك Auto-complete فوري بين الحزم دون الحاجة لتشغيل \`build\` يدوي بعد كل تعديل.
2. **استعن بـ Turborepo أو Nx عند نمو المشروع:** لما عدد الحزم يتخطى 10 تطبيقات ومكتبات، إضافة أداة زي Turborepo فوق npm Workspaces بتمنحك Caching ذكي جداً بحيث تعيد بناء ما تم تعديله فقط (Incremental Builds).`,
};

export const articleNpmDoc06: StaticArticle = {
  id: 'static-npm-doc-06',
  slug: 'npm-docs-06-publishing-packages-npmrc-ci-cd',
  title: 'توثيق npm بالبلدي (الدرس 6): إنشاء ونشر أول حزمة مفتوحة المصدر على npmjs.com، ضبط .npmrc، والـ CI/CD',
  excerpt: 'الدليل الاحترافي الكامل لتطوير ونشر حزمتك الأولى على مسجل npmjs.com: بناء حزم TypeScript، إعداد حقل exports المزدوج، ملفات .npmrc، وأتمتة النشر عبر GitHub Actions.',
  description: 'تعلم كيف تصبح مطور حزم ومكتبات مفتوحة المصدر: بناء مكتبة TypeScript، ضبط خيارات package.json، النشر العام والمحمي بنطاق Scoped، وأتمتة CI/CD.',
  category: 'Front-End',
  tags: ['npm', 'OpenSource', 'Publishing', 'TypeScript', 'CI/CD', 'GitHubActions'],
  keywords: [
    'نشر حزمة على npm شرح عربي',
    'كيف أنشر مكتبة على npmjs',
    'شرح scoped package npm',
    'إعدادات ملف npmrc',
    'أتمتة النشر بـ github actions npm',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: 'توثيق npm الدرس 6 نشر الحزم على npmjs وإعداد .npmrc وأتمتة CI/CD',
  isFeatured: true,
  tableOfContents: [
    { id: 'library-architecture', title: 'أولاً: هيكلة حزمة ومكتبة قابلة للنشر بـ TypeScript و Modern Bundlers', level: 2 },
    { id: 'package-json-exports', title: 'ثانياً: أسرار حقول package.json المتقدمة (Dual ESM & CJS)', level: 2 },
    { id: 'scoped-packages-publishing', title: 'ثالثاً: الفرق بين الحزم العامة وحزم المنظمات المقيدة (@scope/package)', level: 2 },
    { id: 'npmrc-configuration', title: 'رابعاً: ملف .npmrc وأسرار التوكنز (Access Tokens)', level: 2 },
    { id: 'github-actions-ci-cd', title: 'خامساً: أتمتة النشر الكامل بـ GitHub Actions (CI/CD)', level: 2 },
    { id: 'semantic-release-changesets', title: 'سادساً: إدارة الإصدارات المتقدمة بـ Changesets', level: 2 },
    { id: 'best-practices-security', title: 'سابعاً: الخلاصة وقائمة أفضل الممارسات قبل كتابة npm publish', level: 2 },
  ],
  faq: [
    {
      question: 'ليه محتاج أنشر الحزمة بصيغتين ESM و CommonJS في نفس الوقت؟',
      answer: 'لضمان أن مكتبتك تعمل مع مختلف مشاريع المطورين بدون أخطاء، سواء كانوا يستخدمون بيئات قديمة تعتمد require أو أدوات حديثة تعتمد import مثل Vite و Next.js.',
    },
    {
      question: 'ليه أمر npm publish بيفشل عند نشر حزمة تبدأ بـ @username؟',
      answer: 'لأن الحزم التي تبدأ بـ @ تعتبر حزم Scoped ويعتبرها npm خاصة (Private) افتراضياً، لذلك يجب إضافة علم --access public لنشرها مجاناً للمجتمع.',
    },
    {
      question: 'ما هي ميزة Provenance في النشر التلقائي عبر GitHub Actions؟',
      answer: 'خاصية أمان تضع شارة توثيق رسمية في npmjs تثبت بالدليل التشفيري أن الحزمة تم بناؤها من مستودع GitHub الحقيقي وليست كوداً ملغوماً تم رفعه من جهاز شخصي مخترق.',
    },
  ],
  relatedSlugs: [
    'npm-docs-01-intro-architecture-package-json',
    'npm-docs-02-semantic-versioning-semver-lockfile',
    'npm-docs-05-workspaces-monorepo-modern-alternatives',
  ],
  seo: {
    title: 'توثيق npm الدرس 6: نشر حزمتك على npmjs.com، ملف .npmrc، وأتمتة CI/CD',
    description: 'دليل عملي شامل لتطوير ونشر أول مكتبة TypeScript على مسجل npm الرسمي، إدارة التوكنز في .npmrc، والنشر التلقائي بـ GitHub Actions.',
    keywords: ['npm publish', 'scoped packages', '.npmrc auth token', 'github actions npm publish', 'tsup dual package'],
  },
  content: `أهلاً بيك في **الدرس السادس والختامي من توثيق npm بالبلدي**. 🚀

وصلنا للقمة: نقل نفسك من مجرد مستهلك للحزم والمكتبات المفتوحة المصدر (Open Source Consumer) إلى **صانع ومساهم ومطور حزم حقيقي (Package Author & Maintainer)** على مسجل العالم الرسمي **npmjs.com**!

في هذا الدرس الشامل، هنمشي خطوة بخطوة: إزاي تصمم مكتبة TypeScript من الصفر، تجهز حقول \`package.json\` الحديثة لدعم كل البيئات (Dual ESM/CJS)، تنشر حزمة عامة أو مقيدة بنطاق (@scope)، تضبط أسرار ملف \`.npmrc\`، وتؤتمت عملية الإصدار بالكامل في السحاب بـ **GitHub Actions**.

---

## أولاً: هيكلة حزمة ومكتبة قابلة للنشر بـ TypeScript و Modern Bundlers

المكتبة الاحترافية لازم توفر كود نظيف ومضغوط للمستخدمين مع ملفات تعريف الأنواع (\`.d.ts\`). أفضل وأسرع أداة حديثة لبناء المكتبات اليوم هي **tsup** (المبنية فوق esbuild الخارق).

### 1. إنشاء مجلد الحزمة وتهيئتها:

\`\`\`bash
mkdir khamsa-validator
cd khamsa-validator
npm init -y
\`\`\`

### 2. تثبيت أدوات التطوير:

\`\`\`bash
npm install -D typescript tsup @types/node
\`\`\`

### 3. إعداد ملف بناء الكود (\`tsup.config.ts\`):

\`\`\`ts
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],    // توليد النسختين معاً
  dts: true,                  // توليد ملفات TypeScript Types تلقائياً
  splitting: false,
  sourcemap: true,
  clean: true,                // تنظيف مجلد dist قبل كل بناء
  minify: true,               // ضغط الكود لأقصى سرعة
});
\`\`\`

### 4. كتابة كود المكتبة (\`src/index.ts\`):

\`\`\`ts
/**
 * التحقق من صحة الرقم القومي المصري (14 رقم)
 */
export function isValidEgyptianNationalId(id: string): boolean {
  if (!/^\d{14}$/.test(id)) return false;
  const centuryDigit = parseInt(id[0], 10);
  return centuryDigit === 2 || centuryDigit === 3;
}

/**
 * التحقق من صحة رقم الموبايل المصري
 */
export function isValidEgyptianPhone(phone: string): boolean {
  return /^(010|011|012|015)\d{8}$/.test(phone);
}
\`\`\`

---

## ثانياً: أسرار حقول package.json المتقدمة (Dual ESM & CJS)

علشان مكتبتك تشتغل بسلاسة سواء كان المستخدم شغال بـ \`import\` (ESM في Vite/Next.js) أو بـ \`require\` (CommonJS في مشاريع Node القديمة)، ملف \`package.json\` لازم يتبع المعيار الحديث:

\`\`\`json
{
  "name": "khamsa-validator",
  "version": "1.0.0",
  "description": "مكتبة خفيفة وسريعة للتحقق من المدخلات المصرية (الرقم القومي والموبايل)",
  "author": "Khamsa Programming Team <contact@khamsa.dev>",
  "license": "MIT",
  "keywords": ["egypt", "validation", "national-id", "phone-validator"],
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "tsup",
    "prepublishOnly": "npm run build"
  }
}
\`\`\`

### شرح الحقول الذهبية:
- **\`"files": ["dist"]\`:** يمنع رفع ملفات السورس كود (\`src/\`) أو ملفات الإعدادات (\`tsconfig.json\`) إلى npm، ويرفع فقط مجلد الناتج النهائي، مما يجعل حجم حزمتك صغير جداً.
- **\`"exports"\`:** المعيار الصارم الحديث للـ Node.js الذي يمنع الاستيرادات الداخلية غير المصرح بها ويحدد بدقة مسار ملف ESM و CommonJS.
- **\`"prepublishOnly": "npm run build"\`:** صمام أمان! يمنعك من نشر الحزمة بدون إعادة عمل Build لأحدث تعديل.

---

## ثالثاً: الفرق بين الحزم العامة وحزم المنظمات المقيدة (@scope/package)

على npmjs.com، لديك نوعان رئيسيان من أسماء الحزم:

1. **الحزم العامة غير المقيدة (Unscoped Packages):**
   - مثال: \`lodash\` أو \`khamsa-validator\`.
   - التحدي: يجب أن يكون الاسم فريداً عالمياً على كامل مسجل npm (وأسماء كثيرة محجوزة بالفعل).
2. **الحزم المقيدة بنطاق (Scoped Packages):**
   - مثال: \`@khamsa/validator\` أو \`@angular/core\` أو \`@facebook/react\`.
   - الميزة: الاسم يبدأ باسم حسابك أو منظمتك (\`@username\`)، وبالتالي يمكنك تسمية الحزمة بأي اسم تريده دون خوف من تشابه الأسماء مع شخص آخر.

### خطوة تسجيل الدخول والنشر الأول:

\`\`\`bash
# 1. تسجيل الدخول بحسابك على npm من التيرمينال
npm login

# 2. التأكد من هويتك
npm whoami

# 3. نشر حزمة عادية (Unscoped)
npm publish

# 4. نشر حزمة Scoped عامة ومجانية (الافتراضي لها أنها Private، فيجب إضافة العلم التالي)
npm publish --access public
\`\`\`

> ⚠️ **تنبيه حرج:** إذا لم تضع \`--access public\` عند نشر حزمة تبدأ بـ \`@username/pkg\`، سيفشل الأمر بخطأ Payment Required لأن الحزم الخاصة (Private) تتطلب اشتراكاً مدفوعاً على npmjs!

---

## رابعاً: ملف .npmrc وأسرار التوكنز (Access Tokens)

ملف \`.npmrc\` هو لوحة تحكم إعدادات npm، ويمكن أن يتواجد في مسارين:
1. **في مجلد المستخدم الرئيسي (\`~/.npmrc\`):** لتخزين رموز المصادقة السرية (Auth Tokens).
2. **في مجلد المشروع (\`./.npmrc\`):** لفرض سياسات المشروع لكل أعضاء الفريق.

### مثال لملف \`.npmrc\` احترافي داخل المشروع:

\`\`\`ini
# فرض تثبيت الحزم بإصدار محدد بدقة دون إضافة علامة ^
save-exact=true

# تحديد مسجل مخصص لحزم شركتك الخاصة
@mycompany:registry=https://npm.pkg.github.com

# رسالة محرك التحقق الصارم
engine-strict=true
\`\`\`

### كيفية الحصول على Token للنشر السحابي (CI/CD):
1. ادخل على حسابك في [npmjs.com](https://www.npmjs.com).
2. من القائمة الشخصية اضغط على **Access Tokens**.
3. اختر **Generate New Token -> Granular Access Token** (الخيار الأكثر أماناً).
4. حدد الصلاحية (Publish) وحدد الحزم المسموح بنشرها فقط.
5. احفظ التوكن في أمان تام ولا تضعه أبداً في كود المشروع!

---

## خامساً: أتمتة النشر الكامل بـ GitHub Actions (CI/CD)

أفضل الممارسات البرمجية هي أنك لا تنشر حزمتك أبداً من جهازك الشخصي، بل تجعل خوادم GitHub هي من تختبر الكود وتبنيه وتنشره على npm تلقائياً بمجرد إنشاء **Release** أو **Git Tag** جديد!

### إنشاء ملف الـ Workflow (\`.github/workflows/publish.yml\`):

\`\`\`yaml
name: Publish to npm

on:
  release:
    types: [published]

jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write # لدعم معيار النشر الموثوق الحديث (Provenance)
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          registry-url: 'https://registry.npmjs.org'

      - name: Install dependencies
        run: npm ci

      - name: Run Tests
        run: npm test

      - name: Build Package
        run: npm run build

      - name: Publish to npm
        run: npm publish --provenance --access public
        env:
          NODE_AUTH_TOKEN: \${{ secrets.NPM_TOKEN }}
\`\`\`

> 🛡️ **خاصية \`--provenance\`:** ميزة أمان خارقة أطلقتها npm و GitHub، تضع علامة توثيق خضراء على صفحة حزمتك في npmjs تثبت لجميع المطورين حول العالم أن هذا الكود تم بناؤه من مستودع GitHub الحقيقي ومصدر كود مفتوح وموثوق!

---

## سادساً: إدارة الإصدارات المتقدمة بـ Changesets

في المشاريع الكبيرة ذات المطورين المتعددين، استخدام أداة **Changesets** (\`@changesets/cli\`) يحل أزمة: "كيف نعرف ما هو رقم الإصدار القادم (Major أم Minor أم Patch) بناءً على التعديلات؟"

\`\`\`bash
# تثبيت الأداة
npm install -D @changesets/cli
npx changeset init

# عند إنهاء ميزة جديدة أو إصلاح bug، كل مطور يشغل:
npx changeset
\`\`\`

الأداة هتسألك في التيرمينال:
- هل التعديل مكسر للكود (Major) أم إضافة ميزة (Minor) أم تصليح خطأ (Patch)؟
- اكتب وصفاً باللغة الإنجليزية أو العربية لملف التغييرات (Changelog).
تقوم الأداة بتوليد ملف Markdown مؤقت. وعند الدمج، بوت مخصص يرفع رقم الإصدار في \`package.json\` ويحدث ملف \`CHANGELOG.md\` تلقائياً!

---

## سابعاً: الخلاصة وقائمة أفضل الممارسات قبل كتابة npm publish

قبل ما ترفع أي حزمة للعالم، اتأكد من مراجعة القائمة التالية:

\`\`\`text
قائمة فحص المهندس قبل النشر (Pre-publish Checklist):
  [ ] فحص الحجم عبر تجربة: npm pack ثم فحص ملف .tgz المتولد.
  [ ] التأكد من وجود ملف README.md يشرح بالنماذج كيفية استخدام وتثبيت الحزمة.
  [ ] إضافة ترخيص واضح (License: MIT أو Apache 2.0).
  [ ] التأكد من صحة حقل exports لتشغيل ESM و CommonJS.
  [ ] تفعيل المصادقة الثنائية (2FA) على حسابك في npmjs.com لحماية حسابك من الاختراق.
  [ ] تجربة استيراد الحزمة في مشروع منفصل محلياً عبر npm pack للتأكد من عمل الأنواع Types.
\`\`\`

مبروك! بكده تكون أتممت الدورة الكاملة لتوثيق **npm** بالبلدي من الصفر حتى احتراف النشر العالمي! 🎉`,
};
