'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { CreditCard } from 'lucide-react';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import { formatMinorPrice } from '@/features/store/store.types';
import { PAYMENT_STATUS_LABELS, type StorePaymentStatus } from '@/features/store/orders/order.utils';

export default function FiveStoreAdminPaymentsPage() {
  const [statusFilter, setStatusFilter] = useState<StorePaymentStatus | ''>('');

  const paymentsQuery = useQuery({
    queryKey: ['admin', 'store', 'payments', statusFilter],
    queryFn: async () =>
      (await storeAdminApi.listPayments({ status: statusFilter || undefined })).data,
  });

  const items = (paymentsQuery.data?.items ?? []) as Array<{
    id: string;
    orderId: string;
    method: string;
    amountMinor: number;
    currency: 'EGP' | 'USD';
    status: StorePaymentStatus;
    reference?: string | null;
    createdAt: string;
    order?: { orderNumber: string; customerName: string; customerEmail: string };
  }>;

  return (
    <AdminOnlyGuard>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
              <CreditCard className="h-6 w-6 text-primary" />
              <span>إدارة المدفوعات</span>
            </h1>
            <p className="text-xs text-foreground-muted mt-1">
              مراجعة جميع معاملات الدفع وحالات التأكيد (ADMIN فقط).
            </p>
          </div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as StorePaymentStatus | '')}
            className="h-10 rounded-xl border border-border bg-surface px-3 text-xs font-bold"
          >
            <option value="">كل الحالات</option>
            <option value="PENDING">بانتظار الدفع</option>
            <option value="PAID">مدفوع</option>
            <option value="FAILED">مرفوض / فشل</option>
            <option value="REFUNDED">مسترد</option>
          </select>
        </div>

        {paymentsQuery.isLoading ? (
          <Skeleton className="h-64 w-full rounded-2xl" />
        ) : (
          <div className="rounded-2xl border border-border bg-card overflow-x-auto">
            <table className="w-full text-xs text-right">
              <thead className="bg-surface border-b border-border text-foreground-muted">
                <tr>
                  <th className="p-3 font-black">الطلب</th>
                  <th className="p-3 font-black">العميل</th>
                  <th className="p-3 font-black">الطريقة</th>
                  <th className="p-3 font-black">المبلغ</th>
                  <th className="p-3 font-black">المرجع</th>
                  <th className="p-3 font-black">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {items.map(pm => (
                  <tr key={pm.id} className="hover:bg-surface/60">
                    <td className="p-3 font-mono font-bold">
                      <Link
                        href={`/FiveStore/admin/orders/${pm.orderId}`}
                        className="text-primary hover:underline"
                      >
                        {pm.order?.orderNumber ?? pm.orderId}
                      </Link>
                    </td>
                    <td className="p-3">
                      <p className="font-bold">{pm.order?.customerName ?? '—'}</p>
                      <p className="text-[11px] text-foreground-muted">
                        {pm.order?.customerEmail ?? ''}
                      </p>
                    </td>
                    <td className="p-3 font-mono">{pm.method}</td>
                    <td className="p-3 font-mono font-bold">
                      {formatMinorPrice(pm.amountMinor, pm.currency)}
                    </td>
                    <td className="p-3 font-mono">{pm.reference || '—'}</td>
                    <td className="p-3">
                      <Badge
                        size="sm"
                        variant={
                          pm.status === 'PAID'
                            ? 'success'
                            : pm.status === 'FAILED'
                              ? 'danger'
                              : 'warning'
                        }
                      >
                        {PAYMENT_STATUS_LABELS[pm.status] ?? pm.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-foreground-muted">
                      لا توجد مدفوعات مسجلة.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminOnlyGuard>
  );
}
