import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, FlaskConical, Terminal as TerminalIcon } from 'lucide-react';
import { ALL_CHAPTERS } from '../../data/chapters';
import { PRACTICE_SCENARIOS } from '../../data/assessments';
import type { CourseProgress, ViewRoute } from '../../types/course';

interface DashboardViewProps {
  progress: CourseProgress;
  onNavigate: (route: ViewRoute) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ progress, onNavigate }) => {
  const completedQuizzes = ALL_CHAPTERS.filter(
    (ch) => typeof progress.chapters[ch.id]?.bestQuizScore === 'number'
  ).length;

  const totalActivitiesDone = ALL_CHAPTERS.reduce(
    (acc, ch) => acc + (progress.chapters[ch.id]?.completedActivities?.length || 0),
    0
  );
  const totalActivities = ALL_CHAPTERS.reduce((acc, ch) => acc + ch.activities.length, 0);

  const avgQuizPct = (() => {
    const taken = ALL_CHAPTERS.map((ch) => progress.chapters[ch.id]).filter(
      (p) => typeof p?.bestQuizScore === 'number' && (p?.quizTotal || 0) > 0
    );
    if (taken.length === 0) return null;
    const sum = taken.reduce((acc, p) => acc + (p!.bestQuizScore! / p!.quizTotal!) * 100, 0);
    return Math.round(sum / taken.length);
  })();

  const overallPct = Math.round(
    ((completedQuizzes / 13) * 0.45 +
      (totalActivitiesDone / totalActivities) * 0.35 +
      (progress.completedLabs.length / PRACTICE_SCENARIOS.length) * 0.2) *
      100
  );

  const nextChapter =
    ALL_CHAPTERS.find((ch) => typeof progress.chapters[ch.id]?.bestQuizScore !== 'number') ??
    ALL_CHAPTERS[0];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Hero Focal Anchor */}
      <section className="p-7 sm:p-9 rounded-2xl bg-[#111827] border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <div className="text-xs text-emerald-400 font-medium">
            Linux Master Course · Source Edition by Prakash S
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight text-balance">
            Learn Linux Fundamentals Through Visuals and Hands-On Practice
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-2xl">
            Built for undergraduate engineering classrooms. Explore 13 animated chapters, practice safely inside a browser-based simulated Linux terminal, and test mastery with interactive labs and assessments.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate(`chapter-${nextChapter.id}`)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {completedQuizzes === 0 ? 'Start Chapter 1' : `Continue Chapter ${nextChapter.id}`}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terminal')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <TerminalIcon className="w-4 h-4 text-emerald-400" />
              Open Terminal Lab
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-slate-400">Overall Course Progress</span>
            <span className="font-mono text-2xl font-bold text-emerald-400 tabular-nums">{overallPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${Math.max(overallPct, 2)}%` }}
            />
          </div>
          <div className="pt-2 space-y-1.5 text-xs text-slate-300 tabular-nums">
            <div className="flex justify-between">
              <span className="text-slate-400">Chapter quizzes passed</span>
              <span>{completedQuizzes} / 13</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Activities completed</span>
              <span>{totalActivitiesDone} / {totalActivities}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Practice labs solved</span>
              <span>{progress.completedLabs.length} / {PRACTICE_SCENARIOS.length}</span>
            </div>
            {avgQuizPct !== null && (
              <div className="flex justify-between">
                <span className="text-slate-400">Average quiz score</span>
                <span className="text-emerald-400">{avgQuizPct}%</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Action Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="text-left p-5 rounded-xl bg-[#111827] hover:bg-[#162033] border border-slate-800 transition-colors space-y-1.5 cursor-pointer"
        >
          <BookOpen className="w-5 h-5 text-sky-400" />
          <div className="font-display text-sm font-semibold text-white">Course Overview</div>
          <p className="text-xs text-slate-400">Syllabus, teaching flow, and source PDF reference guide.</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('lab')}
          className="text-left p-5 rounded-xl bg-[#111827] hover:bg-[#162033] border border-slate-800 transition-colors space-y-1.5 cursor-pointer"
        >
          <FlaskConical className="w-5 h-5 text-emerald-400" />
          <div className="font-display text-sm font-semibold text-white">Practice Lab (10 Tasks)</div>
          <p className="text-xs text-slate-400">Hands-on engineering scenarios checked live in the terminal.</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('assessment')}
          className="text-left p-5 rounded-xl bg-[#111827] hover:bg-[#162033] border border-slate-800 transition-colors space-y-1.5 cursor-pointer"
        >
          <ClipboardCheck className="w-5 h-5 text-amber-300" />
          <div className="font-display text-sm font-semibold text-white">Quizzes &amp; Final Exam</div>
          <p className="text-xs text-slate-400">Chapter quizzes plus the 25-question Final Assessment.</p>
        </button>
      </section>

      {/* 13-Chapter Curriculum Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-semibold text-white">All 13 Course Chapters</h2>
          <span className="text-xs text-slate-400">Click any chapter to launch lessons, animations, and quizzes</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_CHAPTERS.map((ch) => {
            const chProg = progress.chapters[ch.id];
            const actDone = chProg?.completedActivities?.length || 0;
            const quizDone = typeof chProg?.bestQuizScore === 'number';
            const pct = Math.round(((actDone / ch.activities.length) * 0.5 + (quizDone ? 0.5 : 0)) * 100);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate(`chapter-${ch.id}`)}
                className="text-left p-5 rounded-xl bg-[#111827] hover:bg-[#162033] border border-slate-800 hover:border-slate-700 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
                    <span>Chapter {ch.id} · {ch.estimatedMinutes} min</span>
                    {quizDone && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">{ch.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{ch.subtitle}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
                    <span>{actDone}/{ch.activities.length} activities</span>
                    <span>
                      {quizDone
                        ? `Quiz: ${chProg!.bestQuizScore}/${chProg!.quizTotal ?? ch.quiz.length}`
                        : `${pct}%`}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${quizDone ? 'bg-emerald-500' : 'bg-sky-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
