'use client';

import React, { useEffect, useRef, useState } from 'react';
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
  ChevronDown,
  LayoutGrid,
  FileText,
  UserCircle2,
} from 'lucide-react';
import { useCart } from '../cart/CartContext';
import { useAuth } from '@/features/auth';
import { cn } from '@/lib/utils/cn';
import { getSoftwareCollectionProducts } from '../software-collection/software-collection.data';

type OpenMenu = 'systems' | 'portal' | null;

export function StoreHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openDrawer } = useCart();
  const { user, isAuthenticated, isAdmin, canAccessDashboard, logout } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const softwareProducts = getSoftwareCollectionProducts();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setMobileOpen(false);
    setOpenMenu(null);
    router.push(
      q ? `/FiveStore/products?search=${encodeURIComponent(q)}` : '/FiveStore/products',
    );
  };

  const isHomeActive = pathname === '/FiveStore';
  const isProductsActive = pathname === '/FiveStore/products';
  const isSystemsActive =
    pathname.startsWith('/FiveStore/products/') && pathname !== '/FiveStore/products';
  const isPoliciesActive = pathname === '/FiveStore/policies';
  const isPortalActive =
    pathname.startsWith('/FiveStore/account') ||
    pathname.startsWith('/FiveStore/order') ||
    pathname.startsWith('/FiveStore/orders') ||
    pathname.startsWith('/FiveStore/my-licenses') ||
    pathname.startsWith('/FiveStore/my-downloads');

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0B]/95 backdrop-blur-xl text-white"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-3">
        {/* 1. Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/FiveStore"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD400] rounded-xl"
          >
            <div className="h-9 w-9 rounded-xl bg-[#FFD400] text-[#0B0B0B] flex items-center justify-center font-black shadow-sm transition-transform group-hover:scale-[1.03]">
              <Store className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <span className="block text-base font-black tracking-tight text-white">
                Five<span className="text-[#FFD400]">Store</span>
              </span>
              <span className="block text-[10px] font-mono tracking-wider text-white/55">
                SOFTWARE MARKETPLACE
              </span>
            </div>
          </Link>

          <Link
            href="/"
            className="hidden 2xl:inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] px-2.5 py-1 text-[11px] font-semibold text-white/65 hover:text-[#00FFCC] transition-colors"
          >
            <span>المنصة التعليمية</span>
            <ArrowUpLeft className="h-3 w-3" />
          </Link>
        </div>

        {/* 2. Primary Desktop Navigation */}
        <nav
          className="hidden xl:flex items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-1"
          aria-label="التنقل الرئيسي في المتجر"
        >
          <Link
            href="/FiveStore"
            className={cn(
              'px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap',
              isHomeActive
                ? 'bg-[#FFD400] text-[#0B0B0B] font-black'
                : 'text-white/80 hover:text-white hover:bg-white/5',
            )}
          >
            الرئيسية
          </Link>

          {/* Software Systems Mega-Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(prev => (prev === 'systems' ? null : 'systems'))}
              aria-expanded={openMenu === 'systems'}
              aria-haspopup="menu"
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap cursor-pointer',
                isSystemsActive || openMenu === 'systems'
                  ? 'bg-[#FFD400]/15 text-[#FFD400]'
                  : 'text-white/80 hover:text-white hover:bg-white/5',
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>الأنظمة البرمجية</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform',
                  openMenu === 'systems' && 'rotate-180',
                )}
              />
            </button>

            {openMenu === 'systems' && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-3 w-[340px] rounded-2xl border border-white/15 bg-[#12141A] p-2.5 shadow-2xl space-y-1"
              >
                <div className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-white/45">
                  FiveCode Software Collection
                </div>
                {softwareProducts.map(item => (
                  <Link
                    key={item.slug}
                    href={`/FiveStore/products/${item.slug}`}
                    role="menuitem"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 hover:bg-white/5 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.theme.primaryHex }}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-black text-white group-hover:text-[#FFD400] transition-colors">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-white/55 truncate">
                          {item.category.ar}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-white/40 group-hover:text-white/75 shrink-0">
                      عرض ←
                    </span>
                  </Link>
                ))}
                <div className="pt-1.5 mt-1.5 border-t border-white/10">
                  <Link
                    href="/FiveStore/products"
                    role="menuitem"
                    onClick={() => setOpenMenu(null)}
                    className="block text-center rounded-xl bg-white/5 hover:bg-white/10 py-2 text-xs font-bold text-[#FFD400] transition-colors"
                  >
                    استعراض كل المنتجات والتصنيفات
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/FiveStore/products"
            className={cn(
              'px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap',
              isProductsActive
                ? 'bg-[#FFD400] text-[#0B0B0B] font-black'
                : 'text-white/80 hover:text-white hover:bg-white/5',
            )}
          >
            كل المنتجات
          </Link>

          <Link
            href="/FiveStore/policies"
            className={cn(
              'px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap',
              isPoliciesActive
                ? 'bg-[#FFD400] text-[#0B0B0B] font-black'
                : 'text-white/80 hover:text-white hover:bg-white/5',
            )}
          >
            السياسات
          </Link>
        </nav>

        {/* 3. Right/End Action Cluster: Search + Customer Portal + Cart + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Compact Search */}
          <form onSubmit={handleSearch} className="hidden 2xl:flex items-center relative">
            <input
              type="search"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="ابحث عن نظام أو منتج..."
              aria-label="ابحث في المتجر"
              className="w-52 h-9 rounded-xl bg-white/5 border border-white/10 pr-3 pl-9 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD400] transition-colors"
            />
            <button
              type="submit"
              aria-label="تنفيذ البحث"
              className="absolute left-2.5 text-white/50 hover:text-[#FFD400] transition-colors"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Role-Aware Portal / Login / Store Admin CTA */}
          <div className="relative hidden sm:block">
            {!isAuthenticated ? (
              <Link
                href="/FiveStore/login"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#FFD400]/40 text-xs font-bold text-white transition-colors whitespace-nowrap"
              >
                <UserCircle2 className="h-4 w-4 text-[#FFD400]" />
                <span>تسجيل الدخول</span>
              </Link>
            ) : canAccessDashboard ? (
              <Link
                href="/FiveStore/admin"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border border-[#FFD400]/40 bg-[#FFD400]/10 hover:bg-[#FFD400]/20 text-xs font-black text-[#FFD400] transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>إدارة المتجر</span>
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setOpenMenu(prev => (prev === 'portal' ? null : 'portal'))}
                  aria-expanded={openMenu === 'portal'}
                  aria-haspopup="menu"
                  className={cn(
                    'inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap',
                    isPortalActive || openMenu === 'portal'
                      ? 'border-[#FFD400]/40 bg-[#FFD400]/10 text-[#FFD400]'
                      : 'border-white/15 bg-white/5 text-white/85 hover:text-white hover:bg-white/10',
                  )}
                >
                  <UserCircle2 className="h-4 w-4" />
                  <span>بوابة العميل</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 transition-transform',
                      openMenu === 'portal' && 'rotate-180',
                    )}
                  />
                </button>

                {openMenu === 'portal' && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full mt-3 w-56 rounded-2xl border border-white/15 bg-[#12141A] p-2 shadow-2xl space-y-1 text-xs"
                  >
                    {user && (
                      <div className="px-3 py-2 mb-1 rounded-xl bg-white/[0.04] border border-white/10">
                        <p className="font-black text-white truncate">{user.name}</p>
                        <p className="text-[10px] font-mono text-white/50 truncate">{user.email}</p>
                      </div>
                    )}

                    <Link
                      href="/FiveStore/account/purchases"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-black text-[#FFD400] bg-[#FFD400]/10 hover:bg-[#FFD400]/15"
                    >
                      <UserCircle2 className="h-4 w-4 text-[#FFD400]" />
                      <span>مشترياتي وحسابي</span>
                    </Link>
                    <Link
                      href="/FiveStore/orders/track"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-bold text-white/85 hover:bg-white/5 hover:text-white"
                    >
                      <Package className="h-4 w-4 text-[#FFD400]" />
                      <span>تتبع طلباتي</span>
                    </Link>
                    <Link
                      href="/FiveStore/my-licenses"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-bold text-white/85 hover:bg-white/5 hover:text-white"
                    >
                      <KeyRound className="h-4 w-4 text-[#00FFCC]" />
                      <span>تراخيصي البرمجية</span>
                    </Link>
                    <Link
                      href="/FiveStore/my-downloads"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-bold text-white/85 hover:bg-white/5 hover:text-white"
                    >
                      <Download className="h-4 w-4 text-[#FFD400]" />
                      <span>مكتبة التنزيلات</span>
                    </Link>
                    <Link
                      href="/FiveStore/policies"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-bold text-white/85 hover:bg-white/5 hover:text-white"
                    >
                      <FileText className="h-4 w-4 text-white/60" />
                      <span>سياسات المتجر</span>
                    </Link>

                    <div className="pt-1.5 mt-1.5 border-t border-white/10 space-y-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setOpenMenu(null);
                          void logout('/FiveStore');
                        }}
                        className="w-full text-right rounded-xl px-3 py-2 font-bold text-red-400 hover:bg-red-500/10 cursor-pointer"
                      >
                        تسجيل الخروج
                      </button>
                      <Link
                        href="/"
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 font-semibold text-white/65 hover:bg-white/5 hover:text-[#00FFCC]"
                      >
                        <span>الموقع التعليمي</span>
                        <ArrowUpLeft className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Primary Cart CTA */}
          <button
            type="button"
            onClick={openDrawer}
            aria-label="سلة المشتريات"
            className="relative inline-flex items-center gap-2 h-9 px-3.5 rounded-xl bg-[#FFD400] text-[#0B0B0B] font-black text-xs hover:bg-[#ffdf38] transition-colors cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">السلة</span>
            {itemCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-[#0B0B0B] text-[#FFD400] text-[10px] font-mono font-black">
                {itemCount}
              </span>
            )}
          </button>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-label={mobileOpen ? 'إغلاق قائمة المتجر' : 'فتح قائمة المتجر'}
            aria-expanded={mobileOpen}
            className="xl:hidden h-9 w-9 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white/85 hover:text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#0F1116] px-4 py-5 space-y-5 max-h-[calc(100dvh-5rem)] overflow-y-auto">
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="relative">
            <input
              type="search"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="ابحث عن نظام أو منتج..."
              aria-label="بحث في المتجر"
              className="w-full h-10 rounded-xl bg-white/5 border border-white/15 pr-3.5 pl-10 text-xs text-white placeholder:text-white/40 focus:border-[#FFD400] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="بحث"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-[#FFD400]"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Core Links */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
            <Link
              href="/FiveStore"
              onClick={() => setMobileOpen(false)}
              className={cn(
                'py-2.5 rounded-xl border',
                isHomeActive
                  ? 'bg-[#FFD400] text-[#0B0B0B] border-[#FFD400] font-black'
                  : 'bg-white/5 text-white/85 border-white/10',
              )}
            >
              الرئيسية
            </Link>
            <Link
              href="/FiveStore/products"
              onClick={() => setMobileOpen(false)}
              className={cn(
                'py-2.5 rounded-xl border',
                isProductsActive
                  ? 'bg-[#FFD400] text-[#0B0B0B] border-[#FFD400] font-black'
                  : 'bg-white/5 text-white/85 border-white/10',
              )}
            >
              كل المنتجات
            </Link>
            <Link
              href="/FiveStore/policies"
              onClick={() => setMobileOpen(false)}
              className={cn(
                'py-2.5 rounded-xl border',
                isPoliciesActive
                  ? 'bg-[#FFD400] text-[#0B0B0B] border-[#FFD400] font-black'
                  : 'bg-white/5 text-white/85 border-white/10',
              )}
            >
              السياسات
            </Link>
          </div>

          {/* Software Collection Quick Links */}
          <div className="space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-wider text-white/45 px-1">
              الأنظمة البرمجية (FiveCode Collection)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {softwareProducts.map(item => (
                <Link
                  key={item.slug}
                  href={`/FiveStore/products/${item.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.theme.primaryHex }}
                  />
                  <span className="font-black text-white">{item.name}</span>
                  <span className="text-[11px] text-white/55 truncate">
                    — {item.category.ar}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Role-Aware Account / Login / Admin Section */}
          <div className="pt-3 border-t border-white/10 space-y-2.5">
            {!isAuthenticated ? (
              <div className="grid grid-cols-2 gap-2 text-center text-xs font-bold">
                <Link
                  href="/FiveStore/login"
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 rounded-xl bg-[#FFD400] text-[#0B0B0B] font-black"
                >
                  تسجيل الدخول
                </Link>
                <Link
                  href="/FiveStore/register"
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 rounded-xl bg-white/5 border border-white/15 text-white"
                >
                  إنشاء حساب
                </Link>
              </div>
            ) : canAccessDashboard ? (
              <Link
                href="/FiveStore/admin"
                onClick={() => setMobileOpen(false)}
                className="w-full py-2.5 rounded-xl bg-[#FFD400]/15 border border-[#FFD400]/40 text-[#FFD400] font-black text-xs flex items-center justify-center gap-2"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>إدارة المتجر</span>
              </Link>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px] font-bold">
                <Link
                  href="/FiveStore/account/purchases"
                  onClick={() => setMobileOpen(false)}
                  className="p-2.5 rounded-xl bg-[#FFD400]/10 border border-[#FFD400]/30 text-[#FFD400] flex flex-col items-center gap-1"
                >
                  <UserCircle2 className="h-4 w-4 text-[#FFD400]" />
                  <span>مشترياتي</span>
                </Link>
                <Link
                  href="/FiveStore/orders/track"
                  onClick={() => setMobileOpen(false)}
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center gap-1"
                >
                  <Package className="h-4 w-4 text-[#FFD400]" />
                  <span>تتبع الطلب</span>
                </Link>
                <Link
                  href="/FiveStore/my-licenses"
                  onClick={() => setMobileOpen(false)}
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center gap-1"
                >
                  <KeyRound className="h-4 w-4 text-[#00FFCC]" />
                  <span>تراخيصي</span>
                </Link>
                <Link
                  href="/FiveStore/my-downloads"
                  onClick={() => setMobileOpen(false)}
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center gap-1"
                >
                  <Download className="h-4 w-4 text-[#FFD400]" />
                  <span>التنزيلات</span>
                </Link>
              </div>
            )}

            <div className="flex items-center justify-between gap-2 pt-1 text-xs">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1 text-white/65 hover:text-[#00FFCC] font-semibold"
              >
                <span>العودة للموقع التعليمي</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
              {isAuthenticated && isAdmin && (
                <Link
                  href="/FiveStore/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1 text-[#FFD400] font-black"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>إدارة المتجر</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
