export interface GitDocsChapter {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  topics: string[];
  readTimeMinutes: number;
}

export const GIT_DOCS_CURRICULUM: GitDocsChapter[] = [
  {
    number: 1,
    slug: 'git-docs-01-architecture-internals-object-database',
    title: 'توثيق Git بالبلدي (الدرس 1): معمارية Git الداخلية، تشريح مجلد .git، وقاعدة كائنات SHA',
    shortTitle: 'معمارية Git الداخلية، مجلد .git، وكائنات الـ SHA',
    summary:
      'كيف يعمل Git كنظام ملفات موجه بالمحتوى (Content-Addressable)، تشريح كائنات Git الأربعة (Blobs, Trees, Commits, Annotated Tags)، أسرار مجلد .git الداخلي، والمناطق الثلاث: Working Tree و Staging و Repository.',
    topics: ['Content-Addressable Storage Engine', 'Git Objects (Blobs, Trees, Commits, Tags)', 'Inside the .git Directory', 'Three Trees: Working Directory, Index, HEAD', 'Cryptographic Hashing (SHA-1 / SHA-256)'],
    readTimeMinutes: 30,
  },
  {
    number: 2,
    slug: 'git-docs-02-branching-merging-conflict-resolution',
    title: 'توثيق Git بالبلدي (الدرس 2): هندسة الفروع (Branching)، أنواع الدمج الثلاثة، وفض النزاعات',
    shortTitle: 'هندسة الفروع وأنواع الدمج وفض النزاعات Merge Conflicts',
    summary:
      'الفروع كمؤشرات رشيقة في الذاكرة (41 بايت)، حالة Detached HEAD، أنواع الدمج (Fast-Forward مقابل 3-Way Merge مقابل Squash Merge)، تشريح وحل تعارضات الدمج (Merge Conflicts) عملياً خطوة بخطوة، واستراتيجيات الفرق (Trunk-Based و GitFlow).',
    topics: ['Branch Pointers & Detached HEAD', 'Fast-Forward vs 3-Way Merge', 'Squash & Merge Workflow', 'Resolving Complex Merge Conflicts', 'Branching Strategies (Trunk-Based vs GitFlow)'],
    readTimeMinutes: 32,
  },
  {
    number: 3,
    slug: 'git-docs-03-interactive-rebase-cherry-pick-reflog',
    title: 'توثيق Git بالبلدي (الدرس 3): إعادة التأسيس التفاعلية (rebase -i)، الـ cherry-pick، ومنقذ الحياة reflog',
    shortTitle: 'إعادة التأسيس git rebase -i، cherry-pick، وسجل reflog',
    summary:
      'تنظيم وتجميل تاريخ الـ Commits بـ git rebase -i (Squash, Reword, Drop, Fixup)، نقل التعديلات الفردية بـ cherry-pick، استرجاع أي Commit محذوف أو ضائع بـ git reflog، والقاعدة الذهبية الصارمة: متى تستخدم Merge ومتى تستخدم Rebase.',
    topics: ['Interactive Rebase (Squash, Reword, Drop)', 'Selective Commit Porting with cherry-pick', 'Life-Saving Safety Net: git reflog', 'Golden Rule: Merge vs Rebase', 'Linear History Best Practices'],
    readTimeMinutes: 30,
  },
  {
    number: 4,
    slug: 'git-docs-04-undoing-mistakes-reset-revert-restore',
    title: 'توثيق Git بالبلدي (الدرس 4): فن التراجع عن الأخطاء: الفرق بين reset و revert و restore و stash',
    shortTitle: 'التراجع عن الأخطاء: reset و revert و restore و stash',
    summary:
      'مثلث التراجع عن الأخطاء: متى تستخدم git reset (بأنواعه soft و mixed و hard)، متى تستخدم git revert في الإنتاج المشترك، أمر git restore الحديث لإلغاء التعديلات، وإدارة التعديلات المعلقة بذكاء عبر git stash.',
    topics: ['git reset Deep Dive (soft vs mixed vs hard)', 'Safe Production Rollbacks with git revert', 'Modern git restore vs legacy checkout', 'Advanced Stashing Workflows (pop, apply, branch)', 'Recovery from Accidental Deletions'],
    readTimeMinutes: 28,
  },
  {
    number: 5,
    slug: 'git-docs-05-github-workflows-prs-code-reviews-ci',
    title: 'توثيق Git بالبلدي (الدرس 5): احتراف GitHub للفرق: الـ Pull Requests، مراجعة الكود، وحماية الفروع',
    shortTitle: 'احتراف GitHub: الـ PRs، مراجعة الكود، وحماية الفروع',
    summary:
      'سير عمل الفرق الاحترافية: إدارة الـ Remotes المتعددة (origin و upstream)، دورة حياة الـ Pull Request، كتابة وصف هندسي مقنع، آداب مراجعة الكود (Code Reviews)، وقواعد حماية الفروع (Branch Protection Rules & Required Status Checks).',
    topics: ['Multi-Remote Architecture (origin vs upstream)', 'Professional Pull Request Lifecycles', 'Code Review Etiquette & Suggestions', 'Branch Protection Rules & Enforced CI', 'GitHub Releases & Semantic Tags'],
    readTimeMinutes: 28,
  },
  {
    number: 6,
    slug: 'git-docs-06-advanced-hooks-submodules-bisect-monorepo',
    title: 'توثيق Git بالبلدي (الدرس 6): أتمتة الجودة بـ Git Hooks و Husky، المحقق الذكي git bisect، وتوقيع الكود',
    shortTitle: 'أتمتة Git Hooks مع Husky، ومحقق الأخطاء git bisect',
    summary:
      'منع الـ Commits المكسورة عبر خطافات Git بالدمج مع Husky و lint-staged، حل لغز الأخطاء الخفية في آلاف الـ Commits عبر خوارزمية البحث الثنائي git bisect، إدارة المستودعات الفرعية (submodule vs subtree)، وتوقيع التعديلات بـ GPG/SSH للعلامة الموثقة Verified.',
    topics: ['Automated Git Hooks (Husky & lint-staged)', 'Binary Search Debugging with git bisect', 'Git Submodules vs Git Subtrees', 'GPG & SSH Commit Signature Verification', 'Monorepo Sparse Checkout & Large File Storage (LFS)'],
    readTimeMinutes: 30,
  },
];
