import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleYarnDoc03: StaticArticle = {
  id: 'static-yarn-docs-03-zero-installs-offline-cache-ci-cd',
  slug: 'yarn-docs-03-zero-installs-offline-cache-ci-cd',
  title: "توثيق Yarn بالبلدي (الدرس 3): التثبيت الصفري (Zero-Installs)، التخزين المؤقت، وتسريع CI/CD",
  excerpt: "سحر Zero-Installs: تخزين حزم zip في .yarn/cache، الاستنساخ والتشغيل الفوري بدون yarn install، وتسريع CI/CD بنسبة 100%.",
  description: "تعلم كيف يعمل نظام التثبيت الصفري Zero-Installs في Yarn، توفير دقائق البناء في GitHub Actions، وضبط ملفات .gitignore بالعامية المصرية.",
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
  coverAlt: "توثيق Yarn بالبلدي (الدرس 3): التثبيت الصفري (Zero-Installs)، التخزين المؤقت، وتسريع CI/CD",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "zero-installs-concept",
        "title": "أولاً: ما هو التثبيت الصفري (Zero-Installs) وكيف يلغي كتابة yarn install؟",
        "level": 2
    },
    {
        "id": "yarn-cache-zip-structure",
        "title": "ثانياً: معمارية مجلد .yarn/cache وتخزين الحزم كملفات Zip مضغوطة",
        "level": 2
    },
    {
        "id": "git-workflow-repo-size",
        "title": "ثالثاً: هل رفع ملفات الكاش يضخم حجم مستودع Git؟ الحقيقة بالأرقام",
        "level": 2
    },
    {
        "id": "ci-cd-acceleration",
        "title": "رابعاً: توفير دقائق ثمينة في GitHub Actions وسيرفرات البناء بدون إنترنت",
        "level": 2
    },
    {
        "id": "gitignore-rules",
        "title": "خامساً: قواعد .gitignore الدقيقة: متى ترفع الكاش ومتى تستثنيه؟",
        "level": 2
    },
    {
        "id": "offline-development",
        "title": "سادساً: العمل دون اتصال بالإنترنت (Offline Mode) للمسافرين وفرق العمل",
        "level": 2
    },
    {
        "id": "summary-best-practices",
        "title": "سابعاً: الخلاصة وقائمة أفضل الممارسات لاعتماد Zero-Installs بأمان",
        "level": 2
    }
],
  faq: [
    {
        "question": "هل رفع مجلد .yarn/cache يضخم حجم مستودع Git؟",
        "answer": "لا، لأن الحزم مخزنة كملفات .zip مضغوطة بحجم إجمالي لا يتعدى 40-70 ميجابايت، ويتم رفع كل إصدار مرة واحدة فقط في تاريخ Git."
    },
    {
        "question": "إيه الفائدة المباشرة لـ Zero-Installs في GitHub Actions؟",
        "answer": "إلغاء خطوة npm ci أو yarn install بالكامل، مما يوفر من دقيقتين إلى 5 دقائق في كل عملية بناء وتشغيل الاختبارات فوراً."
    }
],
  relatedSlugs: [
    'npm-docs-01-intro-architecture-package-json',
    'npm-docs-05-workspaces-monorepo-modern-alternatives',
  ],
  seo: {
    title: "توثيق Yarn بالبلدي (الدرس 3): التثبيت الصفري (Zero-Installs)، التخزين المؤقت، وتسريع CI/CD",
    description: "تعلم كيف يعمل نظام التثبيت الصفري Zero-Installs في Yarn، توفير دقائق البناء في GitHub Actions، وضبط ملفات .gitignore بالعامية المصرية.",
    keywords: ['Yarn', 'Yarn Berry', 'Corepack', 'Node.js package managers'],
  },
  content: `أهلاً بيك في **الدرس الثالث من توثيق Yarn بالبلدي**. 📦

تخيل معايا السيناريو ده:
أنت في المطار، أو في القطر، أو النت فصل عندك في البيت فجأة، وجالك إشعار إن فيه Bug خطير في المشروع ولازم تعدل فيه فوراً.
لو أنت شغال بـ npm أو بالطريقة التقليدية، هتعمل \`git clone\` للمستودع... وتلاقي نفسك عاجز تماماً لأنك مش قادر تشغل \`npm install\` بدون إنترنت، والمشروع مش هيشتغل!

وحتى لو عندك إنترنت: في كل مرة بتعمل Push لكود جديد، خوادم الـ CI/CD (زي GitHub Actions) بتضيع ما بين دقيقتين لـ 5 دقائق كاملة بس في تحميل وتثبيت الحزم من السيرفرات الخارجية!

فريق Yarn ابتكر حلاً عبقرياً لإنهاء هذه المعاناة نهائياً: **التثبيت الصفري (Zero-Installs)**.

في هذا الدرس، هنتعلم إزاي بيشتغل Zero-Installs، ليه ما بيضخمش مستودع Git، وإزاي يخلي وقت تشغيل مشروعك واستنساخه صفراً من الثواني!

---

## أولاً: ما هو التثبيت الصفري (Zero-Installs) وكيف يلغي كتابة yarn install؟

المفهوم التقليدي في عالم البرمجة كان:
> "نرفع الكود المصدري بتاعنا على Git، ونستثني مجلد node_modules في ملف .gitignore عشان حجمه عملاق، ولما أي حد ينزل الكود يكتب npm install لتحميل الحزم."

### ما هي فكرة Zero-Installs الثورية؟
بما أن Yarn في وضع PnP بيخزن كل الحزم كملفات مضغوطة خفيفة جداً (\`.zip\`) داخل مجلد \`.yarn/cache\`، فريق Yarn قال:
> "ليه ما نرفعش مجلد .yarn/cache المضغوط ده مع ملف .pnp.cjs على مستودع Git بتاعنا مباشرة؟"

### النتيجة المذهلة:
أي مطور جديد ينضم لفريقك، أو أنت لما تنزل المشروع على جهازك التاني:
\`\`\`bash
git clone https://github.com/myorg/awesome-project.git
cd awesome-project
yarn start  # ✅ يشتغل فوراً في نفس اللحظة بدون كتابة yarn install نهائياً!
\`\`\`

---

## ثانياً: معمارية مجلد .yarn/cache وتخزين الحزم كملفات Zip مضغوطة

في npm أو مديري الحزم العاديين، لو فكرت ترفع مجلد \`node_modules\` على Git، المستودع هينفجر لأنك بترفع 100,000 ملف صغير نصي غير مضغوط، وده كابوس لنظام Git.

لكن في Yarn:
- الحزم مخزنة في \`.yarn/cache\` كملفات \`.zip\` حصرية.
- كل حزمة عبارة عن ملف أرشيف مضغوط واحد فقط (مثلاً \`react-npm-19.0.0-xxxx.zip\`).
- نظام Git مصمم للتعامل بكفاءة خارقة مع الملفات المضغوطة ذات البصمات الثابتة.

### مقارنة تخزين الحزم:
\`\`\`text
[ الطريقة القديمة (node_modules) ]
100,000 ملف مفكوك ──> حجم يتجاوز 800 ميجابايت ──> مستحيل رفعه على Git!

[ طريقة Yarn Zero-Installs ]
500 ملف .zip مضغوط فقط ──> إجمالي الحجم حوالي 40-70 ميجابايت ──> ممتاز جداً لـ Git!
\`\`\`

---

## ثالثاً: هل رفع ملفات الكاش يضخم حجم مستودع Git؟ الحقيقة بالأرقام

سؤال بديهي بيسأله كل مهندس برمجيات: *"مش كده حجم مستودع الـ Git بتاعي هيكبر مع كل تعديل؟"*

الإجابة الهندسية الدقيقة: **لا، بالعكس تماماً!**
1. **ثبات الملفات (Immutability):** حزمة مثل \`react@19.0.0\` ملف الـ \`.zip\` بتاعها بيترفع مرة واحدة فقط في تاريخ المستودع. طالما لم يتغير رقم الإصدار، Git لا يلمس الملف نهائياً ولا يضيف أي مساحة إضافية في الـ Commits التالية.
2. **ضغط Git الأصلي:** بروتوكول Git الداخلي يتعامل مع ملفات Zip بكفاءة عالية، مما يجعل متوسط حجم مستودع يحتوي على Zero-Installs أصغر بكثير من حجم تكرار الحزم على الخوادم.
3. **الأمان المطلق ضد حوادث السجلات (Registry Outages):** لو خوادم npmjs.com تعطلت أو انقطعت في العالم كله، مشروعك وفريقك وسيرفراتك لن تتأثر بنسبة 1%، لأن كل الحزم التي يحتاجها مشروعك موجودة ومخزنة بالفعل داخل مستودع الكود الخاص بك!

---

## رابعاً: توفير دقائق ثمينة في GitHub Actions وسيرفرات البناء (CI/CD)

في مسار النشر المستمر (CI/CD)، وقت البناء يعني تكلفة مالية وسرعة وصول الميزات للعملاء.

### مقارنة مسار CI/CD التقليدي مقابل Zero-Installs:

\`\`\`yaml
# ❌ في المسار التقليدي (npm / Yarn بدون Zero-Installs):
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-node@v4
  - run: npm ci              # ⏳ يضيع من دقيقتين إلى 5 دقائق في تحميل الحزم من الإنترنت!
  - run: npm test
  - run: npm run build
\`\`\`

\`\`\`yaml
# ⚡ في مسار Yarn Zero-Installs الخارق:
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-node@v4
  # ✅ لا حاجة لأمر install إطلاقاً! الحزم جاهزة فوراً بمجرد انتهاء checkout!
  - run: yarn test           # 🚀 يبدأ الاختبار في ثانية واحدة!
  - run: yarn build
\`\`\`

توفير 3 دقائق في كل عملية Push أو Pull Request لفريق يقوم بعمل 50 عملية دمج يومياً = **توفير أكثر من 60 ساعة عمل شهرياً** من وقت انتظار السيرفرات!

---

## خامساً: قواعد .gitignore الدقيقة: متى ترفع الكاش ومتى تستثنيه؟

فريق Yarn وفر وثيقة واضحة لقواعد ملف \`.gitignore\` حسب اختيار فريقك:

### الخيار (أ): تفعيل الـ Zero-Installs الكامل (الموصى به لأقصى سرعة):

\`\`\`gitignore
# استثناء مجلدات الاختبار والبناء
dist/
build/

# ملفات Yarn التي يجب استثناؤها
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/sdks
!.yarn/versions

# ✅ إبقاء الكاش وملفات PnP داخل Git لتشغيل Zero-Installs:
!.yarn/cache
\`\`\`

### الخيار (ب): استخدام Yarn Modern بدون رفع الكاش (Standard Mode):

إذا كانت سياسة شركتك تمنع رفع أي ملفات zip في Git:

\`\`\`gitignore
# استثناء كاش الحزم
.yarn/cache
.pnp.*
\`\`\`

في هذه الحالة، سيقوم كل مطور وسيرفر CI بكتابة \`yarn install\` بشكل طبيعي، ولكن مع الاستفادة من سرعة PnP ومزايا Yarn Berry.

---

## سادساً: العمل دون اتصال بالإنترنت (Offline Mode)

مع Yarn Zero-Installs، أصبح بإمكانك:
1. استنساخ أي مشروع فرعي والعمل عليه في الطائرة أو في الأماكن التي تفتقر للإنترنت.
2. تشغيل الاختبارات، بناء الكود، وإضافة فروع وميزات جديدة.
3. التخلص نهائياً من رسائل الخطأ الشهيرة: \`ETIMEDOUT\` أو \`503 Service Unavailable\` التي تفسد يوم المطورين عند تعطل شبكات الإنترنت.

---

## سابعاً: الخلاصة وقائمة أفضل الممارسات

\`\`\`text
قائمة فحص المهندس لاعتماد Zero-Installs:
  [ ] تفعيل وضع PnP في ملف .yarnrc.yml.
  [ ] التأكد من رفع مجلد .yarn/cache وملف .pnp.cjs وملف yarn.lock في Git.
  [ ] إزالة خطوة yarn install أو npm ci من ملفات سير عمل GitHub Actions.
  [ ] التمتع بتشغيل فوري للمشاريع في 0 ثوانٍ بمجرد الانتهاء من git clone!
\`\`\`

في الدرس القادم، هنتعمق في **أوامر CLI الحديثة**، أداة **yarn dlx**، ونظام الإضافات القوي (Plugins)! 🚀`,
};

export const articleYarnDoc04: StaticArticle = {
  id: 'static-yarn-docs-04-modern-cli-dlx-plugins-system',
  slug: 'yarn-docs-04-modern-cli-dlx-plugins-system',
  title: "توثيق Yarn بالبلدي (الدرس 4): أوامر CLI الحديثة، بديل npx عبر yarn dlx، ونظام الـ Plugins المعماري",
  excerpt: "أوامر Yarn الحديثة، ترقية التبعيات التفاعلية بـ yarn up -i، تشغيل الأدوات المعزولة بـ yarn dlx، وهندسة إضافات Yarn Plugins.",
  description: "دليل شامل لاحتراف أوامر Yarn Berry، أداة yarn dlx السحابية، ونظام الإضافات المعماري لتوسيع قدرات مدير الحزم بالعامية المصرية.",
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
  coverAlt: "توثيق Yarn بالبلدي (الدرس 4): أوامر CLI الحديثة، بديل npx عبر yarn dlx، ونظام الـ Plugins المعماري",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "cli-cheat-sheet",
        "title": "أولاً: جدول أوامر Yarn الحديثة: الفروق الجوهرية عن npm و Yarn Classic",
        "level": 2
    },
    {
        "id": "interactive-upgrades",
        "title": "ثانياً: ترقية التبعيات التفاعلية بذكاء عبر أمر yarn up -i",
        "level": 2
    },
    {
        "id": "yarn-dlx-vs-npx",
        "title": "ثالثاً: أداة yarn dlx: تشغيل الأدوات والمولدات المؤقتة في بيئة معزولة",
        "level": 2
    },
    {
        "id": "yarn-plugins-architecture",
        "title": "رابعاً: معمارية الإضافات (Yarn Plugins): لماذا صُمم Yarn Berry كـ Microkernel؟",
        "level": 2
    },
    {
        "id": "essential-official-plugins",
        "title": "خامساً: أهم الإضافات الرسمية: plugin-interactive-tools و plugin-version",
        "level": 2
    },
    {
        "id": "authoring-custom-plugin",
        "title": "سادساً: كيف تكتب وتثبت إضافة مخصصة (Custom Plugin) لتنفيذ قواعد شركتك",
        "level": 2
    },
    {
        "id": "summary-cli-mastery",
        "title": "سابعاً: الخلاصة ودليل الاختصارات السريعة لمهندس الواجهات",
        "level": 2
    }
],
  faq: [
    {
        "question": "إيه الفرق بين yarn dlx و npx؟",
        "answer": "أمر yarn dlx ينشئ بيئة معزولة تماماً في مجلد كاش مؤقت يمسح تلقائياً بعد التنفيذ، مع دعم مدمج لبروتوكول PnP دون تلويث المشروع."
    },
    {
        "question": "ليه أمر yarn up -i مفيد جداً للمشاريع الكبيرة؟",
        "answer": "لأنه يفتح واجهة تفاعلية ملونة تمكنك من اختيار وترقية الحزم الآمنة بصرياً بضغطة زر وتحديث lockfile تلقائياً."
    }
],
  relatedSlugs: [
    'yarn-docs-03-zero-installs-offline-cache-ci-cd',
    'npm-docs-02-semantic-versioning-semver-lockfile',
  ],
  seo: {
    title: "توثيق Yarn بالبلدي (الدرس 4): أوامر CLI الحديثة، بديل npx عبر yarn dlx، ونظام الـ Plugins المعماري",
    description: "دليل شامل لاحتراف أوامر Yarn Berry، أداة yarn dlx السحابية، ونظام الإضافات المعماري لتوسيع قدرات مدير الحزم بالعامية المصرية.",
    keywords: ['Yarn PnP', 'Plug and Play', 'node_modules elimination', 'VS Code SDKs'],
  },
  content: `أهلاً بيك في **الدرس الرابع من توثيق Yarn بالبلدي**. 🛠️

في Yarn Berry، واجهة سطر الأوامر (CLI) اتعاد تصميمها بالكامل عشان تكون أكثر ذكاءً وتفاعلية واحترافية. اختفت الأوامر القديمة والخيارات المربكة، وظهرت أدوات حديثة تخليك تنجز مهامك بسرعة مذهلة.

كمان Yarn Berry بيتميز بمعمارية فريدة من نوعها في عالم مديري الحزم: هو مصمم كنواة مصغرة **(Microkernel)**، وكل ميزة متقدمة فيه عبارة عن إضافة **(Plugin)** تقدر تفعلها أو تعطلها، أو حتى تكتب إضافة خاصة لشركتك!

في هذا الدرس، هنتعلم أهم أوامر Yarn الحديثة، إزاي ترقي حزمك تفاعلياً بـ \`yarn up -i\`، بديل npx الخارق \`yarn dlx\`، وكيف تستفيد من نظام الإضافات المعماري.

---

## أولاً: جدول أوامر Yarn الحديثة والفروق عن npm و Yarn Classic

| العملية | Yarn Classic (v1 القديم) | npm (الإصدار الحديث) | Yarn Berry (v4+ الحديث) |
| :--- | :--- | :--- | :--- |
| **تثبيت كل الحزم** | \`yarn\` أو \`yarn install\` | \`npm install\` | **\`yarn\` أو \`yarn install\`** |
| **إضافة حزمة جديدة** | \`yarn add pkg\` | \`npm i pkg\` | **\`yarn add pkg\`** |
| **إضافة حزمة تطوير** | \`yarn add pkg --dev\` | \`npm i -D pkg\` | **\`yarn add -D pkg\`** |
| **حذف حزمة** | \`yarn remove pkg\` | \`npm uninstall pkg\` | **\`yarn remove pkg\`** |
| **ترقية حزمة** | \`yarn upgrade pkg\` | \`npm update pkg\` | **\`yarn up pkg\` (أمر ذكي موحد)** |
| **تشغيل أداة بدون تثبيت** | غير مدعوم أصلياً | \`npx pkg\` | **\`yarn dlx pkg\`** |
| **فحص شجرة التبعيات** | \`yarn why pkg\` | \`npm explain pkg\` | **\`yarn why pkg\` (تقرير بصري مفصل)** |
| **تشغيل سكربت مخصص** | \`yarn run build\` | \`npm run build\` | **\`yarn build\` أو \`yarn run build\`** |

> 💡 **ملاحظة مهمة:** في Yarn، لا تحتاج لكتابة كلمة \`run\` لتشغيل أي سكربت موجود في \`package.json\`. يكفي أن تكتب \`yarn build\` أو \`yarn dev\` وسيعمل فوراً!

---

## ثانياً: ترقية التبعيات التفاعلية بذكاء عبر أمر yarn up -i

من أكثر المهام رعباً لأي مطور: "إزاي أحدث مكتبات المشروع بدون ما أكسر الدنيا، وإزاي أشوف التحديثات المتاحة؟"

في الماضي، كنت بتحتاج تثبيت أدوات خارجية زي \`npm-check-updates\` (\`ncu\`).
في Yarn Modern، الميزة مدمجة أصلياً بأناقة عبر أمر:

\`\`\`bash
yarn up -i
\`\`\`

### ماذا يحدث عند تشغيل \`yarn up -i\`؟
1. تفتح لك واجهة تفاعلية ملونة داخل التيرمينال (Interactive Terminal UI).
2. يعرض لك Yarn كل حزم المشروع مقسمة حسب النوع:
   - **اللون الأخضر:** تحديثات Patch آمنة 100%.
   - **اللون الأصفر:** تحديثات Minor تضيف ميزات جديدة دون كسر الكود.
   - **اللون الأحمر:** تحديثات Major قد تحتوي على Breaking Changes.
3. تقدر تتحرك بالأسهم ومسطرة المسافات (Space) لاختيار الحزم التي تريد ترقيتها، وتضغط Enter، ليقوم Yarn بتحديث \`package.json\` و \`yarn.lock\` في ثوانٍ معدودة!

---

## ثالثاً: أداة yarn dlx: تشغيل الأدوات والمولدات المؤقتة في بيئة معزولة

لو بتستخدم \`npx\` في npm، فالمعادل الرسمي والأكثر أماناً وسرعة في Yarn هو: **\`yarn dlx\`** (اختصار لـ Download and Execute).

\`\`\`bash
# إنشاء مشروع Vite جديد فوراً
yarn dlx create-vite my-react-app --template react-ts

# تشغيل فاحص الكود ESLint لمرة واحدة
yarn dlx eslint .

# توليد إعدادات Tailwind CSS
yarn dlx tailwindcss init
\`\`\`

### لماذا يعتبر \`yarn dlx\` أفضل وأكثر أماناً من \`npx\`؟
- **بيئة معزولة تماماً (Isolated Sandbox):** \`yarn dlx\` يقوم بتحميل الحزمة في مجلد كاش مؤقت ومعزول بالكامل، ويحذف الملفات بعد الانتهاء، ولا يلوث بيئة مشروعك بأي حزم فرعية غير مقصودة.
- **التوافق التام مع PnP:** إذا كانت الأداة التي تشغلها تحتاج قراءة ملفات مشروعك، \`yarn dlx\` يوفر لها جسر PnP التلقائي لتعمل بسلاسة تامة.

---

## رابعاً: معمارية الإضافات (Yarn Plugins)

فلسفة Yarn Berry الأساسية:
> "بدلاً من أن نضع مئات الميزات في كود النواة ونثقله على الجميع، سنجعل النواة فائقة الصغر والنظافة، وكل ميزة متقدمة تكون Plugin اختياري يتم تثبيته عند الحاجة فقط."

### استعراض الإضافات المتوفرة رسمياً:
تقدر تشوف الإضافات الرسمية المتاحة وتثبتها بأمر واحد:

\`\`\`bash
# استعراض الإضافات الرسمية
yarn plugin list --available
\`\`\`

---

## خامساً: أهم الإضافات الرسمية التي يحتاجها كل فريق

### 1. إضافة الأدوات التفاعلية (\`plugin-interactive-tools\`)
توفر أوامر الترقية البصرية الفائقة مثل \`yarn up -i\`.

\`\`\`bash
yarn plugin import interactive-tools
\`\`\`

### 2. إضافة أدوات المونوريبو ومساحات العمل (\`plugin-workspace-tools\`)
مهمة جداً للمشاريع الضخمة التي تضم عدة تطبيقات ومكتبات، وتوفر أمر \`yarn workspaces foreach\` (هنشرحه بالتفصيل في الدرس الخامس).

\`\`\`bash
yarn plugin import workspace-tools
\`\`\`

### 3. إضافة الـ TypeScript الذكية (\`plugin-typescript\`)
إضافة ساحرة! لما تكتب: \`yarn add lodash\`، الإضافة تكتشف تلقائياً أنك في مشروع TypeScript، وتثبت حزمة الأنواع \`@types/lodash\` في قسم \`devDependencies\` تلقائياً دون أي تدخل منك!

\`\`\`bash
yarn plugin import typescript
\`\`\`

---

## سادساً: كيف تكتب وتثبت إضافة مخصصة (Custom Plugin) لتنفيذ قواعد شركتك

في الشركات الكبيرة، قد ترغب في كتابة أمر مخصص لفريقك، مثلاً أمر: \`yarn company:deploy\` أو أمر يفحص شروط معينة قبل الـ commit.
Yarn بيسمح لك بكتابة الإضافة بلغة JavaScript أو TypeScript بكل بساطة:

\`\`\`js
// my-plugin.js
module.exports = {
  name: 'my-custom-plugin',
  factory: (require) => {
    return {
      commands: [
        class HelloCommand {
          static paths = [['hello']];
          async execute() {
            this.context.stdout.write('أهلاً بك في منصة خمسة برمجة عبر إضافة Yarn المخصصة!
');
          }
        }
      ]
    };
  }
};
\`\`\`

وتسجيل الإضافة في مشروعك:
\`\`\`bash
yarn plugin import ./my-plugin.js
yarn hello
# Output: أهلاً بك في منصة خمسة برمجة عبر إضافة Yarn المخصصة!
\`\`\`

---

## سابعاً: الخلاصة ودليل الاختصارات السريعة

\`\`\`text
قائمة الأوامر الذهبية في Yarn Modern:
  - yarn                 # تثبيت كل التبعيات فورياً
  - yarn add <pkg>       # إضافة مكتبة
  - yarn add -D <pkg>    # إضافة مكتبة للتطوير فقط
  - yarn up -i           # ترقية تفاعلية ملونة لكافة حزم المشروع
  - yarn dlx <tool>      # تشغيل أداة سحابية مؤقتة (بديل npx)
  - yarn why <pkg>       # معرفة سبب وجود أي حزمة في شجرة التبعيات
  - yarn plugin import   # إضافة قدرات خارقة لمدير الحزم بنقرة واحدة
\`\`\`

في الدرس القادم، هندخل في عالم **المونوريبو (Monorepo)** وإدارة المشاريع العملاقة بـ **Yarn Workspaces و Turborepo**! 🚀`,
};
