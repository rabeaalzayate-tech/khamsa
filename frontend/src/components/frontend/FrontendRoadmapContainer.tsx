'use client';

import React, { useState } from 'react';
import {
  Workflow,
  Layers,
  BookOpen,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import { FrontendRoadmapDiagram } from './FrontendRoadmapDiagram';
import { FrontendRoadmapTree } from './FrontendRoadmapTree';

export function FrontendRoadmapContainer() {
  const [viewMode, setViewMode] = useState<'diagram' | 'tree'>('diagram');

  return (
    <div className="space-y-8" id="roadmap" dir="rtl">
      {/* View Switcher Header Bar */}
      <div className="min-w-0 space-y-5 rounded-3xl border border-border/80 bg-card p-4 shadow-card sm:p-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-primary/15 text-primary border border-primary/30">
              <span>طريقة العرض المخصصة (Interactive Roadmap Views)</span>
            </div>
            <h2 className="text-2xl font-black text-foreground">
              اختر طريقة تصفح خارطة الطريق
            </h2>
            <p className="text-xs sm:text-sm text-foreground-muted">
              استكشف المسار إما عبر الشجرة العصبية التفاعلية الحديثة 2030 (Neural Tree & Matrix Circuit) أو عبر الدليل الهيكلي الشامل للمشاريع والدروس.
            </p>
          </div>

          {/* Toggle Pills */}
          <div className="grid w-full min-w-0 gap-1.5 rounded-2xl border border-border bg-surface p-1.5 shadow-inner sm:grid-cols-2 xl:w-auto">
            <button
              onClick={() => setViewMode('diagram')}
              className={`flex min-w-0 items-center gap-2 rounded-xl px-3 py-2.5 text-start text-xs font-bold transition-all duration-200 sm:text-sm ${
                viewMode === 'diagram'
                  ? 'bg-primary text-black font-black shadow-md'
                  : 'text-foreground-secondary hover:text-foreground hover:bg-surface-hover'
              }`}
            >
              <Workflow className="h-4 w-4 shrink-0" />
              <span>شجرة المسار العصبية 2030 (Neural Tree)</span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-md bg-black/20 text-[10px] font-mono">
                2030
              </span>
            </button>

            <button
              onClick={() => setViewMode('tree')}
              className={`flex min-w-0 items-center gap-2 rounded-xl px-3 py-2.5 text-start text-xs font-bold transition-all duration-200 sm:text-sm ${
                viewMode === 'tree'
                  ? 'bg-primary text-black font-black shadow-md'
                  : 'text-foreground-secondary hover:text-foreground hover:bg-surface-hover'
              }`}
            >
              <Layers className="h-4 w-4 shrink-0" />
              <span>الدليل الهيكلي والمشاريع (Curriculum & Projects)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Render Selected View */}
      {viewMode === 'diagram' ? (
        <div className="animate-in fade-in duration-300">
          <FrontendRoadmapDiagram />
        </div>
      ) : (
        <div className="animate-in fade-in duration-300">
          <FrontendRoadmapTree />
        </div>
      )}
    </div>
  );
}
