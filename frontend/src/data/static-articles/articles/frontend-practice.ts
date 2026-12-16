import { FRONTEND_EXTRA_GUIDES } from '../../frontend-extra-guides';
import { FRONTEND_PRACTICE_NOTES } from '../../frontend-practice-notes';
import { FRONTEND_PRACTICE_SERIES } from '../../frontend-practice-series';
import { DEFAULT_AUTHOR, type StaticArticle } from '../types';

const references: Record<string, { label: string; url: string; cover: string }> = {
  typescript: { label: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html', cover: '02-comprehensive-typescript.svg' },
  accessibility: { label: 'W3C WAI Tutorials', url: 'https://www.w3.org/WAI/tutorials/', cover: 'frontend-practice-accessibility.svg' },
  responsive: { label: 'MDN Container Queries', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries', cover: '19-modern-css-tailwind.svg' },
  devtools: { label: 'Chrome DevTools', url: 'https://developer.chrome.com/docs/devtools', cover: '01-modern-javascript.svg' },
  forms: { label: 'Zod documentation', url: 'https://zod.dev/', cover: '03-react-19-architecture.svg' },
  seo: { label: 'Next.js Metadata', url: 'https://nextjs.org/docs/app/getting-started/metadata-and-og-images', cover: '04-nextjs-app-router.svg' },
  pwa: { label: 'MDN Progressive Web Apps', url: 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps', cover: 'frontend-practice-pwa.svg' },
  testing: { label: 'Vitest documentation', url: 'https://vitest.dev/guide/', cover: '16-software-testing-guide.svg' },
  delivery: { label: 'GitHub Actions documentation', url: 'https://docs.github.com/en/actions', cover: '13-git-github-cicd.svg' },
};

const fence = String.fromCharCode(96).repeat(3);
const languages: Record<string, string> = {
  'typescript-01': 'ts', 'typescript-02': 'tsx', 'accessibility': 'html',
  'responsive': 'css', 'devtools-01': 'css', 'devtools-02': 'js',
  'forms-01': 'ts', 'forms-02': 'js', 'seo-01': 'html', 'seo-02': 'ts',
  'pwa-01': 'json', 'pwa-02': 'js', 'testing': 'ts',
  'delivery-01': 'yaml', 'delivery-02': 'js',
};

export const frontendPracticeArticles: StaticArticle[] = FRONTEND_PRACTICE_SERIES.flatMap(series =>
  series.lessons.map((lesson, index): StaticArticle => {
    const guide = FRONTEND_EXTRA_GUIDES.find(item => item.slug === lesson.slug);
    const next = series.lessons[index + 1];
    if (guide) {
      const content = [guide.content, '[المرجع الرسمي](' + guide.reference + ')',
        next ? '[الدرس التالي](/articles/' + next.slug + ')' : '[كل السلاسل](/frontend/practice)',
        '[خارطة الفرونت إند](/frontend/roadmap)'].join('\n\n');
      return {
        id: 'static-' + lesson.slug, slug: lesson.slug, title: lesson.title,
        excerpt: lesson.intro, description: lesson.intro, category: 'تطوير الواجهات',
        tags: ['Frontend', series.title], keywords: ['Frontend', series.title],
        author: DEFAULT_AUTHOR, publishedAt: '2026-12-16T09:00:00.000Z',
        updatedAt: '2026-12-16T09:00:00.000Z', readTimeMinutes: Math.ceil(guide.wordCount / 180),
        coverImage: '/images/articles/' + guide.cover, coverAlt: series.title,
        faq: [], relatedSlugs: series.lessons.filter(item => item.slug !== lesson.slug).map(item => item.slug),
        content, seo: { title: lesson.title + ' | خمسة برمجة بالبلدي', description: lesson.intro.slice(0, 155),
          keywords: ['Frontend', series.title], canonicalUrl: 'https://www.khamsaprogramming.com/articles/' + lesson.slug },
      };
    }
    const ref = references[series.id];
    const language = languages[series.id + '-0' + (index + 1)] || languages[series.id] || '';
    const related = series.lessons.filter(item => item.slug !== lesson.slug).map(item => item.slug);
    const headings = ['الفكرة خطوة بخطوة', 'مثال تطبيقي', 'شرح المثال', 'جرّب بنفسك', 'مشروع السلسلة', 'المراجع والدرس التالي'];
    const notes = FRONTEND_PRACTICE_NOTES[lesson.slug];
    const code = fence + language + '\n' + lesson.code.join('\n') + '\n' + fence;
    const content = [
      lesson.intro,
      '## ' + headings[0],
      ...lesson.explanation,
      '## ' + headings[1],
      code,
      '## ' + headings[2],
      ...notes.steps,
      '> ملاحظة عملية: ' + notes.pitfall,
      '## ' + headings[3],
      lesson.exercise,
      '**النتيجة المتوقعة:** ' + lesson.check,
      '## ' + headings[4],
      '**' + series.project + '**',
      ...series.requirements.map(item => '- ' + item),
      '## ' + headings[5],
      '[راجع المرجع الرسمي](' + ref.url + ')',
      next ? '[الدرس التالي: ' + next.title + '](/articles/' + next.slug + ')' :
        '[ارجع لكل السلاسل ومشاريعها](/frontend/practice)',
      '[خريطة تعلم الفرونت إند](/frontend/roadmap)',
    ].join('\n\n');
    return {
      id: 'static-' + lesson.slug, slug: lesson.slug, title: lesson.title,
      excerpt: lesson.intro, description: lesson.intro,
      category: 'تطوير الواجهات', tags: ['Frontend', series.title, 'تطبيق عملي'],
      keywords: ['تعلم الفرونت إند', series.title, lesson.title],
      author: DEFAULT_AUTHOR, publishedAt: '2026-12-16T09:00:00.000Z',
      updatedAt: '2026-12-16T09:00:00.000Z', readTimeMinutes: 5,
      coverImage: '/images/articles/' + ref.cover, coverAlt: series.title,
      tableOfContents: headings.map((title, i) => ({ id: 'section-' + (i + 1), title, level: 2 })),
      faq: [], relatedSlugs: related, content,
      seo: { title: lesson.title + ' | خمسة برمجة بالبلدي', description: lesson.intro,
        keywords: ['Frontend', series.title, lesson.title],
        canonicalUrl: 'https://www.khamsaprogramming.com/articles/' + lesson.slug },
    };
  })
);
