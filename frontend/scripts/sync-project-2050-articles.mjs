import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '../..');
const articlesRoot = resolve(repositoryRoot, 'docs/project-2050/articles');
const manifestPath = resolve(repositoryRoot, 'docs/project-2050/curriculum.json');
const outputDir = resolve(scriptDirectory, '../src/data/static-articles/articles');
const coversDir = resolve(scriptDirectory, '../public/images/articles');
const logoBase64 = readFileSync(resolve(scriptDirectory, '../public/icon.png')).toString('base64');

mkdirSync(coversDir, { recursive: true });

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

const LEVEL_META = {
  0: { nameAr: 'افهم العالم الرقمي', eyebrow: 'المستوى 00 | افهم العالم الرقمي', accent: '#FFC107', secondary: '#38BDF8', tag: 'أساسيات التقنية', codeLabel: 'DIGITAL WORLD', cardSub: 'التكنولوجيا • الكمبيوتر • البيانات' },
  1: { nameAr: 'أساسيات علوم الكمبيوتر', eyebrow: 'المستوى 01 | أساسيات علوم الكمبيوتر', accent: '#38BDF8', secondary: '#FFC107', tag: 'علوم الكمبيوتر', codeLabel: 'CS FOUNDATIONS', cardSub: 'البرمجة • الباينري • الخوارزميات' },
  2: { nameAr: 'تعلم التفكير كمبرمج', eyebrow: 'المستوى 02 | تعلم التفكير كمبرمج', accent: '#A78BFA', secondary: '#38BDF8', tag: 'التفكير الحاسوبي', codeLabel: 'PROBLEM SOLVING', cardSub: 'التفكيك • المنطق • شبه الكود' },
  3: { nameAr: 'افهم الإنترنت والعالم المتصل', eyebrow: 'المستوى 03 | افهم الإنترنت والعالم المتصل', accent: '#34D399', secondary: '#38BDF8', tag: 'الإنترنت والشبكات', codeLabel: 'HOW WEB WORKS', cardSub: 'الشبكات • DNS • HTTP • API' },
  4: { nameAr: 'جهّز نفسك كـ Developer', eyebrow: 'المستوى 04 | جهّز نفسك كـ Developer', accent: '#FB923C', secondary: '#FFC107', tag: 'أدوات المطور', codeLabel: 'DEV TOOLKIT', cardSub: 'IDE • Terminal • Git • Debugging' },
  5: { nameAr: 'الذكاء الاصطناعي ومستقبل البرمجة', eyebrow: 'المستوى 05 | الذكاء الاصطناعي ومستقبل البرمجة', accent: '#F472B6', secondary: '#A78BFA', tag: 'الذكاء الاصطناعي', codeLabel: 'AI & LLMs', cardSub: 'الذكاء الاصطناعي • Prompting • المستقبل' },
  6: { nameAr: 'عقلية المطور والتعلم الذاتي', eyebrow: 'المستوى 06 | عقلية المطور والتعلم الذاتي', accent: '#2DD4BF', secondary: '#FFC107', tag: 'التعلم الذاتي', codeLabel: 'DEV MINDSET', cardSub: 'التعلم الذاتي • البحث • الروتين' },
  7: { nameAr: 'اختار مستقبلك التقني', eyebrow: 'المستوى 07 | اختار مستقبلك التقني', accent: '#FBBF24', secondary: '#34D399', tag: 'مسارات البرمجة', codeLabel: 'TECH CAREERS', cardSub: 'التخصصات • اللغات • خريطة الطريق' },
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

function wrapArabicText(text, maxCharsPerLine = 26, maxLines = 3) {
  const words = text.split(/\s+/u);
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxCharsPerLine && current) {
      lines.push(current.trim());
      current = word;
      if (lines.length === maxLines - 1) continue;
    } else {
      current = (current + ' ' + word).trim();
    }
  }
  if (current) lines.push(current.trim());
  if (lines.length > maxLines) {
    const trimmed = lines.slice(0, maxLines);
    trimmed[maxLines - 1] = trimmed[maxLines - 1].replace(/\s+\S*$/u, '') + '…';
    return trimmed;
  }
  return lines;
}

function generateCoverSvg({ slug, title, metaDescription, levelNumber, articleNumber }) {
  const meta = LEVEL_META[levelNumber] || LEVEL_META[0];
  const titleLines = wrapArabicText(title, 26, 3);
  const subtitleLines = wrapArabicText(metaDescription || meta.nameAr, 46, 2);
  const titleStartY = titleLines.length === 1 ? 285 : titleLines.length === 2 ? 260 : 240;
  const titleLineHeight = 62;

  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="1110" y="${titleStartY + idx * titleLineHeight}" fill="#FFFFFF" font-size="44" font-weight="800">${escapeXml(line)}</text>`,
    )
    .join('\n    ');

  const subtitleStartY = titleStartY + titleLines.length * titleLineHeight + 24;
  const subtitleSvg = subtitleLines
    .map(
      (line, idx) =>
        `<text x="1110" y="${subtitleStartY + idx * 34}" fill="#BDC7D8" font-size="22" font-weight="500">${escapeXml(line)}</text>`,
    )
    .join('\n    ');

  const levelPad = String(levelNumber).padStart(2, '0');
  const lessonPad = String(articleNumber).padStart(2, '0');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(title)}</title>
  <desc id="desc">${escapeXml(metaDescription || meta.eyebrow)}</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#090D18"/>
      <stop offset="100%" stop-color="#111D35"/>
    </linearGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#18243A"/>
      <stop offset="100%" stop-color="#101827"/>
    </linearGradient>
    <linearGradient id="accentGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${meta.accent}"/>
      <stop offset="100%" stop-color="${meta.secondary}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" rx="32" fill="url(#bg)"/>
  <circle cx="1080" cy="88" r="260" fill="${meta.accent}" opacity="0.06"/>
  <circle cx="110" cy="620" r="240" fill="${meta.secondary}" opacity="0.06"/>
  <path d="M40 125H1160" stroke="#FFFFFF" stroke-opacity="0.08"/>

  <!-- Brand Header -->
  <g transform="translate(1058 46)">
    <rect width="54" height="54" rx="14" fill="#0B1220" stroke="#FFC107" stroke-opacity="0.45" stroke-width="1.5"/>
    <image href="data:image/png;base64,${logoBase64}" x="3" y="3" width="48" height="48" preserveAspectRatio="xMidYMid meet"/>
    <text x="-16" y="34" fill="#FFFFFF" font-family="Cairo, Arial, sans-serif" font-size="19" font-weight="700" text-anchor="end">خمسة برمجة بالبلدي</text>
  </g>
  <rect x="70" y="56" width="175" height="36" rx="18" fill="${meta.accent}" fill-opacity="0.14" stroke="${meta.accent}" stroke-opacity="0.45"/>
  <text x="157" y="80" fill="${meta.accent}" font-family="monospace" font-size="16" font-weight="700" text-anchor="middle">LESSON #${lessonPad}</text>

  <!-- Right RTL Content Block -->
  <g font-family="Cairo, Arial, sans-serif" text-anchor="start" direction="rtl">
    <text x="1110" y="185" fill="${meta.accent}" font-size="21" font-weight="700">${escapeXml(meta.eyebrow)}</text>
    ${titleSvg}
    ${subtitleSvg}
  </g>

  <!-- Left Visual Panel -->
  <rect x="70" y="166" width="380" height="374" rx="28" fill="url(#panel)" stroke="#FFFFFF" stroke-opacity="0.1"/>
  <rect x="108" y="210" width="304" height="206" rx="18" fill="#0B1220" stroke="url(#accentGrad)" stroke-width="3"/>
  <circle cx="132" cy="234" r="5" fill="#EF4444" opacity="0.8"/>
  <circle cx="150" cy="234" r="5" fill="#F59E0B" opacity="0.8"/>
  <circle cx="168" cy="234" r="5" fill="#10B981" opacity="0.8"/>
  <text x="260" y="286" fill="${meta.accent}" font-family="monospace" font-size="18" font-weight="700" text-anchor="middle">${escapeXml(meta.codeLabel)}</text>
  <text x="260" y="344" fill="#FFFFFF" font-family="monospace" font-size="48" font-weight="800" text-anchor="middle">${lessonPad} / 84</text>
  <rect x="148" y="370" width="224" height="8" rx="4" fill="#1E293B"/>
  <rect x="148" y="370" width="${Math.max(18, Math.round((articleNumber / 84) * 224))}" height="8" rx="4" fill="url(#accentGrad)"/>
  <text x="260" y="458" fill="#CBD5E1" font-family="Cairo, Arial, sans-serif" font-size="18" font-weight="700" text-anchor="middle">${escapeXml(meta.nameAr)}</text>
  <rect x="100" y="484" width="320" height="2" rx="1" fill="${meta.accent}" opacity="0.5"/>
  <text x="260" y="514" fill="#9CABC0" font-family="Cairo, Arial, sans-serif" font-size="15" text-anchor="middle">${escapeXml(meta.cardSub)}</text>

  <!-- Footer -->
  <rect x="70" y="590" width="1060" height="1" fill="#FFFFFF" opacity="0.12"/>
  <text x="1110" y="628" fill="#8FA0B9" font-family="Cairo, Arial, sans-serif" font-size="16" text-anchor="end">افهمها بالبلدي.. اكتبها بالكود.</text>
  <text x="82" y="628" fill="${meta.accent}" font-family="monospace" font-size="15">KHAMSA  /  ACADEMY  •  LEVEL ${levelPad}</text>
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
      metaDescription,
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
