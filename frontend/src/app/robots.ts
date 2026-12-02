import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo/site-url';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/about',
          '/frontend',
          '/frontend/*',
          '/programming/*',
          '/articles',
          '/articles/*',
          '/videos',
          '/contact',
          '/privacy-policy',
          '/cookie-policy',
          '/terms',
          '/disclaimer',
          '/links',
          '/ads.txt',
        ],
        disallow: [
          '/dashboard',
          '/dashboard/*',
          '/admin',
          '/admin/*',
          '/login',
          '/api/*',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
