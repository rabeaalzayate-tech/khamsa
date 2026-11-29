import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleYarnDoc05: StaticArticle = {
  id: 'static-yarn-docs-05-workspaces-monorepo-turborepo-integration',
  slug: 'yarn-docs-05-workspaces-monorepo-turborepo-integration',
  title: "توثيق Yarn بالبلدي (الدرس 5): مشاريع المونوريبو العملاقة بـ Yarn Workspaces والتكامل مع Turborepo",
  excerpt: "إدارة المشاريع الضخمة بـ Yarn Workspaces، الربط المحلي ببروتوكول workspace:*، الأوامر الجماعية بـ foreach، والتكامل مع Turborepo.",
  description: "دليل شامل لبناء مشاريع المونوريبو العملاقة بـ Yarn Workspaces، مشاركة كود الكومبوننتات، وأتمتة البناء مع Turborepo بالعامية المصرية.",
  category: 'Front-End',
  tags: ['Yarn', 'Berry', 'Corepack', 'PackageManagers', 'Node.js', 'Frontend'],
  keywords: [
    'yarn شرح عربي',
    'ما هو yarn berry',
    'تفعيل corepack nodejs',
    'الفرق بين yarn classic و berry',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: "توثيق Yarn بالبلدي (الدرس 5): مشاريع المونوريبو العملاقة بـ Yarn Workspaces والتكامل مع Turborepo",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "monorepo-modern-architecture",
        "title": "أولاً: بنية المونوريبو الحديثة ولماذا يعتبر Yarn رائد هذا المجال؟",
        "level": 2
    },
    {
        "id": "setting-up-yarn-workspaces",
        "title": "ثانياً: تهيئة مساحات العمل في .yarnrc.yml و package.json خطوة بخطوة",
        "level": 2
    },
    {
        "id": "workspace-protocol",
        "title": "ثالثاً: بروتوكول مساحات العمل: أسرار workspace:* في الربط المحلي",
        "level": 2
    },
    {
        "id": "foreach-parallel-commands",
        "title": "رابعاً: تشغيل الأوامر الجماعية بـ yarn workspaces foreach بالتوازي والترتيب الطوبولوجي",
        "level": 2
    },
    {
        "id": "turborepo-yarn-synergy",
        "title": "خامساً: دمج Yarn Workspaces مع Turborepo لسرعة بناء خارقة",
        "level": 2
    },
    {
        "id": "shared-ui-components",
        "title": "سادساً: بناء حزمة مكونات UI مشتركة واستيرادها",
        "level": 2
    },
    {
        "id": "summary-monorepo-rules",
        "title": "سابعاً: الخلاصة وقواعد بناء المونوريبو المستقر",
        "level": 2
    }
],
  faq: [
    {
        "question": "ما هو بروتوكول workspace:* في Yarn؟",
        "answer": "بروتوكول يضمن استخدام الحزمة المحلية الموجودة في المونوريبو، ويقوم Yarn باستبداله تلقائياً برقم الإصدار الحقيقي عند النشر إلى npm."
    },
    {
        "question": "ما فائدة علم -t في أمر yarn workspaces foreach؟",
        "answer": "يرتب تنفيذ الأوامر حسب شجرة الاعتماد (Topological Order)، بحيث يبني الحزم المشتركة الأساسية أولاً قبل التطبيقات التي تعتمد عليها."
    }
],
  relatedSlugs: [
    'npm-docs-01-intro-architecture-package-json',
    'npm-docs-05-workspaces-monorepo-modern-alternatives',
  ],
  seo: {
    title: "توثيق Yarn بالبلدي (الدرس 5): مشاريع المونوريبو العملاقة بـ Yarn Workspaces والتكامل مع Turborepo",
    description: "دليل شامل لبناء مشاريع المونوريبو العملاقة بـ Yarn Workspaces، مشاركة كود الكومبوننتات، وأتمتة البناء مع Turborepo بالعامية المصرية.",
    keywords: ['Yarn', 'Yarn Berry', 'Corepack', 'Node.js package managers'],
  },
  content: `أهلاً بيك في **الدرس الخامس من توثيق Yarn بالبلدي**. 🏢

لو فتحت مستودع كود شركات زي Google أو Meta أو Vercel أو Uber، مش هتلاقي مشروع React لوحده ومشروع Node.js لوحده في مستودعات تائهة على GitHub.
هتلاقي نظام متكامل اسمه **المونوريبو (Monorepo)**: مستودع كود واحد يضم تطبيق الويب، تطبيق لوحة التحكم، تطبيق الموبايل، ومكتبة المكونات المشتركة (Shared UI Library).

Yarn كان وما زال **المعيار الذهبي والرائد عالمياً** في تقنية **Workspaces** منذ بدايتها، وفي Yarn Berry تم ترقية هذه الميزة لتصل لأعلى مستويات السرعة والتكامل مع أحدث أدوات البناء زي **Turborepo**.

في هذا الدرس، هنتعلم إزاي تبني Monorepo احترافي بـ Yarn Workspaces، إزاي تشارك الأكواد محلياً ببروتوكول \`workspace:*\`، وإزاي تشغل الأوامر بالتوازي والتكامل مع Turborepo.

---

## أولاً: بنية المونوريبو الحديثة ولماذا يعتبر Yarn رائد هذا المجال؟

### لماذا تحول العالم إلى المونوريبو؟
1. **مشاركة الكود فوريّاً:** عملت زرار جديد في مكتبة الـ UI المشتركة (\`packages/ui\`)؟ يظهر فوراً في تطبيق الموقع العام وتطبيق الأدمن بدون نشر على npm أو انتظار CI/CD.
2. **إدارة مركزية لملفات الإعداد:** ملف \`tsconfig.json\` واحد مشترك، ملف \`prettier\` واحد، وملف قفل \`yarn.lock\` موحد يضمن توافق كل التطبيقات معاً.
3. **التعديلات العابرة للمشاريع (Atomic Commits):** تعديل دالة في الـ backend وتعديل استدعائها في الـ frontend يتم في Commit و Pull Request واحد متناسق تماماً.

---

## ثانياً: تهيئة مساحات العمل في .yarnrc.yml و package.json خطوة بخطوة

لإنشاء مونوريبو بـ Yarn، نبدأ بهيكل منظم:

\`\`\`text
my-yarn-monorepo/
├── package.json          # الـ Root package.json
├── .yarnrc.yml           # إعدادات Yarn Berry
├── yarn.lock             # ملف القفل الموحد لكل الحزم
├── apps/
│   ├── web/              # تطبيق الويب (Next.js / Vite)
│   │   └── package.json  # "name": "@myorg/web"
│   └── docs/             # موقع التوثيق
│       └── package.json  # "name": "@myorg/docs"
└── packages/
    ├── ui/               # مكتبة الكومبوننتات المشتركة
    │   └── package.json  # "name": "@myorg/ui"
    └── utils/            # دوال مساعدة وتنسيق
        └── package.json  # "name": "@myorg/utils"
\`\`\`

### 1. إعداد الـ Root \`package.json\`:

\`\`\`json
{
  "name": "my-yarn-monorepo",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "packageManager": "yarn@4.6.0",
  "devDependencies": {
    "typescript": "^5.7.0",
    "prettier": "^3.4.0"
  }
}
\`\`\`

> ⚠️ **قاعدة أمان حتمية:** يجب دائماً وضع \`"private": true\` في الـ Root package.json لمنع نشر المونوريبو كحزمة مفردة بالخطأ على الإنترنت!

---

## ثالثاً: بروتوكول مساحات العمل: أسرار workspace:* في الربط المحلي

أكبر ميزة أضافها Yarn Berry لحل مشاكل الـ Monorepo هي **بروتوكول مساحات العمل (Workspace Protocol)**.

لو تطبيق الويب \`@myorg/web\` عايز يستورد ويستخدم مكتبة الكومبوننتات المحلية \`@myorg/ui\`، نكتب في \`apps/web/package.json\`:

\`\`\`json
{
  "name": "@myorg/web",
  "version": "1.0.0",
  "dependencies": {
    "@myorg/ui": "workspace:*",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}
\`\`\`

### ما هي فائدة \`workspace:*\`؟
- **ربط محلي صارم:** يخبر Yarn بأن يستخدم الحزمة المحلية الموجودة في المجلد \`packages/ui\` دائماً وأبداً، ولا يحاول تحميلها من مسجل npmjs الخارجي.
- **التحويل التلقائي عند النشر (Automatic Dereferencing):** لو قررت في المستقبل نشر \`@myorg/web\` إلى npm، Yarn هيقوم تلقائياً باستبدال كلمة \`workspace:*\` برقم الإصدار الحقيقي للحزمة (مثلاً \`^1.0.0\`) تلقائياً، لحماية الحزمة من الانهيار عند المستخدمين!

---

## رابعاً: تشغيل الأوامر الجماعية بـ yarn workspaces foreach

عشان تشغل أوامر عبر كل مساحات العمل بسهولة، بنثبت إضافة مساحات العمل الرسمية:

\`\`\`bash
yarn plugin import workspace-tools
\`\`\`

الآن أصبحت تمتلك أمراً خارقاً اسمه **\`yarn workspaces foreach\`**:

\`\`\`bash
# 1. بناء جميع التطبيقات والمكتبات في المونوريبو دفعة واحدة
yarn workspaces foreach run build

# 2. تشغيل الاختبارات في كل المشاريع بالتوازي (Parallel) لأقصى سرعة
yarn workspaces foreach -p run test

# 3. تشغيل البناء بالترتيب الطوبولوجي (Topological: بناء المكتبات المشتركة أولاً ثم التطبيقات التي تعتمد عليها)
yarn workspaces foreach -t run build

# 4. تشغيل أمر داخل حزمة معينة فقط
yarn workspace @myorg/web dev
\`\`\`

### شرح الأعلام الهندسية المهمة:
- **\`-p\` (Parallel):** يشغل السكربت في كل الحزم بالتوازي مستغلاً جميع أنوية المعالج (CPU Cores).
- **\`-t\` (Topological):** يرتب تشغيل البناء حسب شجرة الاعتماد؛ مثلاً يبني \`@myorg/utils\` أولاً، ثم يبني \`@myorg/ui\` التي تعتمد عليها، وأخيراً يبني تطبيق \`@myorg/web\`.

---

## خامساً: دمج Yarn Workspaces مع Turborepo لسرعة بناء خارقة

مع نمو المونوريبو لأكثر من 10 أو 20 حزمة، إعادة بناء الكود كله في كل مرة يصبح أمراً مهدراً للوقت.
أفضل تركيبة معمارية في شركات التكنولوجيا اليوم هي دمج **Yarn Workspaces** مع محرك البناء الذكي **Turborepo** من شركة Vercel.

### خطوات التكامل:
1. تثبيت Turborepo في الـ Root:
\`\`\`bash
yarn add -D turbo
\`\`\`

2. إنشاء ملف \`turbo.json\` في جذر المشروع:
\`\`\`json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**"]
    },
    "test": {
      "dependsOn": []
    },
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}
\`\`\`

3. في ملف الـ Root \`package.json\`:
\`\`\`json
{
  "scripts": {
    "build": "turbo run build",
    "test": "turbo run test",
    "dev": "turbo run dev"
  }
}
\`\`\`

### النتيجة المذهلة:
Turborepo يستغل بنية Yarn Workspaces النظيفة ويقوم بعمل **Smart Caching**: إذا عدلت في كود تطبيق الويب فقط ولم تلمس مكتبة الـ UI، الـ Build هياخد **100 مللي ثانية** فقط، لأنه هيسترجع ناتج بناء المكتبات من الكاش الفوري (Cache Hit) ويعيد بناء ما تغير فقط!

---

## سادساً: بناء حزمة مكونات UI مشتركة واستيرادها

في مجلد \`packages/ui/src/Button.tsx\`:
\`\`\`tsx
import React from 'react';

export function KhamsaButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '10px 20px',
        borderRadius: '12px',
        background: '#2C8EBB',
        color: '#fff',
        fontWeight: 'bold',
        border: 'none',
        cursor: 'pointer'
      }}
    >
      {children}
    </button>
  );
}
\`\`\`

وفي تطبيق الويب \`apps/web/src/App.tsx\`:
\`\`\`tsx
import { KhamsaButton } from '@myorg/ui';

export function HomePage() {
  return (
    <div>
      <h1>مرحباً بكم في منصة خمسة برمجة!</h1>
      <KhamsaButton onClick={() => alert('تم النقر بنجاح!')}>
        زر مشترك من Yarn Workspaces 🚀
      </KhamsaButton>
    </div>
  );
}
\`\`\`

---

## سابعاً: الخلاصة وقواعد بناء المونوريبو المستقر

\`\`\`text
قواعد ذهبية لمشاريع Monorepo الناجحة بـ Yarn:
  1. اضبط دائماً "private": true في الـ Root package.json.
  2. استخدم بروتوكول "workspace:*" للتبعيات الداخلية بين الحزم.
  3. استعن بأمر yarn workspaces foreach -pt لأتمتة الاختبارات والبناء.
  4. ادمج Turborepo للحصول على ميزة الـ Smart Caching وتسريع سيرفرات البناء.
\`\`\`

في الدرس السادس والختامي، هنتعلم الميزة الحصرية الخارقة: **Yarn Constraints**، وكيف تفرض قواعدك على كامل الفريق كالمحترفين! 🚀`,
};

export const articleYarnDoc06: StaticArticle = {
  id: 'static-yarn-docs-06-constraints-security-publishing-comparison',
  slug: 'yarn-docs-06-constraints-security-publishing-comparison',
  title: "توثيق Yarn بالبلدي (الدرس 6): فرض سياسات الفريق بـ Constraints، أمان الحزم، النشر، والمقارنة الشاملة",
  excerpt: "محرك Yarn Constraints الحصري لفرض سياسات الفريق، فحص الثغرات بـ yarn npm audit، نشر الحزم، والمقارنة المعمارية الكبرى بين Yarn و npm و pnpm و Bun.",
  description: "تعلم كيفية فرض سياسات معمارية برمجياً عبر Yarn Constraints، فحص وتأمين الحزم، ونشر المكتبات مع مقارنة شاملة لمديري الحزم بالعامية المصرية.",
  category: 'Front-End',
  tags: ['Yarn', 'PnP', 'Architecture', 'TypeScript', 'Node.js'],
  keywords: [
    'yarn pnp شرح عربي',
    'ما هي تقنية plug n play',
    'التخلص من node_modules',
    'yarn sdks vscode',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: "توثيق Yarn بالبلدي (الدرس 6): فرض سياسات الفريق بـ Constraints، أمان الحزم، النشر، والمقارنة الشاملة",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "yarn-constraints-engine",
        "title": "أولاً: محرك Yarn Constraints الحصري: ما هو ولماذا تحتاجه المؤسسات؟",
        "level": 2
    },
    {
        "id": "writing-constraints-rules",
        "title": "ثانياً: كتابة قواعد Constraints عملية بـ JavaScript (yarn.config.cjs)",
        "level": 2
    },
    {
        "id": "security-yarn-npm-audit",
        "title": "ثالثاً: أمان الحزم وفحص الثغرات باستخدام yarn npm audit",
        "level": 2
    },
    {
        "id": "publishing-libraries",
        "title": "رابعاً: نشر الحزم إلى مسجلات الحزم بـ yarn npm publish",
        "level": 2
    },
    {
        "id": "package-managers-grand-comparison",
        "title": "خامساً: المقارنة المعمارية الكبرى لعام 2026: Yarn vs npm vs pnpm vs Bun",
        "level": 2
    },
    {
        "id": "decision-tree-which-one",
        "title": "سادساً: شجرة اتخاذ القرار: متى تختار Yarn لمشروعك القادم؟",
        "level": 2
    },
    {
        "id": "summary-full-journey",
        "title": "سابعاً: الخلاصة وخريطة طريق مهندس الحزم المعتمد",
        "level": 2
    }
],
  faq: [
    {
        "question": "ما هي ميزة Yarn Constraints وكيف تفيد الفريق؟",
        "answer": "محرك برمجي بـ JavaScript يسمح لك بفرض سياسات موحدة على كل مساحات العمل (مثل توحيد إصدارات الحزم أو منع مكتبات معينة) وتصحيحها بـ yarn constraints --fix."
    },
    {
        "question": "متى اختار Yarn ومتى اختار pnpm؟",
        "answer": "اختر Yarn إذا كنت تريد ميزة Zero-Installs والتشغيل الفوري بدون إنترنت وفرض قيود Constraints، واختر pnpm إذا كان تركيزك الأساسي توفير أقصى مساحة تخزين بـ Hard Links."
    }
],
  relatedSlugs: [
    'yarn-docs-05-workspaces-monorepo-turborepo-integration',
    'npm-docs-02-semantic-versioning-semver-lockfile',
  ],
  seo: {
    title: "توثيق Yarn بالبلدي (الدرس 6): فرض سياسات الفريق بـ Constraints، أمان الحزم، النشر، والمقارنة الشاملة",
    description: "تعلم كيفية فرض سياسات معمارية برمجياً عبر Yarn Constraints، فحص وتأمين الحزم، ونشر المكتبات مع مقارنة شاملة لمديري الحزم بالعامية المصرية.",
    keywords: ['Yarn PnP', 'Plug and Play', 'node_modules elimination', 'VS Code SDKs'],
  },
  content: `أهلاً بيك في **الدرس السادس والختامي من توثيق Yarn بالبلدي**. 🏆

وصلنا لقمة الاحتراف الهندسي في إدارة الحزم!
في هذا الدرس، هنتعرف على ميزة حصرية ينفرد بها Yarn عالمياً ولا يمتلكها أي مدير حزم آخر (لا npm ولا حتى pnpm): محرك **Yarn Constraints**.
الميزة دي بتسمح لك بكتابة كود يفرض قواعد معمارية وسياسات صارمة على كافة مساحات عمل مشروعك.

كمان هنتعلم إزاي تفحص الثغرات الأمنية بـ \`yarn npm audit\`، تنشر حزمك لمسجلات الحزم بـ \`yarn npm publish\`، ونختم بمقارنة هندسية حاسمة وشجرة اتخاذ قرار تلخص كل ما تعلمته.

---

## أولاً: محرك Yarn Constraints الحصري: ما هو ولماذا تحتاجه المؤسسات؟

في الشركات الكبيرة التي تمتلك 20 تطبيقاً و 30 مكتبة في مونوريبو واحد، بيحصل فوضى شهيرة:
- مطور يثبت \`react@18.2.0\` في تطبيق، ومطور تاني يثبت \`react@19.0.0\` في تطبيق تاني!
- فريق ينسى يضيف ترخيص \`"license": "MIT"\` في مكتبة مخصصة للنشر.
- فريق تاني يستورد مكتبة ممنوعة أمنياً داخل الشركة.

في السابق، كان حل المشكلة دي يتطلب مراجعة بشرية مرهقة في كل Pull Request، وكثيراً ما كانت الأخطاء تتسرب للإنتاج.

### الحل الثوري مع Yarn Constraints:
Yarn بيوفر لك محرك قواعد مدمج اسمه **Constraints**:
أنت بتكتب ملف برمجياً (بلغة JavaScript حديثة) يحدد قوانين المشروع، وبأمر واحد:
\`\`\`bash
yarn constraints
\`\`\`
يقوم Yarn بفحص كل ملفات \`package.json\` في كل مساحات العمل. لو لقى أي تضارب أو خرق للقواعد، يرفض الكود أو **يصلحه تلقائياً** عبر:
\`\`\`bash
yarn constraints --fix
\`\`\`

---

## ثانياً: كتابة قواعد Constraints عملية بـ JavaScript (yarn.config.cjs)

في أحدث إصدارات Yarn Berry (v4+)، أصبحت كتابة القواعد تتم بلغة JavaScript نظيفة وبسيطة داخل ملف اسمه **\`yarn.config.cjs\`** في جذر المشروع.

### مثال واقعي لقواعد مهندس معماري (Architect Constraints):

\`\`\`javascript
// yarn.config.cjs
module.exports = {
  async constraints({ Yarn }) {
    // 1. قاعدة: فرض نفس إصدار React في كل تطبيقات ومكتبات المونوريبو بدون استثناء!
    const targetReactVersion = '^19.0.0';

    for (const workspace of Yarn.workspaces()) {
      const reactDep = workspace.pkg.dependencies?.get('react');
      if (reactDep && reactDep !== targetReactVersion) {
        workspace.error(
          \`الحزمة \${workspace.cwd} تستخدم إصدار React خاطئ (\${reactDep})! يجب استخدام \${targetReactVersion}\`
        );
      }

      // 2. قاعدة: التأكد من أن كل مكتبة قابلة للنشر تحتوي على ترخيص MIT
      if (!workspace.pkg.raw.private && !workspace.pkg.raw.license) {
        workspace.set('license', 'MIT'); // سيتم إصلاحها تلقائياً عند تشغيل yarn constraints --fix!
      }

      // 3. قاعدة: منع استخدام مكتبات ممنوعة أو عتيقة (مثل moment.js)
      if (workspace.pkg.dependencies?.has('moment')) {
        workspace.error(
          \`ممنوع استخدام مكتبة moment في \${workspace.cwd}! استخدم date-fns أو Intl بدلاً منها.\`
        );
      }
    }
  },
};
\`\`\`

### تجربة تشغيل الأمر في التيرمينال:
\`\`\`bash
# فحص الالتزام بالقواعد
yarn constraints

# تطبيق الإصلاحات التلقائية لجميع ملفات package.json بنقرة واحدة!
yarn constraints --fix
\`\`\`

تقدر تضيف الأمر ده في فحص الـ CI/CD (GitHub Actions) لمنع أي مطور من دمج كود يخالف معايير الشركة!

---

## ثالثاً: أمان الحزم وفحص الثغرات باستخدام yarn npm audit

في Modern Yarn، جميع الأوامر المتعلقة بالتفاعل مع مسجل npmjs.com تم تجميعها تحت مساحة أسماء نظيفة اسمها **\`yarn npm\`**:

\`\`\`bash
# فحص الثغرات الأمنية في كافة التبعيات
yarn npm audit

# فحص الثغرات الأمنية مع حصر النتائج على مستوى خطورة محدد (مثلاً High و Critical فقط)
yarn npm audit --severity high

# استعراض تفاصيل الثغرات بصيغة JSON لأدوات الأمان
yarn npm audit --json
\`\`\`

---

## رابعاً: نشر الحزم إلى مسجلات الحزم بـ yarn npm publish

لو بنيت مكتبة وعايز تنشرها على npmjs.com أو مسجل GitHub Packages:

\`\`\`bash
# 1. تسجيل الدخول لمسجل npm
yarn npm login

# 2. التحقق من الهوية
yarn npm whoami

# 3. نشر حزمة عادية
yarn npm publish

# 4. نشر حزمة Scoped عامة مجانية (@myorg/pkg)
yarn npm publish --access public
\`\`\`

---

## خامساً: المقارنة المعمارية الكبرى لعام 2026: Yarn vs npm vs pnpm vs Bun

| وجه المقارنة | Yarn Berry (v4+) | pnpm (v9+) | npm (v10+) | Bun (v1+) |
| :--- | :--- | :--- | :--- | :--- |
| **محرك التشغيل واللغة** | Node.js + TypeScript (Microkernel) | Node.js + TypeScript | Node.js + JavaScript | مكتوب بلغة Zig فائقة السرعة |
| **هيكل تخزين الحزم** | **Plug'n'Play (.pnp.cjs + Zips)** أو node_modules | Hard Links + Global Content Store | Flat node_modules + Hoisting | Flat Cache + Global Store |
| **ميزة التثبيت الصفري (Zero-Installs)** | **مدعومة أصلياً ومثالية مع Git** | غير مدعومة مباشرة | غير مدعومة | غير مدعومة |
| **محرك فرض السياسات (Constraints)** | **حصري وفريد بـ JavaScript Engine** | عبر إضافات خارجية غير رسمية | غير متوفر | غير متوفر |
| **حماية الـ Phantom Dependencies** | **100% صارمة بوضع PnP** | 100% صارمة بـ Symlinks | غير محمية | غير محمية |
| **دعم المونوريبو والـ Workspaces** | **ممتاز جداً مع foreach وبروتوكول workspace:*** | ممتاز جداً وشائع جداً | جيد للمشاريع الصغيرة | سريع جداً ولكن حديث العهد |
| **سرعة التثبيت الأولى (Cold)** | سريعة جداً بفضل PnP | سريعة جداً بفضل Hard Links | متوسطة | الأسرع في العالم |

---

## سادساً: شجرة اتخاذ القرار: متى تختار Yarn لمشروعك القادم؟

\`\`\`text
                               هل تبني مشروعاً لشركة أو فريق عمل برمجيات؟
                                                   │
                                    ┌──────────────┴──────────────┐
                                    ▼                             ▼
                                 [ نعم ]                       [ لا ]
                                    │                             │
                                    ▼                             ▼
                    هل تريد استقراراً تاماً وتوفير          مشروع بسيط وسريع؟
                     دقائق الـ CI/CD وتشغيل المشروع            استخدم npm الافتراضي
                     فوراً بدون إنترنت (Zero-Installs)؟        المدمج مع Node.js
                                    │
                     ┌──────────────┴──────────────┐
                     ▼                             ▼
                  [ نعم ]                       [ لا ]
                     │                             │
                     ▼                             ▼
             اختر Yarn Berry                هل كل تركيزك على
          (PnP + Zero-Installs)          توفير مساحة الهارد ديسك فقط؟
                     │                             │
                     ▼              ┌──────────────┴──────────────┐
          هل تحتاج فرض سياسات       ▼                             ▼
           صارمة بين الـ Workspaces؟ [ نعم ]                    [ سرعة قصوى وبديل كامل لـ Node ]
                     │              │                             │
                     ▼              ▼                             ▼
            استخدم Yarn Constraints   استخدم pnpm                    استخدم Bun
\`\`\`

---

## سابعاً: الخلاصة وخريطة طريق مهندس الحزم المعتمد

مبروك! 🎉
بإتمامك لهذه الدورة، أصبحت تمتلك فهماً معمارياً عميقاً قلما تجده في المطورين العاديين:
1. فهمت الفرق بين مديري الحزم، وعيوب الـ Hoisting وكابوس مجلد \`node_modules\`.
2. احترفت تقنية **Plug'n'Play (PnP)** وخريطة \`.pnp.cjs\` وربط المحررات بـ \`@yarnpkg/sdks\`.
3. طبقت مفهوم **التثبيت الصفري (Zero-Installs)** لتوفير ساعات انتظار في الـ CI/CD.
4. بنيت **Monorepo** متكاملاً بـ Yarn Workspaces ودمجته مع Turborepo.
5. فرضت قوانين الجودة والمعايير بلغة برمجية عبر **Yarn Constraints**.

أنت الآن مهندس حزم متقدم جاهز لإدارة أكبر المشاريع في سوق العمل بثقة تامة! 🚀`,
};
