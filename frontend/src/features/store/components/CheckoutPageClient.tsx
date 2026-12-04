'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  ShoppingCart,
  ShieldCheck,
  MessageCircle,
  AlertTriangle,
  Code2,
  ArrowRight,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Skeleton } from '@/components/ui/Skeleton';
import { storeApi } from '@/lib/api/store.api';
import { useAuth } from '@/features/auth';
import { useCart } from '../cart/CartContext';
import { formatMinorPrice } from '../store.types';
import {
  getAnalyticsSessionId,
  trackStoreFunnelEvent,
} from '../analytics/funnel-tracker';

const checkoutFormSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, 'يرجى إدخال الاسم الكامل (حرفين على الأقل)')
    .max(255, 'الاسم طويل جداً'),
  customerEmail: z
    .string()
    .trim()
    .email('يرجى إدخال بريد إلكتروني صحيح')
    .max(255),
  customerPhone: z
    .string()
    .trim()
    .min(8, 'يرجى إدخال رقم واتساب صحيح')
    .max(30, 'رقم الهاتف طويل جداً')
    .regex(/^[+0-9\s()-]{8,30}$/, 'صيغة رقم الواتساب غير صحيحة'),
  customerCountry: z
    .string()
    .trim()
    .min(2, 'يرجى اختيار الدولة')
    .max(100),
  notes: z
    .string()
    .trim()
    .max(2000, 'الملاحظات يجب ألا تتجاوز 2000 حرف')
    .optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

const COUNTRIES = [
  'مصر',
  'السعودية',
  'الإمارات',
  'الكويت',
  'قطر',
  'الأردن',
  'المغرب',
  'الجزائر',
  'تونس',
  'العراق',
  'سلطنة عُمان',
  'البحرين',
  'فلسطين',
  'السودان',
  'اليمن',
  'دولة أخرى',
];

export function CheckoutPageClient() {
  const router = useRouter();
  const { user, isAuthenticated, canAccessDashboard, isLoading: isAuthLoading, logout } = useAuth();
  const { items, isHydrated, cartCurrency, clearCart, toCheckoutPayload, notify } =
    useCart();

  // Stable idempotency key per checkout session to prevent duplicate orders on retries
  const [idempotencyKey] = useState<string>(() => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return `chk-${crypto.randomUUID()}`;
    }
    return `chk-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  });

  const [submitError, setSubmitError] = useState<string | null>(null);

  const payload = useMemo(() => toCheckoutPayload(), [toCheckoutPayload]);

  useEffect(() => {
    if (isHydrated && items.length > 0) {
      trackStoreFunnelEvent({
        eventType: 'CHECKOUT_STARTED',
        currency: cartCurrency,
      });
    }
  }, [isHydrated, items.length, cartCurrency]);

  const {
    data: validatedSummary,
    isLoading: isValidating,
    isError: isValidationError,
    error: validationErrorObj,
  } = useQuery({
    queryKey: ['store', 'checkout-validate', payload.items],
    queryFn: async () => {
      const res = await storeApi.validateOrderItems(payload);
      return res.data;
    },
    enabled: isHydrated && items.length > 0,
    retry: false,
  });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      customerCountry: 'مصر',
      notes: '',
    },
  });

  useEffect(() => {
    if (user) {
      setValue('customerName', user.name || '');
      setValue('customerEmail', user.email || '');
    }
  }, [user, setValue]);

  const checkoutMutation = useMutation({
    mutationFn: async (values: CheckoutFormValues) => {
      const res = await storeApi.submitCheckout({
        customerName: values.customerName,
        customerEmail: values.customerEmail,
        customerPhone: values.customerPhone,
        customerCountry: values.customerCountry,
        notes: values.notes || undefined,
        paymentMethod: 'WHATSAPP',
        idempotencyKey,
        analyticsSessionId: getAnalyticsSessionId(),
        items: payload.items,
      });
      return res.data;
    },
    onSuccess: data => {
      clearCart();
      router.push(
        `/FiveStore/order/success/${encodeURIComponent(data.order.orderNumber)}`,
      );
    },
    onError: (err: unknown) => {
      const message =
        err instanceof Error
          ? err.message
          : 'حدث خطأ أثناء إنشاء الطلب. يرجى المحاولة مرة أخرى.';
      setSubmitError(message);
      notify({
        type: 'error',
        title: 'تعذر إتمام الطلب',
        message,
      });
    },
  });

  if (!isHydrated || isAuthLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Skeleton className="lg:col-span-7 h-96 rounded-2xl" />
        <Skeleton className="lg:col-span-5 h-80 rounded-2xl" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="rounded-3xl border border-primary/30 bg-card p-8 sm:p-12 text-center space-y-5 max-w-xl mx-auto shadow-card">
        <div className="h-14 w-14 rounded-2xl bg-primary/15 border border-primary/25 text-primary flex items-center justify-center mx-auto">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-foreground">
            سجّل دخولك أولاً لإتمام الشراء
          </h2>
          <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
            لإتمام الطلب وحفظ مشترياتك وروابط التنزيل وتراخيصك في حسابك بشكل دائم، يرجى
            تسجيل الدخول أو إنشاء حساب عميل جديد (يستغرق أقل من 30 ثانية).
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/FiveStore/login?redirect=/FiveStore/checkout"
            className="w-full sm:w-auto"
          >
            <Button size="lg" className="w-full font-black">
              تسجيل الدخول
            </Button>
          </Link>
          <Link
            href="/FiveStore/register?redirect=/FiveStore/checkout"
            className="w-full sm:w-auto"
          >
            <Button size="lg" variant="outline" className="w-full font-bold">
              إنشاء حساب جديد
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (canAccessDashboard) {
    return (
      <div className="rounded-3xl border border-amber-500/35 bg-card p-8 sm:p-12 text-center space-y-5 max-w-xl mx-auto shadow-card">
        <div className="h-14 w-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-foreground">
            الشراء متاح لحسابات العملاء فقط
          </h2>
          <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
            أنت مسجّل الدخول حالياً بحساب إداري ({user?.role === 'ADMIN' ? 'مدير' : 'محرر'}).
            لا يمكن إنشاء طلبات شراء من حسابات الإدارة حفاظاً على دقة تقارير المبيعات والطلبات.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link href="/FiveStore/admin" className="w-full sm:w-auto">
            <Button size="lg" className="w-full font-black">
              الانتقال إلى إدارة المتجر
            </Button>
          </Link>
          <Button
            type="button"
            size="lg"
            variant="outline"
            className="w-full sm:w-auto font-bold"
            onClick={async () => {
              await logout();
              router.push('/FiveStore/login?redirect=/FiveStore/checkout');
            }}
          >
            تسجيل الخروج والدخول بحساب عميل
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-border bg-card p-10 sm:p-14 text-center space-y-5 max-w-xl mx-auto">
        <div className="h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mx-auto">
          <ShoppingCart className="h-7 w-7" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-xl font-black text-foreground">
            سلة المشتريات فارغة
          </h2>
          <p className="text-xs sm:text-sm text-foreground-muted">
            أضف منتجاً واحداً على الأقل قبل المتابعة إلى إتمام الطلب.
          </p>
        </div>
        <Link href="/FiveStore" className="inline-block">
          <Button className="font-black">تصفح المتجر</Button>
        </Link>
      </div>
    );
  }

  const activeCurrency = validatedSummary?.currency ?? cartCurrency ?? 'EGP';
  const validationErrMessage =
    validationErrorObj instanceof Error
      ? validationErrorObj.message
      : 'تعذر التحقق من المنتجات. يرجى مراجعة السلة.';

  const onSubmit = (values: CheckoutFormValues) => {
    setSubmitError(null);
    checkoutMutation.mutate(values);
  };

  return (
    <div className="space-y-8">
      {/* Progress Indicator */}
      <ol className="flex flex-wrap items-center gap-3 text-xs font-bold">
        <li className="flex items-center gap-1.5 text-emerald-400">
          <CheckCircle2 className="h-4 w-4" />
          <span>1. السلة</span>
        </li>
        <span className="text-foreground-muted">/</span>
        <li className="flex items-center gap-1.5 text-primary">
          <span className="h-5 w-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-mono">
            2
          </span>
          <span>بيانات العميل وتأكيد الطلب</span>
        </li>
        <span className="text-foreground-muted">/</span>
        <li className="flex items-center gap-1.5 text-foreground-muted">
          <span>3. التواصل عبر واتساب</span>
        </li>
      </ol>

      {isValidationError && (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 text-xs">
            <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-foreground">تعارض في السلة</p>
              <p className="text-foreground-secondary">{validationErrMessage}</p>
            </div>
          </div>
          <Link href="/FiveStore/cart">
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <ArrowRight className="h-3.5 w-3.5" />
              <span>العودة للسلة</span>
            </Button>
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Customer Info Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6"
          noValidate
        >
          <div className="space-y-1 border-b border-border pb-4">
            <h2 className="text-lg font-black text-foreground">بيانات العميل</h2>
            <p className="text-xs text-foreground-muted">
              الشراء متاح للزوار بدون إنشاء حساب. نحتاج فقط بياناتك للتواصل وتسليم الملفات.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="customerName"
                className="block text-xs font-bold text-foreground"
              >
                الاسم الكامل <span className="text-destructive">*</span>
              </label>
              <Input
                id="customerName"
                placeholder="مثال: أحمد محمد"
                {...register('customerName')}
                aria-invalid={Boolean(errors.customerName)}
              />
              {errors.customerName && (
                <p className="text-xs text-destructive">{errors.customerName.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="customerEmail"
                className="block text-xs font-bold text-foreground"
              >
                البريد الإلكتروني <span className="text-destructive">*</span>
              </label>
              <Input
                id="customerEmail"
                type="email"
                dir="ltr"
                placeholder="name@example.com"
                {...register('customerEmail')}
                aria-invalid={Boolean(errors.customerEmail)}
              />
              {errors.customerEmail && (
                <p className="text-xs text-destructive">{errors.customerEmail.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="customerPhone"
                className="block text-xs font-bold text-foreground"
              >
                رقم الواتساب <span className="text-destructive">*</span>
              </label>
              <Input
                id="customerPhone"
                type="tel"
                dir="ltr"
                placeholder="+2010xxxxxxxx"
                {...register('customerPhone')}
                aria-invalid={Boolean(errors.customerPhone)}
              />
              {errors.customerPhone && (
                <p className="text-xs text-destructive">{errors.customerPhone.message}</p>
              )}
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="customerCountry"
                className="block text-xs font-bold text-foreground"
              >
                الدولة <span className="text-destructive">*</span>
              </label>
              <select
                id="customerCountry"
                {...register('customerCountry')}
                className="w-full rounded-xl border border-input bg-surface px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {COUNTRIES.map(c => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {errors.customerCountry && (
                <p className="text-xs text-destructive">
                  {errors.customerCountry.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="notes"
                className="block text-xs font-bold text-foreground"
              >
                ملاحظات إضافية (اختياري)
              </label>
              <Textarea
                id="notes"
                rows={3}
                placeholder="أي تفاصيل أو استفسارات إضافية بخصوص الطلب..."
                {...register('notes')}
              />
              {errors.notes && (
                <p className="text-xs text-destructive">{errors.notes.message}</p>
              )}
            </div>
          </div>

          {/* Payment Info */}
          <div className="rounded-2xl border border-primary/25 bg-primary/5 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-primary">
              <MessageCircle className="h-4 w-4" />
              <span>طريقة الدفع: تأكيد يدوي عبر WhatsApp</span>
            </div>
            <p className="text-xs text-foreground-secondary leading-relaxed">
              بعد إرسال طلبك، تواصل معنا عبر واتساب للحصول على تفاصيل الدفع. سيتم تأكيد
              طلبك وتفعيل روابط التحميل فور مراجعة عملية الدفع.
            </p>
          </div>

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive font-bold"
            >
              {submitError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <Button
              type="submit"
              size="lg"
              disabled={
                checkoutMutation.isPending || isValidating || isValidationError
              }
              className="w-full sm:flex-1 font-black gap-2"
            >
              {checkoutMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>جارٍ تسجيل الطلب...</span>
                </>
              ) : (
                <span>تأكيد وإرسال الطلب</span>
              )}
            </Button>
            <Link href="/FiveStore/cart" className="w-full sm:w-auto">
              <Button type="button" variant="outline" size="lg" className="w-full">
                العودة للسلة
              </Button>
            </Link>
          </div>
        </form>

        {/* Server-Validated Order Summary */}
        <aside className="lg:col-span-5 rounded-2xl border border-border bg-card p-6 space-y-5 sticky top-24 shadow-card">
          <h2 className="text-lg font-black text-foreground border-b border-border pb-3">
            ملخص الطلب
          </h2>

          {isValidating ? (
            <div className="space-y-3">
              <Skeleton className="h-16 w-full rounded-xl" />
              <Skeleton className="h-16 w-full rounded-xl" />
            </div>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto pl-1">
              {(validatedSummary?.items ?? []).map(item => (
                <div
                  key={item.productId}
                  className="flex items-center gap-3 rounded-xl border border-border/70 bg-surface p-3"
                >
                  <div className="relative h-12 w-16 shrink-0 rounded-lg overflow-hidden bg-card border border-border">
                    {item.thumbnail ? (
                      <Image
                        src={item.thumbnail}
                        alt={item.productName}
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
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-black text-foreground truncate">
                      {item.productName}
                    </p>
                    <p className="text-[11px] text-foreground-muted font-mono">
                      الكمية: {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-foreground shrink-0">
                    {formatMinorPrice(item.totalMinor, item.currency)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {validatedSummary && (
            <dl className="space-y-2.5 text-sm border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <dt className="text-foreground-muted">المجموع الفرعي</dt>
                <dd className="font-mono font-bold">
                  {formatMinorPrice(validatedSummary.subtotalMinor, activeCurrency)}
                </dd>
              </div>
              {validatedSummary.discountMinor > 0 && (
                <div className="flex items-center justify-between text-emerald-400">
                  <dt>الخصم</dt>
                  <dd className="font-mono font-bold">
                    -{formatMinorPrice(validatedSummary.discountMinor, activeCurrency)}
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between text-base pt-2 border-t border-border">
                <dt className="font-black text-foreground">الإجمالي النهائي</dt>
                <dd className="text-xl font-black font-mono text-primary">
                  {formatMinorPrice(validatedSummary.totalMinor, activeCurrency)}
                </dd>
              </div>
            </dl>
          )}

          <div className="rounded-xl bg-surface p-3 border border-border/70 flex items-start gap-2.5 text-[11px] text-foreground-secondary leading-relaxed">
            <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>
              الأسعار والإجمالي النهائي محسوبان ومؤكدان مباشرة من الخادم.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
