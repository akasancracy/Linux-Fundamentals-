import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Trash2, Link2, Unlink, HardDrive, Archive } from 'lucide-react';

interface DemoProc {
  pid: number;
  user: string;
  cmd: string;
  cpu: number;
  mem: number;
  nohup?: boolean;
}

const INITIAL_PROCS: DemoProc[] = [
  { pid: 412, user: 'root', cmd: 'sshd daemon', cpu: 2, mem: 4 },
  { pid: 1024, user: 'student', cmd: '-bash', cpu: 3, mem: 6 },
  { pid: 12345, user: 'student', cmd: 'python3 script.py', cpu: 64, mem: 38 },
  { pid: 12490, user: 'student', cmd: 'node analytics.js', cpu: 22, mem: 49 },
  { pid: 12512, user: 'ubuntu', cmd: 'nginx worker', cpu: 14, mem: 18 },
];

/* CHAPTER 4: Process Monitor Animation */
export const ProcessMonitorAnimation: React.FC = () => {
  const [procs, setProcs] = useState<DemoProc[]>(INITIAL_PROCS);
  const [sortBy, setSortBy] = useState<'cpu' | 'mem'>('cpu');
  const [running, setRunning] = useState(true);
  const [log, setLog] = useState('Click Sort CPU (Shift+P), Sort MEM (Shift+M), or Kill a PID.');

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setProcs((prev) =>
        prev.map((p) => ({
          ...p,
          cpu: Math.max(1, Math.min(95, Math.round(p.cpu + (Math.random() * 10 - 5)))),
          mem: Math.max(2, Math.min(92, Math.round(p.mem + (Math.random() * 4 - 2)))),
        }))
      );
    }, 1200);
    return () => clearInterval(t);
  }, [running]);

  const sorted = [...procs].sort((a, b) => (sortBy === 'cpu' ? b.cpu - a.cpu : b.mem - a.mem));

  const killProc = (pid: number, cmd: string) => {
    setProcs((prev) => prev.filter((p) => p.pid !== pid));
    setLog(`kill ${pid} → Terminated "${cmd}" cleanly.`);
  };

  const launchNohup = () => {
    const pid = 12600 + Math.floor(Math.random() * 300);
    setProcs((prev) => [...prev, { pid, user: 'student', cmd: 'nohup backup.py &', cpu: 18, mem: 12, nohup: true }]);
    setLog(`nohup python backup.py & → Running in background (PID ${pid}, logging to nohup.out).`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setSortBy('cpu')} className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${sortBy === 'cpu' ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
            Sort CPU (Shift+P)
          </button>
          <button type="button" onClick={() => setSortBy('mem')} className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${sortBy === 'mem' ? 'bg-sky-500/20 border-sky-500/40 text-sky-300' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
            Sort MEM (Shift+M)
          </button>
          <button type="button" onClick={launchNohup} className="px-3 py-1.5 text-xs font-mono rounded-md bg-slate-800 hover:bg-slate-700 text-emerald-300 cursor-pointer">
            + nohup job &amp;
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setRunning((r) => !r)} className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer">
            {running ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {running ? 'Pause' : 'Resume'}
          </button>
          <button type="button" onClick={() => { setProcs(INITIAL_PROCS); setLog('Reset process table.'); }} className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer">
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950/70 overflow-hidden">
        <div className="grid grid-cols-12 gap-2 px-4 py-2 text-[11px] font-mono text-slate-400 border-b border-slate-800 bg-slate-900">
          <span className="col-span-2">PID</span>
          <span className="col-span-4">COMMAND</span>
          <span className="col-span-2">CPU</span>
          <span className="col-span-2">MEM</span>
          <span className="col-span-2 text-right">ACTION</span>
        </div>
        <div className="divide-y divide-slate-800/70">
          {sorted.map((p) => (
            <div key={p.pid} className="grid grid-cols-12 gap-2 items-center px-4 py-2.5 text-xs font-mono">
              <span className="col-span-2 text-sky-300 tabular-nums">{p.pid}</span>
              <span className="col-span-4 text-slate-200 truncate">
                {p.cmd} {p.nohup && <span className="text-emerald-400">(bg)</span>}
              </span>
              <div className="col-span-2 space-y-1">
                <div className="text-[11px] tabular-nums text-slate-300">{p.cpu}%</div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className={`h-full transition-all duration-500 ${p.cpu > 50 ? 'bg-amber-400' : 'bg-emerald-500'}`} style={{ width: `${p.cpu}%` }} />
                </div>
              </div>
              <div className="col-span-2 space-y-1">
                <div className="text-[11px] tabular-nums text-slate-300">{p.mem}%</div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-sky-400 transition-all duration-500" style={{ width: `${p.mem}%` }} />
                </div>
              </div>
              <div className="col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => killProc(p.pid, p.cmd)}
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] rounded bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" /> kill
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="text-xs font-mono text-emerald-300/90 px-1">{log}</div>
    </div>
  );
};

/* CHAPTER 5: Disk & Archive Packing Animation */
export const DiskArchiveAnimation: React.FC = () => {
  const [packed, setPacked] = useState(false);
  const partitions = [
    { mount: '/', size: '50G', used: '18G', pct: 38, color: 'bg-emerald-500' },
    { mount: '/var', size: '100G', used: '75G', pct: 75, color: 'bg-amber-400' },
    { mount: '/home', size: '200G', used: '48G', pct: 24, color: 'bg-sky-400' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium text-white">
          <HardDrive className="w-4 h-4 text-sky-400" />
          Partition Usage (df -h)
        </div>
        <div className="space-y-3">
          {partitions.map((p) => (
            <div key={p.mount} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-200">{p.mount}</span>
                <span className="text-slate-400 tabular-nums">{p.used} / {p.size} ({p.pct}%)</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div className={`h-full ${p.color} transition-all duration-500`} style={{ width: `${p.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-medium text-white">
            <Archive className="w-4 h-4 text-emerald-400" />
            tar Compression Demo
          </div>
          <button
            type="button"
            onClick={() => setPacked((v) => !v)}
            className="px-3 py-1.5 text-xs font-mono rounded-md bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
          >
            {packed ? 'tar -xzvf (Extract)' : 'tar -czvf (Compress)'}
          </button>
        </div>

        <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center min-h-[110px]">
          {packed ? (
            <div className="text-center animate-fade-slide">
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 font-mono text-sm text-emerald-300">
                <Archive className="w-4 h-4" />
                project.tar.gz · 420 KB (60% smaller)
              </div>
              <div className="text-xs text-slate-400 mt-2">Single gzip-compressed archive ready for scp or backup.</div>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-2 animate-fade-slide">
              {['README.md (12K)', 'app.py (48K)', 'dataset.csv (980K)'].map((f) => (
                <div key={f} className="px-3 py-2 rounded-md bg-slate-900 border border-slate-700 font-mono text-xs text-slate-200">
                  projects/{f}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* CHAPTER 6: Interactive Permission Matrix + Hard vs Soft Link Visualizer */
export const PermissionsLinksAnimation: React.FC = () => {
  const [matrix, setMatrix] = useState([
    [true, true, true],   // User = 7
    [true, false, true],  // Group = 5
    [true, false, true],  // Others = 5
  ]);
  const [originalDeleted, setOriginalDeleted] = useState(false);

  const toggle = (r: number, c: number) => {
    setMatrix((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row)));
  };

  const labels = ['User (Owner)', 'Group', 'Others'];
  const octal = matrix.map(([r, w, x]) => (r ? 4 : 0) + (w ? 2 : 0) + (x ? 1 : 0)).join('');
  const symbolic = matrix.map(([r, w, x]) => `${r ? 'r' : '-'}${w ? 'w' : '-'}${x ? 'x' : '-'}`).join('');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-7 p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-medium text-white">Interactive Permission Matrix</div>
          <div className="flex items-center gap-3 font-mono text-sm">
            <span className="text-emerald-300 tabular-nums">chmod {octal}</span>
            <span className="text-slate-600">·</span>
            <span className="text-sky-300">-{symbolic}</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800">
                <th className="py-2 pr-3 font-medium">Category</th>
                <th className="py-2 px-3 font-medium">Read (r = 4)</th>
                <th className="py-2 px-3 font-medium">Write (w = 2)</th>
                <th className="py-2 px-3 font-medium">Execute (x = 1)</th>
                <th className="py-2 pl-3 text-right font-medium">Sum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {labels.map((lbl, r) => {
                const sum = (matrix[r][0] ? 4 : 0) + (matrix[r][1] ? 2 : 0) + (matrix[r][2] ? 1 : 0);
                return (
                  <tr key={lbl}>
                    <td className="py-2.5 pr-3 font-medium text-slate-200">{lbl}</td>
                    {[0, 1, 2].map((c) => (
                      <td key={c} className="py-2.5 px-3">
                        <button
                          type="button"
                          onClick={() => toggle(r, c)}
                          className={`px-3 py-1 rounded-md font-mono text-xs border transition-colors cursor-pointer ${
                            matrix[r][c]
                              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                              : 'bg-slate-950 border-slate-800 text-slate-500'
                          }`}
                        >
                          {matrix[r][c] ? ['r', 'w', 'x'][c] : '-'}
                        </button>
                      </td>
                    ))}
                    <td className="py-2.5 pl-3 text-right font-mono text-sky-300 font-semibold tabular-nums">{sum}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {[
            { label: '755 (script)', v: [[true,true,true],[true,false,true],[true,false,true]] },
            { label: '644 (file)', v: [[true,true,false],[true,false,false],[true,false,false]] },
            { label: '444 (read-only)', v: [[true,false,false],[true,false,false],[true,false,false]] },
          ].map((preset) => (
            <button key={preset.label} type="button" onClick={() => setMatrix(preset.v)} className="px-2.5 py-1 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer">
              Preset: {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="text-sm font-medium text-white">Hard vs Soft Link Lab</div>
          <button
            type="button"
            onClick={() => setOriginalDeleted((d) => !d)}
            className={`px-2.5 py-1 text-xs font-mono rounded-md border cursor-pointer ${
              originalDeleted
                ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                : 'bg-red-500/15 border-red-500/35 text-red-300'
            }`}
          >
            {originalDeleted ? 'Restore original.txt' : 'rm original.txt'}
          </button>
        </div>

        <div className="space-y-2.5 font-mono text-xs">
          <div className={`p-3 rounded-lg border ${originalDeleted ? 'bg-slate-950/60 border-dashed border-slate-700 text-slate-500 line-through' : 'bg-slate-950 border-slate-700 text-slate-200'}`}>
            original.txt → Inode #115 (data)
          </div>
          <div className="p-3 rounded-lg border bg-emerald-500/10 border-emerald-500/35 text-emerald-200 flex items-center justify-between gap-2">
            <span className="flex items-center gap-2"><Link2 className="w-3.5 h-3.5" /> link.txt (Hard Link)</span>
            <span className="text-[11px]">{originalDeleted ? 'SURVIVES (#115)' : 'Same #115'}</span>
          </div>
          <div className={`p-3 rounded-lg border flex items-center justify-between gap-2 ${originalDeleted ? 'bg-red-500/10 border-red-500/40 text-red-300' : 'bg-sky-500/10 border-sky-500/35 text-sky-200'}`}>
            <span className="flex items-center gap-2">
              {originalDeleted ? <Unlink className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              shortcut.txt (Soft Link)
            </span>
            <span className="text-[11px]">{originalDeleted ? 'BROKEN PATH!' : '→ original.txt'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
