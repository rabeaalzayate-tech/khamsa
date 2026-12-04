'use client';

import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Search,
  ShieldOff,
  ShieldCheck,
  Clock,
  History,
  Download,
  X,
} from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import { useCart } from '@/features/store/cart/CartContext';

export default function AdminStoreDownloadsPage() {
  const { notify } = useCart();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'active' | 'expired' | 'revoked' | 'exhausted' | ''
  >('');
  const [historyId, setHistoryId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'store', 'downloads', page, search, statusFilter],
    queryFn: async () =>
      (
        await storeAdminApi.getDownloads({
          page,
          limit: 20,
          search: search.trim() || undefined,
          status: statusFilter || undefined,
        })
      ).data,
  });

  const historyQuery = useQuery({
    queryKey: ['admin', 'store', 'download-history', historyId],
    queryFn: async () =>
      (await storeAdminApi.getEntitlementHistory(historyId!)).data,
    enabled: Boolean(historyId),
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'downloads'] });
  };

  const toggleMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      storeAdminApi.toggleEntitlementStatus(id, { isActive }),
    onSuccess: () => {
      invalidate();
      notify({ type: 'success', message: 'تم تحديث حالة صلاحية التنزيل.' });
    },
  });

  const extendMutation = useMutation({
    mutationFn: ({
      id,
      extendDays,
      newDownloadLimit,
    }: {
      id: string;
      extendDays?: number;
      newDownloadLimit?: number;
    }) =>
      storeAdminApi.extendEntitlement(id, { extendDays, newDownloadLimit }),
    onSuccess: () => {
      invalidate();
      notify({ type: 'success', message: 'تم تمديد الصلاحية وزيادة الحد بنجاح.' });
    },
  });

  const rows = data?.items ?? [];
  const pagination = data?.pagination;

  return (
    <AdminOnlyGuard>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-foreground">
            إدارة التنزيلات والصلاحيات
          </h1>
          <p className="text-xs sm:text-sm text-foreground-muted">
            مراقبة صلاحيات التحميل للعملاء، التمديد، الإيقاف، وسجل التنزيلات.
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="relative sm:col-span-2">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground-muted" />
            <Input
              placeholder="ابحث برقم الطلب، بريد العميل، أو اسم المنتج..."
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pr-9"
            />
          </div>
          <select
            aria-label="تصفية حسب الحالة"
            value={statusFilter}
            onChange={e => {
              setStatusFilter(
                e.target.value as 'active' | 'expired' | 'revoked' | 'exhausted' | '',
              );
              setPage(1);
            }}
            className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold"
          >
            <option value="">كل الصلاحيات</option>
            <option value="active">نشط</option>
            <option value="expired">منتهي الصلاحية</option>
            <option value="exhausted">مستنفد الحد</option>
            <option value="revoked">موقوف</option>
          </select>
        </div>

        {/* Table */}
        {isLoading ? (
          <Skeleton className="h-64 w-full rounded-2xl" />
        ) : rows.length === 0 ? (
          <EmptyState
            icon={Download}
            title="لا توجد صلاحيات تنزيل مطابقة"
            description="تُنشأ صلاحيات التنزيل تلقائياً عند تأكيد الدفع للطلبات."
          />
        ) : (
          <div className="rounded-2xl border border-border bg-card overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="border-b border-border bg-surface text-foreground-muted">
                <tr>
                  <th className="p-3">رقم الطلب</th>
                  <th className="p-3">العميل</th>
                  <th className="p-3">المنتج</th>
                  <th className="p-3">التحميلات</th>
                  <th className="p-3">الانتهاء</th>
                  <th className="p-3">الحالة</th>
                  <th className="p-3">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {rows.map(row => {
                  const isExpired = Boolean(
                    row.expiresAt && new Date(row.expiresAt) <= new Date(),
                  );
                  const isExhausted =
                    row.downloadLimit !== -1 &&
                    row.downloadCount >= row.downloadLimit;

                  return (
                    <tr key={row.id} className="hover:bg-surface/40">
                      <td className="p-3 font-mono font-bold text-primary">
                        {row.order.orderNumber}
                      </td>
                      <td className="p-3">
                        <p className="font-bold text-foreground">
                          {row.order.customerName}
                        </p>
                        <p className="text-[11px] font-mono text-foreground-muted">
                          {row.customerEmail}
                        </p>
                      </td>
                      <td className="p-3 font-bold">{row.product.name}</td>
                      <td className="p-3 font-mono font-bold">
                        {row.downloadCount} /{' '}
                        {row.downloadLimit === -1 ? '∞' : row.downloadLimit}
                      </td>
                      <td className="p-3 font-mono text-foreground-muted">
                        {row.expiresAt
                          ? new Date(row.expiresAt).toLocaleDateString('ar-EG')
                          : 'دائم'}
                      </td>
                      <td className="p-3">
                        {!row.isActive ? (
                          <Badge variant="danger" size="sm">
                            موقوف
                          </Badge>
                        ) : isExpired ? (
                          <Badge variant="warning" size="sm">
                            منتهي
                          </Badge>
                        ) : isExhausted ? (
                          <Badge variant="warning" size="sm">
                            مستنفد
                          </Badge>
                        ) : (
                          <Badge variant="success" size="sm">
                            نشط
                          </Badge>
                        )}
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1.5">
                          <Button
                            variant="outline"
                            size="sm"
                            title="تمديد 30 يوم وزيادة الحد +5"
                            onClick={() =>
                              extendMutation.mutate({
                                id: row.id,
                                extendDays: 30,
                                newDownloadLimit:
                                  row.downloadLimit === -1
                                    ? -1
                                    : row.downloadLimit + 5,
                              })
                            }
                            className="gap-1 text-[11px]"
                          >
                            <Clock className="h-3 w-3" />
                            <span>تمديد</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            title={row.isActive ? 'إيقاف الصلاحية' : 'استعادة الصلاحية'}
                            onClick={() =>
                              toggleMutation.mutate({
                                id: row.id,
                                isActive: !row.isActive,
                              })
                            }
                          >
                            {row.isActive ? (
                              <ShieldOff className="h-3.5 w-3.5 text-destructive" />
                            ) : (
                              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            title="سجل التنزيلات"
                            onClick={() => setHistoryId(row.id)}
                          >
                            <History className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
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

        {/* History Modal */}
        {historyId && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-base font-black text-foreground">سجل التنزيل</h2>
                <button
                  type="button"
                  onClick={() => setHistoryId(null)}
                  className="p-1.5 rounded-lg hover:bg-surface-hover"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {historyQuery.isLoading ? (
                <Skeleton className="h-32 w-full rounded-xl" />
              ) : (
                <div className="space-y-2.5">
                  {(historyQuery.data?.history ?? []).map(h => (
                    <div
                      key={h.id}
                      className="rounded-xl border border-border bg-surface p-3 text-xs flex items-center justify-between"
                    >
                      <div>
                        <p className="font-mono font-bold text-primary">{h.action}</p>
                        {h.actor && (
                          <p className="text-foreground-muted">
                            بواسطة: {h.actor.name}
                          </p>
                        )}
                      </div>
                      <span className="font-mono text-[11px] text-foreground-muted">
                        {new Date(h.createdAt).toLocaleString('ar-EG')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </AdminOnlyGuard>
  );
}
