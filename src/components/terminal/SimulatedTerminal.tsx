import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Terminal as TerminalIcon, Play, Save, X, Plus, Trash2 } from 'lucide-react';
import type { TerminalEntry, VirtualSystemState } from '../../types/course';
import {
  executeTerminalCommand,
  getNodeAtPath,
  normalizePath,
  saveNanoFile,
} from '../../lib/virtualFs';

interface SimulatedTerminalProps {
  systemState: VirtualSystemState;
  onUpdateState: (next: VirtualSystemState) => void;
  onResetSystem: () => void;
  quickCommands?: Array<{ label: string; command: string; note?: string }>;
  heightClass?: string;
  compact?: boolean;
  onCommandExecuted?: (cmd: string, output: string) => void;
}

const SUGGESTED_BASE_COMMANDS = [
  'pwd', 'ls', 'ls -l', 'ls -a', 'ls -lh', 'cd ', 'mkdir ', 'touch ', 'rm ', 'cat ',
  'head ', 'tail ', 'grep ', 'awk ', 'find ', 'wc ', 'sort ', 'chmod ', 'chown ',
  'ln ', 'whoami', 'id', 'hostname', 'uname -a', 'who', 'w', 'users', 'ps aux', 'top',
  'kill ', 'nohup ', 'df -h', 'du -sh ', 'zip -r ', 'unzip ', 'tar -czvf ', 'tar -xzvf ',
  'ssh ', 'scp ', 'sudo apt-get update', 'sudo apt-get install ', 'wget ', 'nano ',
  'crontab -l', 'crontab -e', 'bash -x ', './greet.sh Gowtham DataEngineer', 'alias', 'history', 'help', 'clear',
];

export const SimulatedTerminal: React.FC<SimulatedTerminalProps> = ({
  systemState,
  onUpdateState,
  onResetSystem,
  quickCommands,
  heightClass = 'h-[400px]',
  compact = false,
  onCommandExecuted,
}) => {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 'welcome',
      cwd: systemState.cwd,
      command: '',
      output:
        'Simulated Linux Lab (Browser-only virtual filesystem — safe to explore!)\nType "help" to list commands or click a quick command button below.',
      kind: 'system',
      timestamp: '',
    },
  ]);
  const [input, setInput] = useState('');
  const [historyIdx, setHistoryIdx] = useState<number | null>(null);
  const [nanoModal, setNanoModal] = useState<{ path: string; content: string } | null>(null);
  const [cronModal, setCronModal] = useState(false);
  const [newCronSched, setNewCronSched] = useState('0 2 * * *');
  const [newCronCmd, setNewCronCmd] = useState('/home/student/backup.sh');
  const [newCronDesc, setNewCronDesc] = useState('Nightly backup');

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const shortCwd = (path: string) =>
    path === `/home/${systemState.user}`
      ? '~'
      : path.startsWith(`/home/${systemState.user}/`)
      ? '~' + path.slice(`/home/${systemState.user}`.length)
      : path;

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    const prevCwd = systemState.cwd;
    const res = executeTerminalCommand(trimmed, systemState);
    onUpdateState(res.nextState);
    setHistoryIdx(null);
    setInput('');

    if (res.clear) {
      setEntries([]);
    } else {
      const nextEntry: TerminalEntry = {
        id: `${Date.now()}-${Math.random()}`,
        cwd: prevCwd,
        command: trimmed,
        output: res.output,
        kind: res.kind,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setEntries((prev) => [...prev, nextEntry]);
    }

    if (res.openNano) setNanoModal(res.openNano);
    if (res.openCrontab) setCronModal(true);
    if (onCommandExecuted) onCommandExecuted(trimmed, res.output);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const hist = systemState.history;
      if (hist.length === 0) return;
      const nextIdx = historyIdx === null ? hist.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(hist[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const hist = systemState.history;
      if (historyIdx === null) return;
      if (historyIdx >= hist.length - 1) {
        setHistoryIdx(null);
        setInput('');
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(hist[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trimStart();
      if (!val) return;
      const parts = val.split(/\s+/);
      if (parts.length === 1) {
        const match = SUGGESTED_BASE_COMMANDS.find((c) => c.startsWith(val));
        if (match) setInput(match);
      } else {
        const last = parts[parts.length - 1];
        const dirNode = getNodeAtPath(systemState.root, normalizePath('.', systemState.cwd, systemState.user));
        if (dirNode?.children) {
          const hit = Object.keys(dirNode.children).find((name) => name.startsWith(last));
          if (hit) {
            parts[parts.length - 1] = hit;
            setInput(parts.join(' '));
          }
        }
      }
    }
  };

  const handleReset = () => {
    onResetSystem();
    setEntries([
      {
        id: 'reset-' + Date.now(),
        cwd: '/home/student',
        command: '',
        output: 'Virtual filesystem and processes reset to default course snapshot.',
        kind: 'system',
        timestamp: '',
      },
    ]);
  };

  const handleSaveNano = () => {
    if (!nanoModal) return;
    const updated = saveNanoFile(systemState, nanoModal.path, nanoModal.content);
    onUpdateState(updated);
    setEntries((prev) => [
      ...prev,
      {
        id: 'nano-' + Date.now(),
        cwd: systemState.cwd,
        command: '',
        output: `Saved file: ${nanoModal.path}`,
        kind: 'system',
        timestamp: '',
      },
    ]);
    setNanoModal(null);
  };

  const handleAddCron = () => {
    if (!newCronSched.trim() || !newCronCmd.trim()) return;
    const updated: VirtualSystemState = {
      ...systemState,
      cronJobs: [
        ...systemState.cronJobs,
        {
          id: 'cron-' + Date.now(),
          schedule: newCronSched.trim(),
          command: newCronCmd.trim(),
          description: newCronDesc.trim() || 'Custom scheduled job',
        },
      ],
    };
    onUpdateState(updated);
    setEntries((prev) => [
      ...prev,
      {
        id: 'cron-add-' + Date.now(),
        cwd: systemState.cwd,
        command: '',
        output: `crontab: installing new crontab (${newCronSched.trim()} ${newCronCmd.trim()})`,
        kind: 'system',
        timestamp: '',
      },
    ]);
  };

  const handleDeleteCron = (id: string) => {
    onUpdateState({
      ...systemState,
      cronJobs: systemState.cronJobs.filter((c) => c.id !== id),
    });
  };

  return (
    <div className="relative rounded-xl border border-slate-700/60 bg-[#070B14] overflow-hidden">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#0F172A] border-b border-slate-700/60">
        <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
          <TerminalIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate">
            {systemState.user}@{systemState.hostname}:{shortCwd(systemState.cwd)}
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="font-sans text-slate-400 hidden sm:inline">Simulated Browser Lab</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setEntries([])}
            className="px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Terminal Output */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className={`${heightClass} overflow-y-auto px-4 py-3 font-mono ${
          compact ? 'text-[13px]' : 'text-sm'
        } leading-relaxed cursor-text`}
      >
        {entries.map((entry) => (
          <div key={entry.id} className="mb-2.5">
            {entry.command && (
              <div className="flex flex-wrap items-baseline gap-x-1.5">
                <span className="text-emerald-400 font-semibold select-none">
                  {systemState.user}@{systemState.hostname}
                </span>
                <span className="text-slate-500 select-none">:</span>
                <span className="text-sky-400 select-none">{shortCwd(entry.cwd)}</span>
                <span className="text-slate-400 select-none">$</span>
                <span className="text-slate-100 break-all">{entry.command}</span>
              </div>
            )}
            {entry.output && (
              <pre
                className={`whitespace-pre-wrap break-words mt-1 font-mono ${
                  entry.kind === 'error'
                    ? 'text-red-400'
                    : entry.kind === 'warning'
                    ? 'text-amber-300'
                    : entry.kind === 'hint'
                    ? 'text-sky-300'
                    : entry.kind === 'system'
                    ? 'text-emerald-300/90'
                    : 'text-slate-200'
                }`}
              >
                {entry.output}
              </pre>
            )}
          </div>
        ))}

        {/* Active prompt */}
        <div className="flex items-center gap-1.5 mt-1">
          <span className="text-emerald-400 font-semibold shrink-0 select-none">
            {systemState.user}@{systemState.hostname}
          </span>
          <span className="text-slate-500 select-none">:</span>
          <span className="text-sky-400 shrink-0 select-none">{shortCwd(systemState.cwd)}</span>
          <span className="text-slate-400 select-none">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a Linux command (Tab to autocomplete, Up/Down for history)"
            aria-label="Simulated Linux command input"
            spellCheck={false}
            autoComplete="off"
            className="flex-1 min-w-[120px] bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none font-mono"
          />
        </div>
      </div>

      {/* Quick command buttons */}
      {quickCommands && quickCommands.length > 0 && (
        <div className="px-4 py-2.5 bg-[#0D1526] border-t border-slate-700/60 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 mr-1">Try:</span>
          {quickCommands.map((qc) => (
            <button
              key={qc.command}
              type="button"
              onClick={() => runCommand(qc.command)}
              title={qc.note || qc.command}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-2.5 h-2.5" />
              {qc.label}
            </button>
          ))}
        </div>
      )}

      {/* Simulated nano editor overlay */}
      {nanoModal && (
        <div className="absolute inset-0 bg-[#0B1120]/95 z-20 flex flex-col p-4">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-700">
            <span className="font-mono text-sm text-emerald-300">
              GNU nano (simulated) — {nanoModal.path}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveNano}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-md cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Save (Ctrl+O)
              </button>
              <button
                type="button"
                onClick={() => setNanoModal(null)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Exit
              </button>
            </div>
          </div>
          <textarea
            value={nanoModal.content}
            onChange={(e) => setNanoModal({ ...nanoModal, content: e.target.value })}
            spellCheck={false}
            className="flex-1 mt-3 p-3 bg-[#070B14] border border-slate-700 rounded-lg font-mono text-sm text-slate-100 focus:outline-none resize-none"
          />
        </div>
      )}

      {/* Simulated crontab -e overlay */}
      {cronModal && (
        <div className="absolute inset-0 bg-[#0B1120]/95 z-20 flex flex-col p-4 overflow-y-auto">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-700">
            <span className="font-mono text-sm text-sky-300">crontab -e (Simulated Scheduler)</span>
            <button
              type="button"
              onClick={() => setCronModal(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Close
            </button>
          </div>
          <div className="mt-3 space-y-2">
            {systemState.cronJobs.map((job) => (
              <div
                key={job.id}
                className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-slate-900 border border-slate-700/60 font-mono text-xs"
              >
                <div className="min-w-0">
                  <div className="text-emerald-300 break-all">
                    {job.schedule} {job.command}
                  </div>
                  <div className="font-sans text-slate-400 mt-0.5">{job.description}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteCron(job.id)}
                  className="p-1.5 text-slate-400 hover:text-red-400 cursor-pointer shrink-0"
                  aria-label="Remove cron job"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              value={newCronSched}
              onChange={(e) => setNewCronSched(e.target.value)}
              placeholder="0 2 * * *"
              className="px-2.5 py-1.5 rounded-md bg-slate-900 border border-slate-700 font-mono text-xs text-slate-100"
            />
            <input
              type="text"
              value={newCronCmd}
              onChange={(e) => setNewCronCmd(e.target.value)}
              placeholder="/home/student/backup.sh"
              className="px-2.5 py-1.5 rounded-md bg-slate-900 border border-slate-700 font-mono text-xs text-slate-100"
            />
            <input
              type="text"
              value={newCronDesc}
              onChange={(e) => setNewCronDesc(e.target.value)}
              placeholder="Description"
              className="px-2.5 py-1.5 rounded-md bg-slate-900 border border-slate-700 text-xs text-slate-100"
            />
          </div>
          <button
            type="button"
            onClick={handleAddCron}
            className="mt-2 self-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-md cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Cron Job
          </button>
        </div>
      )}
    </div>
  );
};
