import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleGitDoc01: StaticArticle = {
  id: 'static-git-docs-01-architecture-internals-object-database',
  slug: 'git-docs-01-architecture-internals-object-database',
  title: "توثيق Git بالبلدي (الدرس 1): معمارية Git الداخلية، تشريح مجلد .git، وقاعدة كائنات SHA",
  excerpt: "تشريح محرك Git الداخلي كنظام ملفات موجه بالمحتوى، الكائنات الأربعة (Blobs, Trees, Commits, Tags)، وأسرار مجلد .git.",
  description: "دليل معماري لفهم ما يحدث في كبوت محرك Git: قاعدة البيانات الموجهة بالمحتوى، كائنات الـ SHA، والمناطق الثلاث بالعامية المصرية.",
  category: 'Front-End',
  tags: ['Git', 'GitHub', 'VersionControl', 'Architecture', 'DevTools', 'Tooling'],
  keywords: [
    'git شرح عربي',
    'معمارية git الداخلية',
    'ما هو مجلد git',
    'كائنات git blobs trees commits',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 30,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: "توثيق Git بالبلدي (الدرس 1): معمارية Git الداخلية، تشريح مجلد .git، وقاعدة كائنات SHA",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "git-snapshots-vs-diffs",
        "title": "أولاً: كيف يفكر Git: لقطات كاملة (Snapshots) وليس فروقاً (Diffs)",
        "level": 2
    },
    {
        "id": "four-git-objects",
        "title": "ثانياً: تشريح كائنات Git الأربعة في قاعدة البيانات (Blobs, Trees, Commits, Tags)",
        "level": 2
    },
    {
        "id": "inside-dot-git",
        "title": "ثالثاً: أسرار مجلد .git الداخلي",
        "level": 2
    },
    {
        "id": "three-git-areas",
        "title": "رابعاً: المناطق الثلاث (Working Directory vs Staging vs Repository)",
        "level": 2
    },
    {
        "id": "plumbing-vs-porcelain",
        "title": "خامساً: أوامر الفحص والتحري المعماري (Plumbing vs Porcelain)",
        "level": 2
    },
    {
        "id": "cryptographic-sha",
        "title": "سادساً: التحقق التشفيري بـ SHA-1 و SHA-256",
        "level": 2
    },
    {
        "id": "summary-checklist",
        "title": "سابعاً: الخلاصة وقائمة فحص المهندس",
        "level": 2
    }
],
  faq: [
    {
        "question": "ليه Git أسرع بمراحل من أنظمة SVN و CVS القديمة؟",
        "answer": "لأنه يخزن المشروع كلقطات كاملة (Snapshots) مع روابط للملفات غير المعدلة، بدلاً من حساب سلاسل الفروق الطويلة المرهقة للقرص."
    },
    {
        "question": "ما هو كائن الـ Blob في Git؟",
        "answer": "هو كائن يحفظ المحتوى النصي الخام للملف بدون اسمه أو مساره، مما يسمح لـ Git بعدم تكرار المحتوى المتطابق إطلاقاً."
    }
],
  relatedSlugs: [
    'tooling-docs-03-git-fundamentals-branching-merging',
    'tooling-docs-04-github-pull-requests-readme',
  ],
  seo: {
    title: "توثيق Git بالبلدي (الدرس 1): معمارية Git الداخلية، تشريح مجلد .git، وقاعدة كائنات SHA",
    description: "دليل معماري لفهم ما يحدث في كبوت محرك Git: قاعدة البيانات الموجهة بالمحتوى، كائنات الـ SHA، والمناطق الثلاث بالعامية المصرية.",
    keywords: ['Git Architecture', 'Git Internals', 'Git Objects', '.git directory explained'],
  },
  content: `أهلاً بيك في **الدرس الأول من توثيق Git الكامل بالبلدي**. 🐙

معظم المطورين بيتعاملوا مع Git على أنه "أداة سحرية" بنكتب فيها 4 أوامر حافظينهم:
\`git add .\` ثم \`git commit -m "fix"\` ثم \`git push\`!
ولما يحصل أي تعارض أو مشكلة، تلاقي المبرمج أصابه الرعب وقرر يمسح المشروع وينزله من أول وجديد بـ \`git clone\`!

السر وراء الخوف ده هو أن 90% من الشروحات بتعلمك "الأوامر" بدون ما تفهمك "المعمارية الداخلية" اللي صممها لينوس تورفالدس (Linus Torvalds) في سنة 2005.

في هذا الدرس الأول، هنفتح الكبوت ونشرح Git كمهندسين معمارين: إزاي Git مش مجرد أداة لتسجيل الفروق، بل هو **نظام ملفات موجه بالمحتوى (Content-Addressable File System)**، هنشرح الكائنات الأربعة الأساسية، أسرار مجلد \`.git\` الداخلي، والمناطق الثلاث لكودك.

---

## أولاً: كيف يفكر Git: لقطات كاملة (Snapshots) وليس فروقاً (Diffs)

الأنظمة القديمة لإدارة الإصدارات (زي SVN أو CVS) كانت بتخزن التعديلات كـ **قائمة من الفروق (Delta-based Version Control)**:
الملف الأصلي -> التعديل رقم 1 -> التعديل رقم 2 -> التعديل رقم 3.
عشان النظام ده يعرف شكل الملف في Commit معينة، كان لازم يجمع كل الفروق السابقة بالتتابع، وده كان بيخلي العمليات بطيئة جداً.

### ثورة Git: اللقطات الكاملة (Snapshots)
Git لا يفكر في التعديلات كـ "فروق"، بل يفكر فيها كـ **سلسلة من اللقطات الكاملة (Stream of Snapshots)** لنظام الملفات المصغر:
- في كل مرة بتعمل \`git commit\`، Git بياخد صورة فورية لشكل مشروعك بالكامل في تلك اللحظة.
- عشان ما يهدرش مساحة القرص: لو ملف معين لم يتغير في هذا الـ commit، Git لا يعيد حفظه، بل بيضع **رابطاً تشعبياً (Pointer / Link)** يشير للملف نفسه المحفوظ سابقاً!

\`\`\`text
[ أنظمة دلتا القديمة SVN ]
الملف A ──> الفرق 1 ──> الفرق 2 ──> الفرق 3 (حسابات مستمرة وبطء)

[ نظام Git للقطات ]
اللقطة 1: [الملف A v1] [الملف B v1] [الملف C v1]
اللقطة 2: [الملف A v2] ───(رابط)───> [الملف C v1]  # لم يتغير B، فتم وضع رابط مباشر!
\`\`\`

---

## ثانياً: تشريح كائنات Git الأربعة في قاعدة البيانات (Blobs, Trees, Commits, Tags)

كل شيء داخل Git يتم تخزينه في مجلد اسمه \`.git/objects/\`، وكل كائن يحمل بصمة تشفيرية فريدة مكونة من 40 خانة بنظام **SHA-1** (أو SHA-256 في الإصدارات الأحدث).

توجد 4 أنواع كائنات فقط لا غير تدير عالم Git بالكامل:

### 1. كائن الـ Blob (Binary Large Object)
- هو المحتوى الخام لأي ملف بدون اسمه أو صلاحياته!
- لو عندك ملف اسمه \`index.html\` جواه كلمة \`Hello World\`، Git بيحسب الـ Hash لمحتوى الكلمة دي، ويخزن المحتوى فقط في كائن اسمه Blob.
- إذا كان لديك 10 ملفات بأسماء مختلفة ولكنها تحتوي على نفس الكود بالضبط، Git يخزن **Blob واحد فقط** في القرص!

### 2. كائن الـ Tree (الشجرة)
- يمثل "المجلد" (Directory) في نظام التشغيل.
- يحتوي على جدول يسرد: أسماء الملفات، صلاحيات الملفات (Permissions)، وبصمة الـ SHA المقابلة لكل كائن Blob أو Tree فرعية تابعة له!

### 3. كائن الـ Commit
- كائن يحمل البيانات الوصفية (Metadata) لعملية الحفظ:
  1. مؤشر يشير لشجرة المشروع العليا (\`tree <sha>\`).
  2. مؤشر يشير للـ Commit الأب السابق (\`parent <sha>\`).
  3. اسم وإيميل الكاتب والتاريخ (\`author & committer\`).
  4. رسالة الـ Commit التوضيحية.

### 4. كائن الـ Annotated Tag
- إشارة مرجعية ثابتة وغير قابلة للتغيير تشير لـ Commit معين (مثلاً \`v1.0.0\`) مع توقيع الكاتب وتاريخ الإصدار.

\`\`\`text
[ هيكل علاقات كائنات Git ]
Commit: 8f3a1b ("Add login page")
  ├── Parent: 4d2e7c (الـ commit السابقة)
  └── Tree: a9b8c7 (جذر المشروع)
        ├── Tree: d5e6f7 ("src/")
        │     └── Blob: 3c2a1e ("App.tsx" محتوى)
        └── Blob: 9a8b7c ("package.json" محتوى)
\`\`\`

---

## ثالثاً: أسرار مجلد .git الداخلي

لما بتفتح التيرمينال وتكتب:
\`\`\`bash
git init
\`\`\`
يقوم Git بإنشاء مجلد مخفي في جهازك اسمه \`.git\`. هذا المجلد الصغير هو المستودع الحقيقي (The Real Repository) بكل تاريخه!

### تشريح محتويات مجلد \`.git\`:
- **\`HEAD\`:** ملف نصي صغير جداً يحدد: "أين تقف أنت حالياً؟" (مثلاً: \`ref: refs/heads/main\`).
- **\`refs/\`:** يحتوي على مجلدات الفروع والوسوم المحلية والبعيدة (\`refs/heads/main\` يحمل الـ SHA لآخر commit على فرع main).
- **\`objects/\`:** قاعدة البيانات المركزية المضغوطة التي تخزن كل الـ Blobs والـ Trees والـ Commits.
- **\`index\`:** ملف ثنائي حرج جداً يمثل **منطقة التجهيز (Staging Area)**.
- **\`config\`:** ملف إعدادات المستودع الخاص (الاسم، الإيميل، روابط الـ Remotes مثل origin).
- **\`hooks/\`:** مجلد يحتوي على سكربتات أتمتة دورة الحياة (Pre-commit, Pre-push).

---

## رابعاً: المناطق الثلاث (The Three Areas of Git)

لكي تحترف Git وتتوقف عن التخبط، يجب أن تتخيل كودك دائماً ينتقل بين 3 محطات رئيسية:

\`\`\`text
[ 1. مساحة العمل (Working Directory) ]
  └── ملفاتك الحقيقية التي تعدلها في VS Code (ملفات غير مجهزة)
                   │
                   ▼  (git add)
[ 2. منطقة التجهيز (Staging Area / Index) ]
  └── مسودة اللقطة القادمة؛ الملفات المجهزة التي ستدخل في الـ Commit
                   │
                   ▼  (git commit)
[ 3. المستودع وقاعدة البيانات (Repository / .git) ]
  └── اللقطات الثابتة والمحفوظة تاريخياً بأمان تام
\`\`\`

1. **الـ Working Tree:** التعديلات الحية على ملفاتك؛ إذا حذفت شيئاً هنا قبل عمل \`git add\` أو \`commit\`، قد تفقده.
2. **الـ Index (Staging):** المنطقة الفاصلة العبقرية؛ تسمح لك بانتقاء التعديلات (تجهيز 3 ملفات وإبقاء ملفين للـ commit التالية).
3. **الـ Repository:** الكود دخل رسمياً في شجرة التاريخ وحصل على SHA وأصبح من المستحيل أن يضيع.

---

## خامساً: أوامر الفحص والتحري المعماري (Plumbing vs Porcelain)

في Git نوعان من الأوامر:
- **Porcelain Commands (أوامر المستخدم):** أوامر عالية المستوى سهلة الاستخدام زي \`git add\`, \`git commit\`, \`git status\`.
- **Plumbing Commands (أوامر السباكة العميقة):** أوامر منخفضة المستوى تكشف ما بداخل محرك Git.

### تجربة معملية لرؤية كائنات Git الحقيقية:
\`\`\`bash
# 1. معرفة الـ SHA لملف الـ HEAD الحالي
git rev-parse HEAD
# Output: a1b2c3d4e5f6...

# 2. فحص نوع أي كائن عبر بصمته
git cat-file -t a1b2c3d4e5f6
# Output: commit

# 3. قراءة محتوى الكائن الداخلي بالتفصيل
git cat-file -p a1b2c3d4e5f6
# Output: يعرض لك شجرة الملفات والـ Parent ورسالة الكاتب بدقة متناهية!
\`\`\`

---

## سادساً: التحقق التشفيري بـ SHA-1 و SHA-256

لماذا يعتبر Git مستحيلاً تزويره؟
لأن كل بصمة SHA يتم حسابها ليس فقط من كود ملفاتك، بل من: محتوى الكود + تاريخ التعديل + اسم الكاتب + بصمة الـ Commit الأب السابقة!
لو غيرت "حرفاً واحداً" أو "مسافة" في كود كتبته من سنتين، الـ SHA بتاع الـ commit دي هيتغير، وهيغير الـ SHA لكل الـ commits التالية، مما يجعل اكتشاف أي تلاعب أو تلف في البيانات فورياً وتلقائياً!

---

## سابعاً: الخلاصة وقائمة فحص المهندس

\`\`\`text
قواعد ذهبية لفهم Git:
  1. Git يخزن لقطات كاملة (Snapshots) وليس فروقاً مجزأة.
  2. كل كائن في Git هو إما Blob (محتوى) أو Tree (مجلد) أو Commit (لقطة) أو Tag.
  3. مجلد .git هو المستودع الحقيقي، ومساحة عملك هي مجرد انعكاس مفكوك منه.
  4. كودك يمر بثلاث مراحل: التعديل (Working) -> التجهيز (Staging) -> الحفظ (Repository).
\`\`\`

في الدرس القادم، هننتقل لأقوى وأخطر ميزة في Git: **الفروع (Branching)، أنواع الدمج الثلاثة، وكيف تفض نزاعات الـ Conflicts دون أن تكسر كود زملائك!** 🚀`,
};

export const articleGitDoc02: StaticArticle = {
  id: 'static-git-docs-02-branching-merging-conflict-resolution',
  slug: 'git-docs-02-branching-merging-conflict-resolution',
  title: "توثيق Git بالبلدي (الدرس 2): هندسة الفروع (Branching)، أنواع الدمج الثلاثة، وفض النزاعات",
  excerpt: "معمارية الفروع كمؤشرات رشيقة (41 بايت)، أنواع الدمج (Fast-Forward مقابل 3-Way Merge مقابل Squash)، وحل نزاعات الـ Conflicts عملياً.",
  description: "تعلم هندسة الفروع في الذاكرة، ظاهرة Detached HEAD، الفروق الصارمة بين أنواع الدمج، وكيف تفض أعقد الـ Conflicts بالعامية المصرية.",
  category: 'Front-End',
  tags: ['Git', 'Branching', 'Merging', 'Conflicts', 'GitHub'],
  keywords: [
    'git branch merge شرح عربي',
    'حل conflict git',
    'الفرق بين fast forward و 3 way merge',
    'detached head git',
    'خمسة برمجة',
  ],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
  readTimeMinutes: 32,
  coverImage: '/images/articles/learn-programming-from-scratch.jpg',
  coverAlt: "توثيق Git بالبلدي (الدرس 2): هندسة الفروع (Branching)، أنواع الدمج الثلاثة، وفض النزاعات",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "branch-pointers-memory",
        "title": "أولاً: هندسة الفروع في الذاكرة: الفروع كمؤشرات رشيقة (Pointers)",
        "level": 2
    },
    {
        "id": "three-merge-types",
        "title": "ثانياً: أنواع الدمج الثلاثة (Fast-Forward vs 3-Way vs Squash)",
        "level": 2
    },
    {
        "id": "resolving-conflicts-step-by-step",
        "title": "ثالثاً: تشريح وفض نزاعات الدمج (Merge Conflicts) باحتراف",
        "level": 2
    },
    {
        "id": "branching-models-teams",
        "title": "رابعاً: استراتيجيات الفروع الشهيرة في الشركات (Trunk-Based vs GitFlow)",
        "level": 2
    },
    {
        "id": "summary-branching-rules",
        "title": "خامساً: الخلاصة وقواعد إدارة الفروع",
        "level": 2
    }
],
  faq: [
    {
        "question": "يعني إيه حالة Detached HEAD وكيف أعالجها؟",
        "answer": "حالة يقف فيها مؤشر HEAD مباشرة على Commit محددة وليس على فرع، وتُعالج بإنشاء فرع جديد لحفظ الكود: git branch new-feature."
    },
    {
        "question": "متى يحدث خطأ الـ Merge Conflict؟",
        "answer": "عندما يقوم مطوران بتعديل نفس السطور في نفس الملف بشكل متضارب، فيتوقف Git لطلب حسم القرار يدوياً من المطور."
    }
],
  relatedSlugs: [
    'git-docs-01-architecture-internals-object-database',
    'tooling-docs-03-git-fundamentals-branching-merging',
  ],
  seo: {
    title: "توثيق Git بالبلدي (الدرس 2): هندسة الفروع (Branching)، أنواع الدمج الثلاثة، وفض النزاعات",
    description: "تعلم هندسة الفروع في الذاكرة، ظاهرة Detached HEAD، الفروق الصارمة بين أنواع الدمج، وكيف تفض أعقد الـ Conflicts بالعامية المصرية.",
    keywords: ['Git Branching', 'Git Merging', 'Resolve Merge Conflicts', 'Detached HEAD'],
  },
  content: `أهلاً بيك في **الدرس الثاني من توثيق Git الكامل بالبلدي**. 🌿

في الدرس السابق، فهمنا المعمارية الداخلية ومجلد \`.git\`.
اليوم، ميعادنا مع الميزة التي جعلت Git يتفوق تاريخياً على كافة أنظمة إدارة الإصدارات السابقة: **نظام الفروع (Branching) والدمج (Merging)**.

في الأنظمة القديمة، إنشاء فرع جديد كان معناه نسخ كامل ملفات المشروع في مجلد جديد، مما كان يستغرق دقائق ويهدر مساحة القرص.
في Git، إنشاء فرع يستغرق **1 مللي ثانية** ومساحته لا تتعدى **41 بايت**!

في هذا الدرس، هنفهم هندسة الفروع في الذاكرة، ظاهرة الـ Detached HEAD، الفروق الصارمة بين أنواع الدمج الثلاثة (Fast-Forward مقابل 3-Way Merge مقابل Squash)، وكيف تفض أعقد نزاعات الدمج (Merge Conflicts) باحترافية وهدوء.

---

## أولاً: هندسة الفروع في الذاكرة: الفروع كمؤشرات رشيقة (Pointers)

في Git، **الفرع (Branch) ليس مجلداً ولا نسخة من الكود**.
الفرع هو مجرد **ملف نصي صغير جداً بحجم 41 بايت فقط** موجود داخل مسار \`.git/refs/heads/\`، ومحتواه سطر واحد: الـ 40 خانة SHA الخاصة بآخر Commit وصل لها الفرع!

\`\`\`text
[ ملف .git/refs/heads/main ]
محتواه: 9f3a1b4c7d8e... (41 بايت فقط!)

[ ملف .git/HEAD ]
محتواه: ref: refs/heads/main
\`\`\`

### ماذا يحدث عند إنشاء فرع جديد؟
\`\`\`bash
git branch feature-login
\`\`\`
يقوم Git بإنشاء ملف جديد في \`.git/refs/heads/feature-login\` يضع فيه نفس الـ SHA الحالي.
العملية لا تتطلب أي نسخ للملفات، ولذلك إنشاء 100 فرع في Git لا يستهلك أكثر من بضعة كيلوبايتات!

### ما هي ظاهرة الرأس المنفصل (Detached HEAD)؟
في الحالة الطبيعية، ملف \`HEAD\` يشير إلى "فرع" (Branch Pointer)، والفرع يشير إلى "Commit".
لكن لو كتبت:
\`\`\`bash
git checkout 9f3a1b4c  # الانتقال مباشرة لـ SHA وليس لاسم فرع
\`\`\`
هنا تصبح في حالة **Detached HEAD**: ملف الـ HEAD أصبح يشير مباشرة إلى الـ Commit، بدون أي فرع يحميه!
> ⚠️ **تحذير حرج:** لو كتبت كود جديد وعملت commits في وضع Detached HEAD ثم انتقلت لفرع آخر (\`git checkout main\`)، هذه الـ commits ستصبح **يتيمة (Orphaned)** وقد يحذفها محرك تنظيف الذاكرة (Garbage Collector) بعد فترة! إذا أردت الاحتفاظ بها، أنشئ فرعاً فوراً: \`git branch my-saved-work\`.

---

## ثانياً: أنواع الدمج الثلاثة (Fast-Forward vs 3-Way vs Squash)

لما تخلص شغلك على فرع جانبي (\`feature\`) وعايز تدمجه في الفرع الرئيسي (\`main\`)، Git بيتبع إحدى 3 استراتيجيات:

### 1. الدمج السريع (Fast-Forward Merge)
- **السيناريو:** فرع \`main\` لم يحدث عليه أي commits جديدة منذ أن تفرعت منه، وكل التعديلات حدثت على فرع \`feature\`.
- **ماذا يفعل Git؟** لا ينشئ أي Commit دمج جديدة! كل ما يفعله هو مجرد تحريك مؤشر \`main\` للأمام ليشير لآخر commit في \`feature\`!
- **النتيجة:** تاريخ خطي مستقيم ونظيف جداً.

\`\`\`text
قبل الدمج:
main:    C1 ──> C2
                 └──> C3 ──> C4 (feature)

بعد Fast-Forward (git merge feature):
main:    C1 ──> C2 ──> C3 ──> C4 (main, feature)
\`\`\`

### 2. دمج المسارات الثلاثية (3-Way Merge / Recursive OR-Strategy)
- **السيناريو:** فرع \`main\` تحرك وأضيف له كود جديد من زملاء آخرين (C5)، وفرع \`feature\` أضيف له كود مستقل (C4).
- **ماذا يفعل Git؟** يبحث Git عن "الجد المشترك" (Common Ancestor) بين الفرعين (C2)، ثم يقارن التعديلات الثلاثة: الجد المشترك، وقمة main، وقمة feature، ويولد **Commit دمج جديدة خاصة (Merge Commit)** تمتلك اثنين Parents!

\`\`\`text
قبل الدمج:
main:    C1 ──> C2 ──> C5
                 └──> C3 ──> C4 (feature)

بعد 3-Way Merge:
main:    C1 ──> C2 ──> C5 ────────> C6 (Merge Commit تمتلك C5 و C4 كـ Parents)
                 └──> C3 ──> C4 ────┘
\`\`\`

### 3. دمج الضغط (Squash and Merge)
- **السيناريو:** على فرع الميزة، قمت بعمل 15 commit عشوائية ("fix bug", "try again", "wip").
- **الحل:** بدل ما تلوث تاريخ الـ \`main\` بـ 15 commit فوضوية، تستخدم:
\`\`\`bash
git merge --squash feature
\`\`\`
يقوم Git بجمع كل التغييرات ويضعها في **Commit واحدة فقط نظيفة وشاملة** في \`main\`. هذا هو المعيار الذهبي المفضل لدمج الـ Pull Requests في منصة GitHub!

---

## ثالثاً: تشريح وفض نزاعات الدمج (Merge Conflicts) باحتراف

متى يحدث الـ Conflict؟
عندما يعدل مبرمجان **نفس السطر في نفس الملف**، أو أحدهما يحذف ملفاً والآخر يعدل فيه! هنا محرك Git يتوقف بأمان ويرفض التخمين، ويطلب من الإنسان اتخاذ القرار.

### علامات الـ Conflict داخل الملف:
\`\`\`javascript
function calculateDiscount(price) {
<<<<<<< HEAD (التعديل الموجود في فرعك الحالي main)
  return price * 0.90; // خصم 10%
=======
  return price * 0.85; // خصم 15% من فرع الميزة
>>>>>>> feature-black-friday
}
\`\`\`

### خطوات فض النزاع المعمارية:
1. افتح الملف في VS Code (المحرر سيعرض لك أزراراً بصرية: Accept Current, Accept Incoming, Accept Both).
2. اختر الكود الصحيح واحذف علامات Git (\`<<<<<<<\`, \`=======\`, \`>>>>>>>\`).
3. بعد حفظ الملف، أخبر Git بأنك أصلحت النزاع عبر:
\`\`\`bash
git add .
git commit -m "Merge branch feature and resolve pricing conflicts"
\`\`\`
لو شعرت بالارتباك وأردت التراجع عن عملية الدمج والعودة للحالة السابقة دون أي خسائر:
\`\`\`bash
git merge --abort  # إلغاء عملية الدمج فوراً وإرجاع كل شيء كما كان!
\`\`\`

---

## رابعاً: استراتيجيات الفروع الشهيرة في الشركات (Branching Models)

### 1. نموذج التطوير المعتمد على الجذع (Trunk-Based Development)
- **الأسلوب الحديث (تتبعه Google و Meta و Netflix):** فرع \`main\` هو الجذع الوحيد، الفروع الجانبية تعيش لفترة قصيرة جداً (أقل من يومين)، ويتم الدمج باستمرار بعد اجتياز الاختبارات الآلية (CI).
- **المميزات:** اختفاء كوابيس الـ Merge Conflicts الكبيرة وسرعة طرح الميزات.

### 2. نموذج GitFlow الكلاسيكي
- فروع دائمة متعددة: \`main\` (للإنتاج فقط)، \`develop\` (للتطوير)، فروع \`feature/*\`، فروع \`release/*\`، وفروع \`hotfix/*\`.
- مناسب للمنتجات التقليدية ذات الإصدارات المجدولة كل عدة أشهر.

---

## خامساً: الخلاصة وقواعد إدارة الفروع

\`\`\`text
قواعد ذهبية للفروع والدمج:
  1. الفروع مؤشرات خفيفة جداً (41 بايت)؛ لا تتردد في إنشاء فرع لكل ميزة صغيرة.
  2. تجنب العمل والـ commit في وضع Detached HEAD.
  3. استخدم git merge --abort عند حدوث أي ارتباك أثناء حل النزاعات.
  4. فضل استخدام Squash & Merge عند دمج فروع الـ PRs على GitHub للحفاظ على تاريخ خطي نظيف.
\`\`\`

في الدرس القادم، هنكتشف سحر **إعادة التأسيس التفاعلية (git rebase -i)**، أداة **cherry-pick**، ومنقذ الحياة الذي يسترجع أي كود ضائع: **git reflog**! 🚀`,
};
