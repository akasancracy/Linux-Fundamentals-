import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { ChapterActivity } from '../../types/course';

interface ChapterActivitiesProps {
  activities: ChapterActivity[];
  completedIds: string[];
  onCompleteActivity: (activityId: string) => void;
}

export const ChapterActivities: React.FC<ChapterActivitiesProps> = ({
  activities,
  completedIds,
  onCompleteActivity,
}) => {
  return (
    <div className="space-y-5">
      {activities.map((act, idx) => (
        <SingleActivityCard
          key={act.id}
          activity={act}
          index={idx + 1}
          isCompleted={completedIds.includes(act.id)}
          onComplete={() => onCompleteActivity(act.id)}
        />
      ))}
    </div>
  );
};

const SingleActivityCard: React.FC<{
  activity: ChapterActivity;
  index: number;
  isCompleted: boolean;
  onComplete: () => void;
}> = ({ activity, index, isCompleted, onComplete }) => {
  const [selected, setSelected] = useState<string>('');
  const [ordered, setOrdered] = useState<string[]>([]);
  const [permMatrix, setPermMatrix] = useState([
    [false, false, false],
    [false, false, false],
    [false, false, false],
  ]);
  const [cronFields, setCronFields] = useState(['0', '0', '*', '*', '*']);
  const [pairAnswers, setPairAnswers] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'pass' | 'fail'>('idle');
  const [showHint, setShowHint] = useState(false);

  const checkAnswer = () => {
    let ok = false;
    if (activity.type === 'command-select') {
      ok = selected === activity.correctValue;
    } else if (activity.type === 'command-build' || activity.type === 'order-steps') {
      ok = JSON.stringify(ordered) === JSON.stringify(activity.correctOrder);
    } else if (activity.type === 'permission-builder') {
      const octal = permMatrix.map(([r, w, x]) => (r ? 4 : 0) + (w ? 2 : 0) + (x ? 1 : 0)).join('');
      ok = octal === activity.targetOctal;
    } else if (activity.type === 'cron-builder') {
      ok = cronFields.join(' ') === activity.targetCron;
    } else if (activity.type === 'match-pairs' && activity.pairs) {
      ok = activity.pairs.every((p) => pairAnswers[p.left] === p.right);
    }
    setStatus(ok ? 'pass' : 'fail');
    if (ok) onComplete();
  };

  const reset = () => {
    setSelected('');
    setOrdered([]);
    setPermMatrix([
      [false, false, false],
      [false, false, false],
      [false, false, false],
    ]);
    setCronFields(['0', '0', '*', '*', '*']);
    setPairAnswers({});
    setStatus('idle');
  };

  const toggleToken = (token: string) => {
    if (ordered.includes(token)) {
      setOrdered((prev) => prev.filter((t) => t !== token));
    } else {
      setOrdered((prev) => [...prev, token]);
    }
    setStatus('idle');
  };

  const octalPreview = permMatrix.map(([r, w, x]) => (r ? 4 : 0) + (w ? 2 : 0) + (x ? 1 : 0)).join('');
  const symbolicPreview = permMatrix.map(([r, w, x]) => `${r ? 'r' : '-'}${w ? 'w' : '-'}${x ? 'x' : '-'}`).join('');

  return (
    <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-xs text-sky-400 font-medium">
            Activity {index}
            {(isCompleted || status === 'pass') && (
              <>
                <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                <span className="text-emerald-400">Completed</span>
              </>
            )}
          </div>
          <h4 className="font-display text-base font-semibold text-white mt-0.5">{activity.title}</h4>
          <p className="text-sm text-slate-300 mt-1">{activity.prompt}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowHint((h) => !h)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0 cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          Hint
        </button>
      </div>

      {showHint && (
        <div className="px-3.5 py-2.5 rounded-lg bg-sky-500/10 border border-sky-500/25 text-xs text-sky-200">
          Hint: {activity.hint}
        </div>
      )}

      {/* Command Select */}
      {activity.type === 'command-select' && activity.options && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {activity.options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                setSelected(opt.value);
                setStatus('idle');
              }}
              className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                selected === opt.value
                  ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                  : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              <div className="font-mono text-sm">{opt.label}</div>
              {opt.detail && <div className="text-xs text-slate-400 mt-0.5">{opt.detail}</div>}
            </button>
          ))}
        </div>
      )}

      {/* Command Build / Order Steps */}
      {(activity.type === 'command-build' || activity.type === 'order-steps') && activity.tokens && (
        <div className="space-y-3">
          <div className="min-h-[48px] p-3 rounded-lg bg-slate-950 border border-dashed border-slate-700 flex flex-wrap gap-2 items-center">
            {ordered.length === 0 ? (
              <span className="text-xs text-slate-500">Click the items below in order to place them here...</span>
            ) : (
              ordered.map((tok, i) => (
                <button
                  key={tok}
                  type="button"
                  onClick={() => toggleToken(tok)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-500/15 border border-emerald-500/40 font-mono text-xs text-emerald-200 cursor-pointer"
                >
                  <span className="text-emerald-400 tabular-nums">{i + 1}.</span>
                  {tok}
                </button>
              ))
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {activity.tokens
              .filter((t) => !ordered.includes(t))
              .map((tok) => (
                <button
                  key={tok}
                  type="button"
                  onClick={() => toggleToken(tok)}
                  className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 font-mono text-xs text-slate-200 cursor-pointer"
                >
                  + {tok}
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Permission Builder */}
      {activity.type === 'permission-builder' && (
        <div className="space-y-3">
          <div className="flex items-center gap-3 font-mono text-sm">
            <span className="text-slate-400">Your value:</span>
            <span className="text-emerald-300 font-semibold tabular-nums">{octalPreview}</span>
            <span className="text-slate-600">·</span>
            <span className="text-sky-300">-{symbolicPreview}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {['User (Owner)', 'Group', 'Others'].map((grp, r) => (
              <div key={grp} className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
                <div className="text-xs font-medium text-slate-300">{grp}</div>
                <div className="flex gap-2">
                  {(['r (4)', 'w (2)', 'x (1)'] as const).map((lbl, c) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => {
                        setPermMatrix((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row)));
                        setStatus('idle');
                      }}
                      className={`flex-1 py-1.5 rounded text-xs font-mono border cursor-pointer ${
                        permMatrix[r][c]
                          ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                          : 'bg-slate-900 border-slate-800 text-slate-500'
                      }`}
                    >
                      {lbl.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cron Builder */}
      {activity.type === 'cron-builder' && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {['Minute', 'Hour', 'Day', 'Month', 'Weekday'].map((label, idx) => (
            <label key={label} className="space-y-1 text-xs text-slate-400">
              <span>{label}</span>
              <input
                type="text"
                value={cronFields[idx]}
                onChange={(e) => {
                  const next = [...cronFields];
                  next[idx] = e.target.value.trim();
                  setCronFields(next);
                  setStatus('idle');
                }}
                className="w-full px-3 py-2 rounded-md bg-slate-950 border border-slate-700 font-mono text-sm text-emerald-300 text-center"
              />
            </label>
          ))}
        </div>
      )}

      {/* Match Pairs */}
      {activity.type === 'match-pairs' && activity.pairs && (
        <div className="space-y-2.5">
          {activity.pairs.map((pair) => (
            <div key={pair.left} className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <div className="font-mono text-xs text-emerald-300">{pair.left}</div>
              <select
                value={pairAnswers[pair.left] || ''}
                onChange={(e) => {
                  setPairAnswers((prev) => ({ ...prev, [pair.left]: e.target.value }));
                  setStatus('idle');
                }}
                className="px-3 py-1.5 rounded-md bg-slate-900 border border-slate-700 text-xs text-slate-200"
              >
                <option value="">Select matching meaning...</option>
                {activity.pairs!.map((opt) => (
                  <option key={opt.right} value={opt.right}>
                    {opt.right}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={checkAnswer}
          className="px-4 py-2 text-xs font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Check Answer
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {status === 'pass' && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>Correct! {activity.explanation}</span>
        </div>
      )}
      {status === 'fail' && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-200">
          <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <span>Not quite yet — try again or click Hint for guidance.</span>
        </div>
      )}
    </div>
  );
};
