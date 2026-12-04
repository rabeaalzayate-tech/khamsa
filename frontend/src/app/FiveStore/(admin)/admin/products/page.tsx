'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Plus,
  Search,
  Edit,
  Copy,
  Trash2,
  Code2,
  CheckCircle2,
  Archive,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAuth } from '@/features/auth';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import {
  formatMinorPrice,
  PRODUCT_TYPE_LABELS,
  type StoreProductStatus,
} from '@/features/store/store.types';
import { useCart } from '@/features/store/cart/CartContext';

const STATUS_BADGES: Record<
  StoreProductStatus,
  { label: string; variant: 'success' | 'warning' | 'secondary' | 'danger' }
> = {
  PUBLISHED: { label: 'منشور', variant: 'success' },
  DRAFT: { label: 'مسودة', variant: 'warning' },
  ARCHIVED: { label: 'مؤرشف', variant: 'secondary' },
  OUT_OF_STOCK: { label: 'نفذت الكمية', variant: 'danger' },
};

export default function AdminStoreProductsPage() {
  const { isAdmin } = useAuth();
  const { notify } = useCart();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StoreProductStatus | ''>('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const { data: categories = [] } = useQuery({
    queryKey: ['admin', 'store', 'categories'],
    queryFn: async () => (await storeAdminApi.getCategories()).data,
  });

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [
      'admin',
      'store',
      'products',
      page,
      search,
      statusFilter,
      categoryFilter,
    ],
    queryFn: async () =>
      (
        await storeAdminApi.getProducts({
          page,
          limit: 15,
          search: search.trim() || undefined,
          status: statusFilter || undefined,
          categoryId: categoryFilter || undefined,
        })
      ).data,
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'products'] });
  };

  const duplicateMutation = useMutation({
    mutationFn: (id: string) => storeAdminApi.duplicateProduct(id),
    onSuccess: () => {
      invalidate();
      notify({ type: 'success', message: 'تم نسخ المنتج كمسودة جديدة.' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => storeAdminApi.deleteProduct(id),
    onSuccess: () => {
      invalidate();
      notify({ type: 'success', message: 'تم حذف/أرشفة المنتج.' });
    },
  });

  const bulkMutation = useMutation({
    mutationFn: ({
      ids,
      action,
    }: {
      ids: string[];
      action: 'publish' | 'unpublish' | 'archive' | 'feature' | 'unfeature';
    }) => storeAdminApi.bulkUpdateProducts(ids, action),
    onSuccess: res => {
      setSelectedIds([]);
      invalidate();
      notify({
        type: 'success',
        message: `تم تحديث ${res.data.updatedCount} منتج بنجاح.`,
      });
    },
  });

  const products = data?.items ?? [];
  const pagination = data?.pagination;

  const toggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === products.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(products.map(p => p.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground">إدارة منتجات المتجر</h1>
          <p className="text-xs sm:text-sm text-foreground-muted">
            إضافة وتعديل المشاريع البرمجية والملفات الرقمية الخاصة.
          </p>
        </div>
        <Link href="/FiveStore/admin/products/new">
          <Button className="gap-2 font-black">
            <Plus className="h-4 w-4" />
            <span>إضافة منتج جديد</span>
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 rounded-2xl border border-border bg-card p-4">
        <div className="relative sm:col-span-2">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground-muted" />
          <Input
            placeholder="ابحث باسم المنتج أو التقنية..."
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pr-9"
          />
        </div>

        <select
          aria-label="تصفية حسب التصنيف"
          value={categoryFilter}
          onChange={e => {
            setCategoryFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold"
        >
          <option value="">كل التصنيفات</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          aria-label="تصفية حسب الحالة"
          value={statusFilter}
          onChange={e => {
            setStatusFilter(e.target.value as StoreProductStatus | '');
            setPage(1);
          }}
          className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold"
        >
          <option value="">كل الحالات</option>
          <option value="PUBLISHED">منشور</option>
          <option value="DRAFT">مسودة</option>
          <option value="ARCHIVED">مؤرشف</option>
        </select>
      </div>

      {/* Bulk Bar (ADMIN only) */}
      {isAdmin && selectedIds.length > 0 && (
        <div className="rounded-2xl border border-primary/30 bg-primary/10 p-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-foreground">
            تم تحديد {selectedIds.length} منتج
          </span>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                bulkMutation.mutate({ ids: selectedIds, action: 'publish' })
              }
              className="gap-1.5 text-xs"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>نشر المحدد</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                bulkMutation.mutate({ ids: selectedIds, action: 'archive' })
              }
              className="gap-1.5 text-xs"
            >
              <Archive className="h-3.5 w-3.5" />
              <span>أرشفة المحدد</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                bulkMutation.mutate({ ids: selectedIds, action: 'feature' })
              }
              className="gap-1.5 text-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>تمييز</span>
            </Button>
          </div>
        </div>
      )}

      {/* Table */}
      {isLoading ? (
        <Skeleton className="h-64 w-full rounded-2xl" />
      ) : isError ? (
        <ErrorState title="تعذر تحميل المنتجات" onRetry={() => refetch()} />
      ) : products.length === 0 ? (
        <EmptyState
          title="لا توجد منتجات"
          description="أضف أول مشروع رقمي لبدء البيع في متجر FiveCode."
        />
      ) : (
        <div className="rounded-2xl border border-border bg-card overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="border-b border-border bg-surface text-foreground-muted">
              <tr>
                {isAdmin && (
                  <th className="p-3 w-10">
                    <input
                      type="checkbox"
                      aria-label="تحديد الكل"
                      checked={
                        products.length > 0 && selectedIds.length === products.length
                      }
                      onChange={toggleSelectAll}
                    />
                  </th>
                )}
                <th className="p-3">المنتج</th>
                <th className="p-3">التصنيف</th>
                <th className="p-3">النوع</th>
                <th className="p-3">السعر</th>
                <th className="p-3">المبيعات</th>
                <th className="p-3">الحالة</th>
                <th className="p-3">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {products.map(p => {
                const badge = STATUS_BADGES[p.status];
                return (
                  <tr key={p.id} className="hover:bg-surface/40">
                    {isAdmin && (
                      <td className="p-3">
                        <input
                          type="checkbox"
                          aria-label={`تحديد ${p.name}`}
                          checked={selectedIds.includes(p.id)}
                          onChange={() => toggleSelect(p.id)}
                        />
                      </td>
                    )}
                    <td className="p-3">
                      <div className="flex items-center gap-3 min-w-[200px]">
                        <div className="relative h-11 w-16 rounded-lg overflow-hidden bg-surface border border-border shrink-0">
                          {p.thumbnail ? (
                            <Image
                              src={p.thumbnail}
                              alt={p.name}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-primary/60">
                              <Code2 className="h-4 w-4" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-foreground truncate">{p.name}</p>
                          <p className="text-[10px] font-mono text-foreground-muted">
                            v{p.version}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-foreground-secondary">
                      {p.category?.name ?? '—'}
                    </td>
                    <td className="p-3">
                      {PRODUCT_TYPE_LABELS[p.productType] ?? p.productType}
                    </td>
                    <td className="p-3 font-mono font-bold">
                      {formatMinorPrice(
                        p.salePriceMinor ?? p.originalPriceMinor,
                        p.currency,
                      )}
                    </td>
                    <td className="p-3 font-mono font-bold">{p.salesCount}</td>
                    <td className="p-3">
                      <Badge variant={badge.variant} size="sm">
                        {badge.label}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5">
                        <Link href={`/FiveStore/admin/products/${p.id}/edit`}>
                          <Button variant="ghost" size="sm" title="تعديل">
                            <Edit className="h-3.5 w-3.5" />
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          title="نسخ كمسودة"
                          onClick={() => duplicateMutation.mutate(p.id)}
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </Button>
                        {isAdmin && (
                          <Button
                            variant="ghost"
                            size="sm"
                            title="حذف / أرشفة"
                            className="text-destructive hover:bg-destructive/10"
                            onClick={() => {
                              if (
                                window.confirm(
                                  `هل أنت متأكد من حذف أو أرشفة "${p.name}"؟`,
                                )
                              ) {
                                deleteMutation.mutate(p.id);
                              }
                            }}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        )}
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
    </div>
  );
}
