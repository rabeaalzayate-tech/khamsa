import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: path.resolve(__dirname, '..'),
  },
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.khamsa.dev',
      },
      {
        protocol: 'https',
        hostname: '**.r2.dev',
      },
      {
        protocol: 'https',
        hostname: '**.r2.cloudflarestorage.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: '**.tiktokcdn.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog',
        destination: '/articles',
        permanent: true,
      },
      {
        source: '/courses',
        destination: '/academy',
        permanent: true,
      },
      {
        source: '/shop',
        destination: '/FiveStore',
        permanent: true,
      },
      {
        source: '/products',
        destination: '/FiveStore/products',
        permanent: true,
      },
      {
        source: '/ar',
        destination: '/',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'khamsa-web.vercel.app',
          },
        ],
        destination: 'https://www.khamsaprogramming.com/:path*',
        permanent: true,
      },
      {
        source: '/admin',
        destination: '/login',
        permanent: false,
      },
      {
        source: '/admin/:path*',
        destination: '/dashboard/:path*',
        permanent: false,
      },
      {
        source: '/store',
        destination: '/FiveStore',
        permanent: false,
      },
      {
        source: '/store/:path*',
        destination: '/FiveStore/:path*',
        permanent: false,
      },
      {
        source: '/cart',
        destination: '/FiveStore/cart',
        permanent: false,
      },
      {
        source: '/checkout',
        destination: '/FiveStore/checkout',
        permanent: false,
      },
      {
        source: '/my-downloads',
        destination: '/FiveStore/my-downloads',
        permanent: false,
      },
      {
        source: '/my-licenses',
        destination: '/FiveStore/my-licenses',
        permanent: false,
      },
      {
        source: '/order/:path*',
        destination: '/FiveStore/order/:path*',
        permanent: false,
      },
      {
        source: '/dashboard/store',
        destination: '/FiveStore/admin',
        permanent: false,
      },
      {
        source: '/dashboard/store/:path*',
        destination: '/FiveStore/admin/:path*',
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(favicon.ico|icon.png|logo.png|apple-touch-icon.png|og-image.png)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=604800, stale-while-revalidate=2592000',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
