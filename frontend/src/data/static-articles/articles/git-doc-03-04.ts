import { StaticArticle, DEFAULT_AUTHOR } from '../types';

export const articleGitDoc03: StaticArticle = {
  id: 'static-git-docs-03-interactive-rebase-cherry-pick-reflog',
  slug: 'git-docs-03-interactive-rebase-cherry-pick-reflog',
  title: "توثيق Git بالبلدي (الدرس 3): إعادة التأسيس التفاعلية (rebase -i)، الـ cherry-pick، ومنقذ الحياة reflog",
  excerpt: "تنظيم وتجميل تاريخ الـ Commits بـ git rebase -i، نقل التعديلات المحددة بـ cherry-pick، واسترجاع أي كود ممسوح بـ git reflog.",
  description: "دليل احتراف إعادة التأسيس التفاعلية git rebase -i، قطف الـ Commits بـ cherry-pick، واسترجاع الكود الضائع بـ reflog بالعامية المصرية.",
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
  coverAlt: "توثيق Git بالبلدي (الدرس 3): إعادة التأسيس التفاعلية (rebase -i)، الـ cherry-pick، ومنقذ الحياة reflog",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "interactive-rebase-mastery",
        "title": "أولاً: السحر الخطير: إعادة التأسيس التفاعلية (git rebase -i)",
        "level": 2
    },
    {
        "id": "cherry-pick-workflow",
        "title": "ثانياً: نقل التعديلات المنتقاة بـ git cherry-pick",
        "level": 2
    },
    {
        "id": "git-reflog-lifesaver",
        "title": "ثالثاً: صمام الأمان ومنقذ الحياة: سجل المراجع (git reflog)",
        "level": 2
    },
    {
        "id": "golden-rule-merge-vs-rebase",
        "title": "رابعاً: القاعدة الذهبية الصارمة: متى تستخدم Merge ومتى تستخدم Rebase؟",
        "level": 2
    },
    {
        "id": "summary-engineer-checklist",
        "title": "خامساً: الخلاصة ودليل المهندس الميداني",
        "level": 2
    }
],
  faq: [
    {
        "question": "كيف ينقذك أمر git reflog عند حذف فرع بالخطأ؟",
        "answer": "يسجل كل حركة قام بها الـ HEAD في جهازك، مما يتيح لك معرفة الـ SHA القديم للفرع المحذوف واسترجاعه فوراً بـ git reset --hard أو إنشاء فرع جديد عليه."
    },
    {
        "question": "ما هي القاعدة الذهبية لـ Rebase؟",
        "answer": "إياك أن تقوم بعمل Rebase لفرع عام مشترك تم رفعه على السيرفر ويعمل عليه زملاؤك، لأنه يعيد كتابة بصمات الـ SHA ويكسر تاريخهم."
    }
],
  relatedSlugs: [
    'tooling-docs-03-git-fundamentals-branching-merging',
    'tooling-docs-04-github-pull-requests-readme',
  ],
  seo: {
    title: "توثيق Git بالبلدي (الدرس 3): إعادة التأسيس التفاعلية (rebase -i)، الـ cherry-pick، ومنقذ الحياة reflog",
    description: "دليل احتراف إعادة التأسيس التفاعلية git rebase -i، قطف الـ Commits بـ cherry-pick، واسترجاع الكود الضائع بـ reflog بالعامية المصرية.",
    keywords: ['Git Architecture', 'Git Internals', 'Git Objects', '.git directory explained'],
  },
  content: `أهلاً بيك في **الدرس الثالث من توثيق Git الكامل بالبلدي**. 🪄

وصلنا للأسلحة الثقيلة في Git!
لو سألت أي مبرمج محترف: "إيه اللي بيميز المطور العادي عن مهندس البرمجيات المحنك؟"، الإجابة المباشرة: قدرته على السيطرة التامة على تاريخ المشروع وتعديله بحرية عبر:
**إعادة التأسيس التفاعلية (Interactive Rebase)**، أداة النقل الدقيق **cherry-pick**، ومنقذ الحياة الأسطوري الذي لا يعرفه الكثيرون: **git reflog**.

في هذا الدرس، هنتعلم إزاي تدمج وتعيد ترتيب الـ Commits وتعدل رسائلها بـ \`git rebase -i\`، إزاي تنقل Commit واحدة من فرع لفرع تاني، وإزاي تسترجع أي كود مسحته بالخطأ حتى لو عملت \`git reset --hard\`!

---

## أولاً: السحر الخطير: إعادة التأسيس التفاعلية (git rebase -i)

في الواقع العملي، أثناء تطوير ميزة جديدة، تاريخ الـ Commits بتاعك بيكون فوضوي:
- \`commit 1: start login\`
- \`commit 2: fix typo\`
- \`commit 3: test again\`
- \`commit 4: remove console.log\`
- \`commit 5: finally it works\`

لو رفعت الكود بالشكل ده لـ Pull Request، الـ Senior Reviewer هيطلب منك تنظيف التاريخ فوراً.
هنا بيأتي دور **Interactive Rebase**:

\`\`\`bash
# إعادة تأسيس آخر 5 commits
git rebase -i HEAD~5
\`\`\`

### ماذا يحدث عند تشغيل هذا الأمر؟
يفتح لك محرر النصوص قائمة بالـ commits مع قائمة بالأوامر المتاحة لكل واحدة:

\`\`\`text
pick a1b2c3d start login
pick e4f5g6h fix typo
pick 7i8j9k0 test again
pick 1l2m3n4 remove console.log
pick 5o6p7q8 finally it works

# Commands:
# p, pick = استخدام الـ commit كما هي
# r, reword = تعديل رسالة الـ commit فقط
# e, edit = التوقف عند الـ commit لإضافة أو تعديل كود
# s, squash = دمج هذه الـ commit مع الـ commit السابقة لها
# f, fixup = مثل squash تماماً ولكن مع حذف رسالتها الفرعية
# d, drop = حذف هذه الـ commit بالكامل وكأنها لم تكن!
\`\`\`

### كيف تصنع تاريخاً أسطورياً؟
بكل بساطة، تبدل كلمة \`pick\` أمام الـ commits الفرعية بـ \`squash\` أو \`fixup\`:

\`\`\`text
pick a1b2c3d start login
fixup e4f5g6h fix typo
fixup 7i8j9k0 test again
fixup 1l2m3n4 remove console.log
reword 5o6p7q8 finally it works
\`\`\`

احفظ الملف وأغلقه؛ في ثانية واحدة Git هيجمع الـ 5 commits في commit واحدة قوية ونظيفة باسم:
\`feat(auth): implement complete user login workflow with validation\`!

---

## ثانياً: نقل التعديلات المنتقاة بـ git cherry-pick

تخيل السيناريو التالي:
زميلك شغال على فرع تجريبي ضخم اسمه \`experimental-ai\` فيه 50 commit غير مكتملة، لكنه صلح Bug حرج في ملف الدفع (Payment) في commit واحدة برقم \`c7d8e9f\`.
أنت محتاج الإصلاح ده فوراً على فرع \`main\` دون أن تجلب الـ 49 commit الأخرى!

### الحل السحري: \`git cherry-pick\`
\`\`\`bash
# تأكد أنك تقف على فرعك الحالي
git checkout main

# اقطف الـ commit المحددة فقط من الفرع الآخر
git cherry-pick c7d8e9f
\`\`\`
يقوم Git بنسخ نفس التعديلات التي تمت في تلك الـ Commit وتطبيقها فوراً على فرعك الحالي وتوليد Commit جديدة بنفس الكود!

---

## ثالثاً: صمام الأمان ومنقذ الحياة: سجل المراجع (git reflog)

كلنا مررنا بهذا الكابوس:
قمت بكتابة أمر خاطئ مثل \`git reset --hard\`، أو حذفت فرعاً بالخطأ، واكتشفت أن عمل 3 أيام ضاع في ثانية واحدة!
في معظم أنظمة الملفات، هذا يعني الكارثة. لكن في Git: **لا شيء يُحذف في الحقيقة إلا بعد 30 إلى 90 يوماً!**

### ما هو \`git reflog\`؟
أمر \`git log\` يعرض لك تاريخ الفرع الحالي فقط.
أما **\`git reflog\`** (اختصار Reference Log)، فهو "الصندوق الأسود" للطائرة في Git! يسجل كل حركة قام بها الـ HEAD على جهازك: كل commit، كل checkout، كل rebase، وحتى كل reset قمت به!

\`\`\`bash
git reflog
\`\`\`

### مثال حي لإنقاذ الكود الضائع:
\`\`\`text
a1b2c3d HEAD@{0}: reset: moving to HEAD~3 (كارثة! حذفنا آخر 3 commits بالخطأ)
9e8f7a6 HEAD@{1}: commit: Add complete dashboard charts (ده الكود اللي مسحناه!)
4d3c2b1 HEAD@{2}: commit: Update user profile
\`\`\`

شايف الكود الضائع؟ موجود عند \`HEAD@{1}\` برقم \`9e8f7a6\`!
كيف نسترجعه في نصف ثانية؟

\`\`\`bash
# استرجاع الفرع للحالة التي كان عليها قبل الحذف فوراً:
git reset --hard HEAD@{1}
\`\`\`
أو إنشاء فرع جديد ينقذ تلك اللحظة:
\`\`\`bash
git branch rescue-branch 9e8f7a6
\`\`\`
فجأة يعود كودك بالكامل كما كان، وكأن شيئاً لم يحدث! هذه الميزة تجعل أي مهندس يعمل بثقة مطلقة ودون أي خوف.

---

## رابعاً: القاعدة الذهبية الصارمة: متى تستخدم Merge ومتى تستخدم Rebase؟

السؤال الأزلي في مقابلات العمل: *"إيه الفرق بين Merge و Rebase ومتى استخدم كل واحد؟"*

### 1. الـ Merge:
- **المبدأ:** الحفاظ على الحقيقة التاريخية كما حدثت تماماً، مع إنشاء Merge Commit توثق لحظة تلاقي الفرعين.
- **العيوب:** قد يجعل شجرة التاريخ متفرعة وشبيهة بـ "مترو الأنفاق" في المشاريع الضخمة.

### 2. الـ Rebase:
- **المبدأ:** إعادة كتابة التاريخ؛ قطع فرع الميزة ووضعه فوق قمة الفرع الرئيسي، لتظهر الـ commits كأنها كُتبت بالترتيب واحداً تلو الآخر في خط مستقيم (Linear History).
- **العيوب:** يغير بصمات الـ SHA لكافة الـ Commits المعاد تأسيسها!

### 🛡️ القاعدة الذهبية الصارمة (The Golden Rule of Rebase):
> **"إياك إطلاقاً أن تقوم بعمل Rebase لفرع مشترك (Public Branch) تم رفعه على GitHub ويعمل عليه زملاؤك!"**

- **استخدم Rebase:** على فرعك المحلي الخاص بك فقط (Local Feature Branch) قبل عمل Push، لتنظيف التاريخ وجعله خطياً سلساً.
- **استخدم Merge:** عند دمج الفروع المشتركة والرئيسية (\`main\` و \`develop\`) لحماية تاريخ الزملاء من الانهيار.

---

## خامساً: الخلاصة ودليل المهندس الميداني

\`\`\`text
قائمة فحص المهندس:
  [ ] استخدم git rebase -i لتنظيف وتوحيد الـ Commits الفوضوية قبل فتح Pull Request.
  [ ] استخدم git cherry-pick لنقل إصلاحات الأخطاء الحرجة بين الفروع الفردية.
  [ ] احفظ أمر git reflog كأعظم صمام أمان لاسترجاع أي commit تم حذفها بالخطأ.
  [ ] لا تقم بعمل Rebase لأي فرع عام مفتوح يعتمد عليه فريقك.
\`\`\`

في الدرس القادم، هنتعلم **مثلث التراجع عن الأخطاء: الفرق الحاسم بين reset و revert و restore و stash**! 🚀`,
};

export const articleGitDoc04: StaticArticle = {
  id: 'static-git-docs-04-undoing-mistakes-reset-revert-restore',
  slug: 'git-docs-04-undoing-mistakes-reset-revert-restore',
  title: "توثيق Git بالبلدي (الدرس 4): فن التراجع عن الأخطاء: الفرق بين reset و revert و restore و stash",
  excerpt: "مثلث التراجع عن الأخطاء: متى تستخدم git reset بأنواعه (soft/mixed/hard)، متى تستخدم git revert في الإنتاج، وأوامر restore و stash.",
  description: "دليل شامل لحل الأخطاء في Git: التراجع الآمن عن الـ Commits، استعادة الملفات بـ git restore، وإدارة المهام العاجلة بـ git stash بالعامية المصرية.",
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
  coverAlt: "توثيق Git بالبلدي (الدرس 4): فن التراجع عن الأخطاء: الفرق بين reset و revert و restore و stash",
  isFeatured: true,
  tableOfContents: [
    {
        "id": "git-reset-three-modes",
        "title": "أولاً: تفكيك أمر git reset بأنواعه الثلاثة (Soft vs Mixed vs Hard)",
        "level": 2
    },
    {
        "id": "safe-revert-production",
        "title": "ثانياً: التراجع الآمن في بيئات الإنتاج المشتركة عبر git revert",
        "level": 2
    },
    {
        "id": "modern-git-restore",
        "title": "ثالثاً: الأمر الحديث فائق السهولة: git restore",
        "level": 2
    },
    {
        "id": "advanced-git-stash",
        "title": "رابعاً: إدارة التعديلات المعلقة كالمحترفين بـ git stash",
        "level": 2
    },
    {
        "id": "git-commit-amend",
        "title": "خامساً: تعديل آخر Commit دون كتابة commits جديدة (--amend)",
        "level": 2
    },
    {
        "id": "summary-decision-tree",
        "title": "سادساً: الخلاصة وقواعد التراجع الآمن",
        "level": 2
    }
],
  faq: [
    {
        "question": "إيه الفرق بين git reset و git revert؟",
        "answer": "أمر reset يحرك التاريخ للخلف ويلغي الـ Commits (مناسب للعمل المحلي فقط)، بينما revert يضيف Commit جديدة تلغي التأثير بأمان تام في الإنتاج المشترك."
    },
    {
        "question": "إيه الفرق بين git reset --soft و git reset --hard؟",
        "answer": "الـ soft يلغي الـ commit لكن يترك كودك في الـ Staging Area، بينما الـ hard يمسح الـ commit وكود الملفات تماماً من القرص الصلب."
    }
],
  relatedSlugs: [
    'git-docs-03-interactive-rebase-cherry-pick-reflog',
    'tooling-docs-03-git-fundamentals-branching-merging',
  ],
  seo: {
    title: "توثيق Git بالبلدي (الدرس 4): فن التراجع عن الأخطاء: الفرق بين reset و revert و restore و stash",
    description: "دليل شامل لحل الأخطاء في Git: التراجع الآمن عن الـ Commits، استعادة الملفات بـ git restore، وإدارة المهام العاجلة بـ git stash بالعامية المصرية.",
    keywords: ['Git Branching', 'Git Merging', 'Resolve Merge Conflicts', 'Detached HEAD'],
  },
  content: `أهلاً بيك في **الدرس الرابع من توثيق Git الكامل بالبلدي**. 🔄

في بيئة العمل السريعة، كل يوم بنرتكب أخطاء:
- عملت Commit وفيها تعديلات ناقصة وعايز تعدل آخر رسالة.
- ضفت ملف سري (زي \`.env\` أو Password) في الـ Staging وعايز تخرجه فوراً قبل ما يترفع.
- مسحت كود في ملف وشغال بقالك ساعتين، وعايز تلغي تعديلات الملف ده فقط وترجعه لنسخة الـ Git الأصلية.
- أو نشرت Commit على سيرفر الإنتاج وعايز تلغيها بأمان دون إعادة كتابة التاريخ وتخريب أجهزة زملائك!

في Git، التراجع عن الأخطاء مش زرار واحد اسمه Ctrl+Z؛ بل هو منظومة متكاملة:
**\`git reset\`** و **\`git revert\`** و **\`git restore\`** و **\`git stash\`**.

في هذا الدرس، هنشرح الفروق الجوهرية بينهم ومتى تستخدم كل أداة بأمان تام.

---

## أولاً: تفكيك أمر git reset بأنواعه الثلاثة (Soft vs Mixed vs Hard)

أمر \`git reset\` هو أكثر أمر يُساء فهمه في Git.
فكرته الأساسية هي: **تحريك مؤشر الفرع الحالي (HEAD) للخلف إلى Commit سابقة**.
لكن ماذا يحدث للملفات التي كتبتها؟ هنا تظهر الأعلام الثلاثة:

### 1. التراجع الناعم (\`git reset --soft HEAD~1\`)
- **ماذا يفعل؟** يلغي آخر Commit، لكن **يحتفظ بكل تعديلات الكود داخل منطقة التجهيز (Staging Area / Index)**!
- **أفضل سيناريو له:** عملت commit وعايز تضيف ملفين نسيتهم، أو عايز تعيد كتابة الـ commit من جديد بكودها الكامل الجاهز.

### 2. التراجع المختلط الافتراضي (\`git reset --mixed HEAD~1\` أو \`git reset HEAD~1\`)
- **ماذا يفعل؟** يلغي آخر Commit، ويخرج الملفات من منطقة التجهيز، لكن **يبقي كل الكود محفوظاً في مساحة العمل (Working Directory)** كملفات معدلة (Modified/Unstaged).
- **أفضل سيناريو له:** عملت commit وحسيت أنك عايز تفكك التعديلات دي وتفصلها على كذا commit مستقلين.

### 3. التراجع القاسي الحاسم (\`git reset --hard HEAD~1\`)
- **ماذا يفعل؟** يلغي آخر Commit، ويحذف كل التعديلات من منطقة التجهيز، **ويمسح كل التغييرات تماماً من مساحة العمل على القرص الصلب**، ليعود المشروع بالحرف للـ Commit السابقة!
- **أفضل سيناريو له:** جربت كود فاشل وعايز تنسفه تماماً وترجع لآخر نقطة عمل مستقرة.

\`\`\`text
مقارنة تأثير أنواع git reset على المناطق الثلاث:
              [ Repository ]    [ Staging Area ]    [ Working Directory ]
--soft    :     تحريك للخلف          إبقاء الكود          إبقاء الكود
--mixed   :     تحريك للخلف          إلغاء التجهيز        إبقاء الكود
--hard    :     تحريك للخلف          مسح التجهيز          مسح الكود نهائياً ⚠️
\`\`\`

---

## ثانياً: التراجع الآمن في بيئات الإنتاج المشتركة عبر git revert

تخيل السيناريو التالي:
أنت دمجت ميزة في فرع \`main\` ورفعتها على GitHub، وسيرفر الإنتاج قام بنشرها. اكتشف الفريق بعد ساعة أن الميزة تتسبب في انهيار الـ Checkout للعملاء!
لو استخدمت \`git reset --hard\` ثم عملت \`git push --force\`، ستكسر تاريخ Git في أجهزة كل أعضاء الفريق وسيرفرات الـ CI/CD!

### الحل الهندسي الصحيح: \`git revert\`
أمر \`git revert\` لا يحذف أي Commit من التاريخ؛ بل يقوم بعمل **Commit جديدة تماماً تقوم بعكس التعديلات التي تمت في الـ Commit المعيبة**!
لو كانت الـ Commit القديمة تضيف 10 أسطر، \`git revert\` يحذف الـ 10 أسطر ويضيف Commit جديدة توثق الإلغاء.

\`\`\`bash
# إلغاء Commit محددة بأمان تام
git revert c7d8e9f
\`\`\`

- **النتيجة:** تاريخ خطي آمن 100%، لا يحتاج لـ Force Push، ويحافظ على سلامة أجهزة الزملاء وسيرفرات النشر السحابي!

---

## ثالثاً: الأمر الحديث فائق السهولة: git restore

في إصدارات Git القديمة، كان أمر \`git checkout\` يُستخدم لكل شيء: لتغيير الفروع، ولإلغاء الملفات، مما كان يسبب ارتباكاً كبيراً.
في التحديثات الحديثة، أطلق Git أمراً مخصصاً ونقياً للتراجع اسمه **\`git restore\`**:

\`\`\`bash
# 1. إلغاء التعديلات غير المحفوظة في ملف محدد وإرجاعه لنسخة الـ HEAD الأصلية
git restore src/App.tsx

# 2. إلغاء تجهيز ملف من الـ Staging Area وإرجاعه لـ Unstaged (بديل git reset HEAD)
git restore --staged package.json

# 3. إرجاع ملف لحالته في Commit معينة سابقة
git restore --source=a1b2c3d src/utils/helpers.ts
\`\`\`

---

## رابعاً: إدارة التعديلات المعلقة كالمحترفين بـ git stash

أنت شغال على ميزة جديدة ومعدل في 8 ملفات ولم تنهِ الميزة بعد، ودخل عليك المدير فجأة: "فيه Bug خطير في صفحة الدفع لازم يتصلح حالاً على فرع main!".
لو حاولت تغير الفرع (\`git checkout main\`)، Git سيرفض ويخبرك بأن ملفاتك غير المحفوظة ستتعارض مع الفرع الآخر.
وفي نفس الوقت مش عايز تعمل \`commit\` لكود نصف مكتمل ومكسور!

### الحل: الخزنة المؤقتة (\`git stash\`)
أمر \`git stash\` يأخذ كل تعديلاتك غير المحفوظة ويضعها في رف تخزين مؤقت داخل الذاكرة (Stash Stack)، ويعيد مساحة عملك نظيفة تماماً!

\`\`\`bash
# 1. حفظ التعديلات مع كتابة رسالة توضيحية
git stash save "WIP: New checkout form animations"

# 2. الآن المستودع نظيف؛ انتقل لفرع main وأصلح الـ Bug براحتك واعمل push:
git checkout main
# ... fix bug and commit ...

# 3. ارجع لفرعك واسترجع كودك المحفوظ من الخزنة فوراً:
git checkout feature-checkout
git stash pop
\`\`\`

### أوامر الـ Stash المتقدمة:
- **\`git stash list\`:** استعراض كل التعديلات المحفوظة في الخزنة.
- **\`git stash apply\`:** استرجاع التعديلات دون حذفها من الخزنة (عكس \`pop\` الذي يحذفها بعد التطبيق).
- **\`git stash branch <branch-name>\`:** فتح فرع جديد وتطبيق التعديلات المحفوظة جواه تلقائياً!

---

## خامساً: تعديل آخر Commit دون كتابة commits جديدة (\`--amend\`)

عملت commit واكتشفت أنك نسيت حرفاً في الرسالة، أو نسيت تضيف ملفاً صغيراً؟

\`\`\`bash
# أضف الملف المنسي
git add missing-file.ts

# ادمجه مع آخر Commit وعدل الرسالة دون إنشاء commit جديدة!
git commit --amend -m "feat(auth): complete login flow with missing types"
\`\`\`

---

## سادساً: الخلاصة وقواعد التراجع الآمن

\`\`\`text
شجرة قرارات التراجع عن الأخطاء:
  - هل الكود محلي فقط ولم يرفع على السيرفر؟
      ├── نعم ──> استخدم git reset (--soft / --mixed / --hard) أو git commit --amend
      └── لا (الكود على السيرفر المشترك) ──> استخدم دائماً وأبداً git revert للحفاظ على أمان الفريق!
  - تريد إلغاء تعديلات ملف في مساحة العمل؟ ──> استخدم git restore <file>
  - تريد تعليق عملك مؤقتاً لحل مشكلة طارئة؟ ──> استخدم git stash ثم git stash pop
\`\`\`

في الدرس القادم، هنتعلم **أسرار العمل الجماعي على GitHub، احتراف الـ Pull Requests، المراجعة الكودية، وحماية الفروع**! 🚀`,
};
