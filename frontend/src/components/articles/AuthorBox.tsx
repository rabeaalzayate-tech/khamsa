'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArticleAuthor } from '@/data/static-articles/types';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import {
  WhatsAppIcon,
  LinkedInIcon,
  FacebookIcon,
  TikTokIcon,
  GitHubIcon,
  YouTubeIcon,
  XTwitterIcon,
  WebsiteIcon,
  MostaqlIcon,
  EmailIcon,
} from '@/components/shared/BrandIcons';

interface AuthorBoxProps {
  author: ArticleAuthor;
}

export function AuthorBox({ author }: AuthorBoxProps) {
  const authorEmail = author.email || 'rabea.elzayate@gmail.com';
  const socials = author.socials;

  return (
    <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-card transition-all hover:border-primary/30">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
        {/* Author Avatar */}
        <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-2xl overflow-hidden border-2 border-primary/40 bg-surface shadow-subtle">
          {author.avatar ? (
            <Image
              src={author.avatar}
              alt={author.name}
              width={96}
              height={96}
              quality={72}
              className="relative z-10 h-full w-full object-cover"
              onError={(e) => {
                // Fallback to stylized monogram if image not present
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          ) : null}
          <div className="absolute inset-0 flex items-center justify-center bg-primary/10 text-primary font-black text-2xl">
            {author.name ? author.name.charAt(0) : 'ر'}
          </div>
        </div>

        {/* Author Meta & Details */}
        <div className="space-y-2 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 inline-flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              <span>كاتب ومطور معتمد</span>
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-foreground">
            {author.name}
          </h3>

          <p className="text-xs sm:text-sm font-semibold text-primary font-mono" dir="ltr">
            {author.role}
          </p>

          <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed font-normal">
            {author.bio}
          </p>
        </div>
      </div>

      {/* Social Links & About Page Link */}
      <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div className="flex items-center flex-wrap gap-2 sm:gap-2.5">
          <span className="text-foreground-muted font-bold ml-1">تواصل مع الكاتب:</span>
          {authorEmail && (
            <a
              href={`mailto:${authorEmail}`}
              title={`إرسال بريد إلكتروني: ${authorEmail}`}
              aria-label="البريد الإلكتروني"
              className="p-2.5 rounded-xl bg-secondary text-foreground-muted hover:text-primary hover:bg-primary/10 transition-all shadow-2xs hover:scale-105"
            >
              <EmailIcon className="h-4 w-4" />
            </a>
          )}
          {socials?.whatsapp && (
            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تواصل عبر واتساب (WhatsApp)"
              title="واتساب (WhatsApp)"
              className="p-2.5 rounded-xl bg-secondary text-foreground-muted hover:text-[#25D366] hover:bg-[#25D366]/10 transition-all shadow-2xs hover:scale-105"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          )}
          {socials?.website && (
            <a
              href={socials.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="الموقع الشخصي / Portfolio"
              title="الموقع الشخصي (Portfolio)"
              className="p-2.5 rounded-xl bg-secondary text-foreground-muted hover:text-primary hover:bg-primary/10 transition-all shadow-2xs hover:scale-105"
            >
              <WebsiteIcon className="h-4 w-4" />
            </a>
          )}
          {socials?.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className="p-2.5 rounded-xl bg-secondary text-foreground-muted hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 transition-all shadow-2xs hover:scale-105"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          )}
          {socials?.mostaql && (
            <a
              href={socials.mostaql}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="حساب مستقل (Mostaql Profile)"
              title="حساب مستقل (Mostaql)"
              className="p-2.5 rounded-xl bg-secondary text-foreground-muted hover:text-[#2292D8] hover:bg-[#2292D8]/10 transition-all shadow-2xs hover:scale-105"
            >
              <MostaqlIcon className="h-4 w-4" />
            </a>
          )}
          {socials?.facebook && (
            <a
              href={socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Page"
              title="Facebook"
              className="p-2.5 rounded-xl bg-secondary text-foreground-muted hover:text-[#1877F2] hover:bg-[#1877F2]/10 transition-all shadow-2xs hover:scale-105"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          )}
          {socials?.tiktok && (
            <a
              href={socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok Profile"
              title="TikTok"
              className="p-2.5 rounded-xl bg-secondary text-foreground-muted hover:text-[#EE1D52] hover:bg-[#EE1D52]/10 transition-all shadow-2xs hover:scale-105"
            >
              <TikTokIcon className="h-4 w-4" />
            </a>
          )}
          {socials?.github && (
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub"
              className="p-2.5 rounded-xl bg-secondary text-foreground-muted hover:text-foreground hover:bg-foreground/10 transition-all shadow-2xs hover:scale-105"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          )}
          {socials?.youtube && (
            <a
              href={socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Channel"
              title="YouTube"
              className="p-2.5 rounded-xl bg-secondary text-foreground-muted hover:text-[#FF0000] hover:bg-[#FF0000]/10 transition-all shadow-2xs hover:scale-105"
            >
              <YouTubeIcon className="h-4 w-4" />
            </a>
          )}
          {socials?.twitter && (
            <a
              href={socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X Profile"
              title="Twitter / X"
              className="p-2.5 rounded-xl bg-secondary text-foreground-muted hover:text-foreground hover:bg-foreground/10 transition-all shadow-2xs hover:scale-105"
            >
              <XTwitterIcon className="h-4 w-4" />
            </a>
          )}
        </div>

        <Link
          href={author.aboutUrl || '/about'}
          className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline"
        >
          <span>المزيد عن قصة وفلسفة المنصة</span>
          <ArrowLeft className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

