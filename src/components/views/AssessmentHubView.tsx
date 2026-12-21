import React, { useState } from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { ALL_CHAPTERS } from '../../data/chapters';
import { FINAL_ASSESSMENT_QUESTIONS } from '../../data/assessments';
import type { CourseProgress } from '../../types/course';
import { QuizEngine } from '../chapter/QuizEngine';

interface AssessmentHubViewProps {
  progress: CourseProgress;
  onSaveChapterQuiz: (chapterId: number, score: number, total: number) => void;
  onSaveFinalScore: (score: number, total: number) => void;
}

export const AssessmentHubView: React.FC<AssessmentHubViewProps> = ({
  progress,
  onSaveChapterQuiz,
  onSaveFinalScore,
}) => {
  const [selected, setSelected] = useState<'final' | number>('final');

  const activeChapter = typeof selected === 'number' ? ALL_CHAPTERS.find((c) => c.id === selected) : null;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-amber-300 font-medium">Knowledge Checks &amp; Final Exam</div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Quiz and Assessment</h1>
          <p className="text-sm text-slate-300">
            Practice individual chapters (5 questions each) or take the comprehensive 25-question Final Linux Fundamentals Assessment.
          </p>
        </div>

        {typeof progress.finalAssessmentScore === 'number' && (
          <div className="px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2.5">
            <Award className="w-5 h-5 text-emerald-400" />
            <div className="text-xs tabular-nums">
              <div className="text-slate-400">Final Exam Best</div>
              <div className="font-semibold text-emerald-300">
                {progress.finalAssessmentScore} / {progress.finalAssessmentTotal ?? 25}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Selector buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelected('final')}
          className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            selected === 'final'
              ? 'bg-emerald-600 border-emerald-500 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
          }`}
        >
          Final Assessment (25 Qs)
        </button>

        {ALL_CHAPTERS.map((ch) => {
          const best = progress.chapters[ch.id]?.bestQuizScore;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setSelected(ch.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                selected === ch.id
                  ? 'bg-sky-600 border-sky-500 text-white'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              Ch {ch.id}
              {typeof best === 'number' && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
            </button>
          );
        })}
      </div>

      <div className="p-6 rounded-2xl bg-[#111827] border border-slate-800">
        {selected === 'final' ? (
          <QuizEngine
            key="final"
            title="Final Linux Fundamentals Assessment (25 Questions)"
            questions={FINAL_ASSESSMENT_QUESTIONS}
            previousBest={progress.finalAssessmentScore}
            onFinish={onSaveFinalScore}
          />
        ) : activeChapter ? (
          <QuizEngine
            key={`ch-${activeChapter.id}`}
            title={`Chapter ${activeChapter.id}: ${activeChapter.title} Quiz`}
            questions={activeChapter.quiz}
            previousBest={progress.chapters[activeChapter.id]?.bestQuizScore}
            onFinish={(s, t) => onSaveChapterQuiz(activeChapter.id, s, t)}
          />
        ) : null}
      </div>
    </div>
  );
};
