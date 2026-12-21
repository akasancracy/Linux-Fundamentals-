import React, { useState } from 'react';
import {
  X,
  Maximize2,
  Minimize2,
  ChevronRight,
  ChevronLeft,
  Eye,
  EyeOff,
  MessageSquare,
  BarChart3,
} from 'lucide-react';
import type { ChapterData, PresentationModeTab, VirtualSystemState } from '../../types/course';
import { ChapterAnimationStage } from '../animations/ChapterAnimationStage';
import { SimulatedTerminal } from '../terminal/SimulatedTerminal';
import { QuizEngine } from './QuizEngine';

interface TeacherPresentationModeProps {
  chapter: ChapterData;
  systemState: VirtualSystemState;
  onUpdateState: (next: VirtualSystemState) => void;
  onResetSystem: () => void;
  onClose: () => void;
}

export const TeacherPresentationMode: React.FC<TeacherPresentationModeProps> = ({
  chapter,
  systemState,
  onUpdateState,
  onResetSystem,
  onClose,
}) => {
  const [modeTab, setModeTab] = useState<PresentationModeTab>('explanation');
  const [revealCount, setRevealCount] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [votes, setVotes] = useState<number[]>(() => chapter.poll.options.map(() => 0));

  const slides = [
    ...chapter.learningObjectives.map((obj) => ({ kind: 'Objective', text: obj })),
    { kind: 'Why It Matters', text: chapter.whyWeNeedIt },
    { kind: 'Classroom Analogy', text: chapter.analogy },
    ...chapter.summary.map((s) => ({ kind: 'Key Takeaway', text: s })),
  ];

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };

  const totalVotes = votes.reduce((a, b) => a + b, 0);

  return (
    <div className="fixed inset-0 z-50 bg-[#070B14] text-slate-100 flex flex-col">
      {/* Top Projector Toolbar */}
      <header className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-slate-800 bg-[#0B1120]">
        <div className="min-w-0">
          <div className="text-xs text-emerald-400 font-medium">
            Classroom Presentation · Chapter {chapter.id}
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-white truncate">
            {chapter.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
            {(
              [
                { id: 'explanation', label: 'Explanation' },
                { id: 'animation', label: 'Animation' },
                { id: 'terminal', label: 'Terminal' },
                { id: 'assessment', label: 'Assessment' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setModeTab(t.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  modeTab === t.id ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showNotes ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            Notes
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {isFullscreen ? 'Exit Full' : 'Full Screen'}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-red-600/20 hover:bg-red-600/30 border border-red-500/40 text-red-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            Exit
          </button>
        </div>
      </header>

      {/* Main Stage */}
      <div className="flex-1 overflow-y-auto p-6 sm:p-10">
        <div className={`mx-auto max-w-6xl grid grid-cols-1 ${showNotes ? 'lg:grid-cols-12 gap-8' : ''}`}>
          <div className={showNotes ? 'lg:col-span-8 space-y-6' : 'space-y-6'}>
            {modeTab === 'explanation' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-sm text-slate-400 tabular-nums">
                    Showing {revealCount} of {slides.length} talking points
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setRevealCount((c) => Math.max(1, c - 1))}
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" /> Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => setRevealCount((c) => Math.min(slides.length, c + 1))}
                      className="inline-flex items-center gap-1 px-4 py-2 text-xs font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                    >
                      Reveal Next <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setRevealCount(slides.length)}
                      className="px-3 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 cursor-pointer"
                    >
                      Show All
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {slides.slice(0, revealCount).map((s, idx) => (
                    <div
                      key={idx}
                      className="p-6 rounded-xl bg-slate-900 border border-slate-800 animate-fade-slide"
                    >
                      <div className="text-xs font-medium text-sky-400">{s.kind}</div>
                      <p className="text-xl sm:text-2xl text-white leading-snug mt-2">{s.text}</p>
                    </div>
                  ))}
                </div>

                {/* Classroom Poll */}
                <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <BarChart3 className="w-4 h-4 text-emerald-400" />
                      Quick Classroom Poll
                    </div>
                    <span className="text-xs text-slate-400 tabular-nums">{totalVotes} votes recorded</span>
                  </div>
                  <p className="text-lg text-slate-100">{chapter.poll.question}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {chapter.poll.options.map((opt, idx) => {
                      const pct = totalVotes > 0 ? Math.round((votes[idx] / totalVotes) * 100) : 0;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setVotes((prev) => prev.map((v, i) => (i === idx ? v + 1 : v)))
                          }
                          className="p-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left space-y-2 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-sm text-white">
                            <span>{opt}</span>
                            <span className="font-mono text-xs text-emerald-400 tabular-nums">
                              {votes[idx]} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {modeTab === 'animation' && (
              <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{chapter.animationTitle}</h3>
                  <p className="text-sm text-slate-300 mt-1">{chapter.animationDescription}</p>
                </div>
                <ChapterAnimationStage chapterId={chapter.id} />
              </div>
            )}

            {modeTab === 'terminal' && (
              <SimulatedTerminal
                systemState={systemState}
                onUpdateState={onUpdateState}
                onResetSystem={onResetSystem}
                quickCommands={chapter.interactiveDemoCommands}
                heightClass="h-[520px]"
              />
            )}

            {modeTab === 'assessment' && (
              <QuizEngine
                title={`Chapter ${chapter.id} Classroom Quiz`}
                questions={chapter.quiz}
              />
            )}
          </div>

          {showNotes && (
            <aside className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <div className="text-xs font-semibold text-amber-300">Pause and Ask Students</div>
                <p className="text-sm text-amber-100 leading-relaxed">{chapter.pauseAndAsk}</p>
              </div>
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="text-xs font-semibold text-sky-400">Instructor Notes</div>
                <ul className="space-y-2 text-sm text-slate-300 list-disc pl-4">
                  {chapter.instructorNotes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              </div>
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <MessageSquare className="w-3.5 h-3.5" /> Discussion Prompts
                </div>
                <ul className="space-y-2 text-sm text-slate-300 list-disc pl-4">
                  {chapter.discussionQuestions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};
