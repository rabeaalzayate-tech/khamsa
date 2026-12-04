'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import {
  AlertCircle,
  Lock,
  Mail,
  User,
  LogIn,
  UserPlus,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/features/auth';

interface StoreAuthFormProps {
  mode: 'login' | 'register';
}

function getSafeRedirect(raw: string | null): string {
  if (!raw || !raw.startsWith('/FiveStore') || raw.startsWith('//')) {
    return '/FiveStore/account/purchases';
  }
  return raw;
}

export function StoreAuthForm({ mode }: StoreAuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawRedirect = searchParams.get('redirect');
  const redirectTarget = getSafeRedirect(rawRedirect);
  const { login, register, isAuthenticated, canAccessDashboard, isLoading } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      if (canAccessDashboard && !rawRedirect) {
        router.replace('/FiveStore/admin');
      } else {
        router.replace(redirectTarget);
      }
    }
  }, [isAuthenticated, canAccessDashboard, isLoading, rawRedirect, redirectTarget, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setErrorMsg('يرجى إدخال الاسم الكامل (حرفين على الأقل).');
        return;
      }
      if (password.length < 8) {
        setErrorMsg('كلمة المرور يجب ألا تقل عن 8 أحرف.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('كلمتا المرور غير متطابقتين.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (mode === 'register') {
        await register({
          name: name.trim(),
          email: email.trim(),
          password,
        });
        router.push(redirectTarget);
      } else {
        const loggedInUser = await login({
          email: email.trim(),
          password,
        });
        const isStaff =
          loggedInUser?.role === 'ADMIN' || loggedInUser?.role === 'EDITOR';
        router.push(isStaff && !rawRedirect ? '/FiveStore/admin' : redirectTarget);
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        if (status === 409) {
          setErrorMsg('هذا البريد الإلكتروني مسجل بالفعل. يمكنك تسجيل الدخول مباشرة.');
        } else if (status === 401) {
          setErrorMsg('البريد الإلكتروني أو كلمة المرور غير صحيحة.');
        } else if (status === 403) {
          setErrorMsg('هذا الحساب موقوف حالياً. تواصل مع الدعم الفني.');
        } else {
          setErrorMsg(
            (err.response?.data as { message?: string } | undefined)?.message ||
              'تعذر إتمام العملية. حاول مرة أخرى.',
          );
        }
      } else {
        setErrorMsg('حدث خطأ غير متوقع. يرجى المحاولة مجدداً.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isRegister = mode === 'register';
  const switchHref = isRegister
    ? `/FiveStore/login?redirect=${encodeURIComponent(redirectTarget)}`
    : `/FiveStore/register?redirect=${encodeURIComponent(redirectTarget)}`;

  return (
    <div className="max-w-md mx-auto rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card space-y-6">
      <div className="text-center space-y-2">
        <div className="h-12 w-12 rounded-2xl bg-primary/15 border border-primary/25 text-primary flex items-center justify-center mx-auto">
          {isRegister ? <UserPlus className="h-6 w-6" /> : <LogIn className="h-6 w-6" />}
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-foreground">
          {isRegister ? 'إنشاء حساب عميل جديد' : 'تسجيل الدخول إلى FiveStore'}
        </h1>
        <p className="text-xs text-foreground-muted leading-relaxed">
          {isRegister
            ? 'أنشئ حسابك لحفظ طلباتك ومشترياتك والوصول لتنزيلاتك من أي جهاز.'
            : 'سجّل دخولك لإتمام الشراء ومتابعة طلباتك ومشترياتك.'}
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-xs text-destructive flex items-center gap-2 font-bold"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <div className="space-y-1.5">
            <label htmlFor="store-auth-name" className="block text-xs font-bold text-foreground">
              الاسم الكامل
            </label>
            <div className="relative">
              <User className="h-4 w-4 text-foreground-muted absolute right-3 top-1/2 -translate-y-1/2" />
              <Input
                id="store-auth-name"
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="مثال: أحمد محمد"
                className="pr-9"
              />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="store-auth-email" className="block text-xs font-bold text-foreground">
            البريد الإلكتروني
          </label>
          <div className="relative">
            <Mail className="h-4 w-4 text-foreground-muted absolute right-3 top-1/2 -translate-y-1/2" />
            <Input
              id="store-auth-email"
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              dir="ltr"
              className="pr-9 text-left"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="store-auth-password" className="block text-xs font-bold text-foreground">
            كلمة المرور
          </label>
          <div className="relative">
            <Lock className="h-4 w-4 text-foreground-muted absolute right-3 top-1/2 -translate-y-1/2" />
            <Input
              id="store-auth-password"
              type="password"
              required
              minLength={isRegister ? 8 : 6}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder={isRegister ? '8 أحرف على الأقل' : '••••••••'}
              dir="ltr"
              className="pr-9 text-left"
            />
          </div>
        </div>

        {isRegister && (
          <div className="space-y-1.5">
            <label
              htmlFor="store-auth-confirm"
              className="block text-xs font-bold text-foreground"
            >
              تأكيد كلمة المرور
            </label>
            <div className="relative">
              <Lock className="h-4 w-4 text-foreground-muted absolute right-3 top-1/2 -translate-y-1/2" />
              <Input
                id="store-auth-confirm"
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="أعد إدخال كلمة المرور"
                dir="ltr"
                className="pr-9 text-left"
              />
            </div>
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full font-black gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{isRegister ? 'جاري إنشاء الحساب...' : 'جاري تسجيل الدخول...'}</span>
            </>
          ) : (
            <span>{isRegister ? 'إنشاء الحساب والمتابعة' : 'تسجيل الدخول والمتابعة'}</span>
          )}
        </Button>
      </form>

      <div className="pt-4 border-t border-border text-center text-xs space-y-3">
        <p className="text-foreground-muted">
          {isRegister ? 'لديك حساب بالفعل؟' : 'ليس لديك حساب بعد؟'}{' '}
          <Link href={switchHref} className="font-black text-primary hover:underline">
            {isRegister ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
          </Link>
        </p>
        <p className="inline-flex items-center justify-center gap-1.5 text-[11px] text-foreground-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          <span>جلسة محمية بملفات HttpOnly Cookies آمنة</span>
        </p>
      </div>
    </div>
  );
}
