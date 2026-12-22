import { frontendPracticeArticles } from './articles/frontend-practice';
import { growthGuides } from './articles/growth-guides';
import { aiAgentsArticles } from './articles/ai-agents-series';
import { applyArticleUpdates } from './articles/growth-updates';
import { StaticArticle } from './types';
import { article00 } from './articles/00-learn-programming-from-scratch';
import { preProgrammingArticles } from './articles/pre-programming-series';
import { project2050Articles } from './articles/project-2050-all';
import { articleHTML01 } from './articles/00b-html-tutorial-for-beginners';
import { articleCSS01 } from './articles/00c-css-tutorial-for-beginners';
import { articleJS01 } from './articles/00d-javascript-tutorial-for-beginners';
import { articleHTMLTags01 } from './articles/00e-html-basic-tags-guide';
import { articleHTMLAdvanced01 } from './articles/00f-advanced-html-tags-guide';
import { article01 } from './articles/01-modern-javascript';
import { article02 } from './articles/02-comprehensive-typescript';
import { article03 } from './articles/03-react-19-architecture';
import { article04 } from './articles/04-nextjs-app-router';
import { article05 } from './articles/05-advanced-nodejs';
import { article06 } from './articles/06-express-clean-architecture';
import { article07 } from './articles/07-comprehensive-mongodb';
import { article08 } from './articles/08-web-security-owasp';
import { article09 } from './articles/09-auth-jwt-sessions-rbac';
import { article10 } from './articles/10-system-design-distributed';
import { article11 } from './articles/11-advanced-caching-redis';
import { article12 } from './articles/12-modern-frontend-architecture';
import { article13 } from './articles/13-git-github-cicd';
import { article14 } from './articles/14-docker-containerization';
import { article15 } from './articles/15-web-performance-cwv';
import { article16 } from './articles/16-software-testing-guide';
import { article17 } from './articles/17-graphql-vs-rest';
import { article18 } from './articles/18-database-architecture-sql-nosql';
import { article19 } from './articles/19-modern-css-tailwind';
import { article20 } from './articles/20-clean-code-solid-design-patterns';
import { article21 } from './articles/21-react-hooks-beginners-guide';
import { article22 } from './articles/22-javascript-debugging-errors-guide';
import { article23 } from './articles/23-git-github-practical-guide';
import { article24 } from './articles/24-build-rest-api-express-nodejs';
import { article25 } from './articles/25-web-deployment-free-guide';
import { article26 } from './articles/26-information-systems-guide';
import { article27 } from './articles/27-what-is-api-guide';
import { article28 } from './articles/28-claude-code-guide';
import { article29 } from './articles/29-difference-between-cs-is-se-guide';

// HTML5 Documentation Lessons (6 chapters)
import { articleHtmlDoc01, articleHtmlDoc02 } from './articles/html-doc-01-02';
import { articleHtmlDoc03, articleHtmlDoc04 } from './articles/html-doc-03-04';
import { articleHtmlDoc05, articleHtmlDoc06 } from './articles/html-doc-05-06';

// CSS3 Documentation Lessons (8 chapters)
import { articleCssDoc01, articleCssDoc02 } from './articles/css-doc-01-02';
import { articleCssDoc03, articleCssDoc04 } from './articles/css-doc-03-04';
import { articleCssDoc05, articleCssDoc06 } from './articles/css-doc-05-06';
import { articleCssDoc07, articleCssDoc08 } from './articles/css-doc-07-08';

// React.js Documentation Lessons (10 chapters)
import { articleReactDoc01, articleReactDoc02 } from './articles/react-doc-01-02';
import { articleReactDoc03, articleReactDoc04 } from './articles/react-doc-03-04';
import { articleReactDoc05, articleReactDoc06 } from './articles/react-doc-05-06';
import { articleReactDoc07, articleReactDoc08 } from './articles/react-doc-07-08';
import { articleReactDoc09, articleReactDoc10 } from './articles/react-doc-09-10';

// Bootstrap 5 Documentation Lessons (6 chapters)
import { articleBootstrapDoc01, articleBootstrapDoc02 } from './articles/bootstrap-doc-01-02';
import { articleBootstrapDoc03, articleBootstrapDoc04 } from './articles/bootstrap-doc-03-04';
import { articleBootstrapDoc05, articleBootstrapDoc06 } from './articles/bootstrap-doc-05-06';

// Tailwind CSS v4 Documentation Lessons (6 chapters)
import { articleTailwindDoc01, articleTailwindDoc02 } from './articles/tailwind-doc-01-02';
import { articleTailwindDoc03, articleTailwindDoc04 } from './articles/tailwind-doc-03-04';
import { articleTailwindDoc05, articleTailwindDoc06 } from './articles/tailwind-doc-05-06';

// Material UI (MUI v6) Documentation Lessons (6 chapters)
import { articleMuiDoc01, articleMuiDoc02 } from './articles/mui-doc-01-02';
import { articleMuiDoc03, articleMuiDoc04 } from './articles/mui-doc-03-04';
import { articleMuiDoc05, articleMuiDoc06 } from './articles/mui-doc-05-06';

// NPM & Package Management Documentation Lessons (6 chapters)
import { articleNpmDoc01, articleNpmDoc02 } from './articles/npm-doc-01-02';
import { articleNpmDoc03, articleNpmDoc04 } from './articles/npm-doc-03-04';
import { articleNpmDoc05, articleNpmDoc06 } from './articles/npm-doc-05-06';

// Yarn Modern (Berry) Documentation Lessons (6 chapters)
import { articleYarnDoc01, articleYarnDoc02 } from './articles/yarn-doc-01-02';
import { articleYarnDoc03, articleYarnDoc04 } from './articles/yarn-doc-03-04';
import { articleYarnDoc05, articleYarnDoc06 } from './articles/yarn-doc-05-06';

// Git & GitHub Advanced Documentation Lessons (6 chapters)
import { articleGitDoc01, articleGitDoc02 } from './articles/git-doc-01-02';
import { articleGitDoc03, articleGitDoc04 } from './articles/git-doc-03-04';
import { articleGitDoc05, articleGitDoc06 } from './articles/git-doc-05-06';

// GitHub Platform, CI/CD Actions & Security Documentation Lessons (6 chapters)
import { articleGitHubDoc01, articleGitHubDoc02 } from './articles/github-doc-01-02';
import { articleGitHubDoc03, articleGitHubDoc04 } from './articles/github-doc-03-04';
import { articleGitHubDoc05, articleGitHubDoc06 } from './articles/github-doc-05-06';

export * from './types';

const baseArticles: StaticArticle[] = [
  ...aiAgentsArticles,
  ...growthGuides,
  article00,
  ...preProgrammingArticles,
  ...frontendPracticeArticles,
  ...project2050Articles,
  articleHTML01,
  articleCSS01,
  articleJS01,
  articleHTMLTags01,
  articleHTMLAdvanced01,
  article01,
  article02,
  article03,
  article04,
  article05,
  article06,
  article07,
  article08,
  article09,
  article10,
  article11,
  article12,
  article13,
  article14,
  article15,
  article16,
  article17,
  article18,
  article19,
  article20,
  article21,
  article22,
  article23,
  article24,
  article25,
  article26,
  article27,
  article28,
  article29,
  // HTML5 Docs
  articleHtmlDoc01,
  articleHtmlDoc02,
  articleHtmlDoc03,
  articleHtmlDoc04,
  articleHtmlDoc05,
  articleHtmlDoc06,
  // CSS3 Docs
  articleCssDoc01,
  articleCssDoc02,
  articleCssDoc03,
  articleCssDoc04,
  articleCssDoc05,
  articleCssDoc06,
  articleCssDoc07,
  articleCssDoc08,
  // React.js Docs
  articleReactDoc01,
  articleReactDoc02,
  articleReactDoc03,
  articleReactDoc04,
  articleReactDoc05,
  articleReactDoc06,
  articleReactDoc07,
  articleReactDoc08,
  articleReactDoc09,
  articleReactDoc10,
  // Bootstrap 5 Docs
  articleBootstrapDoc01,
  articleBootstrapDoc02,
  articleBootstrapDoc03,
  articleBootstrapDoc04,
  articleBootstrapDoc05,
  articleBootstrapDoc06,
  // Tailwind CSS v4 Docs
  articleTailwindDoc01,
  articleTailwindDoc02,
  articleTailwindDoc03,
  articleTailwindDoc04,
  articleTailwindDoc05,
  articleTailwindDoc06,
  // Material UI (MUI v6) Docs
  articleMuiDoc01,
  articleMuiDoc02,
  articleMuiDoc03,
  articleMuiDoc04,
  articleMuiDoc05,
  articleMuiDoc06,
  // NPM & Package Management Docs
  articleNpmDoc01,
  articleNpmDoc02,
  articleNpmDoc03,
  articleNpmDoc04,
  articleNpmDoc05,
  articleNpmDoc06,
  // Yarn Modern (Berry) Docs
  articleYarnDoc01,
  articleYarnDoc02,
  articleYarnDoc03,
  articleYarnDoc04,
  articleYarnDoc05,
  articleYarnDoc06,
  // Git & GitHub Advanced Docs
  articleGitDoc01,
  articleGitDoc02,
  articleGitDoc03,
  articleGitDoc04,
  articleGitDoc05,
  articleGitDoc06,
  // GitHub Platform, CI/CD Actions & Security Docs
  articleGitHubDoc01,
  articleGitHubDoc02,
  articleGitHubDoc03,
  articleGitHubDoc04,
  articleGitHubDoc05,
  articleGitHubDoc06,
];

const optimizedCoverImagePaths: Record<string, string> = {
  '/images/articles/01-modern-javascript.jpg': '/images/articles/01-modern-javascript.webp',
  '/images/articles/02-comprehensive-typescript.jpg': '/images/articles/02-comprehensive-typescript.webp',
  '/images/articles/03-react-19-architecture.jpg': '/images/articles/03-react-19-architecture.webp',
  '/images/articles/advanced-html-tags-guide.jpg': '/images/articles/advanced-html-tags-guide.webp',
  '/images/articles/css-tutorial-for-beginners.jpg': '/images/articles/css-tutorial-for-beginners.webp',
  '/images/articles/html-basic-tags-guide.jpg': '/images/articles/html-basic-tags-guide.webp',
  '/images/articles/html-tutorial-for-beginners.jpg': '/images/articles/html-tutorial-for-beginners.webp',
  '/images/articles/javascript-tutorial-for-beginners.jpg': '/images/articles/javascript-tutorial-for-beginners.webp',
  '/articles/cs-is-se-cover.png': '/articles/cs-is-se-cover.webp',
};

function optimizeLocalArticleImage(imagePath?: string): string | undefined {
  if (!imagePath) return imagePath;

  const match = Object.entries(optimizedCoverImagePaths).find(([sourcePath]) =>
    imagePath.endsWith(sourcePath),
  );

  return match ? `${imagePath.slice(0, -match[0].length)}${match[1]}` : imagePath;
}

export const STATIC_ARTICLES: StaticArticle[] = baseArticles.map(article => {
  const updated = applyArticleUpdates(article);
  const coverImage = optimizeLocalArticleImage(updated.coverImage) ?? updated.coverImage;
  const ogImage = optimizeLocalArticleImage(updated.seo.ogImage);

  return {
    ...updated,
    coverImage,
    seo: ogImage ? { ...updated.seo, ogImage } : updated.seo,
  };
});

export function getAllStaticArticles(): StaticArticle[] {
  return [...STATIC_ARTICLES].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getStaticArticleBySlug(slug: string): StaticArticle | undefined {
  const decoded = decodeURIComponent(slug).trim().toLowerCase();
  return STATIC_ARTICLES.find(
    a => a.slug.toLowerCase() === decoded || encodeURIComponent(a.slug).toLowerCase() === decoded
  );
}

export function getStaticArticleSlugs(): string[] {
  return STATIC_ARTICLES.map(a => a.slug);
}

export function getRelatedStaticArticles(article: StaticArticle, limit = 3): StaticArticle[] {
  // First, find explicitly defined related slugs
  const explicit = STATIC_ARTICLES.filter(
    a => a.slug !== article.slug && article.relatedSlugs?.includes(a.slug)
  );

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  // Next, fallback to same category
  const sameCategory = STATIC_ARTICLES.filter(
    a =>
      a.slug !== article.slug &&
      !explicit.some(e => e.slug === a.slug) &&
      a.category === article.category
  );

  // Next, fallback to any other articles
  const others = STATIC_ARTICLES.filter(
    a =>
      a.slug !== article.slug &&
      !explicit.some(e => e.slug === a.slug) &&
      !sameCategory.some(s => s.slug === a.slug)
  );

  return [...explicit, ...sameCategory, ...others].slice(0, limit);
}

export function getStaticArticleCategories(): string[] {
  const categories = new Set<string>();
  STATIC_ARTICLES.forEach(a => categories.add(a.category));
  return Array.from(categories);
}
