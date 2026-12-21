import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { PRACTICE_SCENARIOS } from '../../data/assessments';
import type { VirtualSystemState } from '../../types/course';
import { SimulatedTerminal } from '../terminal/SimulatedTerminal';

interface PracticeLabViewProps {
  systemState: VirtualSystemState;
  completedLabs: string[];
  onUpdateState: (next: VirtualSystemState) => void;
  onResetSystem: () => void;
  onCompleteLab: (labId: string) => void;
}

export const PracticeLabView: React.FC<PracticeLabViewProps> = ({
  systemState,
  completedLabs,
  onUpdateState,
  onResetSystem,
  onCompleteLab,
}) => {
  const [selectedId, setSelectedId] = useState(PRACTICE_SCENARIOS[0].id);
  const [showHints, setShowHints] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState<{ passed: boolean; message: string } | null>(null);

  const scenario = PRACTICE_SCENARIOS.find((s) => s.id === selectedId) ?? PRACTICE_SCENARIOS[0];
  const isDone = completedLabs.includes(scenario.id);

  const handleVerify = () => {
    const result = scenario.verify(systemState);
    setVerifyMsg(result);
    if (result.passed) {
      onCompleteLab(scenario.id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <div className="text-xs text-emerald-400 font-medium tabular-nums">
          Hands-On Engineering Scenarios · {completedLabs.length} / {PRACTICE_SCENARIOS.length} Verified
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Practice Lab</h1>
        <p className="text-sm text-slate-300">
          Select a real-world engineering scenario on the left, run commands inside the simulated terminal, and click Verify to check your work.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Scenario list */}
        <aside className="lg:col-span-4 rounded-xl bg-[#111827] border border-slate-800 divide-y divide-slate-800/80 overflow-hidden">
          {PRACTICE_SCENARIOS.map((sc) => {
            const done = completedLabs.includes(sc.id);
            const active = sc.id === scenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setSelectedId(sc.id);
                  setVerifyMsg(null);
                  setShowHints(false);
                }}
                className={`w-full text-left px-4 py-3.5 transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                  active ? 'bg-slate-800/80 text-white' : 'hover:bg-slate-800/40 text-slate-300'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-400 tabular-nums">
                    Task {sc.number} · Ch {sc.chapterRef} · {sc.difficulty}
                  </div>
                  <div className="text-xs sm:text-sm font-medium mt-0.5 leading-snug">{sc.title}</div>
                </div>
                {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />}
              </button>
            );
          })}
        </aside>

        {/* Active scenario + Terminal */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-5 rounded-xl bg-[#111827] border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs text-sky-400 font-medium">
                  Task {scenario.number} · Chapter {scenario.chapterRef}
                  {isDone && (
                    <>
                      <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                      <span className="text-emerald-400">Completed</span>
                    </>
                  )}
                </div>
                <h2 className="font-display text-lg font-semibold text-white mt-0.5">{scenario.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowHints((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer shrink-0"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showHints ? 'Hide Hints' : 'Show Hints'}
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">{scenario.story}</p>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-sm text-slate-100">
              <strong className="text-emerald-400">Objective:</strong> {scenario.objective}
            </div>

            {showHints && (
              <div className="p-3 rounded-lg bg-sky-500/10 border border-sky-500/25 text-xs text-sky-200 space-y-1">
                {scenario.hints.map((h, i) => (
                  <div key={i} className="font-mono">{h}</div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleVerify}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
              >
                {scenario.verifyLabel}
              </button>
            </div>

            {verifyMsg && (
              <div
                className={`flex items-start gap-2 p-3 rounded-lg border text-xs ${
                  verifyMsg.passed
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                    : 'bg-red-500/10 border-red-500/30 text-red-200'
                }`}
              >
                {verifyMsg.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                )}
                <span>{verifyMsg.message}</span>
              </div>
            )}
          </div>

          <SimulatedTerminal
            systemState={systemState}
            onUpdateState={onUpdateState}
            onResetSystem={onResetSystem}
            quickCommands={scenario.suggestedCommands.map((cmd) => ({ label: cmd, command: cmd }))}
            heightClass="h-[360px]"
          />
        </div>
      </div>
    </div>
  );
};
