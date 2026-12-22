import { MetadataRoute } from 'next';
import { ContentStatus, Article } from '@/types/api';
import { getSiteUrl } from './site-url';
import { getSoftwareCollectionProducts } from '@/features/store/software-collection/software-collection.data';
import { STATIC_ARTICLES } from '@/data/static-articles';
import { academyLevels } from '@/data/academy';

export type SitemapEntry = MetadataRoute.Sitemap[number];

async function fetchSitemapJson<T>(url: string): Promise<T> {
  let lastError: Error | undefined;

  const maxAttempts = 5;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        cache: 'force-cache',
        headers: { Accept: 'application/json' },
      });

      if (response.ok) return (await response.json()) as T;
      lastError = new Error(`HTTP ${response.status}`);

      if (response.status !== 429 && response.status < 500) break;

      const retryAfter = Number(response.headers.get('retry-after'));
      const retryAfterMs = Number.isFinite(retryAfter) ? Math.max(0, retryAfter * 1000) : 0;
      const backoffMs = 500 * 2 ** attempt;
      if (attempt < maxAttempts - 1) {
        await new Promise(resolve => setTimeout(resolve, Math.min(Math.max(backoffMs, retryAfterMs), 30_000)));
      }
      continue;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < maxAttempts - 1) {
        await new Promise(resolve => setTimeout(resolve, 500 * 2 ** attempt));
      }
    }
  }

  throw lastError || new Error('Unable to fetch sitemap data');
}

/**
 * Validates whether a generated URL is well-formed, absolute, and suitable for search engines.
 */
export function isValidSitemapUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  if (url.includes('undefined') || url.includes('null')) return false;

  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * 1. Static Public Pages
 * Includes all essential educational, trust, and legal pages.
 */
export function getStaticSitemapEntries(siteUrl: string): SitemapEntry[] {
  const staticDefinitions: Array<{
    path: string;
    changeFrequency: SitemapEntry['changeFrequency'];
    priority: number;
  }> = [
    { path: '/', changeFrequency: 'daily', priority: 1.0 },
    { path: '/academy', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/frontend', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/frontend/projects', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/practice', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/roadmap', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/programming/roadmap/pre-programming', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/frontend/html', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/frontend/css', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/frontend/javascript', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/frontend/javascript/calculator', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/javascript/guessing-game', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/javascript/todo-list', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/javascript/quiz', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/javascript/weather', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/javascript/expense-tracker', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/javascript/shopping-cart', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/javascript/github-finder', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/javascript/dashboard', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/javascript/final-project', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/frontend/react', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/articles', changeFrequency: 'daily', priority: 0.9 },
    { path: '/videos', changeFrequency: 'daily', priority: 0.9 },
    { path: '/FiveStore', changeFrequency: 'daily', priority: 0.9 },
    { path: '/FiveStore/products', changeFrequency: 'daily', priority: 0.9 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/privacy-policy', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/cookie-policy', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/terms', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/disclaimer', changeFrequency: 'monthly', priority: 0.6 },
  ];

  const publishedAcademyLevels = academyLevels
    .filter(level => level.articles.some(article => article.status === 'published'))
    .map(level => ({
      path: `/academy/levels/${level.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    }));

  return [...staticDefinitions, ...publishedAcademyLevels].map(def => ({
    url: `${siteUrl}${def.path}`,
    changeFrequency: def.changeFrequency,
    priority: def.priority,
  }));
}

/**
 * 2. Static Educational Articles
 * Maps all static SSG articles.
 */
export function getStaticArticleSitemapEntries(siteUrl: string): SitemapEntry[] {
  return STATIC_ARTICLES.map(article => ({
    url: `${siteUrl}/articles/${encodeURIComponent(article.slug)}`,
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: 'weekly' as const,
    priority: article.isFeatured ? 0.9 : 0.8,
  }));
}

/**
 * 3. Dynamic Database Articles
 * Fetches published articles from the database via API.
 */
export async function getDynamicArticleSitemapEntries(siteUrl: string): Promise<SitemapEntry[]> {
  try {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL ||
      (process.env.NODE_ENV === 'production' || process.env.VERCEL
        ? 'https://api.khamsaprogramming.com/api/v1'
        : 'http://localhost:5000/api/v1');

    // Use the same broad page size as article prerendering to avoid a burst of
    // many parallel API requests during Cloudflare's static build.
    const pageSize = 50;
    const fetchPage = async (page: number) => {
      return fetchSitemapJson<{
        data?: { items?: Article[]; pagination?: { totalPages?: number } };
      }>(`${apiUrl}/public/articles?page=${page}&limit=${pageSize}&sort=latest`);
    };

    const firstPage = await fetchPage(1);
    const totalPages = Math.max(1, firstPage.data?.pagination?.totalPages || 1);
    const articles = [...(firstPage.data?.items || [])];

    for (let page = 2; page <= totalPages; page += 1) {
      const result = await fetchPage(page);
      articles.push(...(result.data?.items || []));
    }

    return articles
      .filter(article => {
        return (
          article.status === ContentStatus.PUBLISHED &&
          typeof article.slug === 'string' &&
          article.slug.trim().length > 0
        );
      })
      .map(article => {
        const rawDate = article.updatedAt || article.publishedAt || article.createdAt;
        const validDate = rawDate ? new Date(rawDate) : new Date();

        return {
          url: `${siteUrl}/articles/${encodeURIComponent(article.slug.trim())}`,
          lastModified: validDate,
          changeFrequency: 'weekly' as const,
          priority: 0.8,
        };
      });
  } catch (error) {
    console.warn('[sitemap] Failed to fetch dynamic articles:', error instanceof Error ? error.message : error);
    return [];
  }
}

/**
 * 4. Dynamic FiveCode Store Categories & Published Products
 */
export async function getDynamicStoreSitemapEntries(siteUrl: string): Promise<SitemapEntry[]> {
  try {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL ||
      (process.env.NODE_ENV === 'production' || process.env.VERCEL
        ? 'https://api.khamsaprogramming.com/api/v1'
        : 'http://localhost:5000/api/v1');

    const [catJson, firstProductPage] = await Promise.all([
      fetchSitemapJson<{ data?: Array<{ slug?: string; updatedAt?: string; isActive?: boolean }> }>(
        `${apiUrl}/public/store/categories`,
      ),
      fetchSitemapJson<{
        data?: {
          items?: Array<{ slug?: string; updatedAt?: string; publishedAt?: string }>;
          pagination?: { totalPages?: number };
        };
      }>(`${apiUrl}/public/store/products?page=1&limit=50`),
    ]);

    const entries: SitemapEntry[] = [];
    const allProducts = [...(firstProductPage.data?.items || [])];
    const totalProductPages = Math.max(1, firstProductPage.data?.pagination?.totalPages || 1);

    for (let page = 2; page <= totalProductPages; page += 1) {
      const result = await fetchSitemapJson<{
        data?: { items?: Array<{ slug?: string; updatedAt?: string; publishedAt?: string }> };
      }>(`${apiUrl}/public/store/products?page=${page}&limit=50`);
      allProducts.push(...(result.data?.items || []));
    }

    for (const cat of catJson.data ?? []) {
      if (cat.isActive === true && typeof cat.slug === 'string' && cat.slug.trim()) {
        entries.push({
          url: `${siteUrl}/FiveStore/category/${encodeURIComponent(cat.slug.trim())}`,
          lastModified: cat.updatedAt ? new Date(cat.updatedAt) : new Date(),
          changeFrequency: 'weekly',
          priority: 0.8,
        });
      }
    }

    for (const prod of allProducts) {
      if (typeof prod.slug === 'string' && prod.slug.trim()) {
        const rawDate = prod.updatedAt || prod.publishedAt;
        entries.push({
          url: `${siteUrl}/FiveStore/products/${encodeURIComponent(prod.slug.trim())}`,
          lastModified: rawDate ? new Date(rawDate) : new Date(),
          changeFrequency: 'weekly',
          priority: 0.9,
        });
      }
    }

    // FiveCode Store Policies page
    entries.push({
      url: `${siteUrl}/FiveStore/policies`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    });

    // FiveCode Software Collection canonical pages (deduplicated if also in DB)
    for (const software of getSoftwareCollectionProducts()) {
      entries.push({
        url: `${siteUrl}/FiveStore/products/${encodeURIComponent(software.slug)}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
      });
    }

    return entries;
  } catch (error) {
    console.warn('[sitemap] Failed to fetch dynamic store entries:', error instanceof Error ? error.message : error);
    return getSoftwareCollectionProducts().map(software => ({
      url: `${siteUrl}/FiveStore/products/${encodeURIComponent(software.slug)}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }));
  }
}

/**
 * Master Sitemap Builder
 * Combines all static, educational, and dynamic resources.
 */
export async function buildDynamicSitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();

  const [staticPages, staticArticles, dynamicArticles, dynamicStore] = await Promise.all([
    Promise.resolve(getStaticSitemapEntries(siteUrl)),
    Promise.resolve(getStaticArticleSitemapEntries(siteUrl)),
    getDynamicArticleSitemapEntries(siteUrl).catch(() => [] as SitemapEntry[]),
    getDynamicStoreSitemapEntries(siteUrl).catch(() => [] as SitemapEntry[]),
  ]);

  const allEntries: SitemapEntry[] = [
    ...staticPages,
    ...staticArticles,
    ...dynamicArticles,
    ...dynamicStore,
  ];

  // URL Validation and Deduplication
  const uniqueMap = new Map<string, SitemapEntry>();

  for (const entry of allEntries) {
    if (isValidSitemapUrl(entry.url) && !uniqueMap.has(entry.url)) {
      uniqueMap.set(entry.url, entry);
    }
  }

  return Array.from(uniqueMap.values());
}
