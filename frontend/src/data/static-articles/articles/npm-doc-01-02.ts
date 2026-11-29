import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleNpmDoc01: StaticArticle = {
  id: 'static-npm-doc-01',
  slug: 'npm-docs-01-intro-architecture-package-json',
  title: 'توثيق npm بالبلدي (الدرس 1): كيف يعمل مدير الحزم، تشريح package.json، وأنواع الـ Dependencies',
  excerpt: 'فهم عصب بيئة الويب الحديثة: كيف يعمل npm والـ Registry، رحلة الحزم لمجلد node_modules، تشريح package.json، والفرق الحاسم بين dependencies و devDependencies و peerDependencies.',
  description: 'دليل عملي مفصل يشرح معمارية مدير حزم Node.js الرسمي (npm)، تشريح ملف package.json، والفرق بين التبعيات التنفيذية وأدوات التطوير و peerDependencies بالعامية المصرية.',
  category: 'Front-End',
  tags: ['npm', 'Node.js', 'package.json', 'JavaScript', 'Front-End Tooling', 'Web Development'],
  keywords: [
    'شرح npm بالبلدي',
    'تشريح package.json',
    'dependencies vs devDependencies',
    'peerDependencies شرح',
    'كيف يعمل npm',
    'node_modules شرح',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 26,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: 'توثيق npm الدرس 1 كيف يعمل مدير الحزم وتشريح package.json',
  isFeatured: true,
  tableOfContents: [
    { id: 'what-is-npm', title: 'أولاً: إيه هو npm وليه هو القلب النابض لبيئة عمل الويب؟', level: 2 },
    { id: 'package-journey', title: 'ثانياً: رحلة الحزمة: من السيرفر السحابي (Registry) إلى مجلد node_modules', level: 2 },
    { id: 'package-json-anatomy', title: 'ثالثاً: تشريح ملف الهوية package.json: الحقول الإلزامية والاختيارية', level: 2 },
    { id: 'dependency-types-breakdown', title: 'رابعاً: أنواع التبعيات الثلاثة: dependencies و devDependencies و peerDependencies', level: 2 },
    { id: 'commonjs-vs-esm-flag', title: 'خامساً: لغز "type": "module" والتحول بين CommonJS و ES Modules', level: 2 },
    { id: 'common-developer-mistakes', title: 'سادساً: أخطاء شائعة جداً في إدارة التبعيات وحلولها الهندسية', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص المهندس', level: 2 },
  ],
  faq: [
    {
      question: 'إيه الفرق الحقيقي بين dependencies و devDependencies؟',
      answer: 'حزم dependencies هي المكتبات الإلزامية لعمل كود التطبيق في بيئة الإنتاج أمام المستخدم (مثل React أو Express)، بينما devDependencies هي أدوات للمطور أثناء كتابة الكود وبنائه فقط (مثل TypeScript و Vite و ESLint) ويتم استبعادها تماماً في الإنتاج.',
    },
    {
      question: 'ليه مجلد node_modules بيكون حجمه ضخم جداً بالميجابايت؟',
      answer: 'لأن كل حزمة تقوم بتثبيتها تعتمد بدورها على حزم فرعية أخرى (Transitive Dependencies)، فيقوم npm ببناء شجرة تبعيات كاملة لضمان توفر كل الأدوات التي تحتاجها كل مكتبة.',
    },
    {
      question: 'يعني إيه peerDependencies ومتى أستخدمها؟',
      answer: 'تُستخدم عند بناء إضافات أو مكتبات مخصصة (Plugins/Libraries)؛ حيث تخبر المشروع المضيف بأن هذه الإضافة تتطلب وجود إصدار محدد من مكتبة أم (مثل أن تطلب إضافة React أن يكون المشروع مثبتاً فيه React 19).',
    },
  ],
  relatedSlugs: [
    'npm-docs-02-semantic-versioning-semver-lockfile',
    'npm-docs-03-cli-scripts-npx-execution',
    'modern-javascript-comprehensive-guide-es6-async',
  ],
  seo: {
    title: 'توثيق npm الدرس 1: كيف يعمل مدير الحزم وتشريح package.json',
    description: 'افهم معمارية npm من الصفر: تشريح ملف package.json، الفرق الهندسي بين dependencies و devDependencies و peerDependencies بالعامية المصرية.',
    keywords: ['npm', 'package.json', 'dependencies', 'devDependencies', 'peerDependencies', 'Node.js'],
  },
  content: `أهلاً بيك في **الدرس الأول من مسار توثيق npm ومدير الحزم الرسمي بالبلدي على خمسة برمجة**. 📦

سواء كنت مبرمج **Frontend** بتبني واجهات بـ React أو Next.js، أو مبرمج **Backend** شغال بـ Node.js و Express، فأنت كل يوم بتكتب: \`npm install\`.
لكن: هل وقفت لحظة وسألت نفسك: **هو السطر ده بيعمل إيه بالظبط تحت الغطاء؟**

منين بتيجي الحزم؟ إيه الفرق الحقيقي بين \`dependencies\` و \`devDependencies\`؟ وليه لو حطيت مكتبة في المكان الغلط السيرفر ممكن يقع في الإنتاج؟

في هذا الدرس، هنفكك الصندوق الأسود لمدير حزم الويب الأضخم في العالم: **npm (Node Package Manager)**.

---

## أولاً: إيه هو npm وليه هو القلب النابض لبيئة عمل الويب؟

كلمة **npm** بتعبر عن 3 حاجات في نفس الوقت:
1. **الـ Registry:** أضخم مكتبة سحابية عامة على الإنترنت (\`npmjs.com\`)، بتحتوي على أكثر من **3 ملايين مكتبة برمجية مفتوحة المصدر**!
2. **الـ CLI (Command Line Interface):** الأداة اللي بتنزل مع Node.js على جهازك وبتكتب أوامرها في الـ Terminal لتنزيل وإدارة الحزم.
3. **المجتمع ومنظومة التبعيات (Ecosystem):** الآلية التي تتيح للمطورين في كل قارات العالم مشاركة الأكواد دون إعادة اختراع العجلة.

---

## ثانياً: رحلة الحزمة: من السيرفر السحابي (Registry) إلى مجلد node_modules

لما بتكتب في التيرمينال:
\`\`\`bash
npm install axios
\`\`\`

الـ CLI بيمر بـ 5 خطوات هندسية في أجزاء من الثانية:
1. **قراءة ملف \`package.json\`:** ليعرف ما إذا كانت الحزمة مسجلة مسبقاً.
2. **الاستعلام من Registry (\`registry.npmjs.org\`):** لجلب ملف الـ Metadata ومعرفة أحدث إصدار متاح متوافق.
3. **حل التبعيات المتشعبة (Resolution):** فحص الحزم التي تعتمد عليها \`axios\` وتحميلها بالتوازي.
4. **التحقق من السلامة والأمان (Integrity Verification):** فحص بصمة التشفير (SHA Hash) للحزمة لمنع أي تلاعب أو ملفات خبيثة.
5. **تفريغ الملفات وفك الضغط:** وضع الملفات في مجلد \`node_modules\` وتسجيل الإصدار الدقيق في \`package-lock.json\`.

---

## ثالثاً: تشريح ملف الهوية package.json: الحقول الإلزامية والاختيارية

ملف \`package.json\` هو شهادة ميلاد مشروعك وجواز سفره:

\`\`\`json
{
  "name": "khamsa-frontend",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "typescript": "^5.7.0",
    "vite": "^6.0.0"
  }
}
\`\`\`

| الحقل | وظيفته المعمارية | ملاحظات هامة |
| :--- | :--- | :--- |
| **\`name\`** | اسم المشروع الفريد | يجب أن يكون حروفاً صغيرة (lowercase) وبدون مسافات |
| **\`version\`** | رقم الإصدار الحالي | يتبع قواعد الترميز الدلالي SemVer |
| **\`private\`** | حماية المشروع من النشر | لو \`true\` يمنع npm من رفع مشروعك بالخطأ للموقع العام |
| **\`type\`** | نظام استيراد الموديولات | \`"module"\` يفعل ES Modules (\`import/export\`) |
| **\`scripts\`** | اختصارات أوامر الـ CLI | تشغلها بـ \`npm run <command>\` |

---

## رابعاً: أنواع التبعيات الثلاثة: dependencies و devDependencies و peerDependencies

أخطر مفهوم في إدارة المشاريع هو التفرقة بين أقسام التبعيات:

### 1. \`dependencies\` (التبعيات التنفيذية للإنتاج):
المكتبات التي يحتاجها كود تطبيقك **ليعمل أمام المستخدم النهائي**:
- أمثلة: \`react\`, \`react-dom\`, \`axios\`, \`@mui/material\`, \`zustand\`.
- التثبيت: \`npm install <package-name>\` (أو اختصاراً \`npm i\`).

---

### 2. \`devDependencies\` (أدوات التطوير والبناء):
المكتبات التي تحتاجها أنت وفريقك **أثناء كتابة الكود واختباره وتجميعه فقط**:
- عند بناء المشروع للإنتاج (Production Bundle)، هذه الأدوات لا تُرفع للمستخدم!
- أمثلة: \`typescript\`, \`vite\`, \`eslint\`, \`prettier\`, \`jest\`, \`tailwindcss\`.
- التثبيت: \`npm install -D <package-name>\` (أو \`--save-dev\`).

> [!WARNING]
> **لماذا التفرقة مهمة جداً للسيرفرات؟**
> في بيئات النشر على السيرفرات السحابية (Docker, AWS, Vercel)، بنشغل الأمر:
> \`npm install --omit=dev\`
> ده بينزل فقط مكتبات الـ \`dependencies\` ويستبعد مئات الميجابايت من أدوات الـ dev، فيقل حجم الـ Docker Image ويسرع الإطلاق! لو نسيت وحطيت مكتبة زي \`express\` في \`devDependencies\`، السيرفر هيفشل تماماً في العمل!

---

### 3. \`peerDependencies\` (التبعيات النظيرة للإضافات):
تُستخدم عندما تبني **مكتبة أو Plugin**، وتريد إخبار المشروع الذي سيستورد مكتبتك:
*"أنا عشان أشتغل، لازم مشروعك يكون مثبت فيه حزمة كذا بإصدار محدد!"*

مثال في مكتبة مكونات:
\`\`\`json
"peerDependencies": {
  "react": ">=18.0.0 <20.0.0"
}
\`\`\`

---

## خامساً: لغز "type": "module" والتحول بين CommonJS و ES Modules

تاريخياً في Node.js، كان الاستيراد يتم بـ \`require()\` بنظام **CommonJS**:
\`\`\`javascript
const express = require('express'); // CommonJS
\`\`\`

في معايير جافاسكريبت الحديثة، نستخدم **ES Modules**:
\`\`\`javascript
import express from 'express'; // ES Modules
\`\`\`

لكي يفهم Node.js أن ملفات \`.js\` في مشروعك تستخدم \`import/export\`، **يجب إضافة هذا السطر في \`package.json\`**:
\`\`\`json
"type": "module"
\`\`\`

---

## سادساً: أخطاء شائعة جداً في إدارة التبعيات وحلولها الهندسية

### 1. الخطأ: تثبيت حزم عامة (Globally) دون داعٍ:
- **المشكلة:** زمان كان الناس بيكتبوا \`npm install -g create-react-app\`. ده بيثبت الحزمة على جهازك بنسخة قديمة بتعارض المشاريع التانية.
- **الحل الحديث:** لا تثبت أدوات الـ CLI عاماً، واستخدم **\`npx\`** لتشغيل أحدث إصدار سحابياً عند الحاجة فقط!

### 2. الخطأ: رفع مجلد \`node_modules\` إلى GitHub:
- **المشكلة:** مجلد الـ \`node_modules\` بيحتوي على آلاف الملفات الصغيرة وروابط النظام، ورفعه يبطئ الـ Git وقد يتلف المشروع على أنظمة التشغيل الأخرى (Windows vs Linux).
- **الحل:** ضعه دائماً في أول سطر في ملف \`.gitignore\`:
\`\`\`
node_modules
dist
.env
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص المهندس

- \`package.json\` هو ملف التكوين المركزي والمستودع الحقيقي لهوية مشروعك.
- استخدم \`npm i <pkg>\` لمكتبات الإنتاج الحية، واستخدم \`npm i -D <pkg>\` لأدوات البناء والـ Tooling.
- لا ترفع مجلد \`node_modules\` أبداً إلى Git، واكتفِ برفع \`package.json\` و \`package-lock.json\`.
- أضف \`"private": true\` للمشاريع الخاصة لمنع رفعها للعامة بالخطأ.

في **الدرس القادم (الدرس 2)**، هنفكك أكبر لغز في التحديثات: **الترميز الدلالي للإصدارات (SemVer)، سر علامة الـ Caret (\^) والـ Tilde (~)، ولماذا يعتبر \`package-lock.json\` هو درع الأمان الأول في CI/CD.** 🚀
`,
};

export const articleNpmDoc02: StaticArticle = {
  id: 'static-npm-doc-02',
  slug: 'npm-docs-02-semantic-versioning-semver-lockfile',
  title: 'توثيق npm بالبلدي (الدرس 2): الترميز الدلالي للإصدارات (SemVer): لغز الـ Caret والـ Tilde، وسر package-lock.json',
  excerpt: 'قواعد التحديثات الآمنة: فك لغز SemVer الثلاثي (MAJOR.MINOR.PATCH)، سر الـ Caret (^) والـ Tilde (~)، وبصمات التشفير SHA-512 في package-lock.json، والفرق الحاسم بين npm i و npm ci.',
  description: 'دليل عملي يشرح نظام الإصدارات الدلالي SemVer في npm، الفرق بين علامات التحديث ^ و ~، وكيف يحمي package-lock.json بيئات الإنتاج و CI/CD من التسميم بالعامية المصرية.',
  category: 'Front-End',
  tags: ['npm', 'SemVer', 'package-lock.json', 'Security', 'CI/CD', 'DevOps'],
  keywords: [
    'SemVer شرح عربي',
    'الفرق بين caret و tilde',
    'أهمية package-lock.json',
    'الفرق بين npm i و npm ci',
    'تشفير الحزم integrity sha512',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 25,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: 'توثيق npm الدرس 2 الترميز الدلالي SemVer وسر package-lock.json',
  isFeatured: true,
  tableOfContents: [
    { id: 'semver-rules', title: 'أولاً: المعيار العالمي للترميز الدلالي (SemVer): قواعد الأرقام الثلاثية', level: 2 },
    { id: 'caret-vs-tilde', title: 'ثانياً: فك لغز الرموز: متى يسمح npm بالتحديث التلقائي؟ (^ مقابل ~)', level: 2 },
    { id: 'lockfile-secrets', title: 'ثالثاً: سر ملف package-lock.json: لماذا هو درع الأمان الأول في مشروعك؟', level: 2 },
    { id: 'sha-integrity-hashes', title: 'رابعاً: بصمات التشفير الرقمية (Integrity Hashes) ومنع هجمات التسميم', level: 2 },
    { id: 'npm-i-vs-npm-ci', title: 'خامساً: المقارنة المصيرية لبيئات الإنتاج: npm install مقابل npm ci', level: 2 },
    { id: 'lockfile-merge-conflicts', title: 'سادساً: كيفية حل تضارب الـ Git في ملف package-lock.json باحتراف', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وتوصيات المهندس المحترف', level: 2 },
  ],
  faq: [
    {
      question: 'إيه الفرق الدقيق بين ^1.2.3 و ~1.2.3 في package.json؟',
      answer: 'علامة الـ Caret (^) تسمح بتحديث أرقام الـ Minor والـ Patch (أي أي إصدار أقل من 2.0.0)، بينما علامة الـ Tilde (~) تقفل الـ Minor وتسمح فقط بتحديث الـ Patch لإصلاح العيوب (أي أي إصدار أقل من 1.3.0).',
    },
    {
      question: 'هل يجب رفع ملف package-lock.json إلى GitHub أم وضعه في .gitignore؟',
      answer: 'يجب رفعه إلى GitHub دائماً وبلا استثناء! ملف الـ lockfile يضمن أن كل عضو في فريقك وسيرفرات الـ CI/CD والإنتاج يثبتون نفس الإصدارات والتبعيات بالبايت دون أي مفاجآت.',
    },
    {
      question: 'ليه بنستخدم npm ci في GitHub Actions والسيرفرات بدلاً من npm install؟',
      answer: 'لأن npm ci أسرع بكثير (يحذف node_modules السابقة ويثبت الحزم بالتوازي مباشرة من الـ lockfile)، ولا يعدل أبداً على package-lock.json، ويفشل فوراً إذا كان هناك أي عدم تطابق، مما يمنع الأخطاء غير المتوقعة.',
    },
  ],
  relatedSlugs: [
    'npm-docs-01-intro-architecture-package-json',
    'npm-docs-03-cli-scripts-npx-execution',
    'git-github-cicd-professional-workflow',
  ],
  seo: {
    title: 'توثيق npm الدرس 2: معيار SemVer وسر package-lock.json',
    description: 'تعلم أسرار الإصدارات في npm: الفرق الدقيق بين Caret و Tilde، ودور package-lock.json في حماية الإنتاج، والمقارنة الفاصلة بين npm install و npm ci.',
    keywords: ['SemVer', 'npm Caret Tilde', 'package-lock.json', 'npm ci vs npm install', 'Integrity hash'],
  },
  content: `أهلاً بيك في **الدرس الثاني من توثيق npm بالبلدي**. 🔢

كتير من المطورين لما بيفتحوا ملف \`package.json\` بيشوفوا أرقام زي \`^18.2.0\` أو \`~4.5.1\` وبيتعاملوا معاها كأنها طلاسم سحرية! وفجأة في يوم من الأيام، يصحوا يلاقوا التطبيق على السيرفر وقع لمجرد إن مبرمج مكتبة فرعية نزل تحديث بالليل كسر الكود!

في هذا الدرس، هنفكك شفرة **الترميز الدلالي (Semantic Versioning)**، وهنعرف إزاي تحمي مشروعك من التحديثات العشوائية، وليه ملف **\`package-lock.json\`** هو أهم ملف أمان في مستودع الكود الخاص بك.

---

## أولاً: المعيار العالمي للترميز الدلالي (SemVer): قواعد الأرقام الثلاثية

كل حزمة في npm بتلتزم بمعيار عالمي اسمه **SemVer**، ورقم الإصدار بيتكون دائماً من 3 أرقام مفصولة بنقاط:
\`MAJOR . MINOR . PATCH\`
مثال: \`react: "19.1.4"\`

\`\`\`
    19   .   1   .   4
     │       │       │
     │       │       └─── PATCH: إصلاح أخطاء وثغرات أمنية (Bug fixes)
     │       └─────────── MINOR: إضافة ميزات جديدة متوافقة مع الكود السابق
     └─────────────────── MAJOR: تغييرات جذرية كاسرة للتوافق (Breaking changes)
\`\`\`

1. **الـ PATCH (الرقم الثالث):** يُرفع عند إصلاح أخطاء برمجية خفية دون لمس الـ APIs. آمن تماماً للتحديث.
2. **الـ MINOR (الرقم الثاني):** يُرفع عند إضافة دوال وميزات جديدة تماماً، لكن الكود القديم يظل يعمل كما هو دون أي كسر (Backward-compatible).
3. **الـ MAJOR (الرقم الأول):** يُرفع عند إعادة بناء أجزاء كاسرة (Breaking changes) تتطلب من المطور تعديل كوده يدparam.

---

## ثانياً: فك لغز الرموز: متى يسمح npm بالتحديث التلقائي؟ (^ مقابل ~)

عند كتابة الإصدار في \`package.json\`، بنستخدم رموز لتحديد مدى حرية npm في جلب التحديثات الجديدة عند تشغيل \`npm install\`:

### 1. علامة الـ Caret (\`^\`): (الافتراضية في npm)
- تسمح بالتحديث حتى أقصى رقم **MINOR** و **PATCH**، ولكنها **تمنع التحديث للـ MAJOR التالي**.
- مثال: \`^1.2.3\` يسمح بتثبيت \`1.2.4\` و \`1.9.0\`، ولكنه **يمنع** تثبيت \`2.0.0\`.

### 2. علامة الـ Tilde (\`~\`):
- أكثر صرامة وحذراً؛ تسمح فقط بتحديث رقم الـ **PATCH** الأخير.
- مثال: \`~1.2.3\` يسمح بتثبيت \`1.2.4\` و \`1.2.9\`، ولكنه **يمنع** تثبيت \`1.3.0\`.

### 3. الإصدار الصارم (Exact Version):
- بدون أي رمز أمامه: \`"1.2.3"\`.
- يمنع npm من تحديث أي بت؛ يثبت الإصدار المحدد بالملي دائماً.

### 4. الـ Wildcard (\`*\`):
- ❌ **خطر جداً وتجنبه تماماً في الإنتاج!** يعني: *"ثبت أحدث إصدار في العالم مهما كانت التغييرات كاسرة"*.

---

## ثالثاً: سر ملف package-lock.json: لماذا هو درع الأمان الأول في مشروعك؟

تخيل السيناريو ده:
أنت كتبت في \`package.json\`: \`"axios": "^1.6.0"\`.
- النهاردة جهازك نزل إصدار \`1.6.2\`.
- زميلك في الفريق شغل المشروع بعد شهر، فنزل له إصدار \`1.7.0\` اللي نزل فيه تغيير غير متوافق!
- النتيجة: **"المشروع شغال على جهازي ومش شغال على جهازك!"**

### دور \`package-lock.json\`:
هو لقطة فوتوغرافية دقيقة بنسبة 100% لكل حزمة وحزمها الفرعية بالبايت:
- يسجل **الإصدار الدقيق** (Exact Version).
- يسجل **المسار السحابي الدقيق** (Resolved URL).
- يسجل **بصمة التجزئة الرقمية** (Integrity Hash).

> [!IMPORTANT]
> **قاعدة ذهبية:**
> ملف \`package-lock.json\` **يجب** أن يُرفع دائماً إلى Git مع كل Commit! لا تضعه في \`.gitignore\` إطلاقاً.

---

## رابعاً: بصمات التشفير الرقمية (Integrity Hashes) ومنع هجمات التسميم

لو فتحت ملف \`package-lock.json\` هتلاقي داخل كل حزمة سطر زي ده:
\`\`\`json
"integrity": "sha512-..."
\`\`\`

دي بصمة تشفير رقمية خوارزمية **SHA-512**.
- لما npm ينزل الحزمة من الإنترنت، بيحسب بصمتها ويقارنها بالبصمة المسجلة في الـ lockfile.
- لو هاكر اخترق سيرفر الحزمة وغير سطر كود واحد، البصمة هتتغير فوراً، و npm هيرفض التثبيت ويحذرك من هجوم اختراق أمني (Supply Chain Attack)!

---

## خامساً: المقارنة المصيرية لبيئات الإنتاج: npm install مقابل npm ci

في بيئات الـ CI/CD وسيرفرات الإنتاج، **إياك تستخدم \`npm install\`!**

| وجه المقارنة | \`npm install\` | \`npm ci\` (Clean Install) |
| :--- | :--- | :--- |
| **الهدف** | للاستخدام اليومي للمطور أثناء كتابة الكود | **لسيرفرات الإنتاج و GitHub Actions** |
| **تعديل الـ Lockfile** | قد يقوم بتحديث \`package-lock.json\` تلقائياً | **❌ مستحيل يعدل في الـ lockfile أبداً** |
| **التطابق الأمني** | قد يغير بعض الحزم الفرعية المتوافقة | **يطابق الـ lockfile بالملي وبلا أدنى انحراف** |
| **مجلد node_modules** | يضيف الحزم فوق القديمة | **يمسح المجلد القديم بالكامل ويبدأ نظيفاً** |
| **سرعة التنفيذ** | أبطأ بسبب فحص التحديثات | **أسرع بمرتين إلى 3 مرات بفضل التثبيت المباشر** |

### الاستخدام في ملفات GitHub Actions:
\`\`\`yaml
- name: Install Dependencies
  run: npm ci
\`\`\`

---

## سادساً: كيفية حل تضارب الـ Git في ملف package-lock.json باحتراف

أحياناً لما تعمل \`git merge\` أو \`git pull\` تلاقي تضارب (Conflict) في ملف \`package-lock.json\`.
الحل الهندسي السريع بدون وجع قلب وبدون تعديل الملف يدوياً:

\`\`\`bash
# 1. قبول ملف package.json الخاص بك وحل التعارض فيه أولاً
# 2. تشغيل هذا الأمر ليعيد npm بناء الـ lockfile تلقائياً بشكل نظيف:
npm install --package-lock-only
# 3. حفظ النتيجة في Git
git add package-lock.json
git commit -m "fix: resolve lockfile conflict cleanly"
\`\`\`

---

## سابعاً: الخلاصة وتوصيات المهندس المحترف

- افهم أرقام SemVer: الأول تغيير كاسر (MAJOR)، الثاني ميزات جديدة (MINOR)، والثالث تصليحات (PATCH).
- علامة \`^\` تسمح بالتحديثات الآمنة، وعلامة \`~\` للـ Patch فقط.
- ارفع ملف \`package-lock.json\` دائماً إلى مستودع الـ GitHub.
- استخدم \`npm ci\` دائماً في خطوط الـ CI/CD وسيرفرات النشر السحابية.

في **الدرس القادم (الدرس 3)**، هنتعلم: **احتراف أوامر الـ CLI اليومية، أسرار قسم \`scripts\`، المتغيرات البيئية، وتشغيل الحزم السحابية الفورية عبر أداة \`npx\`.** 🚀
`,
};
