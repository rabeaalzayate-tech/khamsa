'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Code2, ExternalLink, PlayCircle, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

interface ProductGalleryProps {
  name: string;
  thumbnail?: string | null;
  gallery?: string[];
  videoUrl?: string | null;
  demoUrl?: string | null;
}

export function ProductGallery({
  name,
  thumbnail,
  gallery = [],
  videoUrl,
  demoUrl,
}: ProductGalleryProps) {
  const images = [
    ...(thumbnail ? [thumbnail] : []),
    ...gallery.filter(img => img && img !== thumbnail),
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  return (
    <div className="space-y-4">
      {/* Main Preview */}
      <div className="relative aspect-[16/10] w-full rounded-2xl border border-border bg-surface overflow-hidden">
        {activeImage ? (
          <Image
            src={activeImage}
            alt={`${name} — صورة ${activeIndex + 1}`}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center gap-3 text-foreground-muted">
            <Code2 className="h-14 w-14 text-primary/60" />
            <span className="text-xs font-mono">FiveCode Store Preview</span>
          </div>
        )}
      </div>

      {/* Thumbnails Strip */}
      {images.length > 1 && (
        <div
          className="flex items-center gap-2.5 overflow-x-auto pb-1"
          role="tablist"
          aria-label="معرض صور المشروع"
        >
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`عرض الصورة رقم ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'relative h-16 w-24 shrink-0 rounded-xl overflow-hidden border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                idx === activeIndex
                  ? 'border-primary ring-2 ring-primary/30'
                  : 'border-border opacity-75 hover:opacity-100',
              )}
            >
              <Image
                src={src}
                alt={`${name} مصغرة ${idx + 1}`}
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* External Preview Links */}
      {(demoUrl || videoUrl) && (
        <div className="flex flex-wrap items-center gap-3">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <Button variant="outline" size="sm" className="gap-2 text-xs font-bold">
                <ExternalLink className="h-3.5 w-3.5 text-primary" />
                <span>معاينة حية (Live Demo)</span>
              </Button>
            </a>
          )}
          {videoUrl && (
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <Button variant="outline" size="sm" className="gap-2 text-xs font-bold">
                <PlayCircle className="h-3.5 w-3.5 text-primary" />
                <span>فيديو استعراضي</span>
              </Button>
            </a>
          )}
          {images.length === 0 && !demoUrl && !videoUrl && (
            <span className="inline-flex items-center gap-1.5 text-xs text-foreground-muted">
              <ImageIcon className="h-3.5 w-3.5" />
              <span>لا توجد معاينة مرئية مرفقة</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
