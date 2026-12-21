import React, { useEffect, useState } from 'react';
import { Lock, ArrowRight, Play, Pause, RotateCcw, Download, Package, Clock, Compass } from 'lucide-react';
import { SAMPLE_DATA_TXT, SAMPLE_LOG_TXT } from '../../lib/virtualFs';

/* CHAPTER 7: Log & Column Pipeline Analyzer */
export const LogPipelineAnimation: React.FC = () => {
  const [mode, setMode] = useState<'grep' | 'awk'>('grep');
  const [grepFlag, setGrepFlag] = useState<'ERROR' | '-v ERROR' | '-n ERROR'>('ERROR');
  const [awkExpr, setAwkExpr] = useState<'$1' | '$1,$3' | 'gt27'>('$1,$3');

  const logLines = SAMPLE_LOG_TXT.split('\n');
  const dataRows = SAMPLE_DATA_TXT.split('\n').map((r) => r.split(' '));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
          <button type="button" onClick={() => setMode('grep')} className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${mode === 'grep' ? 'bg-slate-800 text-emerald-300' : 'text-slate-400'}`}>
            grep on log.txt
          </button>
          <button type="button" onClick={() => setMode('awk')} className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${mode === 'awk' ? 'bg-slate-800 text-sky-300' : 'text-slate-400'}`}>
            awk on data.txt
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {mode === 'grep'
            ? (['ERROR', '-v ERROR', '-n ERROR'] as const).map((f) => (
                <button key={f} type="button" onClick={() => setGrepFlag(f)} className={`px-2.5 py-1 text-xs font-mono rounded-md border cursor-pointer ${grepFlag === f ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                  grep {f}
                </button>
              ))
            : ([
                { id: '$1', lbl: '{print $1}' },
                { id: '$1,$3', lbl: '{print $1, $3}' },
                { id: 'gt27', lbl: '$2 > 27' },
              ] as const).map((f) => (
                <button key={f.id} type="button" onClick={() => setAwkExpr(f.id)} className={`px-2.5 py-1 text-xs font-mono rounded-md border cursor-pointer ${awkExpr === f.id ? 'bg-sky-500/20 border-sky-500/40 text-sky-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                  awk {f.lbl}
                </button>
              ))}
        </div>
      </div>

      {mode === 'grep' ? (
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 font-mono text-xs">
          {logLines.map((line, idx) => {
            const hasErr = line.includes('ERROR');
            const matches = grepFlag === '-v ERROR' ? !hasErr : hasErr;
            return (
              <div
                key={idx}
                className={`px-3 py-1.5 rounded-md border transition-all duration-200 ${
                  matches
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                    : 'bg-slate-900/40 border-transparent text-slate-600 line-through'
                }`}
              >
                {grepFlag === '-n ERROR' && matches ? `${idx + 1}: ` : ''}
                {line}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs">
          <div className="grid grid-cols-3 gap-2 px-3 text-[11px] text-slate-500">
            <span>$1 (Name)</span>
            <span>$2 (Age)</span>
            <span>$3 (Role)</span>
          </div>
          {dataRows.map(([name, age, role]) => {
            const rowMatch = awkExpr !== 'gt27' || parseInt(age, 10) > 27;
            return (
              <div key={name} className={`grid grid-cols-3 gap-2 px-3 py-2 rounded-md border ${rowMatch ? 'bg-slate-900 border-slate-700' : 'bg-slate-950 border-transparent opacity-35'}`}>
                <span className={rowMatch ? 'text-sky-300 font-semibold' : 'text-slate-500'}>{name}</span>
                <span className={awkExpr === 'gt27' && rowMatch ? 'text-emerald-300 font-semibold' : 'text-slate-400'}>{age}</span>
                <span className={awkExpr === '$1,$3' && rowMatch ? 'text-sky-300 font-semibold' : 'text-slate-500'}>{role}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* CHAPTER 8: Encrypted SSH & SCP Channel Animation */
export const SshTunnelAnimation: React.FC = () => {
  const [action, setAction] = useState<'ssh' | 'scp'>('scp');
  const [isPlaying, setIsPlaying] = useState(true);
  const [pos, setPos] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => setPos((p) => (p + 1) % 4), 1000);
    return () => clearInterval(t);
  }, [isPlaying]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button type="button" onClick={() => setAction('ssh')} className={`px-3 py-1.5 text-xs font-mono rounded-md border cursor-pointer ${action === 'ssh' ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
            ssh ubuntu@192.168.1.5
          </button>
          <button type="button" onClick={() => setAction('scp')} className={`px-3 py-1.5 text-xs font-mono rounded-md border cursor-pointer ${action === 'scp' ? 'bg-sky-500/20 border-sky-500/40 text-sky-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
            scp test.py remote:/home/ubuntu/
          </button>
        </div>
        <button type="button" onClick={() => setIsPlaying((p) => !p)} className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-md bg-slate-800 text-slate-200 cursor-pointer">
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
        <div className="md:col-span-3 p-4 rounded-lg bg-slate-900 border border-slate-700 text-center">
          <div className="font-display text-sm font-semibold text-white">Student Laptop</div>
          <div className="font-mono text-xs text-slate-400 mt-1">192.168.1.12</div>
          <div className="text-[11px] text-sky-300 mt-2">{action === 'scp' ? 'test.py' : 'Terminal / PuTTY'}</div>
        </div>
        <div className="md:col-span-5 space-y-2 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
            <Lock className="w-3.5 h-3.5" /> Encrypted Tunnel · TCP Port 22
          </div>
          <div className="grid grid-cols-4 gap-2 p-2 rounded-lg border border-emerald-500/35 bg-emerald-500/5">
            {[0, 1, 2, 3].map((slot) => (
              <div
                key={slot}
                className={`py-1.5 rounded font-mono text-[11px] transition-all duration-300 ${
                  pos === slot ? 'bg-emerald-500 text-slate-950 font-semibold' : 'bg-slate-900/70 text-slate-600'
                }`}
              >
                {pos === slot ? (action === 'scp' ? 'ENC' : 'KEY') : '···'}
              </div>
            ))}
          </div>
          <div className="text-[11px] text-slate-400">
            {action === 'ssh' ? 'Authenticated remote Bash login (PuTTY on Windows)' : 'Encrypted parcel delivery (WinSCP GUI alternative)'}
          </div>
        </div>
        <div className="md:col-span-3 p-4 rounded-lg bg-slate-900 border border-slate-700 text-center">
          <div className="font-display text-sm font-semibold text-white">Ubuntu Server</div>
          <div className="font-mono text-xs text-slate-400 mt-1">192.168.1.5</div>
          <div className="text-[11px] text-emerald-300 mt-2">/home/ubuntu/</div>
        </div>
      </div>
    </div>
  );
};

/* CHAPTER 9: apt-get Dependency & wget Progress */
export const PackageWgetAnimation: React.FC = () => {
  const [step, setStep] = useState(0);
  const stages = [
    { label: 'sudo apt-get update', desc: 'Refreshes package index from archive.ubuntu.com (installs nothing yet).', icon: Package },
    { label: 'Resolve dependencies', desc: 'Checks required libraries (libcurl, perl-error, git-man) automatically.', icon: Package },
    { label: 'sudo apt-get install git', desc: 'Downloads and configures git safely into /usr/bin/git.', icon: Package },
    { label: 'wget -c file.zip', desc: 'Streams file over HTTPS; resumes cleanly if Wi-Fi drops.', icon: Download },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
        {stages.map((s, idx) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setStep(idx)}
            className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
              step === idx
                ? 'bg-emerald-500/15 border-emerald-500/45 text-emerald-200'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600'
            }`}
          >
            <div className="text-[11px] tabular-nums opacity-75">Step {idx + 1}</div>
            <div className="font-mono text-xs mt-1 truncate">{s.label}</div>
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
        <div>
          <div className="font-mono text-sm text-emerald-300">{stages[step].label}</div>
          <p className="text-xs text-slate-300 mt-1">{stages[step].desc}</p>
        </div>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % stages.length)}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md bg-sky-600 hover:bg-sky-500 text-white shrink-0 cursor-pointer"
        >
          Next <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

/* CHAPTER 10: Shell Script Step Executor (greet.sh) */
export const ShellScriptAnimation: React.FC = () => {
  const [arg1, setArg1] = useState('Gowtham');
  const [arg2, setArg2] = useState('DataEngineer');
  const [lineIdx, setLineIdx] = useState(0);

  const lines = [
    { code: '#!/bin/bash', explain: 'Kernel invokes /bin/bash to interpret this file.' },
    { code: 'echo "Script Name: $0"', explain: `Outputs: Script Name: ./greet.sh` },
    { code: 'echo "First Argument: $1"', explain: `Outputs: First Argument: ${arg1 || '(empty)'}` },
    { code: 'echo "Second Argument: $2"', explain: `Outputs: Second Argument: ${arg2 || '(empty)'}` },
    { code: 'echo "Hello, $1! Your role is $2."', explain: `Outputs: Hello, ${arg1}! Your role is ${arg2}.` },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono text-slate-400">$1 =</span>
          <input value={arg1} onChange={(e) => setArg1(e.target.value)} className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 font-mono text-xs text-emerald-300 w-32" />
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono text-slate-400">$2 =</span>
          <input value={arg2} onChange={(e) => setArg2(e.target.value)} className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 font-mono text-xs text-sky-300 w-36" />
        </div>
        <button type="button" onClick={() => setLineIdx((i) => (i + 1) % lines.length)} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer">
          <Play className="w-3 h-3" /> Step Line
        </button>
        <button type="button" onClick={() => setLineIdx(0)} className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-md bg-slate-800 text-slate-300 cursor-pointer">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 font-mono text-xs">
          {lines.map((l, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setLineIdx(idx)}
              className={`w-full text-left px-3 py-2 rounded-md border transition-colors cursor-pointer ${
                idx === lineIdx ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200' : 'border-transparent text-slate-400 hover:bg-slate-900'
              }`}
            >
              <span className="text-slate-600 mr-2 tabular-nums">{idx + 1}</span>
              {l.code}
            </button>
          ))}
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-center space-y-2">
          <div className="text-xs text-sky-400">Executing Line {lineIdx + 1} · $# = 2</div>
          <div className="font-mono text-sm text-white">{lines[lineIdx].explain}</div>
        </div>
      </div>
    </div>
  );
};

/* CHAPTER 11: Interactive 24-Hour Cron Clock */
export const CronClockAnimation: React.FC = () => {
  const [minute, setMinute] = useState(0);
  const [hour, setHour] = useState(2);

  const expr = `${minute} ${hour} * * *`;
  const angleDeg = (hour / 24) * 360 - 90;
  const cx = 80;
  const cy = 80;
  const r = 62;
  const rad = (angleDeg * Math.PI) / 180;
  const x2 = cx + r * 0.78 * Math.cos(rad);
  const y2 = cy + r * 0.78 * Math.sin(rad);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-5 flex justify-center">
        <svg viewBox="0 0 160 160" className="w-44 h-44" role="img" aria-label={`24-hour cron clock set to ${hour}:${String(minute).padStart(2, '0')}`}>
          <circle cx={cx} cy={cy} r={r} fill="#0F172A" stroke="#334155" strokeWidth="2" />
          {[0, 6, 12, 18].map((h) => {
            const a = ((h / 24) * 360 - 90) * (Math.PI / 180);
            return (
              <text key={h} x={cx + (r - 12) * Math.cos(a)} y={cy + (r - 12) * Math.sin(a) + 4} textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">
                {String(h).padStart(2, '0')}
              </text>
            );
          })}
          <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="4" fill="#38BDF8" />
          <circle cx={x2} cy={y2} r="5" fill="#10B981" />
        </svg>
      </div>
      <div className="md:col-span-7 space-y-4">
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
          <div>
            <div className="text-xs text-slate-400 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-emerald-400" /> Cron Expression</div>
            <div className="font-mono text-lg text-emerald-300 font-semibold mt-1">{expr}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400">Runs Daily At</div>
            <div className="font-mono text-lg text-sky-300 tabular-nums mt-1">
              {String(hour).padStart(2, '0')}:{String(minute).padStart(2, '0')}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="text-xs text-slate-300 space-y-1">
            <div className="flex justify-between"><span>Hour (0–23)</span><span className="font-mono tabular-nums text-sky-300">{hour}</span></div>
            <input type="range" min={0} max={23} value={hour} onChange={(e) => setHour(Number(e.target.value))} className="w-full accent-emerald-500" />
          </label>
          <label className="text-xs text-slate-300 space-y-1">
            <div className="flex justify-between"><span>Minute (0–59)</span><span className="font-mono tabular-nums text-emerald-300">{minute}</span></div>
            <input type="range" min={0} max={59} value={minute} onChange={(e) => setMinute(Number(e.target.value))} className="w-full accent-emerald-500" />
          </label>
        </div>
      </div>
    </div>
  );
};

/* CHAPTER 12: Pipe, Redirection & Chaining Flow */
export const PipeRedirectionAnimation: React.FC = () => {
  const [op, setOp] = useState<'|' | '>' | '>>' | '&&'>('|');
  const info = {
    '|': { lhs: 'grep ERROR log.txt', rhs: 'wc -l', result: 'Streams stdout directly into stdin → outputs "2"' },
    '>': { lhs: 'echo "Fresh line"', rhs: 'report.txt', result: 'OVERWRITES report.txt completely with new text' },
    '>>': { lhs: 'echo "New entry"', rhs: 'report.txt', result: 'APPENDS safely to the end without erasing prior lines' },
    '&&': { lhs: 'mkdir build', rhs: 'cd build', result: 'Runs right command ONLY if left command succeeds' },
  };
  const c = info[op];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['|', '>', '>>', '&&'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setOp(k)} className={`px-3 py-1.5 text-xs font-mono rounded-md border cursor-pointer ${op === k ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
            Operator: {k}
          </button>
        ))}
      </div>
      <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
        <div className="px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 font-mono text-xs text-slate-100">{c.lhs}</div>
        <div className="px-3 py-1.5 rounded-md bg-emerald-500/15 border border-emerald-500/40 font-mono text-sm font-bold text-emerald-300">{op}</div>
        <div className="px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 font-mono text-xs text-sky-300">{c.rhs}</div>
      </div>
      <div className="text-xs text-slate-300 px-1">{c.result}</div>
    </div>
  );
};

/* CHAPTER 13: Career & Revision Map */
export const CareerRevisionAnimation: React.FC = () => {
  const [track, setTrack] = useState<'devops' | 'data' | 'security'>('devops');
  const tracks = {
    devops: { title: 'DevOps & Cloud Engineer', skills: ['SSH & SCP deployments', 'ps/top/kill debugging', 'cron automation', 'apt-get & Docker Linux'] },
    data: { title: 'Data Engineer', skills: ['grep & awk log parsing', 'sort/wc/head pipelines', 'Shell scripts with $1/$2', 'Scheduled ETL via cron'] },
    security: { title: 'Cybersecurity Analyst', skills: ['chmod/chown auditing', 'Kali Linux tools', 'Hard vs soft link checks', 'Auth log triage (/var/log)'] },
  };
  const current = tracks[track];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['devops', 'data', 'security'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setTrack(k)} className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${track === k ? 'bg-sky-500/20 border-sky-500/40 text-sky-200' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
            {tracks[k].title}
          </button>
        ))}
      </div>
      <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Compass className="w-4 h-4 text-emerald-400" />
          {current.title} — Daily Linux Toolkit
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {current.skills.map((s) => (
            <div key={s} className="px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200">
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
