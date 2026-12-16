import React from 'react';
import { StoreHeader } from '@/features/store/components/StoreHeader';
import { StoreFooter } from '@/features/store/components/StoreFooter';
import { CartDrawer } from '@/features/store/components/CartDrawer';

export default function FiveStoreStorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen min-w-0 flex flex-col bg-[#0B0B0B] text-white selection:bg-[#FFD400] selection:text-[#0B0B0B]"
      dir="rtl"
    >
      <StoreHeader />
      <main className="flex-1 min-w-0 max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
        {children}
      </main>
      <StoreFooter />
      <CartDrawer />
    </div>
  );
}
