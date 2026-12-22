'use client';

import { useEffect, useState } from 'react';
import { OrderSuccessClient } from './OrderSuccessClient';

const SAFE_ORDER_NUMBER_REGEX = /^[A-Za-z0-9_-]{3,64}$/;

export function OrderSuccessRoute() {
  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    const url = new URL(window.location.href);
    const pathOrderNumber = url.pathname.split('/').filter(Boolean).at(-1);
    const candidate = (url.searchParams.get('orderNumber') || pathOrderNumber || '').trim();

    if (candidate && SAFE_ORDER_NUMBER_REGEX.test(candidate)) {
      setOrderNumber(candidate);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {orderNumber ? (
          <OrderSuccessClient orderNumber={orderNumber} />
        ) : (
          <div className="max-w-xl mx-auto text-center text-foreground-muted" role="status">
            جاري التحقق من الطلب…
          </div>
        )}
      </div>
    </div>
  );
}
