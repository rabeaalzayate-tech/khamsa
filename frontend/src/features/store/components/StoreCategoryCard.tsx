import React from 'react';
import Link from 'next/link';
import { FolderCode, ArrowLeft } from 'lucide-react';
import type { StoreCategory } from '../store.types';

interface StoreCategoryCardProps {
  category: StoreCategory;
}

export function StoreCategoryCard({ category }: StoreCategoryCardProps) {
  const count = category._count?.products ?? 0;

  return (
    <Link
      href={`/FiveStore/category/${encodeURIComponent(category.slug)}`}
      className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-all duration-normal hover:border-primary/50 hover:bg-surface-elevated shadow-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-11 w-11 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center transition-transform duration-normal group-hover:scale-105">
            <FolderCode className="h-5 w-5" />
          </div>
          <span className="text-xs font-mono font-bold text-foreground-muted bg-surface px-2.5 py-1 rounded-full border border-border">
            {count} مشروع
          </span>
        </div>

        <div className="space-y-1">
          <h3 className="text-base font-black text-foreground group-hover:text-primary transition-colors">
            {category.name}
          </h3>
          {category.description && (
            <p className="text-xs text-foreground-muted line-clamp-2 leading-relaxed">
              {category.description}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-bold text-primary">
        <span>استعراض التصنيف</span>
        <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-fast group-hover:-translate-x-1" />
      </div>
    </Link>
  );
}
