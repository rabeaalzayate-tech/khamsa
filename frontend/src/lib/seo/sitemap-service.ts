import { MetadataRoute } from 'next';
import { ContentStatus, Article } from '@/types/api';
import { getSiteUrl } from './site-url';
import { getSoftwareCollectionProducts } from '@/features/store/software-collection/software-collection.data';
import { STATIC_ARTICLES } from '@/data/static-articles';
import { academyLevels } from '@/data/academy';

export type SitemapEntry = MetadataRoute.Sitemap[number];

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

    // Keep each response below Next.js's 2 MB Data Cache entry limit.
    const pageSize = 5;
    const fetchPage = async (page: number) => {
      const res = await fetch(
        `${apiUrl}/public/articles?page=${page}&limit=${pageSize}&sort=latest`,
        { cache: 'force-cache', headers: { Accept: 'application/json' } },
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as {
        data?: { items?: Article[]; pagination?: { totalPages?: number } };
      };
    };

    const firstPage = await fetchPage(1);
    const totalPages = Math.max(1, firstPage.data?.pagination?.totalPages || 1);
    const remainingPages = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, index) => fetchPage(index + 2)),
    );
    const articles = [
      ...(firstPage.data?.items || []),
      ...remainingPages.flatMap(page => page.data?.items || []),
    ];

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

    const [catRes, firstProdRes] = await Promise.all([
      fetch(`${apiUrl}/public/store/categories`, {
        cache: 'force-cache',
        headers: { Accept: 'application/json' },
      }),
      fetch(`${apiUrl}/public/store/products?page=1&limit=5`, {
        cache: 'force-cache',
        headers: { Accept: 'application/json' },
      }),
    ]);

    const entries: SitemapEntry[] = [];
    let allProducts: Array<{ slug?: string; updatedAt?: string; publishedAt?: string }> = [];

    if (firstProdRes.ok) {
      const firstProductPage = (await firstProdRes.json()) as {
        data?: {
          items?: Array<{ slug?: string; updatedAt?: string; publishedAt?: string }>;
          pagination?: { totalPages?: number };
        };
      };
      allProducts = firstProductPage.data?.items || [];
      const totalPages = Math.max(1, firstProductPage.data?.pagination?.totalPages || 1);
      if (totalPages > 1) {
        const remainingProductPages = await Promise.all(
          Array.from({ length: totalPages - 1 }, (_, index) =>
            fetch(`${apiUrl}/public/store/products?page=${index + 2}&limit=5`, {
              cache: 'force-cache',
              headers: { Accept: 'application/json' },
            }),
          ),
        );
        const productData = await Promise.all(
          remainingProductPages
            .filter(response => response.ok)
            .map(response => response.json()),
        ) as Array<{
          data?: { items?: Array<{ slug?: string; updatedAt?: string; publishedAt?: string }> };
        }>;
        allProducts.push(...productData.flatMap(page => page.data?.items || []));
      }
    }

    if (catRes.ok) {
      const catJson = (await catRes.json()) as {
        data?: Array<{ slug?: string; updatedAt?: string; isActive?: boolean }>;
      };
      for (const cat of catJson?.data ?? []) {
        if (cat.isActive === true && typeof cat.slug === 'string' && cat.slug.trim()) {
          entries.push({
            url: `${siteUrl}/FiveStore/category/${encodeURIComponent(cat.slug.trim())}`,
            lastModified: cat.updatedAt ? new Date(cat.updatedAt) : new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
          });
        }
      }
    }

    if (firstProdRes.ok) {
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
