import type { Metadata } from 'next';
import React from 'react';
import { getSiteUrl } from '@/lib/seo/site-url';
import { CartProvider } from '@/features/store/cart/CartContext';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: {
    default: 'FiveStore | متجر الأنظمة البرمجية والمنتجات الرقمية',
    template: '%s | FiveStore',
  },
  description:
    'متجر FiveStore من خمسة برمجة بالبلدي — أنظمة إدارة متكاملة، قوالب مونتاج، وأكواد برمجية جاهزة مع نظام تراخيص وتنزيلات آمن.',
  alternates: {
    canonical: `${siteUrl}/FiveStore`,
  },
};

export default function FiveStoreNeutralLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Strictly presentation-neutral layout so (storefront) and (admin) stay 100% isolated.
  return <CartProvider>{children}</CartProvider>;
}
