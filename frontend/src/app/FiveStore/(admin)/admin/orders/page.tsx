'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Search, Eye, ShoppingBag } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import { formatMinorPrice } from '@/features/store/store.types';
import {
  getOrderStatusBadgeVariant,
  getPaymentStatusBadgeVariant,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  type StoreOrderStatus,
  type StorePaymentStatus,
} from '@/features/store/orders/order.utils';

export default function AdminStoreOrdersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [orderStatus, setOrderStatus] = useState<StoreOrderStatus | ''>('');
  const [paymentStatus, setPaymentStatus] = useState<StorePaymentStatus | ''>('');

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [
      'admin',
      'store',
      'orders',
      page,
      search,
      orderStatus,
      paymentStatus,
    ],
    queryFn: async () =>
      (
        await storeAdminApi.getOrders({
          page,
          limit: 20,
          search: search.trim() || undefined,
          orderStatus: orderStatus || undefined,
          paymentStatus: paymentStatus || undefined,
        })
      ).data,
  });

  const orders = data?.items ?? [];
  const pagination = data?.pagination;

  return (
    <AdminOnlyGuard>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-foreground">إدارة الطلبات</h1>
          <p className="text-xs sm:text-sm text-foreground-muted">
            مراجعة الطلبات وتأكيد المدفوعات ومتابعة حالات التسليم.
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="relative sm:col-span-2">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground-muted" />
            <Input
              placeholder="ابحث برقم الطلب، اسم العميل، البريد، أو الهاتف..."
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pr-9"
            />
          </div>

          <select
            aria-label="تصفية حسب حالة الدفع"
            value={paymentStatus}
            onChange={e => {
              setPaymentStatus(e.target.value as StorePaymentStatus | '');
              setPage(1);
            }}
            className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold"
          >
            <option value="">كل حالات الدفع</option>
            {Object.entries(PAYMENT_STATUS_LABELS).map(([k, lbl]) => (
              <option key={k} value={k}>
                {lbl}
              </option>
            ))}
          </select>

          <select
            aria-label="تصفية حسب حالة الطلب"
            value={orderStatus}
            onChange={e => {
              setOrderStatus(e.target.value as StoreOrderStatus | '');
              setPage(1);
            }}
            className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold"
          >
            <option value="">كل حالات الطلب</option>
            {Object.entries(ORDER_STATUS_LABELS).map(([k, lbl]) => (
              <option key={k} value={k}>
                {lbl}
              </option>
            ))}
          </select>
        </div>

        {/* Orders Table */}
        {isLoading ? (
          <Skeleton className="h-64 w-full rounded-2xl" />
        ) : isError ? (
          <ErrorState title="تعذر تحميل الطلبات" onRetry={() => refetch()} />
        ) : orders.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="لا توجد طلبات مطابقة"
            description="ستظهر هنا طلبات العملاء بمجرد إتمامها."
          />
        ) : (
          <div className="rounded-2xl border border-border bg-card overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="border-b border-border bg-surface text-foreground-muted">
                <tr>
                  <th className="p-3">رقم الطلب</th>
                  <th className="p-3">العميل</th>
                  <th className="p-3">واتساب</th>
                  <th className="p-3">الإجمالي</th>
                  <th className="p-3">الدفع</th>
                  <th className="p-3">حالة الطلب</th>
                  <th className="p-3">التاريخ</th>
                  <th className="p-3">عرض</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-surface/40">
                    <td className="p-3 font-mono font-bold text-primary">
                      {order.orderNumber}
                    </td>
                    <td className="p-3">
                      <p className="font-bold text-foreground">{order.customerName}</p>
                      <p className="text-[11px] text-foreground-muted font-mono">
                        {order.customerEmail}
                      </p>
                    </td>
                    <td className="p-3 font-mono" dir="ltr">
                      {order.customerPhone}
                    </td>
                    <td className="p-3 font-mono font-bold">
                      {formatMinorPrice(order.totalMinor, order.currency)}
                    </td>
                    <td className="p-3">
                      <Badge
                        variant={getPaymentStatusBadgeVariant(order.paymentStatus)}
                        size="sm"
                      >
                        {PAYMENT_STATUS_LABELS[order.paymentStatus]}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <Badge
                        variant={getOrderStatusBadgeVariant(order.orderStatus)}
                        size="sm"
                      >
                        {ORDER_STATUS_LABELS[order.orderStatus]}
                      </Badge>
                    </td>
                    <td className="p-3 font-mono text-foreground-muted">
                      {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                    </td>
                    <td className="p-3">
                      <Link href={`/FiveStore/admin/orders/${order.id}`}>
                        <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                          <Eye className="h-3.5 w-3.5" />
                          <span>التفاصيل</span>
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {pagination && pagination.totalPages > 1 && (
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        )}
      </div>
    </AdminOnlyGuard>
  );
}
