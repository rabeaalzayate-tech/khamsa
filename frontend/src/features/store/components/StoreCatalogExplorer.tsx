'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  PackageOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { Pagination } from '@/components/ui/Pagination';
import { StoreProductCard } from './StoreProductCard';
import { StoreLoadingSkeleton } from './StoreLoadingSkeleton';
import { useStoreCategories, useStoreProducts } from '../hooks/useStore';
import {
  PRODUCT_TYPE_LABELS,
  type StoreCurrency,
  type StoreProductType,
  type StoreSortOption,
} from '../store.types';
import { cn } from '@/lib/utils/cn';

interface StoreCatalogExplorerProps {
  fixedCategorySlug?: string;
  initialSort?: StoreSortOption;
}

const SORT_OPTIONS: Array<{ value: StoreSortOption; label: string }> = [
  { value: 'newest', label: 'الأحدث' },
  { value: 'best_selling', label: 'الأكثر مبيعاً' },
  { value: 'price_asc', label: 'السعر: من الأقل للأعلى' },
  { value: 'price_desc', label: 'السعر: من الأعلى للأقل' },
  { value: 'oldest', label: 'الأقدم' },
];

export function StoreCatalogExplorer({
  fixedCategorySlug,
  initialSort = 'newest',
}: StoreCatalogExplorerProps) {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>(
    fixedCategorySlug ?? '',
  );
  const [selectedType, setSelectedType] = useState<StoreProductType | ''>('');
  const [selectedCurrency, setSelectedCurrency] = useState<StoreCurrency | ''>('');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sort, setSort] = useState<StoreSortOption>(initialSort);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (fixedCategorySlug !== undefined) {
      setSelectedCategorySlug(fixedCategorySlug);
      setPage(1);
    }
  }, [fixedCategorySlug]);

  const { data: categories = [] } = useStoreCategories();

  const effectiveCategorySlug = fixedCategorySlug ?? selectedCategorySlug;

  const {
    data: productsData,
    isLoading,
    isError,
    refetch,
  } = useStoreProducts({
    page,
    limit: 12,
    search: debouncedSearch || undefined,
    categorySlug: effectiveCategorySlug || undefined,
    productType: selectedType || undefined,
    currency: selectedCurrency || undefined,
    isFeatured: featuredOnly ? true : undefined,
    sort,
  });

  const hasActiveFilters = Boolean(
    debouncedSearch ||
      (!fixedCategorySlug && selectedCategorySlug) ||
      selectedType ||
      selectedCurrency ||
      featuredOnly,
  );

  const clearAllFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    if (!fixedCategorySlug) {
      setSelectedCategorySlug('');
    }
    setSelectedType('');
    setSelectedCurrency('');
    setFeaturedOnly(false);
    setSort('newest');
    setPage(1);
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      {!fixedCategorySlug && (
        <div className="space-y-2.5">
          <h3 className="text-xs font-black text-foreground uppercase tracking-wide">
            التصنيف
          </h3>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => {
                setSelectedCategorySlug('');
                setPage(1);
              }}
              className={cn(
                'w-full text-right px-3 py-2 rounded-xl text-xs font-bold transition-colors',
                !selectedCategorySlug
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground-secondary hover:bg-surface-hover',
              )}
            >
              جميع التصنيفات
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategorySlug(cat.slug);
                  setPage(1);
                }}
                className={cn(
                  'w-full flex items-center justify-between text-right px-3 py-2 rounded-xl text-xs font-bold transition-colors',
                  selectedCategorySlug === cat.slug
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground-secondary hover:bg-surface-hover',
                )}
              >
                <span className="truncate">{cat.name}</span>
                <span className="text-[10px] font-mono opacity-80">
                  {cat._count?.products ?? 0}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Product Type Filter */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-black text-foreground uppercase tracking-wide">
          نوع المنتج
        </h3>
        <select
          aria-label="تصفية حسب نوع المنتج"
          value={selectedType}
          onChange={e => {
            setSelectedType(e.target.value as StoreProductType | '');
            setPage(1);
          }}
          className="w-full rounded-xl border border-input bg-surface px-3 py-2.5 text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">كل الأنواع</option>
          {Object.entries(PRODUCT_TYPE_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* Currency Filter */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-black text-foreground uppercase tracking-wide">
          العملة
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: '', label: 'الكل' },
            { value: 'EGP', label: 'EGP' },
            { value: 'USD', label: 'USD' },
          ].map(opt => (
            <button
              key={opt.label}
              type="button"
              onClick={() => {
                setSelectedCurrency(opt.value as StoreCurrency | '');
                setPage(1);
              }}
              className={cn(
                'px-2.5 py-2 rounded-xl border text-xs font-mono font-bold transition-colors',
                selectedCurrency === opt.value
                  ? 'border-primary bg-primary/15 text-primary'
                  : 'border-border bg-surface text-foreground-secondary hover:bg-surface-hover',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Toggle */}
      <div className="pt-2 border-t border-border/60">
        <label className="flex items-center justify-between cursor-pointer gap-3">
          <span className="text-xs font-bold text-foreground">
            المشاريع المميزة فقط
          </span>
          <input
            type="checkbox"
            checked={featuredOnly}
            onChange={e => {
              setFeaturedOnly(e.target.checked);
              setPage(1);
            }}
            className="h-4 w-4 accent-primary rounded"
          />
        </label>
      </div>

      {hasActiveFilters && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={clearAllFilters}
          className="w-full gap-2 text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>إعادة ضبط الفلاتر</span>
        </Button>
      )}
    </div>
  );

  const products = productsData?.items ?? [];
  const pagination = productsData?.pagination;

  return (
    <div className="space-y-6">
      {/* Top Search & Sort Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3 sm:p-4">
        <div className="relative flex-1">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground-muted pointer-events-none" />
          <Input
            type="search"
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            placeholder="ابحث عن مشروع، تقنية، أو لغة برمجة..."
            aria-label="ابحث في منتجات المتجر"
            className="pr-10"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden gap-2 text-xs shrink-0"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>الفلاتر</span>
          </Button>

          <select
            aria-label="ترتيب المنتجات"
            value={sort}
            onChange={e => {
              setSort(e.target.value as StoreSortOption);
              setPage(1);
            }}
            className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-foreground-muted">الفلاتر النشطة:</span>
          {debouncedSearch && (
            <Badge variant="secondary" className="gap-1.5">
              <span>بحث: {debouncedSearch}</span>
              <button
                type="button"
                aria-label="إزالة فلتر البحث"
                onClick={() => {
                  setSearchInput('');
                  setDebouncedSearch('');
                }}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {!fixedCategorySlug && selectedCategorySlug && (
            <Badge variant="secondary" className="gap-1.5">
              <span>
                التصنيف:{' '}
                {categories.find(c => c.slug === selectedCategorySlug)?.name ??
                  selectedCategorySlug}
              </span>
              <button
                type="button"
                aria-label="إزالة فلتر التصنيف"
                onClick={() => setSelectedCategorySlug('')}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {selectedType && (
            <Badge variant="secondary" className="gap-1.5">
              <span>النوع: {PRODUCT_TYPE_LABELS[selectedType]}</span>
              <button
                type="button"
                aria-label="إزالة فلتر النوع"
                onClick={() => setSelectedType('')}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {selectedCurrency && (
            <Badge variant="secondary" className="gap-1.5">
              <span>العملة: {selectedCurrency}</span>
              <button
                type="button"
                aria-label="إزالة فلتر العملة"
                onClick={() => setSelectedCurrency('')}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {featuredOnly && (
            <Badge variant="gold" className="gap-1.5">
              <span>مميز فقط</span>
              <button
                type="button"
                aria-label="إزالة فلتر المميز"
                onClick={() => setFeaturedOnly(false)}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}

      {/* Main Content Grid with Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 rounded-2xl border border-border bg-card p-5 sticky top-24">
          {renderFilterControls()}
        </aside>

        {/* Products Grid */}
        <div className="lg:col-span-9 space-y-6">
          {isLoading ? (
            <StoreLoadingSkeleton count={6} />
          ) : isError ? (
            <ErrorState
              title="تعذر تحميل المنتجات"
              message="حدث خطأ أثناء جلب المنتجات من الخادم. يرجى المحاولة مرة أخرى."
              onRetry={() => refetch()}
            />
          ) : products.length === 0 ? (
            <EmptyState
              icon={PackageOpen}
              title="لا توجد منتجات مطابقة"
              description="جرب تعديل كلمات البحث أو إزالة بعض الفلاتر لعرض مشاريع أخرى."
              action={
                hasActiveFilters
                  ? { label: 'مسح الفلاتر', onClick: clearAllFilters }
                  : undefined
              }
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {products.map(product => (
                  <StoreProductCard key={product.id} product={product} />
                ))}
              </div>

              {pagination && pagination.totalPages > 1 && (
                <div className="pt-4">
                  <Pagination
                    currentPage={pagination.page}
                    totalPages={pagination.totalPages}
                    onPageChange={nextPage => {
                      setPage(nextPage);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="فلاتر المنتجات"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-full max-w-xs bg-background border-l border-border h-full overflow-y-auto p-5 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h2 className="text-sm font-black text-foreground">تصفية المشاريع</h2>
              <button
                type="button"
                aria-label="إغلاق الفلاتر"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 rounded-lg hover:bg-surface-hover"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderFilterControls()}
            <Button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full font-bold"
            >
              عرض النتائج
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
