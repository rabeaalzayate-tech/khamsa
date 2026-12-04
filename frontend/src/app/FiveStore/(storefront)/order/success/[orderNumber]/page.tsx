import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { OrderSuccessClient } from '@/features/store/components/OrderSuccessClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'تأكيد الطلب | FiveCode Store',
  robots: {
    index: false,
    follow: false,
  },
};

interface OrderSuccessPageProps {
  params: Promise<{ orderNumber: string }>;
}

const SAFE_ORDER_NUMBER_REGEX = /^[A-Za-z0-9_-]{3,64}$/;

export default async function StoreOrderSuccessPage({ params }: OrderSuccessPageProps) {
  const { orderNumber } = await params;
  const decodedOrderNumber = decodeURIComponent(orderNumber || '').trim();

  if (!decodedOrderNumber || !SAFE_ORDER_NUMBER_REGEX.test(decodedOrderNumber)) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <OrderSuccessClient orderNumber={decodedOrderNumber} />
      </div>
    </div>
  );
}
