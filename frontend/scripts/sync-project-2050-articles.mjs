import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '../..');
const articlesRoot = resolve(repositoryRoot, 'docs/project-2050/articles');
const manifestPath = resolve(repositoryRoot, 'docs/project-2050/curriculum.json');
const outputDir = resolve(scriptDirectory, '../src/data/static-articles/articles');
const coversDir = resolve(scriptDirectory, '../public/images/articles');

mkdirSync(coversDir, { recursive: true });

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

const LEVEL_META = {
  0: { nameAr: 'المستوى 00 • افهم العالم الرقمي', accent: '#FFC107', tag: 'أساسيات التقنية' },
  1: { nameAr: 'المستوى 01 • أساسيات علوم الكمبيوتر', accent: '#38BDF8', tag: 'علوم الكمبيوتر' },
  2: { nameAr: 'المستوى 02 • تعلم التفكير كمبرمج', accent: '#A78BFA', tag: 'التفكير الحاسوبي' },
  3: { nameAr: 'المستوى 03 • افهم الإنترنت والعالم المتصل', accent: '#34D399', tag: 'الإنترنت والشبكات' },
  4: { nameAr: 'المستوى 04 • جهّز نفسك كـ Developer', accent: '#FB923C', tag: 'أدوات المطور' },
  5: { nameAr: 'المستوى 05 • الذكاء الاصطناعي ومستقبل البرمجة', accent: '#F472B6', tag: 'الذكاء الاصطناعي' },
  6: { nameAr: 'المستوى 06 • عقلية المطور والتعلم الذاتي', accent: '#2DD4BF', tag: 'التعلم الذاتي' },
  7: { nameAr: 'المستوى 07 • اختار مستقبلك التقني', accent: '#FBBF24', tag: 'مسارات البرمجة' },
};

function getFrontmatterValue(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*(.*)$`, 'mu'));
  if (!match) throw new Error(`Missing frontmatter field: ${key}`);
  return match[1].trim();
}

function scalar(value) {
  return value.replace(/^"|"$/gu, '').replace(/^'|'$/gu, '').trim();
}

function nullableScalar(value) {
  const cleaned = scalar(value);
  return !cleaned || cleaned === 'null' ? null : cleaned;
}

function listValue(frontmatter, key) {
  const value = getFrontmatterValue(frontmatter, key).replace(/^\[|\]$/gu, '');
  return value.split(/,\s*/u).map(scalar).filter(Boolean);
}

function countWords(value) {
  return (value.match(/\p{L}[\p{L}\p{M}\p{N}_-]*/gu) || []).length;
}

function escapeXml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapArabicTitle(title, maxCharsPerLine = 32) {
  const words = title.split(/\s+/u);
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxCharsPerLine && current) {
      lines.push(current.trim());
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines.slice(0, 3);
}

function generateCoverSvg({ slug, title, levelNumber, articleNumber }) {
  const meta = LEVEL_META[levelNumber] || LEVEL_META[0];
  const lines = wrapArabicTitle(title, 30);
  const startY = lines.length === 1 ? 315 : lines.length === 2 ? 285 : 255;
  const titleSvg = lines
    .map(
      (line, idx) =>
        `<text x="1100" y="${startY + idx * 62}" fill="#F8FAFC" font-family="Cairo, Segoe UI, Tahoma, sans-serif" font-size="44" font-weight="800" text-anchor="end" direction="rtl">${escapeXml(line)}</text>`,
    )
    .join('\n  ');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${escapeXml(title)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B0F19"/>
      <stop offset="55%" stop-color="#111827"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.18" cy="0.22" r="0.65">
      <stop offset="0%" stop-color="${meta.accent}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${meta.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="36" y="36" width="1128" height="558" rx="28" fill="none" stroke="${meta.accent}" stroke-opacity="0.28" stroke-width="2"/>
  <g opacity="0.12" stroke="${meta.accent}" stroke-width="1">
    <line x1="90" y1="140" x2="360" y2="140"/>
    <line x1="90" y1="210" x2="310" y2="210"/>
    <line x1="90" y1="280" x2="260" y2="280"/>
    <circle cx="150" cy="445" r="76" fill="none" stroke-width="2"/>
    <circle cx="150" cy="445" r="44" fill="none" stroke-width="2" stroke-dasharray="8 6"/>
  </g>
  <rect x="760" y="88" width="340" height="44" rx="22" fill="${meta.accent}" fill-opacity="0.14" stroke="${meta.accent}" stroke-opacity="0.45"/>
  <text x="930" y="117" fill="${meta.accent}" font-family="Cairo, Segoe UI, Tahoma, sans-serif" font-size="18" font-weight="700" text-anchor="middle" direction="rtl">${escapeXml(meta.nameAr)}</text>
  <text x="110" y="120" fill="${meta.accent}" font-family="monospace" font-size="22" font-weight="700">LESSON #${String(articleNumber).padStart(2, '0')}</text>
  ${titleSvg}
  <line x1="760" y1="495" x2="1100" y2="495" stroke="${meta.accent}" stroke-opacity="0.4" stroke-width="3"/>
  <text x="1100" y="542" fill="#CBD5E1" font-family="Cairo, Segoe UI, Tahoma, sans-serif" font-size="22" font-weight="700" text-anchor="end" direction="rtl">أكاديمية خمسة برمجة بالبلدي • مسار التأسيس الشامل</text>
  <text x="110" y="542" fill="#94A3B8" font-family="monospace" font-size="18">khamsaprogramming.com</text>
</svg>
`;
  const coverFilename = `project-2050-${slug}.svg`;
  writeFileSync(resolve(coversDir, coverFilename), svg, 'utf8');
  return `/images/articles/${coverFilename}`;
}

const levelDirs = readdirSync(articlesRoot)
  .filter(name => /^level-\d{2}$/u.test(name))
  .sort((a, b) => a.localeCompare(b, 'en'));

const exportedLevelVars = [];
let totalSynced = 0;
let manifestUpdated = false;

for (const levelDir of levelDirs) {
  const levelNumber = Number(levelDir.replace('level-', ''));
  const sourceDirectory = resolve(articlesRoot, levelDir);
  const sources = readdirSync(sourceDirectory)
    .filter(name => /^\d{2}-.*\.md$/u.test(name))
    .sort((a, b) => a.localeCompare(b, 'en'));

  if (sources.length === 0) continue;

  const articles = manifest.articles.filter(article => article.levelNumber === levelNumber);
  if (sources.length !== articles.length) {
    throw new Error(
      `Level ${levelNumber}: expected ${articles.length} articles from curriculum.json, found ${sources.length} Markdown files in ${levelDir}.`,
    );
  }

  const slugByFilename = new Map(sources.map((filename, index) => [filename, articles[index].slug]));
  const levelMeta = LEVEL_META[levelNumber] || LEVEL_META[0];

  const records = sources.map((filename, index) => {
    const raw = readFileSync(resolve(sourceDirectory, filename), 'utf8').replace(/^\uFEFF/u, '');
    const parts = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/u);
    if (!parts) throw new Error(`Invalid frontmatter in ${levelDir}/${filename}`);

    const [, frontmatter, sourceBody] = parts;
    const manifestArticle = articles[index];
    const status = scalar(getFrontmatterValue(frontmatter, 'status'));
    const slug = scalar(getFrontmatterValue(frontmatter, 'slug'));
    if (status !== 'published' || slug !== manifestArticle.slug) {
      throw new Error(`Manifest/status mismatch for ${levelDir}/${filename} (got status=${status}, slug=${slug}, expected=${manifestArticle.slug})`);
    }

    const title = scalar(getFrontmatterValue(frontmatter, 'title'));
    const searchIntent = scalar(getFrontmatterValue(frontmatter, 'searchIntent'));
    const primaryKeyword = scalar(getFrontmatterValue(frontmatter, 'primaryKeywordCandidate'));
    const secondaryKeywords = listValue(frontmatter, 'secondaryKeywordCandidates');
    const metaTitle = scalar(getFrontmatterValue(frontmatter, 'metaTitle'));
    const metaDescription = scalar(getFrontmatterValue(frontmatter, 'metaDescription'));
    const previousArticle = nullableScalar(getFrontmatterValue(frontmatter, 'previousArticle'));
    const nextArticle = nullableScalar(getFrontmatterValue(frontmatter, 'nextArticle'));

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

    if (faq.length < 2) throw new Error(`Expected at least 2 FAQ entries in ${levelDir}/${filename} (found ${faq.length})`);

    let content = toPublicLinks(sourceBody
      .trimStart()
      .replace(/^#\s+.*\r?\n+/u, '')
      .replace(/### أسئلة شائعة\s*\n[\s\S]*?(?=### مراجع للمتابعة|$)/u, '')
    );

    if (/\]\([^)]*\.md\)/u.test(content) || faq.some(item => /\]\([^)]*\.md\)/u.test(item.answer))) {
      throw new Error(`A local Markdown link remains in ${levelDir}/${filename}`);
    }
    if (!content.includes('### مراجع للمتابعة')) {
      throw new Error(`Missing references section in ${levelDir}/${filename}`);
    }

    const visibleWords = countWords(content) + faq.reduce((total, item) => total + countWords(item.question) + countWords(item.answer), 0);
    if (visibleWords < 1200) {
      throw new Error(`${levelDir}/${filename} is below the 1,200-word editorial target (${visibleWords}).`);
    }
    const pageWordCount = content.trim().split(/\s+/u).filter(Boolean).length;
    if (pageWordCount < 1200) {
      throw new Error(`${levelDir}/${filename} is below 1,200 words using the site's article counter (${pageWordCount}).`);
    }

    // Sync manifest metadata
    if (
      manifestArticle.status !== 'published' ||
      manifestArticle.searchIntent !== searchIntent ||
      manifestArticle.primaryKeywordCandidate !== primaryKeyword ||
      manifestArticle.previousArticle !== previousArticle ||
      manifestArticle.nextArticle !== nextArticle
    ) {
      manifestArticle.status = 'published';
      manifestArticle.searchIntent = searchIntent;
      manifestArticle.primaryKeywordCandidate = primaryKeyword;
      manifestArticle.keywordResearchStatus = 'initial-candidate';
      manifestArticle.previousArticle = previousArticle;
      manifestArticle.nextArticle = nextArticle;
      manifestUpdated = true;
    }

    const coverImage = generateCoverSvg({
      slug,
      title,
      levelNumber,
      articleNumber: manifestArticle.articleNumber,
    });

    const keywords = [primaryKeyword, ...secondaryKeywords];
    const publishedAt =
      levelNumber === 0
        ? new Date(Date.UTC(2026, 11, 2, 21, 6 + index)).toISOString()
        : new Date(Date.UTC(2026, 11, 5, 18 + Math.floor(manifestArticle.articleNumber / 60), manifestArticle.articleNumber % 60)).toISOString();

    return {
      id: `static-project-2050-${String(manifestArticle.articleNumber).padStart(2, '0')}`,
      slug,
      title,
      excerpt: metaDescription,
      description: metaDescription,
      category: 'تعلم البرمجة',
      tags: [levelMeta.tag, 'تعلم البرمجة للمبتدئين', 'مسار البرمجة من الصفر'],
      keywords,
      author: 'DEFAULT_AUTHOR',
      publishedAt,
      updatedAt: publishedAt,
      readTimeMinutes: Math.max(1, Number(getFrontmatterValue(frontmatter, 'readingTimeMinutes')) || Math.ceil(visibleWords / 200)),
      coverImage,
      coverAlt: `رسم تعليمي لموضوع: ${title}`,
      content: content.trim(),
      faq,
      relatedSlugs: [previousArticle, nextArticle].filter(Boolean),
      seo: {
        title: metaTitle,
        description: metaDescription,
        keywords,
      },
    };
  });

  const levelPad = String(levelNumber).padStart(2, '0');
  const exportName = `project2050Level${levelPad}Articles`;
  const outputFile = `project-2050-level-${levelPad}.ts`;
  const serialized = records
    .map(article => {
      const record = { ...article };
      delete record.author;
      return `  {\n${Object.entries(record)
        .map(([key, value]) => `    ${key}: ${JSON.stringify(value, null, 2).replace(/\n/gu, '\n    ')},`)
        .join('\n')}\n    author: DEFAULT_AUTHOR,\n  }`;
    })
    .join(',\n');

  writeFileSync(
    resolve(outputDir, outputFile),
    `import { DEFAULT_AUTHOR, StaticArticle } from '../types';\n\nexport const ${exportName}: StaticArticle[] = [\n${serialized}\n];\n`,
    'utf8',
  );

  exportedLevelVars.push({ exportName, modulePath: `./project-2050-level-${levelPad}` });
  totalSynced += records.length;
  console.log(`✅ Synced ${levelDir}: ${records.length} articles -> ${outputFile}`);
}

const aggregatorImports = exportedLevelVars
  .map(({ exportName, modulePath }) => `import { ${exportName} } from '${modulePath}';`)
  .join('\n');
const aggregatorSpread = exportedLevelVars.map(({ exportName }) => `  ...${exportName},`).join('\n');

writeFileSync(
  resolve(outputDir, 'project-2050-all.ts'),
  `import { StaticArticle } from '../types';\n${aggregatorImports}\n\nexport const project2050Articles: StaticArticle[] = [\n${aggregatorSpread}\n];\n`,
  'utf8',
);

if (manifestUpdated) {
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log('✅ Updated docs/project-2050/curriculum.json');
}

console.log(`🎉 Total Project 2050 articles synced: ${totalSynced}`);
