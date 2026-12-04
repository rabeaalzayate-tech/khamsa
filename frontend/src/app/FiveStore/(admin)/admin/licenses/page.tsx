'use client';

import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  KeyRound,
  Search,
  ShieldOff,
  RotateCcw,
  CalendarPlus,
  RefreshCw,
} from 'lucide-react';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import {
  LICENSE_STATUS_LABELS,
  LICENSE_TYPE_LABELS,
  type StoreLicenseStatus,
} from '@/features/store/store.types';
import { useCart } from '@/features/store/cart/CartContext';

export default function AdminStoreLicensesPage() {
  const queryClient = useQueryClient();
  const { notify } = useCart();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StoreLicenseStatus | ''>('');
  const [page, setPage] = useState(1);

  const licensesQuery = useQuery({
    queryKey: ['admin', 'store', 'licenses', page, search, statusFilter],
    queryFn: async () =>
      (
        await storeAdminApi.listLicenses({
          page,
          limit: 20,
          search: search.trim() || undefined,
          status: statusFilter || undefined,
        })
      ).data,
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'licenses'] });
  };

  const revokeMutation = useMutation({
    mutationFn: (id: string) => storeAdminApi.revokeLicense(id, 'Revoked by Admin'),
    onSuccess: () => {
      invalidate();
      notify({ type: 'info', message: 'تم إلغاء الترخيص بنجاح.' });
    },
  });

  const restoreMutation = useMutation({
    mutationFn: (id: string) => storeAdminApi.restoreLicense(id),
    onSuccess: () => {
      invalidate();
      notify({ type: 'success', message: 'تمت استعادة الترخيص.' });
    },
    onError: (err: unknown) => {
      notify({
        type: 'error',
        message: err instanceof Error ? err.message : 'تعذر استعادة الترخيص.',
      });
    },
  });

  const extendMutation = useMutation({
    mutationFn: (id: string) =>
      storeAdminApi.extendLicense(id, { extendDays: 365, reason: 'Admin extension' }),
    onSuccess: () => {
      invalidate();
      notify({ type: 'success', message: 'تم تمديد صلاحية الترخيص سنة إضافية.' });
    },
  });

  const resetMutation = useMutation({
    mutationFn: (id: string) =>
      storeAdminApi.resetLicenseActivations(id, 'Admin activation reset'),
    onSuccess: () => {
      invalidate();
      notify({ type: 'success', message: 'تم تصفير التفعيلات النشطة.' });
    },
  });

  const items = licensesQuery.data?.items ?? [];

  return (
    <AdminOnlyGuard>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
              <KeyRound className="h-6 w-6 text-primary" />
              <span>إدارة تراخيص البرامج</span>
            </h1>
            <p className="text-xs text-foreground-muted mt-1">
              مراقبة، تمديد، إلغاء، وتصفير تفعيلات التراخيص البرمجية (ADMIN فقط).
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-4 w-4 text-foreground-muted absolute right-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="ابحث برقم الطلب أو البريد أو آخر 4 أحرف..."
              className="pr-9 text-xs"
            />
          </div>
          <select
            value={statusFilter}
            onChange={e => {
              setStatusFilter(e.target.value as StoreLicenseStatus | '');
              setPage(1);
            }}
            className="h-10 rounded-xl border border-border bg-surface px-3 text-xs font-bold"
          >
            <option value="">كل الحالات</option>
            <option value="ACTIVE">نشط</option>
            <option value="EXPIRED">منتهي</option>
            <option value="REVOKED">ملغي</option>
            <option value="SUSPENDED">موقوف</option>
          </select>
        </div>

        {licensesQuery.isLoading ? (
          <Skeleton className="h-64 w-full rounded-2xl" />
        ) : (
          <div className="rounded-2xl border border-border bg-card overflow-x-auto">
            <table className="w-full text-xs text-right">
              <thead className="bg-surface border-b border-border text-foreground-muted">
                <tr>
                  <th className="p-3 font-black">المنتج</th>
                  <th className="p-3 font-black">الطلب / العميل</th>
                  <th className="p-3 font-black">المفتاح</th>
                  <th className="p-3 font-black">النوع</th>
                  <th className="p-3 font-black">التفعيلات</th>
                  <th className="p-3 font-black">الحالة</th>
                  <th className="p-3 font-black">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {items.map(lic => (
                  <tr key={lic.id} className="hover:bg-surface/60">
                    <td className="p-3 font-bold text-foreground">{lic.product.name}</td>
                    <td className="p-3">
                      <p className="font-mono font-bold text-primary">
                        {lic.order.orderNumber}
                      </p>
                      <p className="text-[11px] text-foreground-muted">
                        {lic.customerEmail}
                      </p>
                    </td>
                    <td className="p-3 font-mono">••••-{lic.licenseKeyLast4}</td>
                    <td className="p-3">
                      {LICENSE_TYPE_LABELS[lic.licenseType] ?? lic.licenseType}
                    </td>
                    <td className="p-3 font-mono font-bold">
                      {lic.currentActivations} / {lic.maxActivations}
                    </td>
                    <td className="p-3">
                      <Badge
                        size="sm"
                        variant={
                          lic.effectiveStatus === 'ACTIVE'
                            ? 'success'
                            : lic.effectiveStatus === 'EXPIRED'
                              ? 'warning'
                              : 'danger'
                        }
                      >
                        {LICENSE_STATUS_LABELS[lic.effectiveStatus]}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <div className="flex flex-wrap gap-1.5">
                        {lic.effectiveStatus === 'REVOKED' ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => restoreMutation.mutate(lic.id)}
                            title="استعادة"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => revokeMutation.mutate(lic.id)}
                            title="إلغاء"
                          >
                            <ShieldOff className="h-3.5 w-3.5" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => extendMutation.mutate(lic.id)}
                          title="تمديد 365 يوم"
                        >
                          <CalendarPlus className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => resetMutation.mutate(lic.id)}
                          title="تصفير التفعيلات"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-foreground-muted">
                      لا توجد تراخيص مطابقة للبحث.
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
