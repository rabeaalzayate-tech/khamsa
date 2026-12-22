import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo/site-url';

export const dynamic = 'force-static';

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
          '/store',
          '/store/*',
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
          '/cart',
          '/checkout',
          '/order/*',
          '/FiveStore/account',
          '/FiveStore/account/*',
          '/FiveStore/admin',
          '/FiveStore/admin/*',
          '/FiveStore/cart',
          '/FiveStore/checkout',
          '/FiveStore/login',
          '/FiveStore/register',
          '/FiveStore/my-downloads',
          '/FiveStore/my-licenses',
          '/FiveStore/order/*',
          '/FiveStore/orders/*',
          '/FiveStore/*/track',
          '/my-downloads',
          '/api/*',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
