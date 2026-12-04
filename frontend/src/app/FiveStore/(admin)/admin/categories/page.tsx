'use client';

import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, Edit, FolderKanban } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { useAuth } from '@/features/auth';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import { useCart } from '@/features/store/cart/CartContext';
import type { StoreCategory } from '@/features/store/store.types';

export default function AdminStoreCategoriesPage() {
  const { isAdmin } = useAuth();
  const { notify } = useCart();
  const queryClient = useQueryClient();

  const [editing, setEditing] = useState<StoreCategory | null>(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [isActive, setIsActive] = useState(true);

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['admin', 'store', 'categories'],
    queryFn: async () => (await storeAdminApi.getCategories()).data,
  });

  const resetForm = () => {
    setEditing(null);
    setName('');
    setSlug('');
    setDescription('');
    setSortOrder('0');
    setIsActive(true);
  };

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        name: name.trim(),
        ...(slug.trim() ? { slug: slug.trim() } : {}),
        description: description.trim() || null,
        sortOrder: Number(sortOrder) || 0,
        isActive,
      };
      if (editing) {
        return storeAdminApi.updateCategory(editing.id, payload);
      }
      return storeAdminApi.createCategory(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'categories'] });
      notify({
        type: 'success',
        message: editing ? 'تم تحديث التصنيف.' : 'تم إنشاء التصنيف.',
      });
      resetForm();
    },
    onError: (err: unknown) => {
      notify({
        type: 'error',
        message: err instanceof Error ? err.message : 'تعذر حفظ التصنيف.',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => storeAdminApi.deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'categories'] });
      notify({ type: 'info', message: 'تم حذف التصنيف.' });
    },
    onError: (err: unknown) => {
      notify({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'لا يمكن حذف تصنيف مرتبط بمنتجات حالية.',
      });
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-foreground">إدارة تصنيفات المتجر</h1>
        <p className="text-xs sm:text-sm text-foreground-muted">
          تنظيم المشاريع البرمجية وترتيب عرضها في المتجر.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={e => {
            e.preventDefault();
            saveMutation.mutate();
          }}
          className="lg:col-span-5 rounded-2xl border border-border bg-card p-5 space-y-4"
        >
          <h2 className="text-sm font-black text-foreground">
            {editing ? `تعديل: ${editing.name}` : 'إضافة تصنيف جديد'}
          </h2>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">اسم التصنيف *</label>
            <Input
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="مثال: مشاريع Full Stack"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">Slug (اختياري)</label>
            <Input
              dir="ltr"
              value={slug}
              onChange={e => setSlug(e.target.value)}
              placeholder="full-stack-projects"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">الوصف</label>
            <Textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold">الترتيب</label>
              <Input
                dir="ltr"
                type="number"
                min="0"
                value={sortOrder}
                onChange={e => setSortOrder(e.target.value)}
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-bold pt-6 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={e => setIsActive(e.target.checked)}
              />
              <span>نشط</span>
            </label>
          </div>
          <div className="flex gap-2">
            <Button
              type="submit"
              disabled={saveMutation.isPending}
              className="flex-1 gap-1.5 font-black"
            >
              <Plus className="h-4 w-4" />
              <span>{editing ? 'حفظ التعديل' : 'إضافة التصنيف'}</span>
            </Button>
            {editing && (
              <Button type="button" variant="outline" onClick={resetForm}>
                إلغاء
              </Button>
            )}
          </div>
        </form>

        <div className="lg:col-span-7 space-y-3">
          {isLoading ? (
            <Skeleton className="h-48 w-full rounded-2xl" />
          ) : (
            categories.map(cat => (
              <div
                key={cat.id}
                className="rounded-2xl border border-border bg-card p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <FolderKanban className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-black text-foreground truncate">
                        {cat.name}
                      </p>
                      <Badge variant={cat.isActive ? 'success' : 'secondary'} size="sm">
                        {cat.isActive ? 'نشط' : 'مخفي'}
                      </Badge>
                    </div>
                    <p className="text-[11px] font-mono text-foreground-muted">
                      /{cat.slug} • {cat._count?.products ?? 0} منتج
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditing(cat);
                      setName(cat.name);
                      setSlug(cat.slug);
                      setDescription(cat.description ?? '');
                      setSortOrder(String(cat.sortOrder));
                      setIsActive(cat.isActive);
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  {isAdmin && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10"
                      onClick={() => {
                        if (window.confirm(`هل تريد حذف تصنيف "${cat.name}"؟`)) {
                          deleteMutation.mutate(cat.id);
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
