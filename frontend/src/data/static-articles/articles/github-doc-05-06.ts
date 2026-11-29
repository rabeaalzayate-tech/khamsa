import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleGitHubDoc05: StaticArticle = {
  id: 'static-github-docs-05-security-dependabot-secret-scanning-codeql',
  slug: 'github-docs-05-security-dependabot-secret-scanning-codeql',
  title: "توثيق GitHub بالبلدي (الدرس 5): ترسانة الأمان وسلاسل التوريد: Dependabot، و Secret Scanning، و CodeQL",
  excerpt: "حماية سلاسل التوريد بـ Dependabot الآلي، فحص ومنع تسريب الأسرار بـ Push Protection، وفحص الكود المعماري بـ CodeQL.",
  description: "دليل تأمين كود المؤسسة على GitHub: أتمتة ترقيات الحزم، منع رفع مفاتيح الـ API بالتيرمينال، وفحص الكود الساكن بـ CodeQL بالعامية المصرية.",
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
  coverAlt: "توثيق GitHub بالبلدي (الدرس 5): ترسانة الأمان وسلاسل التوريد: Dependabot، و Secret Scanning، و CodeQL",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "supply-chain-security",
        "title": "أولاً: ما هي هجمات سلاسل التوريد البرمجية (Supply Chain Attacks)؟",
        "level": 2
    },
    {
        "id": "dependabot-configuration",
        "title": "ثانياً: بوت التحديثات التلقائي Dependabot: ضبط dependabot.yml",
        "level": 2
    },
    {
        "id": "secret-scanning-push-protection",
        "title": "ثالثاً: حماية الأسرار: Secret Scanning و Push Protection",
        "level": 2
    },
    {
        "id": "codeql-sast-analysis",
        "title": "رابعاً: فحص الكود الساكن واكتشاف الثغرات بـ CodeQL (SAST Analysis)",
        "level": 2
    },
    {
        "id": "security-md-advisories",
        "title": "خامساً: صياغة ملف SECURITY.md وقائمة مكونات البرمجيات (SBOM)",
        "level": 2
    },
    {
        "id": "summary-security-checklist",
        "title": "سادساً: الخلاصة وقائمة فحص تأمين المستودعات",
        "level": 2
    }
],
  faq: [
    {
        "question": "كيف تمنع خاصية Push Protection تسريب المفاتيح السرية؟",
        "answer": "تقوم باعتراض أمر git push في التيرمينال وفحص الكود؛ فإذا احتوى على مفتاح API حقيقي ترفض الرفع فوراً قبل وصوله لخوادم GitHub."
    },
    {
        "question": "ما هو دور محرك CodeQL في الأمان؟",
        "answer": "يفحص الكود المكتوب برمجياً ويتتبع مسارات البيانات لاكتشاف ثغرات الحقن (Injection) والـ XSS والأخطاء المعمارية آلياً."
    }
],
  relatedSlugs: [
    'git-docs-01-architecture-internals-object-database',
    'git-docs-05-github-workflows-prs-code-reviews-ci',
  ],
  seo: {
    title: "توثيق GitHub بالبلدي (الدرس 5): ترسانة الأمان وسلاسل التوريد: Dependabot، و Secret Scanning، و CodeQL",
    description: "دليل تأمين كود المؤسسة على GitHub: أتمتة ترقيات الحزم، منع رفع مفاتيح الـ API بالتيرمينال، وفحص الكود الساكن بـ CodeQL بالعامية المصرية.",
    keywords: ['GitHub ecosystem', 'SSH ed25519 setup', 'GitHub CLI gh', 'Personal Access Tokens'],
  },
  content: `أهلاً بيك في **الدرس الخامس من توثيق GitHub الكامل بالبلدي**. 🛡️

في سنة 2020 وما بعدها، حدثت أكبر وأخطر هجمات الاختراق في تاريخ صناعة البرمجيات حول العالم؛ والمعروفة بهجمات **سلاسل التوريد البرمجية (Software Supply Chain Attacks)**.
المخترقون لم يعودوا يحاولون اختراق سيرفرات الشركات المحصنة مباشرة؛ بل يخترقون مكتبة فرعية صغيرة موجودة في الـ \`node_modules\` أو يسرقون توكن تم رفعه بالخطأ على GitHub، ومن خلاله يسيطرون على كامل البنية التحتية للمؤسسة!

لهذا السبب، استثمرت GitHub مليارات الدولارات لتحويل المنصة إلى **قلعة أمنية متكاملة (GitHub Advanced Security)**.

في هذا الدرس، هنتعلم إزاي تفعل وتضبط بوت الأمان التلقائي **Dependabot**، إزاي تحمي أسرارك ومفاتيحك من التسريب بـ **Secret Scanning & Push Protection**، وإزاي تفحص الكود المكتوب لاكتشاف الثغرات المعمارية بـ **CodeQL**.

---

## أولاً: ما هي هجمات سلاسل التوريد البرمجية (Supply Chain Attacks)؟

تطبيقك لا يتكون فقط من الكود الذي كتبته بنفسك؛ في الحقيقة، الكود الخاص بك يمثل حوالي 15% إلى 20% فقط، بينما الـ 80% المتبقية هي مئات المكتبات مفتوحة المصدر التي قمت بتثبيتها عبر npm!
- إذا احتوت إحدى تلك المكتبات الفرعية على ثغرة أمنية خطيرة، يصبح تطبيقك بالكامل معرضاً للاختراق.
- إذا قام مطور برفع ملف \`.env\` يحتوي على مفاتيح AWS أو Stripe بالخطأ، تسحبها روبوتات المسح في غضون **4 ثوانٍ** فقط من رفع الكود!

---

## ثانياً: بوت التحديثات التلقائي Dependabot: ضبط dependabot.yml

**Dependabot** هو حارس الأمان الآلي المدمج في GitHub. يقوم بوظيفتين أساسيتين:
1. **Dependabot Alerts:** فحص ملفات القفل (\`package-lock.json\` أو \`yarn.lock\`) ومقارنتها بقاعدة بيانات الثغرات العالمية (GitHub Advisory Database)، وتنبيهك فور اكتشاف أي مكتبة بها ثغرة.
2. **Dependabot Security Updates:** لا يكتفي بالتنبيه؛ بل يقوم تلقائياً بفتح **Pull Request جاهز** يرفع فيه إصدار الحزمة المعطوبة إلى الإصدار الآمن مع تشغيل اختبارات الـ CI للتأكد من عدم كسر الكود!

### إعداد ملف التحكم الدقيق (\`.github/dependabot.yml\`):

\`\`\`yaml
version: 2
updates:
  # فحص وتحديث حزم npm أسبوعياً
  - package-ecosystem: 'npm'
    directory: '/'
    schedule:
      interval: 'weekly'
      day: 'sunday'
      time: '04:00'
    open-pull-requests-limit: 10
    labels:
      - 'dependencies'
      - 'security'

  # فحص وتحديث مسارات عمل GitHub Actions نفسها!
  - package-ecosystem: 'github-actions'
    directory: '/'
    schedule:
      interval: 'monthly'
\`\`\`

---

## ثالثاً: حماية الأسرار: Secret Scanning و Push Protection

أخطر خطأ يقع فيه أي مبرمج هو كتابة مفتاح API حقيقي داخل الكود ثم عمل \`git push\`.
حتى لو حذفت المفتاح في الـ commit التالية، المفتاح يظل مخزناً في تاريخ Git ويستطيع أي مخترق استخراجه بسهولة!

### 1. فحص الأسرار (Secret Scanning):
يقوم GitHub بفحص مستودعك بحثاً عن أنماط المفاتيح المعروفة لأكثر من 200 شركة ومزود سحابي (مثل AWS, Stripe, Google Cloud, OpenAI).
إذا اكتشف مفتاحاً مسرباً: ينبهك فوراً، وفي كثير من الخدمات (مثل Slack و AWS) يقوم GitHub بالاتصال بمزود الخدمة لإلغاء وتجميد المفتاح المسرب تلقائياً لحمايتك من الخسائر المالية!

### 2. ميزة الحماية الاستباقية (Push Protection):
الميزة الأعظم التي أطلقتها GitHub!
بدلاً من فحص الكود بعد رفعه، تقوم ميزة **Push Protection** باعتراض أمر \`git push\` في التيرمينال:
إذا احتوى كودك على مفتاح سري حقيقي، **سيرفض السيرفر استقبال الـ Push فوراً** ويظهر لك رسالة تحذير في التيرمينال تحدد اسم الملف ورقم السطر المحتوي على المفتاح، ويمنع رفع الكود حتى تقوم بإزالة السر!

---

## رابعاً: فحص الكود الساكن واكتشاف الثغرات بـ CodeQL (SAST Analysis)

ماذا عن الأكواد التي كتبتها أنت بنفسك؟ هل تحتوي على ثغرات مثل **SQL Injection** أو **Cross-Site Scripting (XSS)** أو تسريب بيانات حساسة في الـ Logs؟

هنا يأتي دور **CodeQL**:
هو محرك تحليل أمني متطور استحوذت عليه GitHub، يتعامل مع كودك كأنه "قاعدة بيانات":
يقوم بتتبع مسار تدفق البيانات (Data Flow Analysis) من مدخلات المستخدم (User Input) حتى وصولها إلى التنفيذ في المتصفح أو السيرفر، ويكتشف الثغرات المعمارية الخفية!

### تفعيل فحص CodeQL في مشروعك عبر Actions:
\`Settings -> Code security and analysis -> CodeQL analysis -> Set up\`.
يقوم GitHub بإنشاء ملف \`.github/workflows/codeql.yml\` يفحص كل PR جديد تلقائياً، ويعرض لك تقارير أمنية متقدمة تشرح سبب الثغرة وكيفية علاجها في سطر الكود المحدد!

---

## خامساً: صياغة ملف SECURITY.md وقائمة مكونات البرمجيات (SBOM)

### 1. ملف سياسة الأمان (\`SECURITY.md\`):
ملف قياسي تضعه في جذر المستودع يشرح للمجتمع والباحثين الأمنيين:
- ما هي الإصدارات المدعومة بالتحديثات الأمنية؟
- كيف يقوم الباحث الأمني بالإبلاغ عن ثغرة اكتشفها في مشروعك بشكل سري دون نشرها للعامة؟ (**Private Vulnerability Reporting**).

### 2. قائمة مكونات البرمجيات (Software Bill of Materials - SBOM):
في المؤسسات الكبرى والحكومية، يُطلب من الفريق تسليم وثيقة رسمية بصيغة (SPDX أو CycloneDX) تسرد بالرقم والتشفير كل مكتبة ومكون فرعي مستخدم في بناء هذا النظام لضمان الامتثال القانوني والأمني، و GitHub يوفر زراً لتصدير تقرير الـ SBOM بنقرة واحدة!

---

## سادساً: الخلاصة وقائمة فحص تأمين المستودعات

\`\`\`text
قائمة فحص الأمان لمهندس البرمجيات:
  [ ] فعّل ميزة Dependabot Alerts و Security Updates في كل مستودعاتك.
  [ ] تأكد من تفعيل خاصية Push Protection لمنع تسريب الـ API Keys في التيرمينال.
  [ ] أضف ملف .github/dependabot.yml لجدولة تحديثات الحزم الدورية.
  [ ] فعّل فحص CodeQL للمشاريع الكبيرة لاكتشاف ثغرات الـ XSS و Injection آلياً.
  [ ] أضف ملف SECURITY.md لتوضيح قنوات الإبلاغ الآمن عن الثغرات.
\`\`\`

في الدرس السادس والختامي، هنتعلم **التطوير السحابي بـ GitHub Codespaces، أسرار المشاريع مفتوحة المصدر، وتفعيل الدعم المالي بـ GitHub Sponsors**! 🚀`,
};

export const articleGitHubDoc06: StaticArticle = {
  id: 'static-github-docs-06-codespaces-copilot-open-source-mastery',
  slug: 'github-docs-06-codespaces-copilot-open-source-mastery',
  title: "توثيق GitHub بالبلدي (الدرس 6): التطوير السحابي بـ Codespaces، وأسرار المشاريع مفتوحة المصدر (Sponsors)",
  excerpt: "بيئات التطوير السحابية الفورية Codespaces، تخصيص البيئة بـ devcontainer.json، ملفات التوثيق القياسية، وتفعيل الدعم المالي بـ GitHub Sponsors.",
  description: "أسرار هندسة البرمجيات على GitHub: التطوير السحابي الفوري، إدارة المشاريع مفتوحة المصدر، الرعاية المالية، ومقارنة منصات الـ DevOps بالعامية المصرية.",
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
  coverAlt: "توثيق GitHub بالبلدي (الدرس 6): التطوير السحابي بـ Codespaces، وأسرار المشاريع مفتوحة المصدر (Sponsors)",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "codespaces-cloud-ide",
        "title": "أولاً: بيئات التطوير السحابية الفورية: ما هو GitHub Codespaces؟",
        "level": 2
    },
    {
        "id": "devcontainer-configuration",
        "title": "ثانياً: تخصيص بيئة الفريق بملف .devcontainer.json و Docker",
        "level": 2
    },
    {
        "id": "open-source-documentation",
        "title": "ثالثاً: ملفات التوثيق القياسية للمشاريع مفتوحة المصدر (Open Source Governance)",
        "level": 2
    },
    {
        "id": "github-sponsors-monetization",
        "title": "رابعاً: تفعيل الرعاية والدعم المالي بـ GitHub Sponsors (FUNDING.yml)",
        "level": 2
    },
    {
        "id": "github-vs-gitlab-bitbucket",
        "title": "خامساً: مقارنة منصات هندسة البرمجيات: GitHub vs GitLab vs Bitbucket",
        "level": 2
    },
    {
        "id": "summary-full-roadmap",
        "title": "سادساً: الخلاصة وخريطة طريق مهندس المنصات المعتمد",
        "level": 2
    }
],
  faq: [
    {
        "question": "ما هي الفائدة الأساسية لـ GitHub Codespaces للشركات؟",
        "answer": "تتيح لأي مطور جديد البدء في العمل الفوري خلال 10 ثوانٍ ببيئة تطوير سحابية متطابقة ومجهزة بالكامل بـ Docker دون تضييع أيام في إعداد الأجهزة."
    },
    {
        "question": "ما هو ملف .devcontainer.json؟",
        "answer": "ملف معياري يحدد إصدارات اللغات، الحاويات، إضافات VS Code، والمنافذ المطلوبة لتهيئة بيئة التطوير السحابية آلياً."
    }
],
  relatedSlugs: [
    'github-docs-05-security-dependabot-secret-scanning-codeql',
    'git-docs-05-github-workflows-prs-code-reviews-ci',
  ],
  seo: {
    title: "توثيق GitHub بالبلدي (الدرس 6): التطوير السحابي بـ Codespaces، وأسرار المشاريع مفتوحة المصدر (Sponsors)",
    description: "أسرار هندسة البرمجيات على GitHub: التطوير السحابي الفوري، إدارة المشاريع مفتوحة المصدر، الرعاية المالية، ومقارنة منصات الـ DevOps بالعامية المصرية.",
    keywords: ['GitHub Projects v2', 'GitHub Issue Forms YAML', 'Milestones', 'GitHub Discussions'],
  },
  content: `أهلاً بيك في **الدرس السادس والختامي من توثيق GitHub الكامل بالبلدي**. 🏆

وصلنا لقمة الاحتراف في عالم GitHub!
في هذا الدرس، هنتعرف على مستقبل تطوير البرمجيات السحابي: بيئات **GitHub Codespaces** التي تمكنك من تشغيل بيئة تطوير كاملة بـ VS Code و Docker من أي متصفح في العالم في 10 ثوانٍ، تخصيص البيئة بملف \`.devcontainer.json\`، أسرار بناء المشاريع مفتوحة المصدر القياسية، تفعيل الدعم المالي بـ **GitHub Sponsors**، ومقارنة هندسية شاملة بين GitHub و GitLab و Bitbucket.

---

## أولاً: بيئات التطوير السحابية الفورية: ما هو GitHub Codespaces؟

تخيل السيناريو الكلاسيكي عند انضمام مطور جديد للشركة:
يقضي أول 3 أو 4 أيام في محاولة تجهيز بيئة العمل على جهازه: تثبيت إصدار Node.js محدد، تثبيت Docker، تنصيب قواعد البيانات، وضبط المتغيرات البيئية، وحل مشاكل تعارض نظام التشغيل (Windows vs Mac)!

### الحل الثوري مع GitHub Codespaces:
Codespaces هي بيئة تطوير سحابية متكاملة (Cloud Development Environment) تعمل على خوادم GitHub:
- بضغطة زر واحدة (أو بالضغط على حرف \`.\` على الكيبورد داخل أي صفحة مستودع في GitHub):
  تفتح لك واجهة **VS Code كاملة داخل المتصفح**، أو تتصل ببرنامج VS Code المثبت على لابتوبك!
- السيرفر السحابي يأتي مجهزاً بجميع الأدوات، المكتبات، وقواعد البيانات المطلوبة للمشروع فوراً!
- يمكنك فتح وتعديل الكود وتشغيل السيرفر المحلي وعمل اختبارات واكتمال العمل حتى من جهاز تابلت أو حاسوب ضعيف!

---

## ثانياً: تخصيص بيئة الفريق بملف .devcontainer.json و Docker

لكي تجعل بيئة الـ Codespace مجهزة تلقائياً بكل ما يحتاجه فريقك، نستخدم معيار **Dev Containers**:
ننشئ مجلداً اسمه \`.devcontainer/\` جواه ملف اسمه **\`devcontainer.json\`**:

\`\`\`json
{
  "name": "Khamsa Frontend Cloud Dev Environment",
  "image": "mcr.microsoft.com/devcontainers/javascript-node:22",
  "features": {
    "ghcr.io/devcontainers/features/github-cli:1": {}
  },
  "customizations": {
    "vscode": {
      "extensions": [
        "dbaeumer.vscode-eslint",
        "esbenp.prettier-vscode",
        "bradlc.vscode-tailwindcss"
      ],
      "settings": {
        "editor.defaultFormatter": "esbenp.prettier-vscode",
        "editor.formatOnSave": true
      }
    }
  },
  "postCreateCommand": "npm ci",
  "forwardPorts": [3000, 5173]
}
\`\`\`

### النتيجة المذهلة:
أي مطور في فريقك يفتح المشروع عبر Codespaces:
1. يتم تشغيل حاوية Docker بإصدار Node.js 22 المحدد.
2. يتم تثبيت إضافات VS Code المحددة في ملف الإعداد تلقائياً.
3. يتم تشغيل أمر \`npm ci\` وتثبيت الحزم في السحابة.
4. تفتح منافذ الـ Localhost (3000 و 5173) تلقائياً للمعاينة المباشرة!
انتهى زمن تضييع الأيام في إعداد الأجهزة؛ أصبح إعداد المشروع يستغرق **صفر دقيقة**!

---

## ثالثاً: ملفات التوثيق القياسية للمشاريع مفتوحة المصدر (Open Source Governance)

المشاريع الاحترافية العالمية تتميز بوجود ملفات توثيق قياسية في جذر المستودع:

### 1. ملف \`README.md\` التفاعلي:
واجهة مشروعك للعالم! يجب أن يحتوي على:
- شعار جذاب ونبذة سريعة في سطرين عن فائدة المشروع.
- شارات الحالة (Badges): حالة الـ CI، رقم الإصدار في npm، والترخيص.
- خطوات التثبيت والتشغيل السريع في 3 أسطر كود.
- لقطات شاشة أو صور متحركة (GIFs) تشرح عمل المشروع بصرياً.

### 2. ملف \`CONTRIBUTING.md\`:
دليل المساهمين: يشرح خطوات تشغيل المشروع محلياً، طريقة تسمية الفروع، معايير كتابة الـ Commits، وكيفية فتح Pull Request سليم.

### 3. ملف \`CODE_OF_CONDUCT.md\`:
ميثاق السلوك الأخلاقي للمجتمع لضمان بيئة عمل محترمة وشاملة لجميع المطورين.

### 4. ملف الترخيص (\`LICENSE\`):
يحدد الشروط القانونية لاستخدام كودك (مثل: **MIT License** وهو الأكثر حرية وشهرة في مجتمع الويب، أو **Apache 2.0** لحماية براءات الاختراع).

---

## رابعاً: تفعيل الرعاية والدعم المالي بـ GitHub Sponsors (FUNDING.yml)

إذا كنت تبني مكتبة أو أداة مفتوحة المصدر ويستفيد منها آلاف المطورين، يمكنك تفعيل الدعم المالي والتبرعات الشهرية مباشرة عبر **GitHub Sponsors**.

### إعداد ملف الدعم (\`.github/FUNDING.yml\`):
\`\`\`yaml
github: [myusername]
patreon: mypatreon
custom: ['https://khamsa.dev/support']
\`\`\`
بمجرد إضافة هذا الملف، سيظهر زر وردي فخم في أعلى صفحة مستودعك اسمه **Sponsor**، يسمح للأفراد والشركات بدعمك مالياً بضغطة زر!

---

## خامساً: مقارنة منصات هندسة البرمجيات: GitHub vs GitLab vs Bitbucket

| وجه المقارنة | GitHub (رائدة الصناعة) | GitLab (المنصة المتكاملة) | Bitbucket (بيئة Atlassian) |
| :--- | :--- | :--- | :--- |
| **قوة المجتمع والـ Open Source** | **الرقم 1 عالمياً بلا منازع (100M+ مطور)** | متوسط | منخفض جداً (مخصص للشركات) |
| **محرك الـ CI/CD** | **GitHub Actions (مكتبة عملاقة من الـ Community)** | GitLab CI (قوي جداً ومتقدم) | Bitbucket Pipelines |
| **بيئات التطوير السحابية** | **Codespaces (تكامل كامل مع VS Code)** | Gitpod / Web IDE | غير متوفر مباشرة |
| **التكامل مع منتجات الشركات** | تكامل واسع جداً مع السحاب والذكاء الاصطناعي | متكامل كمنصة DevOps واحدة | **تكامل عميق مع Jira و Confluence** |
| **أمان سلاسل التوريد** | **الأقوى بفضل Dependabot و Secret Scanning** | قوي جداً مع ميزات أمنية مدمجة | يعتمد على إضافات خارجية |

---

## سادساً: الخلاصة وخريطة طريق مهندس المنصات المعتمد

مبروك! 🎓
بإتمامك لهذه الدورة الشاملة لـ GitHub:
1. حصنت حساباتك بمفاتيح **ed25519 SSH** وتوكنز **PATs** وأدرت العمل بـ **gh CLI**.
2. احترفت إدارة المشاريع وتذاكر العمل بـ **Issues** ونماذج **YAML** ولوحات **Projects v2**.
3. بنيت مسارات الأتمتة والـ **CI/CD** الاحترافية بـ **GitHub Actions** وأمنت الأسرار بـ **Secrets**.
4. نشرت التطبيقات السحابية بـ **GitHub Pages** وربطت النطاقات المخصصة واستضفت الحزم الخاصة بـ **Packages**.
5. أمّنت كود المؤسسة بترسانة الأمان: **Dependabot** و **Push Protection** و **CodeQL**.
6. امتلكت مستقبل التطوير السحابي بـ **Codespaces** وبنيت مشاريع مفتوحة المصدر بمعايير عالمية.

أنت الآن مهندس برمجيات و DevOps متكامل تمتلك المعرفة والمهارة لإدارة البنية التحتية لأعقد المشاريع في سوق العمل بثقة تامة! 🚀`,
};
