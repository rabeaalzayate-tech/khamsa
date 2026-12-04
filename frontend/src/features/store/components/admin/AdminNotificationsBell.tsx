'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Bell, CheckCircle2, Clock, ShoppingBag, XCircle } from 'lucide-react';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import { formatMinorPrice } from '@/features/store/store.types';

export function AdminNotificationsBell() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { data } = useQuery({
    queryKey: ['admin', 'store', 'order-notifications'],
    queryFn: async () => (await storeAdminApi.getOrderNotifications(20)).data,
    refetchInterval: 30_000,
    staleTime: 15_000,
  });

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const unreadCount = data?.summary.unreadCount ?? 0;
  const awaitingReview = data?.summary.awaitingPaymentReviewCount ?? 0;
  const newOrders = data?.summary.newOrdersCount ?? 0;
  const items = data?.items ?? [];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        aria-label="إشعارات الطلبات والمدفوعات"
        aria-expanded={open}
        className="relative h-9 w-9 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/85 hover:text-[#FFD400] transition-colors cursor-pointer"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -left-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FFD400] text-[#0B0B0B] text-[10px] font-mono font-black flex items-center justify-center">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full mt-2 w-80 sm:w-96 rounded-2xl border border-white/15 bg-[#12141A] shadow-2xl overflow-hidden z-50"
        >
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <div>
              <p className="text-xs font-black text-white">إشعارات الطلبات والمدفوعات</p>
              <p className="text-[10px] text-white/55">
                {awaitingReview > 0
                  ? `${awaitingReview} إثبات دفع بانتظار المراجعة`
                  : newOrders > 0
                    ? `${newOrders} طلب جديد بانتظار الدفع`
                    : 'لا توجد طلبات معلقة حالياً'}
              </p>
            </div>
            <Link
              href="/FiveStore/admin/orders"
              onClick={() => setOpen(false)}
              className="text-[11px] font-bold text-[#FFD400] hover:underline"
            >
              كل الطلبات
            </Link>
          </div>

          <div className="max-h-96 overflow-y-auto divide-y divide-white/5">
            {items.length === 0 ? (
              <div className="p-6 text-center text-xs text-white/50">
                لا توجد إشعارات طلبات بعد.
              </div>
            ) : (
              items.map(item => {
                const Icon =
                  item.action === 'PAYMENT_CONFIRMED'
                    ? CheckCircle2
                    : item.action === 'PAYMENT_REJECTED'
                      ? XCircle
                      : item.action === 'PAYMENT_PROOF_SUBMITTED'
                        ? Clock
                        : ShoppingBag;
                const iconColor =
                  item.action === 'PAYMENT_CONFIRMED'
                    ? 'text-emerald-400'
                    : item.action === 'PAYMENT_REJECTED'
                      ? 'text-red-400'
                      : item.action === 'PAYMENT_PROOF_SUBMITTED'
                        ? 'text-amber-400'
                        : 'text-[#FFD400]';

                return (
                  <Link
                    key={item.id}
                    href={`/FiveStore/admin/orders/${item.orderId}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition-colors ${
                      item.isActionRequired ? 'bg-[#FFD400]/[0.04]' : ''
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 mt-0.5 ${iconColor}`} />
                    <div className="flex-1 min-w-0 space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-bold text-white truncate">
                          {item.title}
                        </p>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold shrink-0 ${
                            item.isActionRequired
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-white/10 text-white/55'
                          }`}
                        >
                          {item.isActionRequired ? 'بانتظار المراجعة' : 'تمت المراجعة'}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/65 truncate">
                        {item.customerName} —{' '}
                        <span className="font-mono">
                          {formatMinorPrice(item.totalMinor, item.currency)}
                        </span>
                      </p>
                      {item.paymentReference && (
                        <p className="text-[10px] font-mono text-[#00FFCC] truncate">
                          Ref: {item.paymentReference}
                        </p>
                      )}
                      <p className="text-[10px] text-white/40 font-mono">
                        {new Date(item.createdAt).toLocaleString('ar-EG', {
                          dateStyle: 'short',
                          timeStyle: 'short',
                        })}
                      </p>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
