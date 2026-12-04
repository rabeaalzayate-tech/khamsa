'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  DollarSign,
  ShoppingBag,
  CheckCircle2,
  Clock,
  Package,
  Users,
  Download,
  BarChart3,
  ArrowLeft,
  TrendingUp,
  Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import { formatMinorPrice } from '../../store.types';
import {
  getOrderStatusBadgeVariant,
  getPaymentStatusBadgeVariant,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  type StoreOrderStatus,
} from '../../orders/order.utils';

const PERIODS = [
  { value: 'today', label: 'اليوم' },
  { value: '7d', label: 'آخر 7 أيام' },
  { value: '30d', label: 'آخر 30 يوماً' },
  { value: '90d', label: 'آخر 90 يوماً' },
  { value: 'this_month', label: 'هذا الشهر' },
  { value: 'prev_month', label: 'الشهر السابق' },
  { value: 'year', label: 'هذا العام' },
  { value: 'all', label: 'كل الفترات' },
  { value: 'custom', label: 'نطاق مخصص' },
];

const CSV_REPORTS = [
  { value: 'orders', label: 'تقرير الطلبات' },
  { value: 'revenue', label: 'تقرير الإيرادات' },
  { value: 'products', label: 'أداء المنتجات' },
  { value: 'customers', label: 'ملخص العملاء' },
  { value: 'downloads', label: 'تقرير التنزيلات' },
] as const;

export function StoreAnalyticsView({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const [period, setPeriod] = useState('30d');
  const [currencyFilter, setCurrencyFilter] = useState<'ALL' | 'EGP' | 'USD'>('ALL');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [granularity, setGranularity] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [csvReport, setCsvReport] = useState<
    'revenue' | 'orders' | 'products' | 'customers' | 'downloads'
  >('orders');
  const [isExporting, setIsExporting] = useState(false);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'store', 'analytics', period, currencyFilter, dateFrom, dateTo],
    queryFn: async () => {
      const res = await storeAdminApi.getAnalytics({
        period,
        currency: currencyFilter,
        dateFrom: period === 'custom' && dateFrom ? dateFrom : undefined,
        dateTo: period === 'custom' && dateTo ? dateTo : undefined,
      });
      return res.data;
    },
    staleTime: 60 * 1000,
  });

  const handleExportCsv = async () => {
    try {
      setIsExporting(true);
      const blob = await storeAdminApi.exportOrdersCsv({
        report: csvReport,
        period,
        currency: currencyFilter,
        dateFrom: period === 'custom' && dateFrom ? dateFrom : undefined,
        dateTo: period === 'custom' && dateTo ? dateTo : undefined,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fivecode-${csvReport}-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsExporting(false);
    }
  };

  const seriesRows =
    granularity === 'weekly'
      ? (data?.revenueByWeek ?? []).map(w => ({
          label: w.week,
          egpMinor: w.egpMinor,
          usdMinor: w.usdMinor,
          paidOrders: w.paidOrders,
        }))
      : granularity === 'monthly'
        ? (data?.revenueByMonth ?? []).map(m => ({
            label: m.month,
            egpMinor: m.egpMinor,
            usdMinor: m.usdMinor,
            paidOrders: m.paidOrders,
          }))
        : (data?.revenueSeries ?? []).map(d => ({
            label: d.date,
            egpMinor: d.egpMinor,
            usdMinor: d.usdMinor,
            paidOrders: d.paidOrders,
          }));

  const maxBarValue = Math.max(
    1,
    ...seriesRows.map(r => Math.max(r.egpMinor, r.usdMinor)),
  );

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground">{title}</h1>
          <p className="text-xs sm:text-sm text-foreground-muted">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="تصفية الفترة الزمنية"
            value={period}
            onChange={e => setPeriod(e.target.value)}
            className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold text-foreground"
          >
            {PERIODS.map(p => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>

          <select
            aria-label="تصفية العملة"
            value={currencyFilter}
            onChange={e => setCurrencyFilter(e.target.value as 'ALL' | 'EGP' | 'USD')}
            className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold text-foreground"
          >
            <option value="ALL">كل العملات</option>
            <option value="EGP">EGP فقط</option>
            <option value="USD">USD فقط</option>
          </select>

          {period === 'custom' && (
            <>
              <input
                type="date"
                aria-label="من تاريخ"
                value={dateFrom}
                onChange={e => setDateFrom(e.target.value)}
                className="rounded-xl border border-input bg-surface px-2.5 py-1.5 text-xs"
              />
              <input
                type="date"
                aria-label="إلى تاريخ"
                value={dateTo}
                onChange={e => setDateTo(e.target.value)}
                className="rounded-xl border border-input bg-surface px-2.5 py-1.5 text-xs"
              />
            </>
          )}

          <div className="flex items-center gap-1.5 rounded-xl border border-border bg-surface p-1">
            <select
              aria-label="نوع تقرير CSV"
              value={csvReport}
              onChange={e =>
                setCsvReport(
                  e.target.value as
                    | 'revenue'
                    | 'orders'
                    | 'products'
                    | 'customers'
                    | 'downloads',
                )
              }
              className="bg-transparent px-2 py-1 text-xs font-bold focus:outline-none"
            >
              {CSV_REPORTS.map(r => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isExporting}
              onClick={handleExportCsv}
              className="gap-1.5 text-xs font-bold"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isExporting ? 'جارٍ...' : 'CSV'}</span>
            </Button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
      ) : isError || !data ? (
        <ErrorState title="تعذر تحميل إحصائيات المتجر" onRetry={() => refetch()} />
      ) : (
        <>
          {/* Separated Currency Revenue KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(currencyFilter === 'ALL' || currencyFilter === 'EGP') && (
              <div className="rounded-2xl border border-primary/30 bg-card p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground-muted">
                    إجمالي الإيرادات المدفوعة (EGP)
                  </span>
                  <div className="flex items-center gap-2">
                    {data.revenueByCurrency.EGP.growthPercent !== null && (
                      <Badge
                        variant={
                          data.revenueByCurrency.EGP.growthPercent >= 0
                            ? 'success'
                            : 'danger'
                        }
                        size="sm"
                        className="font-mono"
                      >
                        {data.revenueByCurrency.EGP.growthPercent >= 0 ? '+' : ''}
                        {data.revenueByCurrency.EGP.growthPercent}%
                      </Badge>
                    )}
                    <DollarSign className="h-4 w-4 text-primary" />
                  </div>
                </div>
                <p className="text-2xl font-black font-mono text-primary">
                  {formatMinorPrice(data.revenueByCurrency.EGP.totalMinor, 'EGP')}
                </p>
                <p className="text-[11px] text-foreground-muted font-mono">
                  {data.revenueByCurrency.EGP.paidOrdersCount} طلب مدفوع • متوسط الطلب:{' '}
                  {formatMinorPrice(
                    data.revenueByCurrency.EGP.averageOrderValueMinor,
                    'EGP',
                  )}
                </p>
              </div>
            )}

            {(currencyFilter === 'ALL' || currencyFilter === 'USD') && (
              <div className="rounded-2xl border border-emerald-500/30 bg-card p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground-muted">
                    إجمالي الإيرادات المدفوعة (USD)
                  </span>
                  <div className="flex items-center gap-2">
                    {data.revenueByCurrency.USD.growthPercent !== null && (
                      <Badge
                        variant={
                          data.revenueByCurrency.USD.growthPercent >= 0
                            ? 'success'
                            : 'danger'
                        }
                        size="sm"
                        className="font-mono"
                      >
                        {data.revenueByCurrency.USD.growthPercent >= 0 ? '+' : ''}
                        {data.revenueByCurrency.USD.growthPercent}%
                      </Badge>
                    )}
                    <DollarSign className="h-4 w-4 text-emerald-400" />
                  </div>
                </div>
                <p className="text-2xl font-black font-mono text-emerald-400">
                  {formatMinorPrice(data.revenueByCurrency.USD.totalMinor, 'USD')}
                </p>
                <p className="text-[11px] text-foreground-muted font-mono">
                  {data.revenueByCurrency.USD.paidOrdersCount} طلب مدفوع • متوسط الطلب:{' '}
                  {formatMinorPrice(
                    data.revenueByCurrency.USD.averageOrderValueMinor,
                    'USD',
                  )}
                </p>
              </div>
            )}
          </div>

          {/* Operational KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
            {[
              { label: 'إجمالي الطلبات', val: data.summary.totalOrders, icon: ShoppingBag },
              { label: 'الطلبات المدفوعة', val: data.summary.paidOrders, icon: CheckCircle2 },
              { label: 'بانتظار الدفع', val: data.summary.pendingOrders, icon: Clock },
              { label: 'وحدات مباعة', val: data.summary.totalProductsSold, icon: Package },
              { label: 'العملاء', val: data.customerMetrics.totalCustomers, icon: Users },
              {
                label: 'روابط تنزيل مُصدرة',
                val: data.downloadMetrics.downloadLinksIssued,
                icon: Download,
              },
            ].map(kpi => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-border bg-card p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-foreground-muted">
                    <span className="text-[11px] font-bold">{kpi.label}</span>
                    <Icon className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <p className="text-xl font-black font-mono text-foreground">{kpi.val}</p>
                </div>
              );
            })}
          </div>

          {/* Funnel & Revenue Trend */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Revenue Trend Chart */}
            <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-black text-foreground flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span>اتجاه الإيرادات (الطلبات المدفوعة فقط)</span>
                </h2>
                <div className="flex rounded-xl border border-border bg-surface p-0.5 text-[11px] font-bold">
                  {(
                    [
                      { k: 'daily', l: 'يومي' },
                      { k: 'weekly', l: 'أسبوعي' },
                      { k: 'monthly', l: 'شهري' },
                    ] as const
                  ).map(g => (
                    <button
                      key={g.k}
                      type="button"
                      onClick={() => setGranularity(g.k)}
                      className={`px-2.5 py-1 rounded-lg transition-colors ${
                        granularity === g.k
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground-muted hover:text-foreground'
                      }`}
                    >
                      {g.l}
                    </button>
                  ))}
                </div>
              </div>

              {seriesRows.length === 0 ? (
                <p className="text-xs text-foreground-muted py-10 text-center">
                  لا توجد بيانات مبيعات مدفوعة في هذه الفترة.
                </p>
              ) : (
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {seriesRows.map(row => (
                    <div key={row.label} className="space-y-1 text-xs">
                      <div className="flex items-center justify-between font-mono">
                        <span className="font-bold text-foreground">{row.label}</span>
                        <div className="flex items-center gap-3">
                          {row.egpMinor > 0 && (
                            <span className="text-primary font-bold">
                              {formatMinorPrice(row.egpMinor, 'EGP')}
                            </span>
                          )}
                          {row.usdMinor > 0 && (
                            <span className="text-emerald-400 font-bold">
                              {formatMinorPrice(row.usdMinor, 'USD')}
                            </span>
                          )}
                          <span className="text-foreground-muted">
                            ({row.paidOrders} طلب)
                          </span>
                        </div>
                      </div>
                      <div className="h-2 w-full rounded-full bg-surface overflow-hidden flex gap-1">
                        {row.egpMinor > 0 && (
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{
                              width: `${Math.max(4, Math.round((row.egpMinor / maxBarValue) * 100))}%`,
                            }}
                          />
                        )}
                        {row.usdMinor > 0 && (
                          <div
                            className="h-full bg-emerald-400 rounded-full"
                            style={{
                              width: `${Math.max(4, Math.round((row.usdMinor / maxBarValue) * 100))}%`,
                            }}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Conversion Funnel */}
            <div className="lg:col-span-5 rounded-2xl border border-border bg-card p-5 space-y-4">
              <h2 className="text-sm font-black text-foreground flex items-center gap-2">
                <Filter className="h-4 w-4 text-primary" />
                <span>قمع التحويل (Purchase Funnel)</span>
              </h2>
              <div className="space-y-3 text-xs">
                {[
                  { label: 'مشاهدات المنتجات (Sessions)', val: data.funnel.productViews },
                  { label: 'إضافة للسلة (Sessions)', val: data.funnel.addToCart },
                  { label: 'بدء إتمام الطلب (Sessions)', val: data.funnel.checkoutStarted },
                  { label: 'طلبات مسجلة', val: data.funnel.ordersCreated },
                  { label: 'طلبات مدفوعة مؤكدة', val: data.funnel.paidOrders },
                ].map(step => (
                  <div
                    key={step.label}
                    className="flex items-center justify-between rounded-xl bg-surface px-3.5 py-2.5 border border-border/60"
                  >
                    <span className="font-bold text-foreground-secondary">{step.label}</span>
                    <span className="font-mono font-black text-foreground">{step.val}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-border grid grid-cols-3 gap-2 text-center text-[11px]">
                <div className="rounded-xl bg-surface p-2">
                  <p className="text-foreground-muted">معدل السلة</p>
                  <p className="font-mono font-black text-primary">
                    {data.funnel.addToCartRate !== null
                      ? `${data.funnel.addToCartRate}%`
                      : '—'}
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-2">
                  <p className="text-foreground-muted">إتمام الطلب</p>
                  <p className="font-mono font-black text-primary">
                    {data.funnel.checkoutCompletionRate !== null
                      ? `${data.funnel.checkoutCompletionRate}%`
                      : '—'}
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-2">
                  <p className="text-foreground-muted">تأكيد الدفع</p>
                  <p className="font-mono font-black text-emerald-400">
                    {data.funnel.paymentConversionRate !== null
                      ? `${data.funnel.paymentConversionRate}%`
                      : '—'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Aggregate & Download Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 rounded-2xl border border-border bg-card p-5 space-y-4">
              <h2 className="text-sm font-black text-foreground">
                مؤشرات العملاء الإجمالية
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-surface p-3 border border-border/60">
                  <p className="text-foreground-muted">عملاء جدد</p>
                  <p className="text-lg font-black font-mono">
                    {data.customerMetrics.newCustomers}
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-3 border border-border/60">
                  <p className="text-foreground-muted">عملاء عائدون</p>
                  <p className="text-lg font-black font-mono">
                    {data.customerMetrics.returningCustomers}
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-3 border border-border/60">
                  <p className="text-foreground-muted">معدل التكرار</p>
                  <p className="text-lg font-black font-mono text-primary">
                    {data.customerMetrics.repeatPurchaseRate !== null
                      ? `${data.customerMetrics.repeatPurchaseRate}%`
                      : '—'}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-border bg-card p-5 space-y-4">
              <h2 className="text-sm font-black text-foreground">
                نشاط التنزيلات (Download Link Issued)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="rounded-xl bg-surface p-3 border border-border/60">
                  <p className="text-foreground-muted">روابط مُصدرة</p>
                  <p className="text-lg font-black font-mono text-primary">
                    {data.downloadMetrics.downloadLinksIssued}
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-3 border border-border/60">
                  <p className="text-foreground-muted">مستنفدة</p>
                  <p className="text-lg font-black font-mono">
                    {data.downloadMetrics.exhaustedEntitlements}
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-3 border border-border/60">
                  <p className="text-foreground-muted">منتهية</p>
                  <p className="text-lg font-black font-mono">
                    {data.downloadMetrics.expiredEntitlements}
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-3 border border-border/60">
                  <p className="text-foreground-muted">موقوفة</p>
                  <p className="text-lg font-black font-mono text-destructive">
                    {data.downloadMetrics.revokedEntitlements}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Orders by Status & Best Sellers & Recent Orders */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 rounded-2xl border border-border bg-card p-5 space-y-3">
              <h2 className="text-sm font-black text-foreground">توزيع حالات الطلبات</h2>
              <div className="space-y-2">
                {Object.entries(data.ordersByStatus).map(([status, count]) => (
                  <div
                    key={status}
                    className="flex items-center justify-between rounded-xl bg-surface px-3 py-2 border border-border/60 text-xs"
                  >
                    <Badge variant={getOrderStatusBadgeVariant(status as StoreOrderStatus)}>
                      {ORDER_STATUS_LABELS[status as StoreOrderStatus] ?? status}
                    </Badge>
                    <span className="font-mono font-black text-foreground">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-border bg-card p-5 space-y-3">
              <h2 className="text-sm font-black text-foreground flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                <span>أفضل المشاريع مبيعاً</span>
              </h2>
              {data.bestSellingProducts.length === 0 ? (
                <p className="text-xs text-foreground-muted py-6 text-center">
                  لا توجد بيانات كافية بعد.
                </p>
              ) : (
                <div className="space-y-2">
                  {data.bestSellingProducts.slice(0, 6).map(prod => (
                    <div
                      key={prod.productId}
                      className="flex items-center justify-between gap-2 rounded-xl bg-surface p-2.5 border border-border/60 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold truncate">{prod.productName}</p>
                        <p className="text-[10px] font-mono text-foreground-muted">
                          مبيعات: {prod.unitsSold} • مشاهدات: {prod.views}
                        </p>
                      </div>
                      <span className="font-mono font-bold text-primary shrink-0">
                        {prod.egpMinor > 0
                          ? formatMinorPrice(prod.egpMinor, 'EGP')
                          : formatMinorPrice(prod.usdMinor, 'USD')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-black text-foreground">أحدث الطلبات</h2>
                <Link
                  href="/FiveStore/admin/orders"
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                >
                  <span>الكل</span>
                  <ArrowLeft className="h-3 w-3" />
                </Link>
              </div>
              <div className="space-y-2">
                {data.recentOrders.slice(0, 6).map(order => (
                  <Link
                    key={order.id}
                    href={`/FiveStore/admin/orders/${order.id}`}
                    className="flex items-center justify-between gap-2 rounded-xl bg-surface p-2.5 border border-border/60 hover:border-primary/40 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-mono font-bold text-primary">
                        {order.orderNumber}
                      </p>
                      <p className="truncate">{order.customerName}</p>
                    </div>
                    <Badge
                      variant={getPaymentStatusBadgeVariant(order.paymentStatus)}
                      size="sm"
                    >
                      {PAYMENT_STATUS_LABELS[order.paymentStatus]}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
