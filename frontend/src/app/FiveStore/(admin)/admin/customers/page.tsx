'use client';

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Users } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import { formatMinorPrice } from '@/features/store/store.types';

export default function AdminStoreCustomersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'store', 'customers', page, search],
    queryFn: async () =>
      (
        await storeAdminApi.getCustomers({
          page,
          limit: 20,
          search: search.trim() || undefined,
        })
      ).data,
  });

  const customers = data?.items ?? [];
  const pagination = data?.pagination;

  return (
    <AdminOnlyGuard>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-foreground">عملاء المتجر</h1>
          <p className="text-xs sm:text-sm text-foreground-muted">
            بيانات العملاء وإجمالي مشترياتهم مفصولة حسب العملة.
          </p>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground-muted" />
          <Input
            placeholder="ابحث بالاسم، البريد، أو الهاتف..."
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pr-9"
          />
        </div>

        {isLoading ? (
          <Skeleton className="h-64 w-full rounded-2xl" />
        ) : customers.length === 0 ? (
          <EmptyState
            icon={Users}
            title="لا يوجد عملاء بعد"
            description="ستظهر قائمة العملاء تلقائياً عند تسجيل الطلبات."
          />
        ) : (
          <div className="rounded-2xl border border-border bg-card overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="border-b border-border bg-surface text-foreground-muted">
                <tr>
                  <th className="p-3">العميل</th>
                  <th className="p-3">واتساب</th>
                  <th className="p-3">الدولة</th>
                  <th className="p-3">الطلبات</th>
                  <th className="p-3">المدفوع (EGP)</th>
                  <th className="p-3">المدفوع (USD)</th>
                  <th className="p-3">آخر طلب</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {customers.map(c => (
                  <tr key={c.email} className="hover:bg-surface/40">
                    <td className="p-3">
                      <p className="font-bold text-foreground">{c.name}</p>
                      <p className="text-[11px] font-mono text-foreground-muted">
                        {c.email}
                      </p>
                    </td>
                    <td className="p-3 font-mono" dir="ltr">
                      {c.phone}
                    </td>
                    <td className="p-3">{c.country}</td>
                    <td className="p-3 font-mono font-bold">
                      {c.paidOrders} / {c.totalOrders}
                    </td>
                    <td className="p-3 font-mono font-bold text-primary">
                      {formatMinorPrice(c.totalPaidEgpMinor, 'EGP')}
                    </td>
                    <td className="p-3 font-mono font-bold text-emerald-400">
                      {formatMinorPrice(c.totalPaidUsdMinor, 'USD')}
                    </td>
                    <td className="p-3 font-mono text-foreground-muted">
                      {new Date(c.lastPurchaseAt).toLocaleDateString('ar-EG')}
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
