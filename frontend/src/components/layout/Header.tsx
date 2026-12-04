'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Home, BookOpen, Video, Info, Mail, Sparkles, Layers, Link2, Code2, GraduationCap, ChevronDown, Compass, Store, ShoppingCart, ShieldCheck } from 'lucide-react';
import { Logo } from '../shared/Logo';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Button } from '../ui/Button';
import { useAuth } from '@/features/auth';
import { useCart } from '@/features/store/cart/CartContext';
import { CartDrawer } from '@/features/store/components/CartDrawer';
import {
  FacebookIcon,
  TikTokIcon,
  YouTubeIcon,
  WhatsAppIcon,
} from '../shared/BrandIcons';
import { cn } from '@/lib/utils/cn';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [documentationMenuOpen, setDocumentationMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const desktopDocumentationMenuRef = useRef<HTMLDivElement>(null);
  const tabletDocumentationMenuRef = useRef<HTMLDivElement>(null);
  const mobileDocumentationMenuRef = useRef<HTMLDivElement>(null);
  const { isAuthenticated, canAccessDashboard } = useAuth();
  const { itemCount, isHydrated, openDrawer } = useCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close sidebar automatically on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setDocumentationMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideMenu =
        desktopDocumentationMenuRef.current?.contains(target) ||
        tabletDocumentationMenuRef.current?.contains(target) ||
        mobileDocumentationMenuRef.current?.contains(target);
      if (!isInsideMenu) {
        setDocumentationMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  // Lock body scroll when mobile sidebar is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setDocumentationMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { label: 'الرئيسية', href: '/', icon: Home },
    { label: 'الأكاديمية', href: '/academy', icon: GraduationCap },
    { label: 'FiveStore', href: '/FiveStore', icon: Store },
    { label: 'المقالات', href: '/articles', icon: BookOpen },
    { label: 'الفيديوهات', href: '/videos', icon: Video },
    { label: 'دليل الروابط', href: '/links', icon: Link2 },
    { label: 'عن المنصة', href: '/about', icon: Info },
    { label: 'تواصل معنا', href: '/contact', icon: Mail },
  ];

  const documentationLinks = [
    { label: 'مركز التوثيق', href: '/frontend', group: 'ابدأ من هنا', icon: BookOpen },
    { label: 'توثيق HTML', href: '/frontend/html', group: 'التوثيق', icon: Code2 },
    { label: 'توثيق CSS', href: '/frontend/css', group: 'التوثيق', icon: Code2 },
    { label: 'توثيق JavaScript', href: '/frontend/javascript', group: 'التوثيق', icon: Code2 },
    { label: 'توثيق React', href: '/frontend/react', group: 'التوثيق', icon: Code2 },
    { label: 'توثيق Bootstrap', href: '/frontend/bootstrap', group: 'التوثيق', icon: Code2 },
    { label: 'توثيق Tailwind CSS', href: '/frontend/tailwind', group: 'التوثيق', icon: Code2 },
    { label: 'توثيق MUI', href: '/frontend/mui', group: 'التوثيق', icon: Code2 },
    { label: 'توثيق npm', href: '/frontend/npm', group: 'التوثيق', icon: Code2 },
    { label: 'توثيق Yarn', href: '/frontend/yarn', group: 'التوثيق', icon: Code2 },
    { label: 'توثيق Git', href: '/frontend/git', group: 'التوثيق', icon: Code2 },
    { label: 'توثيق GitHub', href: '/frontend/github', group: 'التوثيق', icon: Code2 },
    { label: 'خارطة طريق Frontend', href: '/frontend/roadmap', group: 'Roadmaps', icon: Compass },
    { label: 'ما قبل تعلم البرمجة', href: '/programming/roadmap/pre-programming', group: 'Roadmaps', icon: Compass },
  ];

  const isDocumentationActive = pathname.startsWith('/frontend') || pathname.startsWith('/programming/roadmap');

  const renderDocumentationLinks = (onNavigate?: () => void) => {
    let previousGroup = '';

    return documentationLinks.map(link => {
      const Icon = link.icon;
      const showGroup = previousGroup !== link.group;
      previousGroup = link.group;

      return (
        <React.Fragment key={link.href}>
          {showGroup && (
            <p className="px-3 pt-3 pb-1 text-[10px] font-black tracking-wide text-foreground-muted">
              {link.group}
            </p>
          )}
          <Link
            href={link.href}
            onClick={onNavigate}
            role="menuitem"
            aria-current={pathname === link.href ? 'page' : undefined}
            className={cn(
              'flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors',
              pathname === link.href
                ? 'bg-accent text-accent-foreground'
                : 'text-foreground-secondary hover:bg-surface-hover hover:text-foreground',
            )}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            <span>{link.label}</span>
          </Link>
        </React.Fragment>
      );
    });
  };

  const quickCategories = [
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'Databases',
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-2xl transition-all duration-normal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5 p-1.5 rounded-2xl bg-surface/90 border border-border/90 shadow-sm backdrop-blur-md">
            {navLinks.map((link, index) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);

              return (
                <React.Fragment key={link.href}>
                  {index === 2 && (
                    <div className="relative" ref={desktopDocumentationMenuRef}>
                      <button
                        type="button"
                        onClick={() => setDocumentationMenuOpen(open => !open)}
                        aria-haspopup="menu"
                        aria-expanded={documentationMenuOpen}
                        aria-controls="desktop-documentation-menu"
                        className={cn(
                          'relative px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-fast flex items-center gap-1.5',
                          isDocumentationActive || documentationMenuOpen
                            ? 'bg-primary text-primary-foreground shadow-sm font-black'
                            : 'text-foreground-secondary hover:text-foreground hover:bg-surface-hover',
                        )}
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>توثيق</span>
                        <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', documentationMenuOpen && 'rotate-180')} />
                      </button>
                      {documentationMenuOpen && (
                        <div
                          id="desktop-documentation-menu"
                          role="menu"
                          className="absolute right-0 top-full z-50 mt-3 w-64 max-h-[min(72vh,34rem)] overflow-y-auto rounded-2xl border border-border bg-surface-elevated p-2 text-foreground shadow-2xl"
                        >
                          {renderDocumentationLinks(() => setDocumentationMenuOpen(false))}
                        </div>
                      )}
                    </div>
                  )}
                  <Link
                    href={link.href}
                    className={cn(
                      'relative px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-fast flex items-center gap-1.5',
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-sm font-black'
                        : 'text-foreground-secondary hover:text-foreground hover:bg-surface-hover',
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground inline-block shrink-0" />
                    )}
                  </Link>
                </React.Fragment>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={openDrawer}
              aria-label="فتح سلة المشتريات"
              className="relative p-2.5 rounded-xl border border-border bg-surface text-foreground hover:bg-surface-hover hover:border-primary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ShoppingCart className="h-4 w-4" />
              {isHydrated && itemCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-mono font-black flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <ThemeToggle />
            {isAuthenticated && canAccessDashboard ? (
              <Link href="/dashboard">
                <Button size="sm" className="font-black bg-primary text-primary-foreground hover:bg-primary-hover shadow-md shadow-primary/20 gap-1.5 px-4 py-2 rounded-xl text-xs">
                  <ShieldCheck className="h-4 w-4" />
                  <span>لوحة التحكم</span>
                </Button>
              </Link>
            ) : (
              <Link href="/frontend">
                <Button size="sm" className="font-black bg-primary text-primary-foreground hover:bg-primary-hover shadow-md shadow-primary/20 gap-1.5 px-4 py-2 rounded-xl text-xs">
                  <Code2 className="h-4 w-4" />
                  <span>ابدأ التعلم</span>
                </Button>
              </Link>
            )}
          </div>

          {/* Tablet Navigation fallback (md to lg) */}
          <div className="hidden md:flex lg:hidden items-center gap-2">
            <div className="relative" ref={tabletDocumentationMenuRef}>
              <button
                type="button"
                onClick={() => setDocumentationMenuOpen(open => !open)}
                aria-haspopup="menu"
                aria-expanded={documentationMenuOpen}
                aria-controls="tablet-documentation-menu"
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors',
                  isDocumentationActive || documentationMenuOpen
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface text-foreground hover:border-primary/40',
                )}
              >
                <BookOpen className="h-3.5 w-3.5" />
                توثيق
                <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', documentationMenuOpen && 'rotate-180')} />
              </button>
              {documentationMenuOpen && (
                <div
                  id="tablet-documentation-menu"
                  role="menu"
                  className="absolute right-0 top-full z-50 mt-3 w-64 max-h-[min(72vh,34rem)] overflow-y-auto rounded-2xl border border-border bg-surface-elevated p-2 text-foreground shadow-2xl"
                >
                  {renderDocumentationLinks(() => setDocumentationMenuOpen(false))}
                </div>
              )}
            </div>
            <ThemeToggle variant="compact" />
            {isAuthenticated && canAccessDashboard && (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-black text-primary-foreground hover:bg-primary-hover transition-colors"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>لوحة التحكم</span>
              </Link>
            )}
            <button
              type="button"
              onClick={openDrawer}
              aria-label="فتح سلة المشتريات"
              className="relative p-2.5 rounded-xl border border-border bg-surface text-foreground hover:bg-surface-hover hover:border-primary/40 transition-colors"
            >
              <ShoppingCart className="h-4 w-4" />
              {isHydrated && itemCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-mono font-black flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2.5 rounded-xl border border-border bg-surface text-foreground hover:bg-surface-hover hover:border-primary/40 focus:outline-none transition-colors"
              aria-label="فتح القائمة الجانبية"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Actions: Cart + ThemeToggle + Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={openDrawer}
              aria-label="فتح سلة المشتريات"
              className="relative p-2 rounded-xl border border-border bg-surface text-foreground hover:bg-surface-hover hover:border-primary/40 transition-colors"
            >
              <ShoppingCart className="h-4 w-4" />
              {isHydrated && itemCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-mono font-black flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <ThemeToggle variant="compact" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-xl border border-border bg-surface text-foreground hover:bg-surface-hover hover:border-primary/40 focus:outline-none transition-colors"
              aria-label="فتح القائمة الجانبية"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Sidebar Drawer mounted on body via Portal */}
      {mounted && mobileMenuOpen && createPortal(
        <div className="fixed inset-0 z-[9999] md:hidden" dir="rtl">
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Sidebar Drawer Panel - Full height viewport docking to right side */}
          <aside
            className="fixed top-0 bottom-0 right-0 z-50 w-[310px] max-w-[85vw] h-screen h-[100dvh] bg-card border-s border-border shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300"
          >
            {/* Top Bar: Brand Logo & Close Button */}
            <div>
              <div className="flex items-center justify-between p-4 border-b border-border/70 bg-surface/60 sticky top-0 z-10 backdrop-blur">
                <Logo />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl text-foreground-muted hover:text-foreground hover:bg-surface-hover border border-border/60 transition-colors focus:outline-none"
                  aria-label="إغلاق القائمة"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="p-4 space-y-1.5">
                {isAuthenticated && canAccessDashboard && (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="mb-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-3.5 py-2.5 text-sm font-black text-primary-foreground hover:bg-primary-hover transition-colors"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>لوحة التحكم</span>
                  </Link>
                )}
                <div className="px-3 py-1.5 text-[11px] font-black text-foreground-muted uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-primary" />
                  <span>أقسام المنصة</span>
                </div>

                {navLinks.map(link => {
                  const Icon = link.icon;
                  const isActive =
                    link.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-all duration-200',
                        isActive
                          ? 'bg-primary/10 text-primary border border-primary/25 shadow-sm font-extrabold'
                          : 'text-foreground-secondary hover:bg-surface-hover hover:text-foreground',
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={cn(
                            'h-4 w-4 shrink-0 transition-colors',
                            isActive ? 'text-primary' : 'text-foreground-muted',
                          )}
                        />
                        <span>{link.label}</span>
                      </div>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                      )}
                    </Link>
                  );
                })}

                <div className="pt-1" ref={mobileDocumentationMenuRef}>
                  <button
                    type="button"
                    onClick={() => setDocumentationMenuOpen(open => !open)}
                    aria-haspopup="menu"
                    aria-expanded={documentationMenuOpen}
                    aria-controls="mobile-documentation-menu"
                    className={cn(
                      'flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-sm font-bold transition-all duration-200',
                      isDocumentationActive || documentationMenuOpen
                        ? 'border border-primary/25 bg-primary/10 text-primary'
                        : 'text-foreground-secondary hover:bg-surface-hover hover:text-foreground',
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <BookOpen className="h-4 w-4" />
                      <span>توثيق</span>
                    </span>
                    <ChevronDown className={cn('h-4 w-4 transition-transform', documentationMenuOpen && 'rotate-180')} />
                  </button>
                  {documentationMenuOpen && (
                    <div id="mobile-documentation-menu" role="menu" className="mt-1 rounded-xl border border-border bg-surface-elevated p-2 text-foreground">
                      {renderDocumentationLinks(() => {
                        setDocumentationMenuOpen(false);
                        setMobileMenuOpen(false);
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Categories Section */}
              <div className="p-4 pt-2 border-t border-border/60 space-y-2.5">
                <div className="px-1 text-[11px] font-black text-foreground-muted uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  <span>تصفح حسب التقنية</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {quickCategories.map(cat => (
                    <Link
                      key={cat}
                      href={`/articles?category=${encodeURIComponent(cat)}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-surface hover:bg-primary/15 hover:text-primary border border-border transition-colors"
                    >
                      #{cat}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Footer Section */}
            <div className="p-4 border-t border-border/70 bg-surface/40 space-y-3">
              {/* Slogan */}
              <div className="text-center">
                <p className="text-xs font-black text-foreground">
                  خمسة برمجة بالبلدي
                </p>
                <p className="text-[11px] text-foreground-muted mt-0.5 font-mono">
                  افهمها بالبلدي .. اكتبها بالكود
                </p>
              </div>

              {/* Social Channels */}
              <div className="flex items-center justify-center gap-2 pt-1 border-t border-border/40">
                <a
                  href="https://www.youtube.com/@5programming.balady"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="p-2 rounded-xl bg-surface border border-border text-red-500 hover:scale-110 transition-transform"
                >
                  <YouTubeIcon size={14} />
                </a>
                <a
                  href="https://www.facebook.com/5programming.balady/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="p-2 rounded-xl bg-surface border border-border text-blue-500 hover:scale-110 transition-transform"
                >
                  <FacebookIcon size={14} />
                </a>
                <a
                  href="https://www.tiktok.com/@5programming.balady"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="p-2 rounded-xl bg-surface border border-border text-pink-500 hover:scale-110 transition-transform"
                >
                  <TikTokIcon size={14} />
                </a>
                <a
                  href="https://wa.me/201554087543"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-2 rounded-xl bg-surface border border-border text-emerald-500 hover:scale-110 transition-transform"
                >
                  <WhatsAppIcon size={14} />
                </a>
                <a
                  href="mailto:info@khamsaprogramming.com"
                  aria-label="Email"
                  className="p-2 rounded-xl bg-surface border border-border text-amber-500 hover:scale-110 transition-transform"
                >
                  <Mail className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </aside>
        </div>,
        document.body
      )}
      <CartDrawer />
    </>
  );
}
