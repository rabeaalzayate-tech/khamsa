import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleGitHubDoc01: StaticArticle = {
  id: 'static-github-docs-01-ecosystem-ssh-tokens-cli',
  slug: 'github-docs-01-ecosystem-ssh-tokens-cli',
  title: "توثيق GitHub بالبلدي (الدرس 1): بيئة GitHub السحابية، أمان الحسابات بـ SSH و Tokens، وأداة GitHub CLI (gh)",
  excerpt: "بيئة GitHub السحابية، ربط مفاتيح SSH بنظام ed25519، توكنز الوصول الدقيقة PATs، وإدارة المستودعات من التيرمينال بـ gh CLI.",
  description: "دليل شامل لتأسيس بيئة GitHub الاحترافية: تأمين الحساب بمفاتيح SSH و 2FA، وإدارة المشاريع بالتيرمينال عبر أداة GitHub CLI بالعامية المصرية.",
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
  coverAlt: "توثيق GitHub بالبلدي (الدرس 1): بيئة GitHub السحابية، أمان الحسابات بـ SSH و Tokens، وأداة GitHub CLI (gh)",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "ecosystem-accounts",
        "title": "أولاً: بيئة GitHub السحابية: الحسابات الشخصية مقابل المنظمات (Organizations)",
        "level": 2
    },
    {
        "id": "ssh-keys-setup",
        "title": "ثانياً: المصادقة الآمنة الحديثة بمفاتيح SSH (ed25519) وربطها بجهازك",
        "level": 2
    },
    {
        "id": "personal-access-tokens",
        "title": "ثالثاً: التخلص من كلمات المرور عبر توكنز الوصول الدقيقة (Fine-Grained PATs)",
        "level": 2
    },
    {
        "id": "account-security-2fa",
        "title": "رابعاً: تحصين الحساب: المصادقة الثنائية (2FA) ومفاتيح الأمان الفيزيائية (Passkeys)",
        "level": 2
    },
    {
        "id": "github-cli-gh-mastery",
        "title": "خامساً: أداة GitHub CLI الرسمية (gh): إدارة كل شيء من التيرمينال",
        "level": 2
    },
    {
        "id": "repo-settings-secrets",
        "title": "سادساً: إعدادات المستودع وإدارة الصلاحيات",
        "level": 2
    },
    {
        "id": "summary-checklist",
        "title": "سابعاً: الخلاصة وقائمة فحص الأمان لمهندس البرمجيات",
        "level": 2
    }
],
  faq: [
    {
        "question": "ليه مفاتيح ed25519 أفضل من مفاتيح RSA في اتصالات SSH؟",
        "answer": "لأنها أسرع في الاتصال، أصغر حجماً (حوالي 68 حرفاً فقط)، وأكثر أماناً تشفيرياً ومقاومة لهجمات التخمين."
    },
    {
        "question": "ما فائدة أداة GitHub CLI (gh) للمطور؟",
        "answer": "تتيح لك إنشاء المستودعات، فتح ومراجعة الـ PRs، وفحص الـ Issues ومسارات الـ CI/CD مباشرة من التيرمينال دون فتح المتصفح."
    }
],
  relatedSlugs: [
    'git-docs-01-architecture-internals-object-database',
    'git-docs-05-github-workflows-prs-code-reviews-ci',
  ],
  seo: {
    title: "توثيق GitHub بالبلدي (الدرس 1): بيئة GitHub السحابية، أمان الحسابات بـ SSH و Tokens، وأداة GitHub CLI (gh)",
    description: "دليل شامل لتأسيس بيئة GitHub الاحترافية: تأمين الحساب بمفاتيح SSH و 2FA، وإدارة المشاريع بالتيرمينال عبر أداة GitHub CLI بالعامية المصرية.",
    keywords: ['GitHub ecosystem', 'SSH ed25519 setup', 'GitHub CLI gh', 'Personal Access Tokens'],
  },
  content: `أهلاً بيك في **الدرس الأول من توثيق GitHub الكامل بالبلدي**. 🐙

لو سألت أي مبرمج مبتدئ: "إيه هو GitHub؟"، هيقولك: "ده الموقع اللي بنرفع عليه الكود عشان نشاركه أو نحفظه باك أب!".
لكن في سوق العمل الحقيقي والشركات العالمية، **GitHub هو منصة هندسة برمجيات و DevOps متكاملة**:
هو المكان الذي تُدار فيه فرق العمل، تُبنى وتُختبر فيه الأكواد آلياً في السحاب عبر الـ CI/CD، تُحمى فيه الأسرار من التسريب، وتُنشر فيه التطبيقات للملايين.

في هذا الدرس الأول، هنبدأ الرحلة بتأسيس البنية السحابية الصحيحة: الفرق بين حسابك الشخصي وحسابات المنظمات (Organizations)، إعداد المصادقة الحديثة بمفاتيح SSH وتوكنز PATs الدقيقة، وتأمين الحساب بالمصادقة الثنائية، واحتراف أداة **GitHub CLI (gh)** لإدارة كل شيء من التيرمينال دون فتح المتصفح!

---

## أولاً: بيئة GitHub السحابية: الحسابات الشخصية مقابل المنظمات (Organizations)

على GitHub، هناك نوعان رئيسيان من الحسابات:

### 1. الحساب الشخصي (Personal Account)
- يمثل هويتك البرمجية كمطور.
- يضم مستودعاتك الشخصية (مفتوحة أو خاصة).
- يمكنك المساهمة منه في أي مستودع آخر على مستوى العالم.

### 2. حساب المنظمة (Organization Account)
- هو الحساب المخصص للشركات، الفرق، والكيانات التقنية.
- لا يمتلك شخص واحد هذا الحساب، بل يدار عبر **أدوار وصلاحيات محددة (RBAC - Role-Based Access Control)**:
  - **Owners:** مدراء المنظمة الذين يمتلكون التحكم الكامل في الفواتير والسياسات.
  - **Members:** المطورون الذين يتم تقسيمهم إلى **فرق (Teams)** (مثلاً: فريق الفرونت إند، فريق الباك إند، فريق الـ DevOps).
  - **Billing Managers:** المسؤولون الماليون.
- يسمح بتطبيق سياسات موحدة على مستوى كل المستودعات، مثل فرض المصادقة الثنائية (Enforce 2FA)، وتوحيد قواعد حماية الفروع.

---

## ثانياً: المصادقة الآمنة الحديثة بمفاتيح SSH (ed25519) وربطها بجهازك

في الماضي، كان المطور يدخل اسم المستخدم وكلمة المرور عند كل عملية \`git push\`.
قامت GitHub بإلغاء تسجيل الدخول بكلمات المرور نهائياً لدواعي الأمان الصارم، وأصبحت المصادقة تتم عبر مفاتيح **SSH** أو **Personal Access Tokens**.

### لماذا نفضل مفتاح SSH بخوارزمية ed25519؟
- خوارزمية **ed25519** هي المعيار الأحدث، الأسرع، والأكثر أماناً تشفيرياً مقارنة بـ RSA القديمة.
- تعتمد على مفتاحين:
  1. **المفتاح الخاص (Private Key):** يظل في جهازك ومحمي تماماً، وإياك أن تشاركه مع أي شخص!
  2. **المفتاح العام (Public Key):** ترفعه على حسابك في GitHub، ويستخدمه السيرفر للتحقق من هويتك تشفيرياً.

### خطوات توليد وربط مفتاح SSH في 3 دقائق:

\`\`\`bash
# 1. توليد زوج مفاتيح ed25519 مع إيميل حسابك
ssh-keygen -t ed25519 -C "your_email@example.com"
# اضغط Enter للمسار الافتراضي، واختر كلمة سر اختيارية للمفتاح

# 2. تشغيل الـ SSH Agent في جهازك
eval "$(ssh-agent -s)"

# 3. إضافة المفتاح للـ Agent
ssh-add ~/.ssh/id_ed25519

# 4. نسخ المفتاح العام إلى الحافظة (Clipboard)
cat ~/.ssh/id_ed25519.pub
# في نظام ويندوز: clip < ~/.ssh/id_ed25519.pub
\`\`\`

الآن اذهب إلى حسابك على GitHub:
\`Settings -> SSH and GPG keys -> New SSH key\`، الصق المفتاح، واحفظه.

### اختبار الاتصال بالسيرفر:
\`\`\`bash
ssh -T git@github.com
# Output: Hi your_username! You've successfully authenticated, but GitHub does not provide shell access.
\`\`\`
مبروك! جهازك الآن موثق مدى الحياة لعمل Clone و Push و Fetch دون كتابة أي كلمات مرور!

---

## ثالثاً: التخلص من كلمات المرور عبر توكنز الوصول الدقيقة (Fine-Grained PATs)

إذا كنت تحتاج للتفاعل مع واجهة برمجة تطبيقات GitHub (API)، أو تشغيل أدوات أتمتة، أو استخدام أداة CI/CD خارجية، فإنك تستخدم **Personal Access Tokens (PATs)**.

في السابق، كانت التوكنز القديمة (Classic Tokens) تمتلك صلاحية واسعة على كل مستودعاتك (All-or-nothing).
الآن، المعيار الرسمي هو **Fine-Grained Personal Access Tokens**:
1. **تحديد المستودعات بدقة (Selected Repositories):** يمكنك إعطاء التوكن صلاحية على مستودع واحد فقط دون غيره.
2. **صلاحيات مخصصة (Granular Permissions):** يمكنك منحها صلاحية قراءة المشكلات فقط (Issues: Read-only) دون إعطائها أي صلاحية لكتابة الكود.
3. **تاريخ انتهاء صلاحية إلزامي (Expiration Date):** تنتهي بعد 30 أو 90 يوماً تلقائياً لتقليل خطر تسريبها.

---

## رابعاً: تحصين الحساب: المصادقة الثنائية (2FA) ومفاتيح الأمان الفيزيائية (Passkeys)

أصبح تفعيل **المصادقة الثنائية (2FA)** إلزامياً لكل مطور يساهم في كود على GitHub لحماية سلاسل التوريد البرمجية العالمية.

### أفضل ممارسات تأمين الحساب:
1. **استخدام تطبيقات المصادقة (Authenticator Apps):** مثل 1Password أو Google Authenticator أو Bitwarden بدلاً من الرسائل النصية القصيرة (SMS) المعرضة للاختراق عبر هجمات تبديل الشريحة (SIM Swapping).
2. **تفعيل الـ Passkeys:** استخدام البصمة أو ملامح الوجه أو مفتاح أمان فيزيائي (YubiKey) لتسجيل الدخول الفوري دون كتابة كلمات مرور.
3. **حفظ رموز الاسترداد (Recovery Codes):** في مكان آمن أوفلاين، لأنها طوق نجاتك الوحيد إذا فقدت هاتفك!

---

## خامساً: أداة GitHub CLI الرسمية (gh): إدارة كل شيء من التيرمينال

معظم المطورين يضيعون وقتاً طويلاً في فتح المتصفح لإنشاء مستودع، أو عمل Pull Request، أو فحص الـ Issues.
أداة **GitHub CLI (أمر \`gh\`)** توفر لك قوة السحاب في شاشة التيرمينال السوداء:

### 1. تثبيت وتسجيل الدخول:
\`\`\`bash
# تسجيل الدخول التفاعلي
gh auth login
\`\`\`

### 2. أهم أوامر \`gh\` التي تضاعف إنتاجيتك:

\`\`\`bash
# إنشاء مستودع جديد على GitHub وربطه بمجلدك المحلي في خطوة واحدة!
gh repo create my-awesome-app --public --source=. --remote=origin --push

# استعراض المشكلات المفتوحة في المشروع
gh issue list

# إنشاء Issue جديدة من التيرمينال فوراً
gh issue create --title "Fix navbar responsive layout on mobile" --body "Details..."

# فتح Pull Request جديد مع عنوان ووصف تفاعلي!
gh pr create --title "feat(auth): add login modal" --body "Closes #12"

# استعراض ومراجعة Pull Request خاص بزميلك وتشغيل الكود محلياً بنقرة واحدة!
gh pr checkout 45

# فحص حالة مسارات العمل التلقائية (GitHub Actions)
gh run list
\`\`\`

---

## سادساً: إعدادات المستودع وإدارة الصلاحيات

عند إنشاء مستودع جديد في شركتك:
1. **Repository Visibility:** اختر دائماً Private أثناء التطوير الأولي، ولا تحوله لـ Public إلا بعد مراجعة الأمان.
2. **Default Branch Name:** تأكد من أن الفرع الافتراضي هو \`main\` وليس الاسم القديم.
3. **Collaborators & Teams:** امنح المطورين صلاحية \`Write\` (للعمل على الفروع وفتح PRs)، واقصر صلاحية \`Admin\` على قادة الفرق ومدراء الـ DevOps فقط لمنع حذف المستودع أو تغيير إعدادات الأمان الحساسة بالخطأ.

---

## سابعاً: الخلاصة وقائمة فحص الأمان لمهندس البرمجيات

\`\`\`text
قائمة فحص المهندس مع منصة GitHub:
  [ ] ولّد مفتاح SSH بنظام ed25519 وارفعه لحسابك.
  [ ] فعّل المصادقة الثنائية (2FA) واحتفظ بأكواد الاسترداد.
  [ ] استخدم Fine-Grained PATs عند الحاجة لتوكنز بصلاحيات دقيقة وتاريخ انتهاء.
  [ ] ثبّت أداة GitHub CLI (gh) لتوفير ساعات من التنقل في المتصفح.
\`\`\`

في الدرس القادم، هنتعلم **إدارة المشاريع باحتراف: الـ Issues، نماذج YAML، لوحات Projects v2 التفاعلية، ومنتديات Discussions**! 🚀`,
};

export const articleGitHubDoc02: StaticArticle = {
  id: 'static-github-docs-02-issues-projects-v2-discussions',
  slug: 'github-docs-02-issues-projects-v2-discussions',
  title: "توثيق GitHub بالبلدي (الدرس 2): إدارة المشاريع الاحترافية: الـ Issues، لوحات Projects v2، والـ Discussions",
  excerpt: "إدارة مهام الفريق باحتراف: نماذج المشكلات التفاعلية بـ YAML Forms، لوحات Projects v2 والجداول، المعالم Milestones، والـ Discussions.",
  description: "تعلم تنظيم مشاريع البرمجيات على GitHub: صياغة التذاكر الهندسية، أتمتة لوحات الـ Kanban، وإدارة أولويات الإصدارات بالعامية المصرية.",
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
  coverAlt: "توثيق GitHub بالبلدي (الدرس 2): إدارة المشاريع الاحترافية: الـ Issues، لوحات Projects v2، والـ Discussions",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "issues-lifecycle",
        "title": "أولاً: دورة حياة الـ Issue: كيف توثق الأخطاء وتطلب الميزات كالمحترفين",
        "level": 2
    },
    {
        "id": "issue-templates-yaml",
        "title": "ثانياً: صناعة نماذج المشكلات التفاعلية بـ YAML Forms (.github/ISSUE_TEMPLATE)",
        "level": 2
    },
    {
        "id": "projects-v2-kanban",
        "title": "ثالثاً: منصة GitHub Projects v2: لوحات Kanban والجداول التفاعلية",
        "level": 2
    },
    {
        "id": "milestones-and-labels",
        "title": "رابعاً: تنظيم المهام بالـ Labels والمعالم (Milestones)",
        "level": 2
    },
    {
        "id": "project-automation-workflows",
        "title": "خامساً: أتمتة لوحات المشاريع تلقائياً (Built-in Automations)",
        "level": 2
    },
    {
        "id": "github-discussions-community",
        "title": "سادساً: منتديات GitHub Discussions: بناء مجتمع تفاعلي للمشروع",
        "level": 2
    },
    {
        "id": "summary-management-rules",
        "title": "سابعاً: الخلاصة وقواعد إدارة المشاريع الناجحة",
        "level": 2
    }
],
  faq: [
    {
        "question": "إيه ميزة نماذج الـ YAML Issue Forms مقارنة بالقوالب النصية العادية؟",
        "answer": "توفر استمارات تفاعلية بحقول إجبارية وقوائم اختيار تمنع المستخدم من إرسال تقرير ناقص وتجبره على وضع البيانات الهندسية المطلوبة."
    },
    {
        "question": "ما هو دور الـ Milestones في إدارة الفريق؟",
        "answer": "تجمع الـ Issues والـ PRs المرتبطة بإصدار محدد وتظهر شريط تقدم زمني لقياس سرعة إنجاز الفريق نحو الهدف."
    }
],
  relatedSlugs: [
    'github-docs-01-ecosystem-ssh-tokens-cli',
    'git-docs-05-github-workflows-prs-code-reviews-ci',
  ],
  seo: {
    title: "توثيق GitHub بالبلدي (الدرس 2): إدارة المشاريع الاحترافية: الـ Issues، لوحات Projects v2، والـ Discussions",
    description: "تعلم تنظيم مشاريع البرمجيات على GitHub: صياغة التذاكر الهندسية، أتمتة لوحات الـ Kanban، وإدارة أولويات الإصدارات بالعامية المصرية.",
    keywords: ['GitHub Projects v2', 'GitHub Issue Forms YAML', 'Milestones', 'GitHub Discussions'],
  },
  content: `أهلاً بيك في **الدرس الثاني من توثيق GitHub الكامل بالبلدي**. 📋

في الفرق الكبيرة والمشاريع الناجحة، كتابة الكود تمثل 40% فقط من العمل؛ بينما الـ 60% المتبقية هي **التخطيط، إدارة المهام، وتتبع المشكلات، وتنظيم أولويات الإصدارات**.

زمان كانت الشركات تضطر لدفع آلاف الدولارات في أدوات إدارة مشاريع خارجية زي Jira أو Trello.
النهارده، منصة **GitHub Projects v2** و **GitHub Issues** أصبحت واحدة من أقوى وأسرع بيئات إدارة المشاريع في العالم، ومدمجة ومربوطة مباشرة بكود مشروعك والـ Pull Requests!

في هذا الدرس، هنتعلم إزاي تصمم نماذج مشكلات تفاعلية بـ YAML Forms، إزاي تبني لوحات Projects v2 ذكية بفلاتر مخصصة، وإزاي تستفيد من المعالم (Milestones) ومنتديات Discussions.

---

## أولاً: دورة حياة الـ Issue: كيف توثق الأخطاء وتطلب الميزات كالمحترفين

الـ **Issue** في GitHub ليست مجرد شات أو مكان للشكوى؛ هي تذكرة عمل (Work Ticket) توثق:
- خطأ برمجي (Bug Report).
- ميزة جديدة مطلوبة (Feature Request).
- مهمة تحسين معمارية (Refactoring Task).

### تشريح تذكرة الخطأ المثالية (High-Quality Bug Report):
1. **خطوات إعادة المشكلة (Steps to Reproduce):**
   1. افتح صفحة تسجيل الدخول.
   2. اكتب إيميل صالح مع كلمة مرور خاطئة.
   3. اضغط زر تسجيل الدخول.
2. **السلوك المتوقع (Expected Behavior):**
   ظهور رسالة تنبيه حمراء: "بيانات الدخول غير صحيحة".
3. **السلوك الفعلي الحالي (Actual Behavior):**
   الصفحة تهنج والشاشة تتحول للأبيض مع خطأ في الـ Console: \`TypeError: Cannot read properties of undefined\`.
4. **بيانات البيئة (Environment Details):**
   - المتصفح: Chrome 130
   - نظام التشغيل: Windows 11
   - حجم الشاشة: Mobile 390x844

---

## ثانياً: صناعة نماذج المشكلات التفاعلية بـ YAML Forms (.github/ISSUE_TEMPLATE)

بدل ما تعتمد على أن المطور أو المستخدم هيكتب البيانات المطلوبة من نفسه، GitHub بيسمح لك بصناعة **استمارات تفاعلية ملزمة (YAML Issue Forms)** بحقول إجبارية وقوائم منسدلة (Dropdowns) ومربعات اختيار!

### خطوات إنشاء نموذج إبلاغ عن خطأ (\`.github/ISSUE_TEMPLATE/bug_report.yml\`):

\`\`\`yaml
name: '🐞 الإبلاغ عن خطأ برمجي (Bug Report)'
description: 'أنشئ تقريراً بمشكلة لمساعدتنا في إصلاحها'
title: '[Bug]: '
labels: ['bug', 'triage']
body:
  - type: markdown
    attributes:
      value: |
        شكراً لمساعدتنا في تحسين المشروع! يرجى ملء الحقول التالية بدقة.

  - type: textarea
    id: description
    attributes:
      label: 'وصف المشكلة'
      description: 'شرح واضح ومختصر لما حدث معك'
      placeholder: 'عند النقر على زرار الحفظ...'
    validations:
      required: true

  - type: textarea
    id: steps
    attributes:
      label: 'خطوات إعادة المشكلة (Steps to Reproduce)'
      placeholder: |
        1. الذهاب لصفحة...
        2. النقر على...
    validations:
      required: true

  - type: dropdown
    id: severity
    attributes:
      label: 'درجة الخطورة'
      options:
        - 'منخفضة (Low - خطأ بصري بسيط)'
        - 'متوسطة (Medium - ميزة ثانوية معطلة)'
        - 'حرجة (Critical - تعطل النظام أو فقدان بيانات)'
    validations:
      required: true
\`\`\`

بمجرد رفع هذا الملف داخل مجلد \`.github/ISSUE_TEMPLATE/\`، أي شخص يضغط على زرار **New Issue** سيظهر له نموذج منظم وأنيق يجبره على إدخال كافة البيانات الهندسية المطلوبة!

---

## ثالثاً: منصة GitHub Projects v2: لوحات Kanban والجداول التفاعلية

أعادت GitHub بناء نظام المشاريع بالكامل باسم **Projects (v2)** المبني فوق أحدث تقنيات الويب فائقة السرعة.

### أنماط العرض المتاحة في Projects v2:
1. **عرض اللوحة (Board View / Kanban):**
   تقسيم المهام لأعمدة كلاسيكية:
   \`Todo\` ──> \`In Progress\` ──> \`In Review\` ──> \`Done\`.
2. **عرض الجدول السريع (Table View - مثل Notion / Airtable):**
   يعرض كل المهام في جدول تفاعلي، يمكنك من تعديل المسؤولين، التسميات، التقديرات الزمنية، ونقاط القصة (Story Points) مباشرة بنقرة زر دون فتح كل تذكرة على حدة!
3. **عرض المخطط الزمني (Roadmap / Timeline View):**
   رؤية مواعيد تسليم الميزات على مدار الشهور والأسابيع (Gantt Chart).

---

## رابعاً: تنظيم المهام بالـ Labels والمعالم (Milestones)

### 1. التسميات الذكية (Labels):
نظام ألوان وتصنيف يعطي نظرة فورية على نوع وحالة المهمة:
- نوع المهمة: \`type: bug\`, \`type: feature\`, \`type: refactor\`.
- المنطقة في التطبيق: \`area: ui\`, \`area: backend\`, \`area: auth\`.
- مستوى الجهد: \`effort: small\`, \`effort: large\`.
- للمبتدئين: \`good first issue\` (ممتازة لجذب المساهمين الجدد لمشروعك).

### 2. المعالم (Milestones):
تمثل أهداف الإصدار المحددة بتاريخ تسليم (Sprint / Release Goal).
- مثال: معلم اسمه \`v1.0.0 MVP Release\` ينتهي في 30 ديسمبر.
- يجمع كل الـ Issues والـ PRs المطلوبة لهذا الإصدار، ويظهر شريط تقدم تفاعلي يوضح نسبة إنجاز الإصدار (مثلاً: 78% مكتمل).

---

## خامساً: أتمتة لوحات المشاريع تلقائياً (Built-in Automations)

بدل ما تضيع وقت فريقك في تحريك الكروت يدوياً على لوحة الـ Kanban، مشاريع Projects v2 تمتلك محرك أتمتة مدمج:
- **عند فتح Issue جديدة:** تضاف تلقائياً لعمود \`Todo\`.
- **عند فتح Pull Request مربوط بالـ Issue:** يتحرك كرت الـ Issue تلقائياً لعمود \`In Progress\`.
- **عند طلب مراجعة للـ PR:** ينتقل الكرت إلى \`In Review\`.
- **عند دمج الـ PR وإغلاق الـ Issue:** يتحرك الكرت فوراً إلى \`Done\`!

---

## سادساً: منتديات GitHub Discussions: بناء مجتمع تفاعلي للمشروع

كثيراً ما يفتح المستخدمون Issues لطرح أسئلة مثل: "إزاي استخدم الدالة الفلانية؟" أو لمناقشة أفكار عامة، مما يربك قائمة المشكلات الحقيقية.
هنا بيظهر دور **GitHub Discussions**:
- منتدى متكامل داخل مستودعك يشبه StackOverflow و Reddit.
- مقسم لفئات: \`Q&A\` (مع إمكانية تحديد الإجابة الصحيحة Answered)، \`Ideas\` (للتصويت على الميزات بـ Upvotes)، و \`Announcements\` (لإعلانات الفريق).

---

## سابعاً: الخلاصة وقواعد إدارة المشاريع الناجحة

\`\`\`text
قواعد المهندس المحترف في إدارة مشاريع GitHub:
  1. لا تبدأ كتابة كود ميزة جديدة قبل فتح Issue توثق المطلوب بوضوح.
  2. استخدم نماذج YAML (.github/ISSUE_TEMPLATE) لتوحيد جودة الإبلاغ عن الأخطاء.
  3. ابنِ لوحة GitHub Projects v2 وربطها بالأتمتة التلقائية لحركة التذاكر.
  4. استخدم Milestones لتحديد مواعيد تسليم الإصدارات وتتبع سرعة الفريق (Sprint Velocity).
\`\`\`

في الدرس القادم، هندخل في قلب الهندسة السحابية الحقيقية لـ GitHub: **أتمتة الـ CI/CD الشاملة بـ GitHub Actions ومسارات العمل**! 🚀`,
};
