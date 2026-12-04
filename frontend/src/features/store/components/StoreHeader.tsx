'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ShoppingCart,
  Search,
  Package,
  KeyRound,
  Download,
  Menu,
  X,
  ArrowUpLeft,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { useCart } from '../cart/CartContext';
import { useAuth } from '@/features/auth';
import { cn } from '@/lib/utils/cn';

const STORE_NAV_ITEMS = [
  { label: 'المتجر', href: '/FiveStore', exact: true },
  { label: 'كل المنتجات', href: '/FiveStore/products', exact: false },
  {
    label: 'الأنظمة البرمجية',
    href: '/FiveStore/products?productType=SOFTWARE_SYSTEM',
    exact: false,
  },
  {
    label: 'قوالب وأصول رقمية',
    href: '/FiveStore/products?productType=VIDEO_TEMPLATE',
    exact: false,
  },
  {
    label: 'الخدمات المخصصة',
    href: '/FiveStore/products?productType=CUSTOM_SOFTWARE',
    exact: false,
  },
];

export function StoreHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openDrawer } = useCart();
  const { isAuthenticated, isAdmin } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setMobileOpen(false);
    router.push(
      q ? `/FiveStore/products?search=${encodeURIComponent(q)}` : '/FiveStore/products',
    );
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0B]/95 backdrop-blur-md text-white"
      dir="rtl"
    >
      {/* Top utility bar */}
      <div className="border-b border-white/5 bg-[#0B0B0B] text-[11px] text-white/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#00FFCC] font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00FFCC]" />
              <span>FiveStore Marketplace</span>
            </span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="hidden sm:inline">
              أنظمة برمجية، قوالب مونتاج، وتراخيص رقمية موثّقة
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/FiveStore/order/track"
              className="hover:text-[#FFD400] transition-colors font-semibold"
            >
              تتبع طلباتي
            </Link>
            <Link
              href="/FiveStore/my-licenses"
              className="hover:text-[#FFD400] transition-colors font-semibold"
            >
              تراخيصي
            </Link>
            <Link
              href="/FiveStore/my-downloads"
              className="hidden sm:inline hover:text-[#FFD400] transition-colors font-semibold"
            >
              التنزيلات
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-white/60 hover:text-[#00FFCC] transition-colors"
            >
              <span>الموقع التعليمي</span>
              <ArrowUpLeft className="h-3 w-3" />
            </Link>
            {isAuthenticated && isAdmin && (
              <Link
                href="/FiveStore/admin"
                className="inline-flex items-center gap-1 text-[#FFD400] font-bold hover:underline"
              >
                <ShieldCheck className="h-3 w-3" />
                <span>إدارة المتجر</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Store Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 xl:gap-4">
        {/* Brand */}
        <Link href="/FiveStore" className="flex items-center gap-2.5 shrink-0">
          <div className="h-9 w-9 rounded-xl bg-[#FFD400] text-[#0B0B0B] flex items-center justify-center font-black shadow-sm">
            <Store className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-black tracking-tight text-white">
              Five<span className="text-[#FFD400]">Store</span>
            </span>
            <span className="block text-[10px] font-mono text-[#00FFCC]">
              DIGITAL &amp; SOFTWARE
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="تصفح المتجر">
          {STORE_NAV_ITEMS.map(item => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href.split('?')[0]) &&
                item.href.split('?')[0] !== '/FiveStore';
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-2 xl:px-3 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap',
                  active
                    ? 'bg-[#FFD400]/15 text-[#FFD400] border border-[#FFD400]/30'
                    : 'text-white/80 hover:text-white hover:bg-white/5',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
            <input
              type="search"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="ابحث عن نظام أو قالب..."
              className="w-36 lg:w-40 xl:w-64 h-9 rounded-xl bg-white/5 border border-white/10 pr-3 pl-9 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD400]"
            />
            <button
              type="submit"
              aria-label="بحث في المتجر"
              className="absolute left-2.5 text-white/50 hover:text-[#FFD400]"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="سلة المشتريات"
            className="relative inline-flex items-center gap-2 h-9 px-3.5 rounded-xl bg-[#FFD400] text-[#0B0B0B] font-black text-xs hover:bg-[#FFD400]/90 transition-colors cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">السلة</span>
            {itemCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-[#0B0B0B] text-[#FFD400] text-[10px] font-mono font-black">
                {itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-label="قائمة المتجر"
            className="lg:hidden h-9 w-9 rounded-xl border border-white/15 flex items-center justify-center text-white/80 hover:text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B0B0B] px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="search"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="ابحث عن منتج..."
              className="w-full h-10 rounded-xl bg-white/5 border border-white/15 pr-3 pl-9 text-xs text-white"
            />
            <button
              type="submit"
              aria-label="بحث"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <div className="grid grid-cols-1 gap-1">
            {STORE_NAV_ITEMS.map(item => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-xs font-bold text-white/85 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
            <Link
              href="/FiveStore/order/track"
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-xl bg-white/5 flex flex-col items-center gap-1"
            >
              <Package className="h-3.5 w-3.5 text-[#FFD400]" />
              <span>طلباتي</span>
            </Link>
            <Link
              href="/FiveStore/my-licenses"
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-xl bg-white/5 flex flex-col items-center gap-1"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#00FFCC]" />
              <span>تراخيصي</span>
            </Link>
            <Link
              href="/FiveStore/my-downloads"
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-xl bg-white/5 flex flex-col items-center gap-1"
            >
              <Download className="h-3.5 w-3.5 text-[#FFD400]" />
              <span>التنزيلات</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
