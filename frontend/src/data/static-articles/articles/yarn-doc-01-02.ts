import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleYarnDoc01: StaticArticle = {
  id: 'static-yarn-docs-01-classic-to-berry-corepack-setup',
  slug: 'yarn-docs-01-classic-to-berry-corepack-setup',
  title: "توثيق Yarn بالبلدي (الدرس 1): من Yarn Classic (v1) إلى Modern Yarn (Berry v4+) وثورة Corepack",
  excerpt: "رحلة Yarn من البداية وثورة 2016 حتى Modern Yarn (Berry v4+)، تفعيل Corepack المدمج في Node.js، وضبط .yarnrc.yml و yarn.lock.",
  description: "دليل شامل للانتقال من Yarn Classic القديم إلى Modern Yarn Berry، تفعيل Corepack بدون تثبيت عام، وضبط ملفات الإعداد بالعامية المصرية.",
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
  coverAlt: "توثيق Yarn بالبلدي (الدرس 1): من Yarn Classic (v1) إلى Modern Yarn (Berry v4+) وثورة Corepack",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "yarn-history-why-facebook",
        "title": "أولاً: تاريخ Yarn: لماذا ابتكرته فيسبوك في 2016 وما هي أزمة npm حينها؟",
        "level": 2
    },
    {
        "id": "classic-v1-flaws",
        "title": "ثانياً: عيوب Yarn Classic (v1) وتحديات خوارزمية الـ Hoisting و node_modules",
        "level": 2
    },
    {
        "id": "berry-revolution",
        "title": "ثالثاً: ولادة Yarn Berry (v2, v3, v4): إعادة كتابة شاملة للمستقبل",
        "level": 2
    },
    {
        "id": "corepack-modern-setup",
        "title": "رابعاً: ثورة Corepack المدمجة في Node.js ولماذا انتهى زمن npm install -g yarn",
        "level": 2
    },
    {
        "id": "yarnrc-yml-deep-dive",
        "title": "خامساً: تشريح ملف الإعداد الحديث .yarnrc.yml وملف القفل yarn.lock الجديد",
        "level": 2
    },
    {
        "id": "upgrading-classic-to-berry",
        "title": "سادساً: دليل ترقية مشروع قديم من Yarn Classic إلى Yarn Berry خطوة بخطوة",
        "level": 2
    },
    {
        "id": "summary-checklist",
        "title": "سابعاً: الخلاصة وقائمة فحص مهندس الواجهات للبدء بـ Yarn الحديث",
        "level": 2
    }
],
  faq: [
    {
        "question": "ليه ما ينفعش استخدم npm install -g yarn بعد اليوم؟",
        "answer": "لأنها تثبت إصدار Yarn Classic v1 القديم، بينما الطريقة الرسمية الحديثة هي تفعيل Corepack المدمج في Node.js لإدارة أحدث إصدارات Yarn تلقائياً."
    },
    {
        "question": "ما هو حقل packageManager في package.json؟",
        "answer": "حقل قياسي في Node.js يحدد بدقة اسم وإصدار مدير الحزم المطلوب للمشروع (مثل yarn@4.6.0) ليقوم Corepack بتشغيله لدى كل أعضاء الفريق."
    }
],
  relatedSlugs: [
    'npm-docs-01-intro-architecture-package-json',
    'npm-docs-05-workspaces-monorepo-modern-alternatives',
  ],
  seo: {
    title: "توثيق Yarn بالبلدي (الدرس 1): من Yarn Classic (v1) إلى Modern Yarn (Berry v4+) وثورة Corepack",
    description: "دليل شامل للانتقال من Yarn Classic القديم إلى Modern Yarn Berry، تفعيل Corepack بدون تثبيت عام، وضبط ملفات الإعداد بالعامية المصرية.",
    keywords: ['Yarn', 'Yarn Berry', 'Corepack', 'Node.js package managers'],
  },
  content: `أهلاً بيك في **الدرس الأول من توثيق Yarn بالبلدي**. 🧶

في عالم تطوير الواجهات الأمامية ومنظومة Node.js، كلنا بدأنا بـ npm. لكن في سنة 2016، ظهرت أداة غيرت قواعد اللعبة تماماً وكانت السبب المباشر في تطوير عالم الحزم: **Yarn**.

واليوم، Yarn مش مجرد بديل عادي لـ npm، بل هو منصة معمارية متكاملة تماماً اسمها **Modern Yarn (المعروف بـ Yarn Berry، الإصدارات 2 و 3 و 4+)**.

في هذا الدرس الأول، هنفهم الحكاية من أولها: ليه فيسبوك طورت Yarn Classic، إيه المشاكل اللي واجهته، وليه تم إعادة كتابته من الصفر باسم Berry، وإزاي تفعله بالطريقة الرسمية الحديثة عبر **Corepack** المدمج في Node.js دون الحاجة لكتابة \`npm install -g yarn\` بعد اليوم!

---

## أولاً: تاريخ Yarn: لماذا ابتكرته فيسبوك في 2016 وما هي أزمة npm حينها؟

في سنة 2016، شركة Facebook (المعروفة بـ Meta حالياً) كانت بتواجه مشكلة عملاقة في مشاريعها الضخمة:
1. **غياب ملف القفل (No lockfile):** في الوقت ده، npm v3 مكانش عنده ملف \`package-lock.json\`. المطور يثبت المشروع في جهازه يشتغل، نفس المشروع ينزل على جهاز زميله أو سيرفر الإنتاج يضرب، لأن الحزم بتنزل بإصدارات مختلفة!
2. **بطء التثبيت المأساوي:** npm كان بيحمل الحزم بالتتالي (Sequentially)، فكان تثبيت مشروع كبير ممكن ياخد ربع ساعة كاملة.
3. **غياب الأمان والتحقق من التشفير:** مكانش فيه فحص لسلامة الملفات (Checksum Integrity).

هنا اتعاون مهندسو Facebook مع Exponent و Google و Tilde وأطلقوا **Yarn Classic (v1)**.
جاء Yarn بميزات تاريخية صدمت مجتمع الويب:
- ملف \`yarn.lock\` لضمان التثبيت الموحد 100% في كل الأجهزة.
- التحميل والتثبيت بالتوازي (Parallel Downloads)، فكان أسرع بـ 3 إلى 5 أضعاف من npm.
- كاش محلي في الجهاز لتثبيت الحزم أوفلاين دون إنترنت.

نجاح Yarn أجبر فريق npm على التحرك وإصدار \`package-lock.json\` وتسريع npm في إصداراته التالية!

---

## ثانياً: عيوب Yarn Classic (v1) وتحديات خوارزمية الـ Hoisting

رغم النجاح الساحق لـ Yarn Classic، إلا أن منظومة الويب واجهت معضلة أعمق جذورها في طريقة عمل مجلد \`node_modules\`:

### 1. وحش الـ node_modules واستهلاك المساحة
مجلد \`node_modules\` أصبح ثقباً أسود على أقراص المطورين. مشروع بسيط قد يحتوي على 50,000 ملف صغير، مما يجعل استنساخه أو حذفه أو نسخه عبر القرص الصلب بطيئاً جداً ومجهداً لعتاد الحاسوب (I/O Bottleneck).

### 2. فخ الـ Hoisting والتبعيات الشبحية (Phantom Dependencies)
عشان Yarn Classic يقلل تكرار الحزم، كان بيستخدم خوارزمية **الرفع (Hoisting)**: بيرفع الحزم المشتركة لأعلى مجلد \`node_modules\`.
النتيجة الكارثية: كودك يقدر يستورد مكتبة (مثلاً \`lodash\`) بمجرد كتابة \`import _ from 'lodash'\` حتى لو مش مسجلة في \`package.json\` بتاعك، لأنها مرفوعة بالصدفة من مكتبة تانية! ولما ترفع الكود للإنتاج أو تحدث مكتبة فرعية، يفاجئك التطبيق بانهيار كامل: \`Error: Cannot find module 'lodash'\`!

لهذه الأسباب، أعلن مطورو Yarn في عام 2020 أن Yarn Classic (v1.x) وصل لنهاية العمر (Maintenance Mode)، وتم إطلاق مشروع ثوري جديد كلياً: **Yarn Berry**.

---

## ثالثاً: ولادة Yarn Berry (v2, v3, v4): إعادة كتابة شاملة للمستقبل

**Yarn Berry** مش مجرد تحديث عادي (Update)، ده إعادة هندسة وتصميم كامل من الصفر لمدير الحزم، مكتوب بلغة TypeScript بالكامل، وبمعمارية قائمة على الإضافات (Microkernel Plugins).

### أهم الركائز التي يقدمها Yarn Berry (Modern Yarn):
1. **ثورة Plug'n'Play (PnP):** التخلص التام والنهائي من مجلد \`node_modules\` (هنشرحه بالتفصيل في الدرس الثاني).
2. **التثبيت الصفري (Zero-Installs):** تشغيل المشروع فور عمل \`git clone\` دون الحاجة للانتظار وكتابة \`yarn install\`.
3. **أمان صارم 100%:** استحالة حدوث Phantom Dependencies؛ لا يمكن لكودك استيراد أي حزمة ما لم تكن معلنة صراحة في \`package.json\`.
4. **نظام Yarn Constraints:** فرض سياسات ومعايير حزم صارمة على مستوى المؤسسة بلغة برمجية.

---

## رابعاً: ثورة Corepack المدمجة في Node.js ولماذا انتهى زمن npm install -g yarn

زمان، كان المطور عشان يثبت Yarn بيفتح التيرمينال ويكتب:
\`\`\`bash
npm install -g yarn  # ❌ طريقة قديمة جداً ومحرمة مع Modern Yarn!
\`\`\`

### المشكلة في الطريقة القديمة:
لو كتبت \`npm install -g yarn\`، جهازك هيثبت Yarn Classic v1.22 القديم، وهتفضل عالق في الماضي. كمان لو فريقك فيه 10 مطورين، كل واحد هيكون عنده إصدار مختلف عالمياً في جهازه، وده بيكسر تناسق الفريق.

### الحل الرسمي الحديث: أداة Corepack!
ابتداءً من Node.js 16.9+، قامت مؤسسة Node.js الرسمية بدمج أداة اسمها **Corepack**.
وظيفة Corepack هي أنها جسر ذكي مدمج في Node.js يدير ويفعل مديري الحزم (Yarn و pnpm) بالإصدار الدقيق المحدد في كل مشروع تلقائياً دون أي تثبيت عام (Global Install)!

### خطوات تفعيل Yarn Modern بـ Corepack:

\`\`\`bash
# 1. تفعيل Corepack المدمج في Node.js
corepack enable

# 2. إنشاء مجلد مشروع جديد
mkdir my-yarn-project
cd my-yarn-project

# 3. تهيئة المشروع بأحدث إصدار مستقر من Yarn Berry (v4+)
corepack use yarn@stable
\`\`\`

بمجرد تشغيل هذا الأمر، Corepack هيقوم بتحميل الإصدار الأحدث من Yarn Berry (مثلاً Yarn v4.6+)، وهيضيف حقل سحري في ملف \`package.json\` بتاعك:

\`\`\`json
{
  "name": "my-yarn-project",
  "packageManager": "yarn@4.6.0"
}
\`\`\`

> 💡 **سحر حقل packageManager:** أي مطور تاني في فريقك عنده Node.js ويكتب \`yarn\`, Corepack في جهازه هيقرأ هذا الحقل ويشغل Yarn 4.6.0 تلقائياً وبنفس البت والتشفير بدون أي تدخل يدوي!

---

## خامساً: تشريح ملف الإعداد الحديث .yarnrc.yml وملف yarn.lock الجديد

في Yarn Classic، كان ملف الإعداد اسمه \`.yarnrc\` بصيغة نصوص عادية.
في Modern Yarn (Berry)، ملف الإعداد الرسمي أصبح بصيغة YAML واسمه **\`.yarnrc.yml\`**.

### 1. تشريح ملف \`.yarnrc.yml\` النموذجي:

\`\`\`yaml
# تحديد طريقة ربط وتخزين الحزم (pnp أو node-modules)
nodeLinker: pnp

# تمكين أو تعطيل التثبيت الصامت
enableTelemetry: false

# مسار مجلد الكاش المحلي المضغوط
cacheFolder: .yarn/cache

# تحديد إصدار Yarn المستخدم في المشروع
yarnPath: .yarn/releases/yarn-4.6.0.cjs
\`\`\`

### 2. شكل ملف \`yarn.lock\` في Modern Yarn
ملف \`yarn.lock\` في الإصدارات الحديثة أصبح بصيغة YAML نقية وسهلة القراءة للبشر وأدوات الدمج (Git Merge)، ولا يحتوي على تعقيدات الإصدار الأول:

\`\`\`yaml
# This file is generated by Yarn. Do not edit manually.
__metadata:
  version: 8
  cacheKey: 10

"react@npm:^19.0.0":
  version: 19.0.0
  resolution: "react@npm:19.0.0"
  dependencies:
    loose-envify: "npm:^1.1.0"
  checksum: "10/abcdef123456..."
  languageName: node
  linkType: hard
\`\`\`

---

## سادساً: دليل ترقية مشروع قديم من Yarn Classic إلى Yarn Berry خطوة بخطوة

لو عندك مشروع شغال بـ Yarn v1 وعايز تنقله للمستقبل:

\`\`\`bash
# 1. تأكد من تفعيل corepack
corepack enable

# 2. داخل مجلد مشروعك القديم، اطلب الترقية لأحدث إصدار مستقر
yarn set version stable

# 3. لو مشروعك بيعتمد على مكتبات قديمة لا تدعم PnP، اضبط nodeLinker في .yarnrc.yml مؤقتاً:
echo "nodeLinker: node-modules" >> .yarnrc.yml

# 4. تشغيل التثبيت لتوليد ملف yarn.lock الجديد
yarn install
\`\`\`

---

## سابعاً: الخلاصة وقائمة فحص مهندس الواجهات

\`\`\`text
قائمة فحص المهندس مع Yarn Modern (Checklist):
  [ ] لا تستخدم npm install -g yarn نهائياً بعد اليوم.
  [ ] استخدم دائماً corepack enable لتفعيل بيئة Yarn الرسمية.
  [ ] تأكد من وجود حقل "packageManager": "yarn@4.x.x" في package.json.
  [ ] راجع ملف .yarnrc.yml وتأكد من تحديد nodeLinker المناسب لمشروعك.
  [ ] ارفع ملف yarn.lock ومجلد .yarn/releases إلى مستودع Git لتوحيد الإصدار لجميع أعضاء الفريق.
\`\`\`

في الدرس القادم، هندخل في قلب الثورة التقنية لـ Yarn: **Plug'n'Play (PnP)**، وإزاي تلغي مجلد \`node_modules\` نهائياً وتضاعف سرعة مشاريعك! 🚀`,
};

export const articleYarnDoc02: StaticArticle = {
  id: 'static-yarn-docs-02-plug-and-play-pnp-no-node-modules',
  slug: 'yarn-docs-02-plug-and-play-pnp-no-node-modules',
  title: "توثيق Yarn بالبلدي (الدرس 2): ثورة الـ PnP (Plug'n'Play) والتخلص التام من كابوس node_modules",
  excerpt: "كيف تعمل تقنية Plug'n'Play لإلغاء مجلد node_modules واستبداله بملف .pnp.cjs، حل مشكلة اختناق I/O، وإعداد VS Code عبر @yarnpkg/sdks.",
  description: "دليل معماري لاحتراف تقنية Yarn Plug'n'Play (PnP)، تسريع قراءة الحزم في الذاكرة، والتخلص من التبعيات الشبحية بالعامية المصرية.",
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
  coverAlt: "توثيق Yarn بالبلدي (الدرس 2): ثورة الـ PnP (Plug'n'Play) والتخلص التام من كابوس node_modules",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "pnp-concept-why",
        "title": "أولاً: لماذا يعتبر مجلد node_modules كابوساً معمارياً في أنظمة التشغيل؟",
        "level": 2
    },
    {
        "id": "how-pnp-works",
        "title": "ثانياً: كيف تعمل تقنية Plug'n'Play: تشريح ملف .pnp.cjs وخريطة الذاكرة",
        "level": 2
    },
    {
        "id": "benchmarks-perf",
        "title": "ثالثاً: مقارنة الأداء: سرعة تشغيل التطبيقات واختفاء عمليات فحص القرص (I/O)",
        "level": 2
    },
    {
        "id": "editor-setup-sdks",
        "title": "رابعاً: تهيئة محررات الأكواد (VS Code) ودعم TypeScript بـ @yarnpkg/sdks",
        "level": 2
    },
    {
        "id": "node-linker-fallback",
        "title": "خامساً: فخ التوافقية: متى تختار PnP ومتى تعود لـ nodeLinker: node-modules؟",
        "level": 2
    },
    {
        "id": "troubleshooting-ghost-deps",
        "title": "سادساً: كشف ومنع التبعيات الشبحية (Phantom Dependencies) في PnP",
        "level": 2
    },
    {
        "id": "summary-gotchas",
        "title": "سابعاً: الخلاصة وقواعد العمل مع Plug'n'Play في بيئات الإنتاج",
        "level": 2
    }
],
  faq: [
    {
        "question": "إزاي كود مشروعي بيشتغل بدون وجود مجلد node_modules؟",
        "answer": "عبر ملف .pnp.cjs الذي يحتوي على خريطة في الذاكرة توجه محرك Node.js مباشرة للملفات المضغوطة .zip داخل الكاش في 1ms بدون أي فحص في القرص."
    },
    {
        "question": "ليه بحتاج أداة @yarnpkg/sdks مع VS Code؟",
        "answer": "لأن محرر VS Code ومدقق TypeScript يبحثان تلقائياً داخل node_modules، وأداة sdks تنشئ الجسور اللازمة ليقرأ المحرر الأنواع من ملفات zip مباشرة."
    }
],
  relatedSlugs: [
    'yarn-docs-01-classic-to-berry-corepack-setup',
    'npm-docs-02-semantic-versioning-semver-lockfile',
  ],
  seo: {
    title: "توثيق Yarn بالبلدي (الدرس 2): ثورة الـ PnP (Plug'n'Play) والتخلص التام من كابوس node_modules",
    description: "دليل معماري لاحتراف تقنية Yarn Plug'n'Play (PnP)، تسريع قراءة الحزم في الذاكرة، والتخلص من التبعيات الشبحية بالعامية المصرية.",
    keywords: ['Yarn PnP', 'Plug and Play', 'node_modules elimination', 'VS Code SDKs'],
  },
  content: `أهلاً بيك في **الدرس الثاني من توثيق Yarn بالبلدي**. ⚡

في الدرس اللي فات عرفنا إزاي نثبت Modern Yarn (Berry) بـ Corepack. دلوقتي ميعادنا مع الميزة اللي خلت Yarn حديث مجتمع التقنية حول العالم: **Plug'n'Play (المعروفة اختصاراً بـ PnP)**.

لو سألت أي مبرمج واجهات: "إيه أكتر حاجة بتكرهها في جهازك؟"، الإجابة المباشرة: مجلد \`node_modules\`! مساحته جيجابايتات، بياخد دقايق في الـ Delete، وكل ما تفتح مشروع جديد تحس إن الهارد ديسك بيستغيث!

في هذا الدرس، هنتعلم بالبلدي إزاي Yarn قدر يستغني تماماً عن مجلد \`node_modules\`، إزاي PnP بيشتغل خلف الكواليس، وإزاي تهيئ محرر VS Code ليفهم النظام الجديد بأدوات \`@yarnpkg/sdks\`.

---

## أولاً: لماذا يعتبر مجلد node_modules كابوساً معمارياً في أنظمة التشغيل؟

عشان تفهم عبقرية PnP، لازم تعرف المشكلة اللي كان المتصفح و Node.js بيعانو منها:

### 1. خوارزمية البحث العقيمة في Node.js (Resolution Algorithm)
لما بتكتب في كودك: \`import React from 'react'\`، محرك Node.js بيعمل الآتي في القرص الصلب:
1. يبص في المجلد الحالي: هل فيه \`node_modules/react\`؟
2. لو ملقاش، يطلع للمجلد الأب: هل فيه \`../node_modules/react\`؟
3. وهكذا صعوداً حتى يصل لجذر نظام التشغيل (\`C:/\` أو جذر النظام \`/\`)!
4. ولما يلاقي المجلد، يدخل جواه يقرأ \`package.json\`، ثم يبحث عن ملف \`index.js\`!

العملية دي اسمها **Stat Calls** وتستلزم آلاف القراءات المتتالية من القرص الصلب (Disk I/O) لكل استيراد! في مشروع React متوسط، ممكن المتصفح أو أداة البناء تعمل أكثر من **50,000 عملية فحص قرص** قبل ما التطبيق يفتح!

### 2. مئات الآلاف من الملفات المكررة
لو بتستخدم نفس إصدار مكتبة في 5 مشاريع، بيتم فك ضغط نفس الـ 20,000 ملف في كل مشروع على حدة، وده بيهدر مساحة التخزين وعمر أقراص الـ SSD.

---

## ثانياً: كيف تعمل تقنية Plug'n'Play: تشريح ملف .pnp.cjs وخريطة الذاكرة

فريق Yarn تساءل سؤالاً ثورياً:
> "بدل ما نخلي Node.js يلف ويدوخ في آلاف المجلدات على القرص عشان يلاقي المكتبة، ليه ما نديلوش جدول واحد في الذاكرة يقوله كل مكتبة مكانها فين بالظبط من أول نانو-ثانية؟"

وهنا ولدت تقنية **Plug'n'Play (PnP)**:

### كيف يعمل المشروع في وضع PnP؟
1. عند تشغيل \`yarn install\`، Yarn **لا ينشئ** مجلد \`node_modules\` نهائياً!
2. الحزم تظل محفوظة كملفات مضغوطة بصيغة \`.zip\` في مجلد الكاش المركزي (\`.yarn/cache\`).
3. يقوم Yarn بتوليد ملف وحيد خفيف الوزن في جذر المشروع اسمه: **\`.pnp.cjs\`**.

### ما هو ملف \`.pnp.cjs\`؟
هو ملف جافاسكريبت يحتوي على خريطة متناهية الدقة (Lookup Table):
- إذا طلب الكود \`react\` -> اتجه مباشرة للملف المضغوط \`.yarn/cache/react-npm-19.0.0-xxxx.zip/node_modules/react/index.js\`.
- بدون أي لف، وبدون أي عمليات Stat calls متكررة على القرص الصلب!

\`\`\`text
[ الطريقة التقليدية npm/Classic ]
كودك ──> فحص مجلد 1 ──> فحص مجلد 2 ──> فحص مجلد 3 ──> 50,000 ملف على القرص (بطء I/O)

[ تقنية Yarn Plug'n'Play ]
كودك ──> ملف .pnp.cjs في الذاكرة ──> وصول مباشر للحزمة المضغوطة فوراً في 1ms!
\`\`\`

---

## ثالثاً: مقارنة الأداء والسرعة بالأرقام

| المعيار | مجلد node_modules التقليدي | نظام Yarn Plug'n'Play (PnP) |
| :--- | :--- | :--- |
| **عدد الملفات على القرص الصلب** | 50,000 إلى 150,000 ملف صغير | **ملف واحد (\`.pnp.cjs\`) + حزم zip مضغوطة** |
| **وقت تشغيل yarn install** | 20 إلى 60 ثانية (لفك الضغط والكتابة) | **1 إلى 3 ثوانٍ فقط (تحديث الخريطة)** |
| **وقت بدء تشغيل خادم التطوير (Cold Start)** | بطيء بسبب استهلاك I/O في قراءة آلاف الملفات | **أسرع بـ 2-3 أضعاف مع Vite و Next.js** |
| **حذف المشروع من الجهاز** | يأخذ دقيقة كاملة لتهنيج نظام التشغيل | **أقل من ثانية واحدة (حذف مجلد نظيف)** |

---

## رابعاً: تهيئة محررات الأكواد (VS Code) ودعم TypeScript بـ @yarnpkg/sdks

لأن تقنية PnP لا تعتمد على وجود مجلد \`node_modules\`، فمحرر الكود الافتراضي (VS Code) أو مدقق الأنواع (TypeScript Language Server) مش هيعرف يلاقي الأنواع (Types) افتراضياً لأنهم متعودين يبحثوا في \`node_modules/@types\`!

لحسن الحظ، فريق Yarn صمم أداة رسمية عبقرية لربط المحررات بـ PnP اسمها **Yarn SDKs**:

### خطوات تهيئة VS Code لدعم PnP بنقرة واحدة:

\`\`\`bash
# 1. تثبيت إضافات الـ SDKs لمحرر VS Code
yarn dlx @yarnpkg/sdks vscode
\`\`\`

### ماذا يحدث داخل VS Code بعد هذا الأمر؟
1. عند فتح أي ملف \`.ts\` أو \`.tsx\`، سيظهر لك تنبيه في أسفل الشاشة يسألك:
   *"Use VS Code's TypeScript Version or Workspace Version?"*
2. **اختر دائماً: Use Workspace Version**.
3. فوراً ستجد كل أنواع TypeScript ومكتبات React تعمل بسلاسة خارقة مع ميزة الـ Auto-complete الكاملة وقراءة الكود من داخل ملفات الـ \`.zip\` مباشرة دون الحاجة لفك ضغطها!

---

## خامساً: فخ التوافقية: متى تختار PnP ومتى تعود لـ nodeLinker: node-modules؟

معظم الأدوات الحديثة اليوم (مثل Vite, Next.js, Webpack 5, TypeScript, Babel) تدعم Yarn PnP بشكل ممتاز أصلياً (Native Support).

ولكن، قد تصادف في بعض المشاريع القديمة مكتبات أو أدوات تعتمد على افتراضات برمجية قديمة مثل مسارات نصية مباشرة داخل node_modules.

### كيف تحل هذه المشكلة إذا واجهتك؟
إذا واجهتك أداة لا تدعم PnP، لا تحتاج للتخلي عن Yarn Berry!
بكل بساطة، افتح ملف **\`.yarnrc.yml\`** في جذر المشروع وحدد:

\`\`\`yaml
# إخبار Yarn بالعودة لإنشاء مجلد node_modules التقليدي
nodeLinker: node-modules
\`\`\`

ثم شغل:
\`\`\`bash
yarn install
\`\`\`

هنا هتحصل على كل مميزات Yarn Berry (الأمان الصارم، السرعة، استقرار lockfile، و Corepack) مع استمرار استخدام مجلد \`node_modules\` التقليدي حتى يتم تحديث تلك الأداة!

---

## سادساً: كشف ومنع التبعيات الشبحية (Phantom Dependencies)

أكبر ميزة أمان في PnP هي أنه يقضي تماماً على الـ Phantom Dependencies.
لو جربت في مشروع PnP تكتب:
\`\`\`ts
import _ from 'lodash';
\`\`\`
وكانت حزمة \`lodash\` غير موجودة في ملفك \`package.json\`، محرك PnP سيوقف التنفيذ فوراً برسالة واضحة لا تقبل الشك:
\`\`\`text
Package "lodash" not found in the dependency tree of "my-app".
Your code cannot import packages that are not explicitly declared in its package.json.
\`\`\`
وده بيضمن بنسبة 100% أن كودك نظيف، منظم، ولن يفاجئك بأي أخطاء Runtime غير متوقعة عند النشر في السحابة!

---

## سابعاً: الخلاصة وقواعد العمل مع Plug'n'Play

\`\`\`text
قواعد النجاح مع Yarn PnP:
  1. وضع PnP (nodeLinker: pnp) هو الوضع الافتراضي والأسرع دائماً في Yarn Berry.
  2. شغل دائماً yarn dlx @yarnpkg/sdks vscode لتهيئة محررك مع TypeScript.
  3. لا تقلق من عدم وجود مجلد node_modules؛ ملف .pnp.cjs يدير كل شيء في الذاكرة.
  4. إذا صادفت مكتبة عتيقة غير متوافقة مع PnP، يمكنك دائماً التحويل إلى nodeLinker: node-modules في سطر واحد داخل .yarnrc.yml.
\`\`\`

في الدرس القادم، هنكتشف سحر **التثبيت الصفري (Zero-Installs)** وكيف تبدأ مشروعك وتنشره في السحاب في 0 ثوانٍ! 🚀`,
};
