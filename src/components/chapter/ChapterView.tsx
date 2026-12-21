import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Presentation,
  Terminal as TerminalIcon,
  Info,
} from 'lucide-react';
import type { ChapterData, ChapterProgress, VirtualSystemState } from '../../types/course';
import { ChapterAnimationStage } from '../animations/ChapterAnimationStage';
import { SimulatedTerminal } from '../terminal/SimulatedTerminal';
import { ChapterActivities } from './ChapterActivities';
import { QuizEngine } from './QuizEngine';
import { TeacherPresentationMode } from './TeacherPresentationMode';

interface ChapterViewProps {
  chapter: ChapterData;
  progress: ChapterProgress;
  systemState: VirtualSystemState;
  onUpdateState: (next: VirtualSystemState) => void;
  onResetSystem: () => void;
  onCompleteActivity: (chapterId: number, activityId: string) => void;
  onSaveQuizScore: (chapterId: number, score: number, total: number) => void;
  onNavigateChapter: (id: number) => void;
}

type ChapterTab = 'learn' | 'animate' | 'commands' | 'activities' | 'quiz';

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  progress,
  systemState,
  onUpdateState,
  onResetSystem,
  onCompleteActivity,
  onSaveQuizScore,
  onNavigateChapter,
}) => {
  const [activeTab, setActiveTab] = useState<ChapterTab>('learn');
  const [presenting, setPresenting] = useState(false);

  const tabs: Array<{ id: ChapterTab; label: string }> = [
    { id: 'learn', label: '1. Learn' },
    { id: 'animate', label: '2. Animate' },
    { id: 'commands', label: '3. Commands & Demo' },
    { id: 'activities', label: `4. Activities (${progress.completedActivities.length}/${chapter.activities.length})` },
    { id: 'quiz', label: '5. Quiz & Summary' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Chapter Header */}
      <div className="p-6 sm:p-7 rounded-2xl bg-[#111827] border border-slate-800/80 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="text-xs text-slate-400">
              Chapter {chapter.id} of 13
              <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
              {chapter.estimatedMinutes} min
              <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
              PDF {chapter.pdfPages}
              {typeof progress.bestQuizScore === 'number' && (
                <>
                  <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                  <span className="text-emerald-400 tabular-nums">
                    Best Quiz: {progress.bestQuizScore}/{progress.quizTotal ?? chapter.quiz.length}
                  </span>
                </>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
              {chapter.title}
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">{chapter.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setPresenting(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Presentation className="w-4 h-4" />
            Present Mode
          </button>
        </div>

        {/* Teaching Sequence Tabs */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === t.id
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: Learn (Objectives, Why, Real-world, Analogy, Visual Concepts, Tables, Distros) */}
      {activeTab === 'learn' && (
        <div className="space-y-6 animate-fade-slide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <section className="p-6 rounded-xl bg-[#111827] border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <BookOpen className="w-3.5 h-3.5" /> Learning Objectives
              </div>
              <ul className="space-y-2 text-sm text-slate-200 leading-relaxed">
                {chapter.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-6 rounded-xl bg-[#111827] border border-slate-800 space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-sky-400 mb-1.5">Why Do We Need This?</h3>
                <p className="text-sm text-slate-200 leading-relaxed">{chapter.whyWeNeedIt}</p>
              </div>
              <div className="pt-3 border-t border-slate-800">
                <h3 className="text-xs font-semibold text-amber-300 mb-1.5">Real-World Analogy</h3>
                <p className="text-sm text-slate-300 leading-relaxed italic">“{chapter.analogy}”</p>
              </div>
            </section>
          </div>

          {/* Real-world applications */}
          <section className="p-6 rounded-xl bg-[#111827] border border-slate-800 space-y-4">
            <h3 className="font-display text-base font-semibold text-white">Real-World Engineering Applications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {chapter.realWorldApplications.map((app) => (
                <div key={app.domain} className="p-4 rounded-lg bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <div className="text-xs font-semibold text-emerald-400">{app.domain}</div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{app.example}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Visual concept cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {chapter.visualConcepts.map((vc) => (
              <div key={vc.title} className="p-5 rounded-xl bg-[#111827] border border-slate-800 space-y-2.5">
                <h4 className="font-display text-sm font-semibold text-white">{vc.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{vc.summary}</p>
                <ul className="space-y-1.5 text-xs text-slate-200 pt-1 list-disc pl-4">
                  {vc.keyPoints.map((kp, i) => (
                    <li key={i}>{kp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Comparison Tables (e.g., Ch 1 Linux vs Unix, Linux vs Windows) */}
          {chapter.comparisonTables && chapter.comparisonTables.map((tbl) => (
            <section key={tbl.title} className="p-6 rounded-xl bg-[#111827] border border-slate-800 space-y-3">
              <h3 className="font-display text-base font-semibold text-white">{tbl.title}</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-xs text-slate-400">
                      <th className="py-2.5 pr-4 font-medium">Feature</th>
                      <th className="py-2.5 px-4 font-medium text-emerald-400">Linux</th>
                      <th className="py-2.5 pl-4 font-medium text-sky-400">{tbl.otherLabel}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {tbl.rows.map((r) => (
                      <tr key={r.feature}>
                        <td className="py-2.5 pr-4 font-medium text-slate-300">{r.feature}</td>
                        <td className="py-2.5 px-4 text-slate-100">{r.linux}</td>
                        <td className="py-2.5 pl-4 text-slate-400">{r.other}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}

          {/* Popular Distributions (Ch 1) */}
          {chapter.distros && (
            <section className="p-6 rounded-xl bg-[#111827] border border-slate-800 space-y-4">
              <h3 className="font-display text-base font-semibold text-white">Popular Linux Distributions (Distros)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {chapter.distros.map((d) => (
                  <div key={d.name} className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1">
                    <div className="font-display text-sm font-semibold text-white">{d.name}</div>
                    <div className="text-[11px] text-sky-400">Family: {d.family}</div>
                    <p className="text-xs text-slate-300 pt-1">{d.focus}</p>
                    <p className="text-[11px] text-slate-500">Best for: {d.useCase}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Instructor Note preview */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab('animate')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
            >
              Next: Animated Demonstration <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: Animated Demonstration */}
      {activeTab === 'animate' && (
        <div className="space-y-6 animate-fade-slide">
          <section className="p-6 rounded-xl bg-[#111827] border border-slate-800 space-y-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-white">{chapter.animationTitle}</h2>
              <p className="text-sm text-slate-300 mt-1">{chapter.animationDescription}</p>
            </div>
            <ChapterAnimationStage chapterId={chapter.id} />
          </section>

          <section className="p-6 rounded-xl bg-[#111827] border border-slate-800 space-y-3">
            <h3 className="font-display text-base font-semibold text-white">Step-by-Step Walkthrough</h3>
            <div className="space-y-2.5">
              {chapter.stepByStepWalkthrough.map((st, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-emerald-300">{st.step}</div>
                    <p className="text-xs text-slate-300 mt-0.5">{st.detail}</p>
                  </div>
                  {st.code && (
                    <code className="px-3 py-1.5 rounded bg-slate-900 border border-slate-700 font-mono text-xs text-sky-300 shrink-0">
                      {st.code}
                    </code>
                  )}
                </div>
              ))}
            </div>
          </section>

          <div className="flex justify-between">
            <button type="button" onClick={() => setActiveTab('learn')} className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer">
              <ArrowLeft className="w-4 h-4" /> Back to Learn
            </button>
            <button type="button" onClick={() => setActiveTab('commands')} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer">
              Next: Commands &amp; Demo <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: Command Syntax & Interactive Demo Terminal */}
      {activeTab === 'commands' && (
        <div className="space-y-6 animate-fade-slide">
          <div className="space-y-3">
            {chapter.commands.map((cmd) => (
              <div key={cmd.syntax} className="p-5 rounded-xl bg-[#111827] border border-slate-800 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <code className="font-mono text-sm sm:text-base font-semibold text-emerald-300">
                    {cmd.syntax}
                  </code>
                  <code className="font-mono text-xs text-sky-300 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                    Ex: {cmd.example}
                  </code>
                </div>
                <p className="text-sm text-slate-300">{cmd.description}</p>

                {cmd.flags && cmd.flags.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
                    {cmd.flags.map((f) => (
                      <div key={f.flag} className="px-3 py-1.5 rounded bg-slate-950/70 border border-slate-800 text-xs">
                        <span className="font-mono text-emerald-400 mr-2">{f.flag}</span>
                        <span className="text-slate-300">{f.meaning}</span>
                      </div>
                    ))}
                  </div>
                )}

                {cmd.expectedOutput && (
                  <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto">
                    {cmd.expectedOutput}
                  </pre>
                )}

                {cmd.safetyWarning && (
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Safety Warning:</strong> {cmd.safetyWarning}</span>
                  </div>
                )}

                {cmd.instructorNote && (
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-sky-500/10 border border-sky-500/30 text-xs text-sky-200">
                    <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span><strong>Instructor Note:</strong> {cmd.instructorNote}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <section className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <TerminalIcon className="w-4 h-4 text-emerald-400" />
              Interactive Demonstration Terminal
            </div>
            <SimulatedTerminal
              systemState={systemState}
              onUpdateState={onUpdateState}
              onResetSystem={onResetSystem}
              quickCommands={chapter.interactiveDemoCommands}
              heightClass="h-[340px]"
              compact
            />
          </section>

          <div className="flex justify-between">
            <button type="button" onClick={() => setActiveTab('animate')} className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer">
              <ArrowLeft className="w-4 h-4" /> Back to Animate
            </button>
            <button type="button" onClick={() => setActiveTab('activities')} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer">
              Next: Hands-On Activities <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: Hands-On Student Activities */}
      {activeTab === 'activities' && (
        <div className="space-y-6 animate-fade-slide">
          <ChapterActivities
            activities={chapter.activities}
            completedIds={progress.completedActivities}
            onCompleteActivity={(id) => onCompleteActivity(chapter.id, id)}
          />
          <div className="flex justify-between">
            <button type="button" onClick={() => setActiveTab('commands')} className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer">
              <ArrowLeft className="w-4 h-4" /> Back to Commands
            </button>
            <button type="button" onClick={() => setActiveTab('quiz')} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer">
              Next: Quiz &amp; Summary <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: Quiz & Chapter Summary */}
      {activeTab === 'quiz' && (
        <div className="space-y-6 animate-fade-slide">
          <section className="p-6 rounded-xl bg-[#111827] border border-slate-800">
            <QuizEngine
              title={`Chapter ${chapter.id} Knowledge Check`}
              questions={chapter.quiz}
              previousBest={progress.bestQuizScore}
              onFinish={(score, total) => onSaveQuizScore(chapter.id, score, total)}
            />
          </section>

          <section className="p-6 rounded-xl bg-[#111827] border border-slate-800 space-y-3">
            <h3 className="font-display text-base font-semibold text-white">Chapter {chapter.id} Summary</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {chapter.summary.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {chapter.id > 1 ? (
              <button
                type="button"
                onClick={() => {
                  onNavigateChapter(chapter.id - 1);
                  setActiveTab('learn');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Chapter {chapter.id - 1}
              </button>
            ) : (
              <span />
            )}

            {chapter.id < 13 && (
              <button
                type="button"
                onClick={() => {
                  onNavigateChapter(chapter.id + 1);
                  setActiveTab('learn');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
              >
                Continue to Chapter {chapter.id + 1} <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {presenting && (
        <TeacherPresentationMode
          chapter={chapter}
          systemState={systemState}
          onUpdateState={onUpdateState}
          onResetSystem={onResetSystem}
          onClose={() => setPresenting(false)}
        />
      )}
    </div>
  );
};
