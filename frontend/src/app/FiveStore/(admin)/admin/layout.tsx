import type { Metadata } from 'next';
import React from 'react';
import { StoreAdminShell } from '@/features/store/components/admin/StoreAdminShell';

export const metadata: Metadata = {
  title: {
    default: 'لوحة إدارة FiveStore',
    template: '%s | FiveStore Admin',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function FiveStoreAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StoreAdminShell>{children}</StoreAdminShell>;
}
