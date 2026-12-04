'use client';

import React, { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Save, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Skeleton } from '@/components/ui/Skeleton';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import { useCart } from '@/features/store/cart/CartContext';
import type { StoreCurrency } from '@/features/store/store.types';

export default function AdminStoreSettingsPage() {
  const { notify } = useCart();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'store', 'settings'],
    queryFn: async () => (await storeAdminApi.getSettings()).data,
  });

  const [storeName, setStoreName] = useState('');
  const [storeDescription, setStoreDescription] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [defaultCurrency, setDefaultCurrency] = useState<StoreCurrency>('EGP');
  const [storeEmail, setStoreEmail] = useState('');
  const [orderNumberPrefix, setOrderNumberPrefix] = useState('FC');
  const [downloadExpiryDays, setDownloadExpiryDays] = useState('30');
  const [maxDownloadAttempts, setMaxDownloadAttempts] = useState('5');
  const [isStoreAvailable, setIsStoreAvailable] = useState(true);

  useEffect(() => {
    if (!data) return;
    setStoreName(data.storeName);
    setStoreDescription(data.storeDescription ?? '');
    setWhatsappNumber(data.whatsappNumber);
    setDefaultCurrency(data.defaultCurrency);
    setStoreEmail(data.storeEmail ?? '');
    setOrderNumberPrefix(data.orderNumberPrefix);
    setDownloadExpiryDays(String(data.downloadExpiryDays));
    setMaxDownloadAttempts(String(data.maxDownloadAttempts));
    setIsStoreAvailable(data.isStoreAvailable);
  }, [data]);

  const saveMutation = useMutation({
    mutationFn: () =>
      storeAdminApi.updateSettings({
        storeName: storeName.trim(),
        storeDescription: storeDescription.trim() || null,
        whatsappNumber: whatsappNumber.replace(/[^0-9]/g, ''),
        defaultCurrency,
        storeEmail: storeEmail.trim() || null,
        orderNumberPrefix: orderNumberPrefix.trim().toUpperCase(),
        downloadExpiryDays: Number(downloadExpiryDays) || 30,
        maxDownloadAttempts: Number(maxDownloadAttempts) || 5,
        isStoreAvailable,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'settings'] });
      notify({ type: 'success', message: 'تم حفظ إعدادات المتجر بنجاح.' });
    },
    onError: (err: unknown) => {
      notify({
        type: 'error',
        message: err instanceof Error ? err.message : 'تعذر حفظ الإعدادات.',
      });
    },
  });

  return (
    <AdminOnlyGuard>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl font-black text-foreground">إعدادات المتجر</h1>
          <p className="text-xs sm:text-sm text-foreground-muted">
            إعداد رقم واتساب الإدارة، العملة، بادئة الطلبات، وحدود التنزيل.
          </p>
        </div>

        {isLoading ? (
          <Skeleton className="h-80 w-full rounded-2xl" />
        ) : (
          <form
            onSubmit={e => {
              e.preventDefault();
              saveMutation.mutate();
            }}
            className="rounded-2xl border border-border bg-card p-6 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold">اسم المتجر</label>
                <Input
                  value={storeName}
                  onChange={e => setStoreName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold">رقم واتساب الإدارة (أرقام فقط)</label>
                <Input
                  dir="ltr"
                  value={whatsappNumber}
                  onChange={e => setWhatsappNumber(e.target.value)}
                  placeholder="201012345678"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-bold">وصف المتجر</label>
                <Textarea
                  rows={2}
                  value={storeDescription}
                  onChange={e => setStoreDescription(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold">بريد الدعم الفني</label>
                <Input
                  dir="ltr"
                  type="email"
                  value={storeEmail}
                  onChange={e => setStoreEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold">العملة الافتراضية</label>
                <select
                  value={defaultCurrency}
                  onChange={e => setDefaultCurrency(e.target.value as StoreCurrency)}
                  className="w-full rounded-xl border border-input bg-surface px-3 py-2.5 text-xs font-bold"
                >
                  <option value="EGP">EGP</option>
                  <option value="USD">USD</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold">بادئة أرقام الطلبات</label>
                <Input
                  dir="ltr"
                  value={orderNumberPrefix}
                  onChange={e => setOrderNumberPrefix(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold">صلاحية روابط التنزيل (أيام)</label>
                <Input
                  dir="ltr"
                  type="number"
                  min="1"
                  value={downloadExpiryDays}
                  onChange={e => setDownloadExpiryDays(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold">الحد الأقصى لمحاولات التنزيل</label>
                <Input
                  dir="ltr"
                  type="number"
                  min="1"
                  value={maxDownloadAttempts}
                  onChange={e => setMaxDownloadAttempts(e.target.value)}
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-bold pt-6 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isStoreAvailable}
                  onChange={e => setIsStoreAvailable(e.target.checked)}
                />
                <span>المتجر متاح لاستقبال الطلبات</span>
              </label>
            </div>

            <div className="pt-2 flex justify-end">
              <Button
                type="submit"
                disabled={saveMutation.isPending}
                className="gap-2 font-black"
              >
                {saveMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                <span>حفظ الإعدادات</span>
              </Button>
            </div>
          </form>
        )}
      </div>
    </AdminOnlyGuard>
  );
}
