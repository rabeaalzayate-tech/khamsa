import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '../..');
const sourceDirectory = resolve(repositoryRoot, 'docs/project-2050/articles/level-00');
const manifestPath = resolve(repositoryRoot, 'docs/project-2050/curriculum.json');
const outputPath = resolve(scriptDirectory, '../src/data/static-articles/articles/project-2050-level-00.ts');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const sources = readdirSync(sourceDirectory)
  .filter(name => /^\d{2}-.*\.md$/u.test(name))
  .sort((a, b) => a.localeCompare(b, 'en'));
const articles = manifest.articles.filter(article => article.levelNumber === 0);

if (sources.length !== 8 || articles.length !== 8) {
  throw new Error(`Expected eight Level 00 articles; found ${sources.length} source files and ${articles.length} manifest entries.`);
}

function getFrontmatterValue(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*(.*)$`, 'mu'));
  if (!match) throw new Error(`Missing frontmatter field: ${key}`);
  return match[1].trim();
}

function scalar(value) {
  return value.replace(/^"|"$/gu, '').replace(/^'|'$/gu, '');
}

function listValue(frontmatter, key) {
  const value = getFrontmatterValue(frontmatter, key).replace(/^\[|\]$/gu, '');
  return value.split(/,\s*/u).map(scalar).filter(Boolean);
}

function countWords(value) {
  return (value.match(/\p{L}[\p{L}\p{M}\p{N}_-]*/gu) || []).length;
}

const slugByFilename = new Map(sources.map((filename, index) => [filename, articles[index].slug]));

const records = sources.map((filename, index) => {
  const raw = readFileSync(resolve(sourceDirectory, filename), 'utf8').replace(/^\uFEFF/u, '');
  const parts = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/u);
  if (!parts) throw new Error(`Invalid frontmatter in ${filename}`);

  const [, frontmatter, sourceBody] = parts;
  const manifestArticle = articles[index];
  const status = scalar(getFrontmatterValue(frontmatter, 'status'));
  const slug = scalar(getFrontmatterValue(frontmatter, 'slug'));
  if (status !== 'published' || slug !== manifestArticle.slug) {
    throw new Error(`Manifest/status mismatch for ${filename}`);
  }

  const title = scalar(getFrontmatterValue(frontmatter, 'title'));
  const primaryKeyword = scalar(getFrontmatterValue(frontmatter, 'primaryKeywordCandidate'));
  const secondaryKeywords = listValue(frontmatter, 'secondaryKeywordCandidates');
  const metaTitle = scalar(getFrontmatterValue(frontmatter, 'metaTitle'));
  const metaDescription = scalar(getFrontmatterValue(frontmatter, 'metaDescription'));
  const faqMatch = sourceBody.match(/### أسئلة شائعة\s*\n([\s\S]*?)(?=### مراجع للمتابعة|$)/u);
  const toPublicLinks = value => value
    .replace(/\]\((\.\.\/\.\.\/CURRICULUM\.md)\)/gu, '](/academy/levels/computer-science-foundation)')
    .replace(/\]\(([^)]+\.md)\)/gu, (match, target) => {
      const publicSlug = slugByFilename.get(target);
      return publicSlug ? `](/articles/${publicSlug})` : match;
    });
  const faq = [...(faqMatch?.[1] || '').matchAll(/^\*\*(.+?)\*\*\s*([\s\S]*?)(?=\n\s*\n\*\*|$)/gmu)]
    .map(([, question, answer]) => ({ question: question.trim(), answer: toPublicLinks(answer.trim()) }))
    .filter(item => item.question && item.answer);

  if (faq.length < 2) throw new Error(`Expected FAQ entries in ${filename}`);

  let content = toPublicLinks(sourceBody
    .trimStart()
    .replace(/^#\s+.*\r?\n+/u, '')
    .replace(/### أسئلة شائعة\s*\n[\s\S]*?(?=### مراجع للمتابعة|$)/u, '')
  );

  if (/\]\([^)]*\.md\)/u.test(content) || faq.some(item => /\]\([^)]*\.md\)/u.test(item.answer))) {
    throw new Error(`A local Markdown link remains in ${filename}`);
  }
  if (!content.includes('### مراجع للمتابعة')) throw new Error(`Missing references section in ${filename}`);

  const visibleWords = countWords(content) + faq.reduce((total, item) => total + countWords(item.question) + countWords(item.answer), 0);
  if (visibleWords < 1200) throw new Error(`${filename} is below the requested 1,200-word editorial target (${visibleWords}).`);
  const pageWordCount = content.trim().split(/\s+/u).filter(Boolean).length;
  if (pageWordCount < 1200) {
    throw new Error(`${filename} is below 1,200 words using the site's article counter (${pageWordCount}).`);
  }

  const keywords = [primaryKeyword, ...secondaryKeywords];
  const publishedAt = new Date(Date.UTC(2026, 11, 2, 21, 6 + index)).toISOString();

  return {
    id: `static-project-2050-${String(index + 1).padStart(2, '0')}`,
    slug,
    title,
    excerpt: metaDescription,
    description: metaDescription,
    category: 'تعلم البرمجة',
    tags: ['أساسيات التقنية', 'تعلم البرمجة للمبتدئين', 'مسار البرمجة من الصفر'],
    keywords,
    author: 'DEFAULT_AUTHOR',
    publishedAt,
    updatedAt: publishedAt,
    readTimeMinutes: Math.max(1, Number(getFrontmatterValue(frontmatter, 'readingTimeMinutes')) || Math.ceil(visibleWords / 200)),
    coverImage: '',
    coverAlt: `رسم تعليمي لموضوع: ${title}`,
    content: content.trim(),
    faq,
    relatedSlugs: [
      manifestArticle.previousArticle,
      manifestArticle.nextArticle,
    ].filter(Boolean),
    seo: {
      title: metaTitle,
      description: metaDescription,
      keywords,
    },
  };
});

const serialized = records.map(article => {
  const record = { ...article };
  delete record.author;
  return `  {\n${Object.entries(record).map(([key, value]) => `    ${key}: ${JSON.stringify(value, null, 2).replace(/\n/gu, '\n    ')},`).join('\n')}\n    author: DEFAULT_AUTHOR,\n  }`;
}).join(',\n');

writeFileSync(
  outputPath,
  `import { DEFAULT_AUTHOR, StaticArticle } from '../types';\n\nexport const project2050Level00Articles: StaticArticle[] = [\n${serialized}\n];\n`,
  'utf8',
);

\n