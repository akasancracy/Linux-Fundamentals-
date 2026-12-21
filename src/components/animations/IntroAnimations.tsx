import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Folder,
  FolderOpen,
  FileText,
  ArrowDown,
  Cpu,
  HardDrive,
  MemoryStick,
  Usb,
  AlertTriangle,
  UserCheck,
  Server,
} from 'lucide-react';

interface TreeEntry {
  name: string;
  desc: string;
  children?: TreeEntry[];
  isNew?: boolean;
}

const BASE_TREE: TreeEntry[] = [
  {
    name: 'home',
    desc: 'User personal directories',
    children: [
      {
        name: 'student',
        desc: 'Your home directory (~)',
        children: [
          { name: 'notes.txt', desc: 'Regular text file' },
          { name: 'log.txt', desc: 'Sample application log' },
          { name: 'projects', desc: 'Engineering lab folder', children: [{ name: 'app.py', desc: 'Python script' }] },
        ],
      },
      { name: 'ubuntu', desc: 'Remote server user home' },
    ],
  },
  {
    name: 'etc',
    desc: 'System configuration files',
    children: [
      { name: 'hostname', desc: 'Machine network name' },
      { name: 'os-release', desc: 'Distro version info' },
    ],
  },
  {
    name: 'bin',
    desc: 'Essential binary commands',
    children: [
      { name: 'bash', desc: 'Shell interpreter' },
      { name: 'ls', desc: 'Directory listing tool' },
      { name: 'grep', desc: 'Text search tool' },
    ],
  },
  {
    name: 'var',
    desc: 'Variable runtime files & logs',
    children: [
      { name: 'log', desc: 'Server log storage', children: [{ name: 'syslog', desc: 'System event log' }] },
    ],
  },
  {
    name: 'usr',
    desc: 'User programs & shared docs',
    children: [{ name: 'local', desc: 'Locally installed tools' }],
  },
];

/* CHAPTER 1: Architecture Packet Flow + Kernel Resource Manager */
export const LinuxArchitectureAnimation: React.FC = () => {
  const [subTab, setSubTab] = useState<'architecture' | 'kernel'>('architecture');
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0); // 0..4
  const [sampleCmd, setSampleCmd] = useState<'ls -l' | 'cat log.txt' | 'mkdir lab1'>('ls -l');

  const layers = [
    {
      name: 'User',
      sub: 'Student or Engineer',
      detail: `Types "${sampleCmd}" at the terminal prompt or clicks an app icon.`,
      color: 'border-sky-500/40 bg-sky-500/10 text-sky-200',
    },
    {
      name: 'Applications',
      sub: 'Terminal, Browser, Python, VS Code',
      detail: 'Captures user input and forwards it to the operating environment.',
      color: 'border-indigo-400/40 bg-indigo-500/10 text-indigo-200',
    },
    {
      name: 'Shell (Bash)',
      sub: 'Command Interpreter',
      detail: `Parses "${sampleCmd}" and translates human syntax into kernel system calls.`,
      color: 'border-emerald-500/45 bg-emerald-500/10 text-emerald-200',
    },
    {
      name: 'Linux Kernel',
      sub: 'Core Monolithic OS Manager',
      detail: 'Checks permissions, schedules CPU time, allocates RAM, and reads/writes storage safely.',
      color: 'border-amber-400/45 bg-amber-500/10 text-amber-200',
    },
    {
      name: 'Hardware',
      sub: 'CPU · RAM · SSD/Disk · I/O Devices',
      detail: 'Executes physical instructions and returns raw results back up the stack.',
      color: 'border-slate-500/50 bg-slate-800/80 text-slate-200',
    },
  ];

  useEffect(() => {
    if (!isPlaying || subTab !== 'architecture') return;
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 5);
    }, 1500);
    return () => clearInterval(timer);
  }, [isPlaying, subTab]);

  const [activeResource, setActiveResource] = useState<'cpu' | 'ram' | 'disk' | 'io'>('cpu');
  const resources = [
    { id: 'cpu' as const, label: 'CPU Scheduling', icon: Cpu, metric: '4 cores active', desc: 'Slices processor milliseconds fairly across Bash, Python, and background services.' },
    { id: 'ram' as const, label: 'Memory Allocation', icon: MemoryStick, metric: '3.2 / 8.0 GB', desc: 'Gives every program isolated RAM space so one crash cannot corrupt another app.' },
    { id: 'disk' as const, label: 'Storage & Files', icon: HardDrive, metric: 'ext4 · 38% used', desc: 'Maps filenames, folders, and permissions onto physical SSD/HDD blocks.' },
    { id: 'io' as const, label: 'I/O & Devices', icon: Usb, metric: 'Drivers loaded', desc: 'Coordinates keyboards, displays, USB devices, and network cards safely.' },
  ];

  return (
    <div className="space-y-5">
      {/* Mode switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
          <button
            type="button"
            onClick={() => setSubTab('architecture')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'architecture' ? 'bg-slate-800 text-emerald-300' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Command Flow Architecture
          </button>
          <button
            type="button"
            onClick={() => setSubTab('kernel')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'kernel' ? 'bg-slate-800 text-sky-300' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Kernel Resource Manager
          </button>
        </div>

        {subTab === 'architecture' && (
          <div className="flex items-center gap-2">
            <select
              value={sampleCmd}
              onChange={(e) => {
                setSampleCmd(e.target.value as 'ls -l' | 'cat log.txt' | 'mkdir lab1');
                setStep(0);
              }}
              aria-label="Choose command to trace"
              className="px-2.5 py-1.5 text-xs font-mono rounded-md bg-slate-900 border border-slate-700 text-emerald-300"
            >
              <option value="ls -l">Trace: ls -l</option>
              <option value="cat log.txt">Trace: cat log.txt</option>
              <option value="mkdir lab1">Trace: mkdir lab1</option>
            </select>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setIsPlaying(true);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        )}
      </div>

      {subTab === 'architecture' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-2">
            {layers.map((layer, idx) => {
              const active = idx === step;
              const passed = idx < step;
              return (
                <div key={layer.name}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStep(idx);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                      active
                        ? `${layer.color} scale-[1.01]`
                        : passed
                        ? 'border-emerald-500/25 bg-slate-900/90 text-slate-200'
                        : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-display text-sm font-semibold">
                          {idx + 1}. {layer.name}
                        </div>
                        <div className="text-xs opacity-80">{layer.sub}</div>
                      </div>
                      <span className="font-mono text-xs tabular-nums opacity-85">
                        {active ? 'ACTIVE' : passed ? 'DONE' : 'WAIT'}
                      </span>
                    </div>
                  </button>
                  {idx < layers.length - 1 && (
                    <div className="flex justify-center py-0.5">
                      <ArrowDown
                        className={`w-4 h-4 transition-colors duration-200 ${
                          idx === step ? 'text-emerald-400' : idx < step ? 'text-emerald-500/50' : 'text-slate-700'
                        }`}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="lg:col-span-5 p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="text-xs font-medium text-emerald-400">
              Step {step + 1} of 5 · Tracing <span className="font-mono">{sampleCmd}</span>
            </div>
            <h4 className="font-display text-lg font-semibold text-white">{layers[step].name}</h4>
            <p className="text-sm text-slate-300 leading-relaxed">{layers[step].detail}</p>
            <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
              Click any layer on the left to jump directly, or watch the command travel downward from User → Hardware automatically.
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 flex flex-col items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="px-6 py-3 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-center">
              <div className="font-display text-sm font-semibold text-emerald-200">Linux Monolithic Kernel</div>
              <div className="text-xs text-emerald-300/80">Central Manager between Software &amp; Hardware</div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
              {resources.map((res) => {
                const Icon = res.icon;
                const selected = activeResource === res.id;
                return (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => setActiveResource(res.id)}
                    className={`p-3 rounded-lg border text-center transition-colors cursor-pointer ${
                      selected
                        ? 'bg-sky-500/15 border-sky-400/50 text-sky-200'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <Icon className="w-5 h-5 mx-auto mb-1.5" />
                    <div className="text-xs font-medium leading-tight">{res.label}</div>
                    <div className="text-[11px] font-mono tabular-nums opacity-75 mt-1">{res.metric}</div>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="lg:col-span-5 p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            {(() => {
              const current = resources.find((r) => r.id === activeResource)!;
              return (
                <>
                  <div className="text-xs text-sky-400 font-medium">Kernel Subsystem · {current.metric}</div>
                  <h4 className="font-display text-lg font-semibold text-white">{current.label}</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{current.desc}</p>
                  <p className="pt-2 border-t border-slate-800 text-xs text-slate-400">
                    Analogy: Like a restaurant manager speaking to both customers (apps) and kitchen staff (hardware).
                  </p>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

/* CHAPTER 2: Interactive Directory Tree + mkdir/cd/rm Visualizer */
export const DirectoryTreeAnimation: React.FC = () => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    '/home': true,
    '/home/student': true,
    '/var': false,
    '/etc': false,
    '/bin': false,
    '/usr': false,
  });
  const [currentDir, setCurrentDir] = useState('/home/student');
  const [hasProjectsNew, setHasProjectsNew] = useState(false);
  const [hasNotes, setHasNotes] = useState(true);
  const [actionLog, setActionLog] = useState('Click folders to expand/collapse, or trigger a command action.');
  const [warn, setWarn] = useState(false);

  const toggle = (path: string) => {
    setExpanded((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  const triggerAction = (action: 'mkdir' | 'cd' | 'rm' | 'reset') => {
    setWarn(false);
    if (action === 'mkdir') {
      setHasProjectsNew(true);
      setExpanded((p) => ({ ...p, '/home': true, '/home/student': true }));
      setActionLog('mkdir demo_lab  →  Created new directory /home/student/demo_lab');
    } else if (action === 'cd') {
      setCurrentDir('/home/student/projects');
      setExpanded((p) => ({ ...p, '/home': true, '/home/student': true, '/home/student/projects': true }));
      setActionLog('cd projects  →  Moved working directory to /home/student/projects');
    } else if (action === 'rm') {
      setHasNotes(false);
      setWarn(true);
      setActionLog('rm notes.txt  →  Permanently removed /home/student/notes.txt (No Recycle Bin in Linux CLI!)');
    } else {
      setHasProjectsNew(false);
      setHasNotes(true);
      setCurrentDir('/home/student');
      setActionLog('Reset directory tree to default snapshot.');
    }
  };

  const renderNode = (node: TreeEntry, parentPath: string, depth: number) => {
    const fullPath = `${parentPath}/${node.name}`;
    if (node.name === 'notes.txt' && !hasNotes) return null;
    const isFolder = Boolean(node.children);
    const isOpen = expanded[fullPath];
    const isHere = currentDir === fullPath;

    return (
      <div key={fullPath} style={{ marginLeft: depth * 16 }}>
        <button
          type="button"
          onClick={() => (isFolder ? toggle(fullPath) : setActionLog(`File: ${fullPath} — ${node.desc}`))}
          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-left text-xs transition-colors cursor-pointer ${
            isHere
              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
              : 'hover:bg-slate-800/70 text-slate-200 border border-transparent'
          }`}
        >
          <span className="flex items-center gap-2 font-mono truncate">
            {isFolder ? (
              isOpen ? <FolderOpen className="w-3.5 h-3.5 text-sky-400 shrink-0" /> : <Folder className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            ) : (
              <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            )}
            <span className="truncate">{node.name}</span>
            {node.isNew && <span className="font-sans text-[11px] text-emerald-400">(new)</span>}
          </span>
          <span className="text-[11px] text-slate-500 hidden sm:inline truncate">{isHere ? 'pwd here' : node.desc}</span>
        </button>
        {isFolder && isOpen && node.children && (
          <div className="mt-0.5 space-y-0.5">
            {node.children.map((child) => renderNode(child, fullPath, depth + 1))}
            {fullPath === '/home/student' && hasProjectsNew && (
              <div style={{ marginLeft: (depth + 1) * 16 }} className="px-2.5 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center gap-2 animate-fade-slide">
                <Folder className="w-3.5 h-3.5" />
                demo_lab/
                <span className="font-sans text-[11px] text-emerald-400">created via mkdir</span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => triggerAction('mkdir')} className="px-3 py-1.5 text-xs font-mono rounded-md bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 cursor-pointer">
          Run: mkdir demo_lab
        </button>
        <button type="button" onClick={() => triggerAction('cd')} className="px-3 py-1.5 text-xs font-mono rounded-md bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 cursor-pointer">
          Run: cd projects
        </button>
        <button type="button" onClick={() => triggerAction('rm')} className="px-3 py-1.5 text-xs font-mono rounded-md bg-red-600/15 hover:bg-red-600/25 text-red-300 border border-red-500/30 cursor-pointer">
          Run: rm notes.txt
        </button>
        <button type="button" onClick={() => triggerAction('reset')} className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
        <div className="font-mono text-xs text-sky-300 font-semibold px-2 pb-1">/ (root directory)</div>
        {BASE_TREE.map((node) => renderNode(node, '', 1))}
      </div>

      <div className={`px-4 py-2.5 rounded-lg border text-xs flex items-start gap-2 ${warn ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
        {warn && <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />}
        <span className="font-mono">{actionLog}</span>
      </div>
    </div>
  );
};

/* CHAPTER 3: User & System Probe Animation */
export const SystemUserProbeAnimation: React.FC = () => {
  const [probe, setProbe] = useState<'whoami' | 'id' | 'uname' | 'w'>('whoami');
  const data = {
    whoami: { cmd: 'whoami', source: '/etc/passwd (current session UID)', out: 'student', note: 'Quickly verifies which account runs your next command.' },
    id: { cmd: 'id', source: '/etc/passwd & /etc/group', out: 'uid=1000(student) gid=1000(student) groups=1000(student),27(sudo)', note: 'Confirms group memberships like sudo (UID 0 is root).' },
    uname: { cmd: 'uname -a', source: 'Linux Kernel utsname struct', out: 'Linux ubuntu-lab 6.5.0-28-generic x86_64 GNU/Linux', note: 'Reveals exact kernel version and CPU architecture.' },
    w: { cmd: 'w', source: '/var/run/utmp (active terminals)', out: 'student pts/0 (08:04) w\nubuntu  pts/1 (08:30) -bash', note: 'Shows all logged-in users, uptime, load, and running tasks.' },
  };
  const current = data[probe];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['whoami', 'id', 'uname', 'w'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setProbe(k)}
            className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-colors cursor-pointer ${
              probe === k
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
            }`}
          >
            {data[k].cmd}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-center items-center text-center gap-2">
          <UserCheck className="w-6 h-6 text-sky-400" />
          <div className="text-xs text-slate-400">Command Sent</div>
          <div className="font-mono text-sm text-emerald-300 font-semibold">{current.cmd}</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-center items-center text-center gap-2">
          <Server className="w-6 h-6 text-amber-400" />
          <div className="text-xs text-slate-400">Kernel / File Source</div>
          <div className="font-mono text-xs text-slate-200">{current.source}</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 flex flex-col justify-center gap-2">
          <div className="text-xs text-emerald-400">Simulated Output</div>
          <pre className="font-mono text-xs text-slate-100 whitespace-pre-wrap">{current.out}</pre>
          <p className="text-xs text-slate-400 pt-1">{current.note}</p>
        </div>
      </div>
    </div>
  );
};
