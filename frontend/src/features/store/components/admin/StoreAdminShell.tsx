'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  FolderKanban,
  ShoppingBag,
  CreditCard,
  Users,
  KeyRound,
  Download,
  MessageSquareQuote,
  BarChart3,
  Settings,
  Store,
  LogOut,
  Menu,
  X,
  ShieldAlert,
  ArrowRight,
  ChevronLeft,
} from 'lucide-react';
import { useAuth } from '@/features/auth';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';
import { AdminNotificationsBell } from './AdminNotificationsBell';

const ADMIN_NAV_ITEMS = [
  { label: 'نظرة عامة', href: '/FiveStore/admin', icon: LayoutDashboard, exact: true, adminOnly: true },
  { label: 'المنتجات', href: '/FiveStore/admin/products', icon: Package, exact: false, adminOnly: false },
  { label: 'التصنيفات', href: '/FiveStore/admin/categories', icon: FolderKanban, exact: false, adminOnly: false },
  { label: 'الطلبات', href: '/FiveStore/admin/orders', icon: ShoppingBag, exact: false, adminOnly: true },
  { label: 'المدفوعات', href: '/FiveStore/admin/payments', icon: CreditCard, exact: false, adminOnly: true },
  { label: 'العملاء', href: '/FiveStore/admin/customers', icon: Users, exact: false, adminOnly: true },
  { label: 'التراخيص البرمجية', href: '/FiveStore/admin/licenses', icon: KeyRound, exact: false, adminOnly: true },
  { label: 'التنزيلات', href: '/FiveStore/admin/downloads', icon: Download, exact: false, adminOnly: true },
  { label: 'عروض الأسعار', href: '/FiveStore/admin/quotes', icon: MessageSquareQuote, exact: false, adminOnly: true },
  { label: 'التحليلات', href: '/FiveStore/admin/analytics', icon: BarChart3, exact: false, adminOnly: true },
  { label: 'إعدادات المتجر', href: '/FiveStore/admin/settings', icon: Settings, exact: false, adminOnly: true },
];

export function StoreAdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading, isAuthenticated, isAdmin, canAccessDashboard, logout } = useAuth();
  const [isMounted, setIsMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !isLoading && !isAuthenticated) {
      router.replace('/login?redirect=%2FFiveStore%2Fadmin');
    }
  }, [isMounted, isLoading, isAuthenticated, router]);

  if (!isMounted || isLoading) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center bg-[#0B0B0B] text-white space-y-4"
        dir="rtl"
        suppressHydrationWarning
      >
        <Spinner size="lg" className="text-[#FFD400]" />
        <p className="text-xs text-white/60 font-mono animate-pulse">
          جارٍ التحقق من صلاحيات إدارة FiveStore...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center bg-[#0B0B0B] text-white space-y-4"
        dir="rtl"
        suppressHydrationWarning
      >
        <Spinner size="md" className="text-[#FFD400]" />
        <p className="text-xs text-white/60">جارٍ التحويل إلى صفحة تسجيل الدخول...</p>
      </div>
    );
  }

  if (!canAccessDashboard) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4 bg-[#0B0B0B] text-white"
        dir="rtl"
      >
        <div className="w-full max-w-md p-6 rounded-2xl bg-[#141414] border border-red-500/30 text-center space-y-5 shadow-2xl">
          <div className="h-12 w-12 rounded-2xl bg-red-500/15 text-red-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-black">غير مصرح بالدخول</h2>
            <p className="text-xs text-white/60">
              حسابك الحالي ({user?.email}) لا يمتلك صلاحيات إدارة متجر FiveStore.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
            <Link href="/FiveStore" className="w-full sm:w-auto">
              <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs">
                <ArrowRight className="h-3.5 w-3.5 rotate-180" />
                العودة للمتجر
              </Button>
            </Link>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => logout()}
              className="w-full sm:w-auto gap-1.5 text-xs"
            >
              <LogOut className="h-3.5 w-3.5" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const visibleItems = ADMIN_NAV_ITEMS.filter(item => !item.adminOnly || isAdmin);
  const currentItem = visibleItems.find(item =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href),
  );

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#111111] border-l border-white/10 text-white">
      <div className="p-5 border-b border-white/10 flex items-center justify-between">
        <Link href="/FiveStore/admin" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-[#FFD400] text-[#0B0B0B] flex items-center justify-center font-black">
            <Store className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-sm font-black">
              Five<span className="text-[#FFD400]">Store</span> Admin
            </span>
            <span className="block text-[10px] font-mono text-[#00FFCC]">
              SAAS CONTROL PANEL
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden text-white/60 hover:text-white"
          aria-label="إغلاق القائمة"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="قائمة إدارة المتجر">
        {visibleItems.map(item => {
          const Icon = item.icon;
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors',
                active
                  ? 'bg-[#FFD400] text-[#0B0B0B]'
                  : 'text-white/75 hover:text-white hover:bg-white/5',
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-1.5 text-xs">
        <Link
          href="/FiveStore"
          className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 text-[#00FFCC] font-bold hover:bg-white/10"
        >
          <span>فتح المتجر العام</span>
          <ChevronLeft className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/dashboard"
          className="flex items-center justify-between px-3 py-2 rounded-xl text-white/60 hover:text-white hover:bg-white/5"
        >
          <span>لوحة إدارة المحتوى</span>
          <ChevronLeft className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={() => logout()}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/10 font-bold cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#0B0B0B] text-white" dir="rtl">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-64 h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/70"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b border-white/10 bg-[#0B0B0B]/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden h-9 w-9 rounded-xl border border-white/15 flex items-center justify-center text-white/80"
              aria-label="فتح القائمة"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-xs truncate">
              <span className="text-white/50 font-mono">FiveStore Admin</span>
              <span className="text-white/30">/</span>
              <span className="font-black text-white truncate">
                {currentItem?.label ?? 'الإدارة'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            {isAdmin && <AdminNotificationsBell />}
            <div className="hidden sm:block text-left">
              <p className="font-bold text-white leading-tight">{user?.name}</p>
              <p className="text-[10px] font-mono text-[#00FFCC]">{user?.role}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
