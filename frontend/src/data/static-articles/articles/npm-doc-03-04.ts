import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleNpmDoc03: StaticArticle = {
  id: 'static-npm-doc-03',
  slug: 'npm-docs-03-cli-scripts-npx-execution',
  title: 'توثيق npm بالبلدي (الدرس 3): احتراف أوامر CLI، تشغيل السكربتات (npm run)، وقوة أداة npx',
  excerpt: 'أسرار الإنتاجية في npm: أوامر CLI اليومية (prune, link, update)، أسرار قسم scripts وخطافات pre و post، وتمرير المعاملات بـ --، وتشغيل الحزم السحابية الفورية بـ npx.',
  description: 'دليل عملي لاحتراف أوامر npm CLI، صياغة سكربتات package.json المتقدمة، خطافات دورة الحياة، وفهم أداة npx لتشغيل الأدوات بدون تثبيت بالعامية المصرية.',
  category: 'Front-End',
  tags: ['npm', 'CLI', 'npx', 'Automation', 'Scripts', 'Node.js'],
  keywords: [
    'أوامر npm شرح عربي',
    'npm run scripts أسرار',
    'ما هي أداة npx',
    'الفرق بين npm و npx',
    'خطافات pre و post في npm',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: 'توثيق npm الدرس 3 أوامر CLI وسكربتات التشغيل وقوة npx',
  isFeatured: true,
  tableOfContents: [
    { id: 'essential-cli-commands', title: 'أولاً: حزمة أوامر CLI اليومية للمطور المحترف (update, prune, link)', level: 2 },
    { id: 'scripts-anatomy', title: 'ثانياً: أسرار قسم scripts في package.json وكيف يعمل أمر npm run', level: 2 },
    { id: 'lifecycle-hooks', title: 'ثالثاً: خطافات دورة الحياة التلقائية: سحر pre و post في أتمتة المهام', level: 2 },
    { id: 'passing-arguments-dash-dash', title: 'رابعاً: فن تمرير المعاملات والخيارات للسكربتات عبر علامة -- المزدوجة', level: 2 },
    { id: 'npx-deep-dive', title: 'خامساً: أداة npx: كيف تشغل الحزم السحابية وأحدث المولدات دون تنصيب في جهازك؟', level: 2 },
    { id: 'cross-env-environments', title: 'سادساً: حل معضلة أنظمة التشغيل (Windows vs Linux) باستخدام cross-env', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص أوامر المهندس', level: 2 },
  ],
  faq: [
    {
      question: 'ليه أوامر زي npm test و npm start بتشتغل بدون كتابة كلمة run بينما باقي الأوامر تحتاج npm run؟',
      answer: 'لأن npm يمتلك قائمة أوامر قياسية مدمجة (Built-in commands) تم تخصيص اختصارات سريعة لها لتسهيل الاستخدام، بينما أي سكربت مخصص تكتبه أنت (مثل dev أو build أو lint) يتطلب كتابة npm run.',
    },
    {
      question: 'إيه فايدة علامة -- عند تشغيل سكربت npm؟',
      answer: 'تخبر مدير الحزم npm بالتوقف عن قراءة المعاملات وتمرير كل الأعلام (Flags) التي تليها مباشرة إلى الأداة التنفيذية المشغلة داخل السكربت (مثل Vite أو Jest).',
    },
    {
      question: 'متى استخدم npx ومتى استخدم npm install؟',
      answer: 'استخدم npx للأدوات التي تحتاج تشغيلها مرة واحدة فقط (مثل إنشاء مشروع جديد npx create-vite أو فحص الكود)، واستخدم npm install للمكتبات التي يحتاجها كود مشروعك بصفة دائمة للعمل.',
    },
  ],
  relatedSlugs: [
    'npm-docs-02-semantic-versioning-semver-lockfile',
    'npm-docs-04-security-audits-vulnerabilities-overrides',
    'tooling-docs-02-terminal-cli-essentials',
  ],
  seo: {
    title: 'توثيق npm الدرس 3: احتراف CLI وسكربتات npm run وقوة npx',
    description: 'تعلم أسرار أوامر npm CLI، برمجة السكربتات المتقدمة وخطافات pre و post، وكيف تعمل أداة npx السحابية لتشغيل المشاريع.',
    keywords: ['npm CLI', 'npm run scripts', 'npx', 'pre and post hooks', 'npm prune', 'cross-env'],
  },
  content: `أهلاً بيك في **الدرس الثالث من توثيق npm بالبلدي**. ⚡

معظم المطورين بيعرفوا فقط أمرين من npm: \`npm install\` و \`npm start\`.
لكن الحقيقة إن الـ CLI الخاص بـ npm هو **محرك أتمتة جبار (Task Runner)** كامل يقدر يدير دورة حياة مشروعك، يشغل اختبارات الجودة، ينظف الملفات المهملة، ويشغل لك أحدث أدوات العالم السحابية بدون ما ينزلها على هارد ديسك جهازك عبر **\`npx\`**.

في هذا الدرس، هنتعلم أسرار الـ Terminal والـ Scripts اللي هتضاعف سرعتك وإنتاجيتك اليومية.

---

## أولاً: حزمة أوامر CLI اليومية للمطور المحترف (update, prune, link)

### 1. \`npm update\`:
يقوم بفحص الحزم المسجلة وتحديثها إلى أحدث إصدار مسموح به وفق قيود الـ SemVer المسجلة في \`package.json\`.

### 2. \`npm prune\`: (تنظيف الزوائد)
لو حذفت مكتبة من ملف \`package.json\` يدوياً، ملفاتها بتفضل مركونة في مجلد \`node_modules\` ومحدش مسحها!
أمر \`npm prune\` بيمسح أي حزمة موجودة في \`node_modules\` غير مسجلة في \`package.json\`.

### 3. \`npm link\`: (الربط المحلي للمكتبات)
لو بتبني مكتبة React في مجلد، وعايز تجربها في مشروع موقعك في مجلد تاني بدون ما ترفعها على الإنترنت:
- في مجلد المكتبة: اكتب \`npm link\`.
- في مجلد مشروع الموقع: اكتب \`npm link <library-name>\`.
المشروعان هيتربطوا برابط رمزي فوري (Symlink) وأي تعديل في المكتبة هيظهر في الموقع لحظياً!

---

## ثانياً: أسرار قسم scripts في package.json وكيف يعمل أمر npm run

قسم \`scripts\` هو المكان اللي بتكتب فيه اختصارات الأوامر:

\`\`\`json
"scripts": {
  "dev": "vite",
  "build": "tsc && vite build",
  "lint": "eslint src --ext .ts,.tsx",
  "preview": "vite preview"
}
\`\`\`

### كيف يجد npm مسار الأدوات؟
لما تكتب في التيرمينال العادي \`vite\`، الويندوز هيقولك: *"Command not found!"*.
لكن لما تكتب \`npm run dev\`، مدير الحزم بيقوم تلقائياً بإضافة مسار:
\`./node_modules/.bin\`
إلى الـ PATH المؤقت للجلسة، فيشغل الأداة مباشرة بدون الحاجة لتثبيتها عاماً على جهازك!

---

## ثالثاً: خطافات دورة الحياة التلقائية: سحر pre و post في أتمتة المهام

تيلويند و npm بيمتلكوا ميزة عبقرية نادراً ما ينتبه لها المطورون: **خطافات البادئة واللاحقة (pre and post hooks)**.

لو عملت سكربت اسمه \`build\`، وكتبت قبله سكربت اسمه \`prebuild\` وسكربت بعده اسمه \`postbuild\`:
**npm سيقوم بتشغيلهم بالترتيب تلقائياً دون أي تدخل منك!**

\`\`\`json
"scripts": {
  "prebuild": "npm run lint && npm test",
  "build": "vite build",
  "postbuild": "echo 'تم اكتمال البناء بنجاح وجاهز للنشر!'"
}
\`\`\`

لما تكتب في التيرمينال: \`npm run build\`:
1. سيقوم npm أولاً بتشغيل \`prebuild\` (ليفحص الكود ويشغل الاختبارات؛ ولو فشلت سيتوقف البناء فوراً لحماية السيرفر!).
2. إذا نجحت، سيشغل \`build\`.
3. فور انتهائه، سيشغل \`postbuild\` تلقائياً!

---

## رابعاً: فن تمرير المعاملات والخيارات للسكربتات عبر علامة -- المزدوجة

لو عندك سكربت للبناء:
\`\`\`json
"build": "vite build"
\`\`\`
وعايز تمرر علم خاص بـ Vite (مثلاً \`--mode staging\`):
لو كتبت \`npm run build --mode staging\`، الـ npm هيفتكر إن العلم ده يخص npm نفسه مش Vite!

### الحل الهندسي:
استخدم **العلامة المزدوجة \`--\`** لتخبر npm: *"أوقف معالجة الأعلام هنا ومرر كل ما بعدها للأداة التنفيذية"*:
\`\`\`bash
npm run build -- --mode staging
\`\`\`

---

## خامساً: أداة npx: كيف تشغل الحزم السحابية وأحدث المولدات دون تنصيب في جهازك؟

أداة **\`npx\`** (Node Package eXecute) هي رفيقة npm الرسمية التي نزلت في الإصدار الخامس.

### كيف تعمل؟
1. تبحث أولاً في مجلد \`node_modules/.bin\` المحلي لمشروعك.
2. إذا لم تجد الحزمة، **تذهب سحابياً إلى npm registry، تنزل أحدث إصدار في ذاكرة التخزين المؤقت المؤقتة (RAM / Temp Cache)، تشغل الأداة فوراً، ثم تحذفها تلقائياً بعد الانتهاء!**

\`\`\`bash
# إنشاء مشروع فيت بأحدث إصدار بدون تثبيت أي شيء دائم
npx create-vite@latest my-app

# تشغيل خادم محلي سريع لفولدر HTML ثابت
npx serve dist

# فحص توافق الكود مع المتصفحات
npx browserslist
\`\`\`

---

## سادساً: حل معضلة أنظمة التشغيل (Windows vs Linux) باستخدام cross-env

لو كتبت سكربت يحدد متغيراً بيئياً:
\`\`\`json
"start": "NODE_ENV=production node server.js"
\`\`\`
هذا الكود **سيعمل بنجاح على Linux و Mac**، ولكنه **سيفشل فوراً ويحدث خطأ على Windows PowerShell أو CMD** لأن صيغة المتغيرات مختلفة!

### الحل المعتمد في الشركات:
حزمة خفيفة اسمها \`cross-env\`:
\`\`\`bash
npm install -D cross-env
\`\`\`

\`\`\`json
"scripts": {
  "start": "cross-env NODE_ENV=production node server.js"
}
\`\`\`
الآن سيعمل نفس السكربت بالتطابق التام على أجهزة ماك، ويندوز، وسيرفرات الـ Linux دون أدنى مشكلة.

---

## سابعاً: الخلاصة وقائمة فحص أوامر المهندس

- استخدم \`npm prune\` لتنظيف الحزم القديمة المهملة في \`node_modules\`.
- استخدم \`npm link\` لتجربة المكتبات المحلية بين المجلدات في جهازك.
- استغل خطافات \`pre\` و \`post\` لفحص الكود واختباره تلقائياً قبل البناء.
- استخدم علامة \`--\` لتمرير الأعلام والمتحولات للأدوات الداخلية في السكربتات.
- اعتمد على \`npx\` للأدوات اللحظية والمولدات لتجنب تثبيت حزم عامة قديمة على نظامك.

في **الدرس القادم (الدرس 4)**، هنتعمق في موضوع أمني مصيري: **أمان الحزم، فحص الثغرات بـ \`npm audit\`، وحل تعارض شجرة التبعيات وتثبيت الإصدارات بـ \`overrides\`.** 🚀
`,
};

export const articleNpmDoc04: StaticArticle = {
  id: 'static-npm-doc-04',
  slug: 'npm-docs-04-security-audits-vulnerabilities-overrides',
  title: 'توثيق npm بالبلدي (الدرس 4): أمان الحزم، فحص الثغرات بـ npm audit، وحل تعارضات الشجرة بـ overrides',
  excerpt: 'حماية مشاريعك من هجمات الاختراق: فهم تقارير npm audit ومستويات الخطورة، متى تتجنب npm audit fix --force، وحل تعارض شجرة التبعيات وتثبيت الحزم الفرعية عبر overrides.',
  description: 'دليل أمني وعملي لفحص ثغرات الحزم في npm، التعامل الاحترافي مع npm audit، وحل مشكلات التبعيات المكسورة وتثبيت الإصدارات بـ overrides بالعامية المصرية.',
  category: 'Front-End',
  tags: ['npm', 'Security', 'npm audit', 'overrides', 'Vulnerabilities', 'DevOps'],
  keywords: [
    'أمان npm وثغرات الحزم',
    'شرح npm audit',
    'حل مشكلة npm audit fix force',
    'خاصية overrides في package.json',
    'حل تعارض التبعيات ERESOLVE',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 28,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: 'توثيق npm الدرس 4 أمان الحزم وفحص الثغرات مع overrides',
  isFeatured: true,
  tableOfContents: [
    { id: 'supply-chain-attacks', title: 'أولاً: أمان سلسلة التوريد (Supply Chain Attacks): كيف تُخترق تطبيقات الويب عبر npm؟', level: 2 },
    { id: 'npm-audit-breakdown', title: 'ثانياً: تشريح تقرير npm audit ومستويات خطورة الثغرات (Low..Critical)', level: 2 },
    { id: 'audit-fix-dangers', title: 'ثالثاً: فخ npm audit fix --force ولماذا يكسر المشاريع الإنتاجية؟', level: 2 },
    { id: 'overrides-architecture', title: 'رابعاً: المنقذ الهندسي: خاصية overrides في package.json لإجبار الترقية الآمنة', level: 2 },
    { id: 'peer-dependency-conflicts', title: 'خامساً: حل معضلة ERESOLVE unable to resolve dependency tree بدون تعطيل الفحص', level: 2 },
    { id: 'security-best-practices', title: 'سادساً: الإجراءات الأمنية الستة الصارمة لحماية شركتك', level: 2 },
    { id: 'summary-checklist', title: 'سابعاً: الخلاصة وقائمة فحص الأمان', level: 2 },
  ],
  faq: [
    {
      question: 'ليه تشغيل npm audit fix --force يعتبر قراراً كارثياً في كثير من الأحيان؟',
      answer: 'لأن علم --force يعطي npm الإذن بترقية حزم رئيسية إلى إصدارات MAJOR جديدة تماماً تحتوي على Breaking changes، مما قد يكسر كود تطبيقك بالكامل وتفشل الواجهة في العمل.',
    },
    {
      question: 'إزاي أصلح ثغرة أمنية في حزمة فرعية نزلها React أو Vite دون انتظار المطور الأصلي؟',
      answer: 'باستخدام حقل overrides في ملف package.json؛ يمكنك تحديد اسم الحزمة الفرعية والإصدار الآمن المطلوب إجبار تثبيته في كامل شجرة المشروع.',
    },
    {
      question: 'ما هو هجوم Typosquatting في npm؟',
      answer: 'هو قيام مخترق بنشر حزمة خبيثة باسم شبيه جداً بحزمة شهيرة يسهل الخطأ فيه أثناء الكتابة السريعة (مثل crossenv بدلاً من cross-env)، لتقوم بسرقة مفاتيح الـ API والبيانات الحساسة من جهاز المطور.',
    },
  ],
  relatedSlugs: [
    'npm-docs-03-cli-scripts-npx-execution',
    'npm-docs-05-workspaces-monorepo-modern-alternatives',
    'web-security-owasp-top-10-comprehensive-guide',
  ],
  seo: {
    title: 'توثيق npm الدرس 4: أمان الحزم وفحص الثغرات مع overrides',
    description: 'تعلم كيفية فحص وتصليح ثغرات npm audit بأمان، وفهم مخاطر هجمات سلسلة التوريد، واستخدام ميزة overrides لحل مشاكل التبعيات.',
    keywords: ['npm audit', 'npm security', 'overrides package.json', 'ERESOLVE', 'Supply Chain Attack'],
  },
  content: `أهلاً بيك في **الدرس الرابع من توثيق npm بالبلدي**. 🛡️

في عالم البرمجيات الحديث، أنت عندما تبني تطبيقاً بـ React، كودك الشخصي يمثل غالباً **أقل من 10%** من حجم المشروع، بينما الـ **90% الباقية هي مكتبات خارجية** قمت بتثبيتها عبر npm!

هذا الاعتماد الضخم جعل من npm الهدف رقم واحد لقراصنة الإنترنت فيما يعرف بـ **هجمات سلسلة التوريد (Supply Chain Attacks)**. في هذا الدرس، هنتعلم إزاي نفحص الثغرات، إزاي نصلحها بذكاء دون أن نكسر كود المشروع، وكيف تستخدم ميزة **\`overrides\`** الجبارة للتحكم في شجرة التبعيات.

---

## أولاً: أمان سلسلة التوريد (Supply Chain Attacks): كيف تُخترق تطبيقات الويب عبر npm؟

المخترقون لا يهاجمون موقعك مباشرة، بل يبحثون عن مطور مكتبة فرعية صغيرة جداً يستعملها مشروعك في الخلفية، ويخترقون حسابه ليحقنوا كوداً خبيثاً داخل التحديث التالي!

### أشهر أشكال الهجمات:
1. **الـ Typosquatting:** نشر حزم خبيثة بأسماء قريبة من أسماء حزم شهيرة (مثل \`cross-env\` يكتبها الهاكر \`crossenv\`). بمجرد تثبيتها بالغلط، تقوم بقراءة ملفات \`.env\` ومفاتيح الـ AWS وترسلها لسيرفر المخترق!
2. **الـ Account Takeover:** السيطرة على حساب مطور مهمل لم يعد يحدث مكتبته ونشر إصدار ملغوم.

---

## ثانياً: تشريح تقرير npm audit ومستويات خطورة الثغرات (Low..Critical)

بمجرد كتابة:
\`\`\`bash
npm audit
\`\`\`
يقوم npm بمطابقة شجرة حزمك مع قاعدة بيانات الثغرات العالمية (GitHub Advisory Database & CVEs).

### مستويات الخطورة:
- **\`Low\` (منخفضة):** سيناريوهات نادرة جداً تتطلب صلاحيات محلية، ولا تشكل خطراً كبيراً في العادة.
- **\`Moderate\` (متوسطة):** هجمات تعطيل الخدمة المحلية (ReDoS) عند إدخال نصوص معينة.
- **\`High\` (عالية):** تسريب بيانات، أو استغلال ثغرة XSS في مكتبة معالجة نصوص.
- **\`Critical\` (حرجة جداً):** تنفيذ أكواد برمجية خبيثة عن بعد (**Remote Code Execution - RCE**) وتتطلب تدخلاً فورياً!

---

## ثالثاً: فخ npm audit fix --force ولماذا يكسر المشاريع الإنتاجية؟

كثير من المطورين لما يشوفوا رسالة *"found 4 vulnerabilities"* بيتسرعوا ويكتبوا:
\`\`\`bash
# ⚠️ انتبه! هذا الأمر قد يدمر مشروعك!
npm audit fix --force
\`\`\`

### ليه \`--force\` خطر جداً؟
لأن أداة npm ستقوم بترقية الحزم المسؤولة إلى أحدث إصدار متاح حتى لو كان هذا الإصدار هو **Major Upgrade كاسر للتوافق (Breaking Change)**!
- قد تجد React ترقت من 18 إلى 19 والمشروع ليس جاهزاً بعد.
- قد تتغير واجهات الـ APIs وتتعطل نصف دوال موقعك فجأة!

> [!CAUTION]
> القاعدة المهنية: استخدم \`npm audit fix\` (بدون --force) أولاً، لأنها تقوم فقط بالترقيات الآمنة في حدود الـ Minor والـ Patch. لو بقيت ثغرات، تعامل معها يدوياً أو بخاصية \`overrides\`.

---

## رابعاً: المنقذ الهندسي: خاصية overrides في package.json لإجبار الترقية الآمنة

تخيل إنك بتستخدم مكتبة اسمها \`cool-dashboard\`، والمكتبة دي جواها بتستخدم حزمة قديمة اسمها \`semver@5.2.0\` فيها ثغرة خطيرة.
مطور \`cool-dashboard\` مسافر ومش راضي ينزل تحديث! هل تفضل سايب موقعك مخترقاً؟

في npm v8 وما بعده، تمت إضافة ميزة عبقرية اسمها **\`overrides\`**:
تتيح لك إجبار شجرة التبعيات بالكامل على استخدام إصدار آمن محدد:

\`\`\`json
{
  "name": "my-secure-app",
  "dependencies": {
    "cool-dashboard": "^2.0.0"
  },
  "overrides": {
    "semver": "^7.5.3"
  }
}
\`\`\`

بمجرد كتابة السطرين دول وتشغيل \`npm install\`، محرك npm سيبدل \`semver\` القديمة في كافة فروع المشروع بالإصدار الآمن \`7.5.3\` وتنتهي الثغرة فوراً!

---

## خامساً: حل معضلة ERESOLVE unable to resolve dependency tree بدون تعطيل الفحص

أحياناً لما تثبت مكتبة جديدة، يظهر لك خطأ محبط:
\`\`\`
npm error code ERESOLVE
npm error ERESOLVE unable to resolve dependency tree
\`\`\`
معناه: مكتبة (A) بتطلب \`react@^18.0.0\` ومكتبة (B) بتطلب \`react@^19.0.0\` ومش عارفين يتفقوا في نفس الـ node_modules!

### الحلول:
1. **تجنب الحل السهل الأعمى (\`--legacy-peer-deps\` أو \`--force\`):** لأنها تتجاهل التحقق وتضع مكتبات غير متوافقة في الإنتاج.
2. **الحل الهندسي السليم:**
   - فحص الحزمة المتأخرة والبحث عن إصدار أحدث منها يدعم الإصدار الجديد.
   - استخدام خاصية \`overrides\` في \`package.json\` لتحديد الإصدار المتوافق وإجبار الطرفين عليه.

---

## سادساً: الإجراءات الأمنية الستة الصارمة لحماية شركتك

1. **فحص الـ Registry قبل التثبيت:** تأكد من عدد التنزيلات الأسبوعية للحزمة، ومستودع GitHub وعدد النجوم.
2. **تأمين ملفات البيئة:** لا تضع أبداً \`.env\` في GitHub واستخدم \`.env.example\` كنموذج فارغ.
3. **تفعيل npm audit في الـ CI/CD:** اجعل خط البناء يفشل فوراً لو وُجدت ثغرة ذات خطورة \`critical\`.
4. **استخدام npm ci في السيرفرات:** لضمان مطابقة الـ lockfile المشفر.
5. **تثبيت إصدارات صارمة للمشاريع الحساسة:** لحماية السيرفر من تحديثات غير مقصودة.
6. **مراجعة مسؤولي الـ Dependencies دورياً:** والتخلص من أي مكتبة لم تعد مدعومة (Deprecated).

---

## سابعاً: الخلاصة وقائمة فحص الأمان

- لا تشغل \`npm audit fix --force\` دون قراءة تقرير التغييرات الكاسرة أولاً.
- استخدم خاصية \`overrides\` كأداة قوية لإصلاح ثغرات الحزم الفرعية دون انتظار المطورين الأصليين.
- انتبه لهجمات الـ Typosquatting واكتب أسماء الحزم بدقة تامة.
- أمان مشروعك مسؤوليتك؛ شجرة الـ 90% الخارجية تتطلب مراجعة منتظمة.

في **الدرس القادم (الدرس 5)**، هنتعلم: **إدارة المشاريع الضخمة والـ Monorepos بـ npm Workspaces، ومقارنة هندسية شاملة مع مديري الحزم الحديثة: pnpm و Yarn و Bun.** 🚀
`,
};
