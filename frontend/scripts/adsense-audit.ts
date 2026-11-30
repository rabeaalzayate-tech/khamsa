import fs from 'fs';
import path from 'path';
import { STATIC_ARTICLES } from '../src/data/static-articles';

type AuditStatus = 'pass' | 'review' | 'info';

interface AuditResult {
  status: AuditStatus;
  message: string;
  details?: unknown;
}

function countWords(content: string) {
  const textOnly = content.replace(/<[^>]*>/g, ' ').replace(/[#*`_-]/g, ' ');
  return textOnly.trim().split(/\s+/).filter(Boolean).length;
}

async function runAdSenseAudit() {
  console.log('====================================================');
  console.log('🔍 فحص مؤشرات الموقع قبل التقديم إلى Google AdSense');
  console.log('   منصة «خمسة برمجة بالبلدي» (Khamsa Programming)');
  console.log('====================================================\n');

  const results: Record<string, AuditResult> = {};
  const totalArticles = STATIC_ARTICLES.length;
  const wordCounts = STATIC_ARTICLES.map((article) => countWords(article.content));
  const totalWords = wordCounts.reduce((sum, count) => sum + count, 0);
  const articlesWithoutSeo = STATIC_ARTICLES.filter(
    (article) => !article.seo?.title?.trim() || !article.seo?.description?.trim(),
  ).map((article) => article.title);
  const articlesWithoutFaq = STATIC_ARTICLES.filter((article) => !article.faq?.length).map(
    (article) => article.title,
  );
  const articlesWithoutCover = STATIC_ARTICLES.filter((article) => !article.coverImage).map(
    (article) => article.title,
  );
  const articlesWithoutRelated = STATIC_ARTICLES.filter((article) => !article.relatedSlugs?.length).map(
    (article) => article.title,
  );
  const averageWords = totalArticles ? Math.round(totalWords / totalArticles) : 0;
  const minWords = wordCounts.length ? Math.min(...wordCounts) : 0;
  const maxWords = wordCounts.length ? Math.max(...wordCounts) : 0;

  // Google does not publish a fixed article-count or word-count approval threshold.
  results.content_volume = {
    status: 'info',
    message: `${totalArticles} مقال ثابت؛ متوسط ${averageWords.toLocaleString()} كلمة (الأقل ${minWords}، الأعلى ${maxWords}). راجع القيمة والفائدة لكل صفحة يدويًا.`,
    details: { totalArticles, totalWords, averageWords, minWords, maxWords },
  };

  results.content_features = {
    status: 'info',
    message: `مؤشرات تحريرية فقط: FAQ في ${totalArticles - articlesWithoutFaq.length}/${totalArticles}، صور غلاف في ${totalArticles - articlesWithoutCover.length}/${totalArticles}، وروابط مقالات ذات صلة في ${totalArticles - articlesWithoutRelated.length}/${totalArticles}. هذه ليست شروط قبول منشورة من Google.`,
    details: {
      articlesWithoutFaq,
      articlesWithoutCover,
      articlesWithoutRelated,
    },
  };

  results.article_metadata = {
    status: articlesWithoutSeo.length ? 'review' : 'pass',
    message: `بيانات SEO الأساسية موجودة في ${totalArticles - articlesWithoutSeo.length}/${totalArticles} مقال${articlesWithoutSeo.length ? `؛ راجع ${articlesWithoutSeo.length} مقال` : ''}. وجود البيانات لا يقيّم جودتها أو تفردها.`,
    details: { missing: articlesWithoutSeo },
  };

  const appPublicDir = path.resolve(__dirname, '../src/app/(public)');
  const requiredPages = [
    { name: 'من نحن (/about)', file: 'about/page.tsx' },
    { name: 'تواصل معنا (/contact)', file: 'contact/page.tsx' },
    { name: 'سياسة الخصوصية (/privacy-policy)', file: 'privacy-policy/page.tsx' },
    { name: 'سياسة ملفات تعريف الارتباط (/cookie-policy)', file: 'cookie-policy/page.tsx' },
    { name: 'شروط الاستخدام (/terms)', file: 'terms/page.tsx' },
    { name: 'إخلاء المسؤولية (/disclaimer)', file: 'disclaimer/page.tsx' },
  ];
  const missingPages = requiredPages.filter((page) => !fs.existsSync(path.join(appPublicDir, page.file)));

  results.trust_pages = {
    status: missingPages.length ? 'review' : 'info',
    message: `وجود ملفات صفحات الثقة: ${requiredPages.length - missingPages.length}/${requiredPages.length}. يلزم مراجعة المحتوى الفعلي، وحداثته، وملاءمته للنشاط.`,
    details: { missing: missingPages.map((page) => page.name) },
  };

  const adsTxtPath = path.resolve(__dirname, '../src/app/ads.txt/route.ts');
  const sitemapPath = path.resolve(__dirname, '../src/app/sitemap.xml/route.ts');
  const robotsPath = path.resolve(__dirname, '../src/app/robots.ts');
  const technicalFiles = {
    hasAdsTxtRoute: fs.existsSync(adsTxtPath),
    hasSitemapRoute: fs.existsSync(sitemapPath),
    hasRobotsRoute: fs.existsSync(robotsPath),
  };
  const hasAllTechnicalFiles = Object.values(technicalFiles).every(Boolean);

  results.technical_files = {
    status: hasAllTechnicalFiles ? 'info' : 'review',
    message: `مسارات الملفات التقنية موجودة: ${Object.values(technicalFiles).filter(Boolean).length}/3. يلزم فحص استجابتها الفعلية بعد النشر، بما فيها صحة ads.txt ومعرّف الناشر.`,
    details: technicalFiles,
  };

  console.log('----------------------------------------------------');
  console.log('📋 النتائج (الفحص آلي ومحدود):');
  console.log('----------------------------------------------------');

  const icons: Record<AuditStatus, string> = { pass: '✅', review: '⚠️', info: 'ℹ️' };
  for (const [key, result] of Object.entries(results)) {
    console.log(`${icons[result.status]} [${key}]: ${result.message}`);
  }

  console.log('\n====================================================');
  console.log('هذا الفحص لا يصادق على جودة المحتوى ولا يضمن قبول الموقع في AdSense.');
  console.log('راجع الصفحات على الموقع المنشور والسياسات في حساب AdSense، ثم اطلب المراجعة من صفحة Sites.');
  console.log('====================================================\n');
}

runAdSenseAudit().catch(console.error);
