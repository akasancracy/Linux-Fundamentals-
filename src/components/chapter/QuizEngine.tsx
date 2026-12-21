import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import type { QuizQuestion } from '../../types/course';

interface QuizEngineProps {
  title: string;
  questions: QuizQuestion[];
  previousBest?: number;
  onFinish?: (score: number, total: number) => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  title,
  questions,
  previousBest,
  onFinish,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [submittedAll, setSubmittedAll] = useState(false);

  const isCorrect = (q: QuizQuestion, val: string | undefined) => {
    if (!val) return false;
    const norm = val.trim().toLowerCase().replace(/\s+/g, ' ');
    if (norm === q.correctAnswer.trim().toLowerCase().replace(/\s+/g, ' ')) return true;
    if (q.acceptableAnswers) {
      return q.acceptableAnswers.some((a) => a.trim().toLowerCase().replace(/\s+/g, ' ') === norm);
    }
    return false;
  };

  const score = questions.reduce((acc, q) => acc + (isCorrect(q, answers[q.id]) ? 1 : 0), 0);
  const answeredCount = questions.filter((q) => (answers[q.id] || '').trim().length > 0).length;

  const handleCheckOne = (qId: string) => {
    setChecked((prev) => ({ ...prev, [qId]: true }));
  };

  const handleSubmitAll = () => {
    const all: Record<string, boolean> = {};
    questions.forEach((q) => {
      all[q.id] = true;
    });
    setChecked(all);
    setSubmittedAll(true);
    if (onFinish) onFinish(score, questions.length);
  };

  const handleReset = () => {
    setAnswers({});
    setChecked({});
    setSubmittedAll(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
          <div className="text-xs text-slate-400 mt-0.5 tabular-nums">
            {questions.length} questions
            <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
            {answeredCount}/{questions.length} answered
            {typeof previousBest === 'number' && (
              <>
                <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                <span className="text-emerald-400">Best: {previousBest}/{questions.length}</span>
              </>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Quiz
        </button>
      </div>

      {submittedAll && (
        <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-7 h-7 text-emerald-400 shrink-0" />
            <div>
              <div className="font-display text-lg font-semibold text-white tabular-nums">
                Score: {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
              </div>
              <p className="text-xs text-emerald-200/85">
                {score === questions.length
                  ? 'Outstanding mastery across every question!'
                  : score >= questions.length * 0.7
                  ? 'Solid understanding — review the highlighted explanations below.'
                  : 'Good start! Study the explanations below and retry when ready.'}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const val = answers[q.id] || '';
          const revealed = checked[q.id];
          const ok = isCorrect(q, val);
          const typeLabel =
            q.type === 'mcq'
              ? 'Multiple Choice'
              : q.type === 'fill-blank'
              ? 'Fill in the Blank'
              : q.type === 'predict-output'
              ? 'Predict Output'
              : q.type === 'identify-error'
              ? 'Identify Error'
              : q.type === 'command-write'
              ? 'Command Writing'
              : 'Scenario';

          return (
            <div key={q.id} className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-xs text-sky-400 font-medium tabular-nums">
                  Question {idx + 1} · {typeLabel}
                </div>
                {revealed && (
                  <span className={`text-xs font-medium inline-flex items-center gap-1 ${ok ? 'text-emerald-400' : 'text-red-400'}`}>
                    {ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    {ok ? 'Correct' : 'Incorrect'}
                  </span>
                )}
              </div>
              <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed">{q.question}</p>

              {q.codeSnippet && (
                <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto">
                  {q.codeSnippet}
                </pre>
              )}

              {q.options && q.options.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const chosen = val === opt;
                    const optRight = opt === q.correctAnswer;
                    let cls = 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600';
                    if (revealed && optRight) {
                      cls = 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200';
                    } else if (revealed && chosen && !optRight) {
                      cls = 'bg-red-500/15 border-red-500/50 text-red-200';
                    } else if (chosen) {
                      cls = 'bg-sky-500/15 border-sky-400/50 text-white';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: opt }));
                          if (!submittedAll) handleCheckOne(q.id);
                        }}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => {
                      setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }));
                      setChecked((prev) => ({ ...prev, [q.id]: false }));
                    }}
                    placeholder={q.type === 'command-write' ? 'Type the exact Linux command...' : 'Type your answer...'}
                    className="flex-1 min-w-[200px] px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-700 font-mono text-sm text-emerald-300 focus:outline-none focus:border-sky-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleCheckOne(q.id)}
                    className="px-4 py-2 text-xs font-medium rounded-lg bg-sky-600 hover:bg-sky-500 text-white cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Check
                  </button>
                </div>
              )}

              {revealed && (
                <div className={`p-3 rounded-lg text-xs leading-relaxed border ${ok ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200' : 'bg-slate-950 border-slate-700 text-slate-300'}`}>
                  {!ok && (
                    <div className="text-amber-300 font-medium mb-1">
                      Expected answer: <span className="font-mono">{q.correctAnswer}</span>
                    </div>
                  )}
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={handleSubmitAll}
          className="px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Grade &amp; Save Score
        </button>
      </div>
    </div>
  );
};
