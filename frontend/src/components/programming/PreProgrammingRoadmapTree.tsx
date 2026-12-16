'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Circle,
  GitBranch,
  RotateCcw,
  Trophy,
} from 'lucide-react';

export interface RoadmapTreeLesson {
  slug: string;
  title: string;
  numberLabel: string;
  href?: string;
}

export interface RoadmapTreeStage {
  id: string;
  eyebrow: string;
  title: string;
  href: string;
  accent: string;
  borderAccent: string;
  badgeBg: string;
  lessons: RoadmapTreeLesson[];
  project?: { title: string; task: string; href?: string; downloadHref?: string };
}

export interface RoadmapFinishLink {
  label: string;
  href: string;
  colorClass?: string;
}

interface PreProgrammingRoadmapTreeProps {
  stages: RoadmapTreeStage[];
  storageKey?: string;
  heading?: string;
  subtitle?: string;
  startLabel?: string;
  finishTitle?: string;
  finishLinks?: RoadmapFinishLink[];
}

const DEFAULT_STORAGE_KEY = 'khamsa_pre_programming_roadmap_done_v1';

export function PreProgrammingRoadmapTree({
  stages,
  storageKey = DEFAULT_STORAGE_KEY,
  heading,
  subtitle = 'اتبع العمود الرئيسي من فوق لتحت. اضغط على اسم أي درس لقراءته مباشرة، واضغط على الدائرة بجانبه لتعليمه كـ «منجز ✓» (يُحفظ تقدمك تلقائيًا على جهازك).',
  startLabel = 'نقطة البداية: من الصفر التام',
  finishTitle = 'خط النهاية: جاهز لأول لغة برمجة ومشروعك الأول!',
  finishLinks = [
    {
      label: 'اختر أول لغة برمجة ←',
      href: '/articles/choose-your-first-programming-language',
      colorClass: 'text-amber-300',
    },
    {
      label: 'انتقل لخارطة الفرونت إند ←',
      href: '/frontend/roadmap',
      colorClass: 'text-cyan-300',
    },
  ],
}: PreProgrammingRoadmapTreeProps) {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setCompleted(parsed);
        }
      }
    } catch {
      // Ignore storage read errors in private browsing
    } finally {
      setHydrated(true);
    }
  }, [storageKey]);

  const persist = (next: Record<string, boolean>) => {
    setCompleted(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
    window.dispatchEvent(new Event('khamsa-roadmap-progress'));
  };

  const toggleLesson = (slug: string) => {
    const next = { ...completed };
    if (next[slug]) {
      delete next[slug];
    } else {
      next[slug] = true;
    }
    persist(next);
  };

  const resetProgress = () => {
    persist({});
  };

  const totalLessons = useMemo(
    () => stages.reduce((sum, stage) => sum + stage.lessons.length, 0),
    [stages],
  );

  const completedCount = useMemo(
    () =>
      stages.reduce(
        (sum, stage) => sum + stage.lessons.filter(lesson => completed[lesson.slug]).length,
        0,
      ),
    [stages, completed],
  );

  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const filterLessons = (lessons: RoadmapTreeLesson[]) => {
    if (filter === 'done') return lessons.filter(lesson => completed[lesson.slug]);
    if (filter === 'todo') return lessons.filter(lesson => !completed[lesson.slug]);
    return lessons;
  };

  return (
    <section
      className="space-y-6 rounded-3xl border border-amber-500/25 bg-gradient-to-b from-card via-background to-card p-3 sm:p-6 lg:p-8 shadow-card"
      aria-labelledby="interactive-roadmap-tree"
    >
      {/* Header & Progress Bar */}
      <div className="space-y-4 border-b border-border/80 pb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              <span>شجرة تفاعلية على طريقة roadmap.sh</span>
            </div>
            <h2 id="interactive-roadmap-tree" className="text-2xl sm:text-3xl font-black text-foreground">
              {heading || `خريطة شجرة مسار ما قبل تعلم البرمجة (${totalLessons} درسًا)`}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-foreground-secondary">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', label: `الكل (${totalLessons})` },
                { key: 'todo', label: `متبقي (${totalLessons - completedCount})` },
                { key: 'done', label: `منجز (${completedCount})` },
              ] as const
            ).map(tab => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                  filter === tab.key
                    ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                    : 'border-border bg-background/70 text-foreground-secondary hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Progress Meter */}
        <div className="rounded-2xl border border-border/80 bg-background/70 p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-foreground">
              تقدمك في الشجرة:{' '}
              <span className="font-mono text-amber-400">
                {hydrated ? completedCount : 0} / {totalLessons}
              </span>{' '}
              درسًا ({hydrated ? progressPercent : 0}%)
            </span>
            {hydrated && completedCount > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                className="inline-flex items-center gap-1 font-bold text-foreground-muted transition-colors hover:text-red-400"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>إعادة ضبط التقدم</span>
              </button>
            )}
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
            <div
              className="h-full rounded-full bg-gradient-to-l from-amber-400 via-primary to-emerald-400 transition-all duration-300"
              style={{ width: `${hydrated ? progressPercent : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Visual Tree Canvas */}
      <div className="relative py-2">
        {/* Central Vertical Spine (Desktop) */}
        <div
          className="pointer-events-none absolute bottom-10 top-6 left-1/2 hidden w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-400/70 via-primary/45 to-emerald-400/70 xl:block"
          aria-hidden="true"
        />
        {/* Right Vertical Spine (Mobile RTL) */}
        <div
          className="pointer-events-none absolute bottom-10 right-4 top-6 w-0.5 bg-gradient-to-b from-amber-400/60 via-primary/40 to-emerald-400/60 xl:hidden"
          aria-hidden="true"
        />

        {/* Start Badge */}
        <div className="relative z-10 mb-8 flex justify-start pr-0 xl:justify-center">
          <div className="inline-flex items-center gap-2 rounded-2xl border-2 border-amber-400 bg-amber-500/15 px-5 py-2.5 text-sm font-black text-amber-300 shadow-lg">
            <span>{startLabel}</span>
          </div>
        </div>

        {/* Stages along the Tree */}
        <div className="space-y-10">
          {stages.map((stage, stageIndex) => {
            const visibleLessons = filterLessons(stage.lessons);
            const stageDone = stage.lessons.filter(lesson => completed[lesson.slug]).length;
            const stageComplete = stageDone === stage.lessons.length && stage.lessons.length > 0;
            const splitIndex = Math.ceil(visibleLessons.length / 2);
            const rightBranch = visibleLessons.slice(0, splitIndex);
            const leftBranch = visibleLessons.slice(splitIndex);

            const renderLessonNode = (lesson: RoadmapTreeLesson, side: 'right' | 'left') => {
              const isDone = Boolean(completed[lesson.slug]);
              return (
                <div
                  key={lesson.slug}
                  className={`relative flex items-center gap-2 rounded-xl border px-3 py-2.5 transition-all ${
                    isDone
                      ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-100'
                      : 'border-border bg-card/95 text-foreground hover:border-amber-500/50 hover:bg-surface-hover'
                  }`}
                >
                  {/* Desktop Connector Tick toward center spine */}
                  <span
                    className={`pointer-events-none absolute top-1/2 hidden h-0.5 w-5 -translate-y-1/2 border-t-2 border-dashed border-amber-500/45 xl:block ${
                      side === 'right' ? '-left-5' : '-right-5'
                    }`}
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    onClick={() => toggleLesson(lesson.slug)}
                    aria-label={isDone ? `إلغاء إنجاز ${lesson.title}` : `تحديد ${lesson.title} كمنجز`}
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors ${
                      isDone
                        ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                        : 'border-border bg-background/80 text-foreground-muted hover:border-amber-400 hover:text-amber-400'
                    }`}
                  >
                    {isDone ? (
                      <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                    ) : (
                      <Circle className="h-3 w-3 opacity-40" aria-hidden="true" />
                    )}
                  </button>

                  <Link
                    href={lesson.href || `/articles/${lesson.slug}`}
                    className="group flex min-w-0 flex-1 items-center justify-between gap-2"
                  >
                    <span className="min-w-0 text-xs sm:text-[13px] font-bold leading-snug">
                      <span className="ml-1.5 font-mono text-[11px] font-black text-amber-400">
                        {lesson.numberLabel}
                      </span>
                      <span
                        className={
                          isDone
                            ? 'line-through decoration-emerald-400/70 opacity-85 group-hover:text-emerald-200'
                            : 'group-hover:text-amber-300'
                        }
                      >
                        {lesson.title}
                      </span>
                    </span>
                    <ArrowLeft
                      className="h-3.5 w-3.5 shrink-0 text-foreground-muted transition-transform group-hover:-translate-x-0.5 group-hover:text-amber-400"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              );
            };

            return (
              <div key={stage.id} className="relative pr-6 sm:pr-9 xl:pr-0">
                {/* Mobile Node Dot on Spine */}
                <span
                  className="absolute right-2.5 top-5 h-3.5 w-3.5 rounded-full border-2 border-amber-400 bg-background xl:hidden"
                  aria-hidden="true"
                />

                {/* Desktop 3-Column Tree Row: Right Branch | Center Spine Node | Left Branch */}
                <div className="grid items-center gap-4 xl:grid-cols-[1fr_250px_1fr] xl:gap-8">
                  {/* Right Branch (in RTL, first column sits on the RIGHT) */}
                  <div className="order-2 space-y-2.5 xl:order-1">
                    {rightBranch.map(lesson => renderLessonNode(lesson, 'right'))}
                  </div>

                  {/* Center Spine Main Node */}
                  <div className="relative z-10 order-1 flex flex-col items-stretch xl:order-2">
                    <Link
                      href={stage.href}
                      className={`group relative rounded-2xl border-2 p-4 text-center shadow-lg transition-transform hover:-translate-y-0.5 ${
                        stageComplete
                          ? 'border-emerald-400 bg-emerald-500/15'
                          : `${stage.borderAccent} bg-background`
                      }`}
                    >
                      {/* Stage Connector Dot Top */}
                      <span
                        className="absolute -top-2.5 left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-amber-400 bg-background xl:block"
                        aria-hidden="true"
                      />
                      <div className="mb-1.5 flex items-center justify-center gap-2">
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-black ${stage.badgeBg} ${stage.accent}`}
                        >
                          {stage.eyebrow}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-foreground-muted">
                          {stageDone}/{stage.lessons.length}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-black leading-snug text-foreground group-hover:text-amber-300">
                        {stage.title}
                      </h3>
                      <div className="mt-2 flex items-center justify-center gap-1 text-[11px] font-bold text-foreground-secondary">
                        {stageComplete ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>مكتمل بالكامل</span>
                          </span>
                        ) : (
                          <span>المحطة {String(stageIndex + 1).padStart(2, '0')} من {stages.length}</span>
                        )}
                      </div>
                    </Link>
                  </div>

                  {/* Left Branch (in RTL, third column sits on the LEFT) */}
                  <div className="order-3 space-y-2.5 xl:order-3">
                    {leftBranch.map(lesson => renderLessonNode(lesson, 'left'))}
                  </div>
                </div>
                {stage.project && (
                  <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4">
                    <p className="text-xs font-bold text-amber-400">مشروع المرحلة</p>
                    <h4 className="mt-1 font-bold text-foreground">{stage.project.title}</h4>
                    <p className="mt-1 text-sm text-foreground-secondary">{stage.project.task}</p>
                    <button
                      type="button"
                      aria-pressed={Boolean(completed['project:' + stage.id])}
                      onClick={() => toggleLesson('project:' + stage.id)}
                      className="mt-2 ms-3 rounded-lg border border-border px-3 py-1.5 text-sm font-bold text-foreground"
                    >
                      {completed['project:' + stage.id] ? '✓ المشروع مكتمل' : 'تحديد المشروع كمكتمل'}
                    </button>
                    {stage.project.downloadHref && (
                      <a href={stage.project.downloadHref} download
                        className="mt-2 ms-3 inline-flex items-center rounded-lg bg-primary px-3 py-1.5 text-sm font-bold text-primary-foreground">
                        تحميل كود البداية والحل
                      </a>
                    )}
                    {stage.project.href && (
                      <Link href={stage.project.href} className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
                        تفاصيل المشروع <ArrowLeft className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Finish Node */}
        <div className="relative z-10 mt-10 flex justify-start pr-0 xl:justify-center">
          <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-emerald-400/70 bg-emerald-500/10 px-6 py-4 text-center shadow-lg">
            <div className="inline-flex items-center gap-2 text-sm sm:text-base font-black text-emerald-300">
              <Trophy className="h-5 w-5" aria-hidden="true" />
              <span>{finishTitle}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold">
              {finishLinks.map((link, idx) => (
                <React.Fragment key={link.href}>
                  {idx > 0 && <span className="text-foreground-muted">•</span>}
                  <Link
                    href={link.href}
                    className={`${link.colorClass || 'text-amber-300'} hover:underline`}
                  >
                    {link.label}
                  </Link>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
