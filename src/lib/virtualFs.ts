import type { FsNode, VirtualSystemState } from '../types/course';

export const SAMPLE_LOG_TXT = `[INFO] Starting server
[DEBUG] Connection established
[ERROR] Disk full
[WARNING] Low memory
[ERROR] Timeout occurred`;

export const SAMPLE_DATA_TXT = `John 25 Developer
Asha 30 Designer
Ravi 28 Tester`;

export const SAMPLE_NAMES_TXT = `Zoya
Arjun
Meera
Kiran
Bhavna
Deepak`;

export const SAMPLE_MARKS_TXT = `78
94
62
88
99
71
85`;

export const SAMPLE_GREET_SH = `#!/bin/bash
# Script to greet a user using input arguments

echo "Script Name: $0"       # $0 is the name of the script
echo "First Argument: $1"    # $1 is the first argument
echo "Second Argument: $2"   # $2 is the second argument

# Combine arguments in a sentence
echo "Hello, $1! Your role is $2."`;

export const SAMPLE_BACKUP_SH = `#!/bin/bash
if [ -z "$1" ]; then
  echo "Please provide a source folder"
  exit 1
fi
SOURCE=$1
DEST=\${2:-backup_folder}
echo "Simulated backup: $SOURCE -> $DEST"
echo "Done!"`;

export const SAMPLE_SYS_LOG = `2026-12-21 08:01:12 [INFO] systemd: Started cron.service
2026-12-21 08:04:45 [INFO] sshd: Accepted publickey for student from 192.168.1.12
2026-12-21 08:09:30 [WARNING] kernel: High memory pressure detected on node0
2026-12-21 08:12:04 [ERROR] app-server: Failed to connect to database port 5432
2026-12-21 08:15:22 [INFO] cron: Executing /home/student/backup.sh
2026-12-21 08:18:50 [ERROR] disk-monitor: /var partition at 89% capacity`;

function makeFile(
  name: string,
  content: string,
  inode: number,
  permissions = 'rw-r--r--',
  owner = 'student',
  sizeOverride?: number,
  mtime = 'Dec 21 09:15'
): FsNode {
  return {
    type: 'file',
    name,
    permissions,
    owner,
    group: owner,
    size: sizeOverride ?? Math.max(content.length, 0),
    mtime,
    content,
    inode,
  };
}

function makeDir(
  name: string,
  children: Record<string, FsNode>,
  inode: number,
  permissions = 'rwxr-xr-x',
  owner = 'student',
  mtime = 'Dec 21 09:00'
): FsNode {
  return {
    type: 'dir',
    name,
    permissions,
    owner,
    group: owner,
    size: 4096,
    mtime,
    inode,
    children,
  };
}

export function createInitialSystemState(): VirtualSystemState {
  const root: FsNode = makeDir(
    '/',
    {
      home: makeDir(
        'home',
        {
          student: makeDir(
            'student',
            {
              '.bashrc': makeFile(
                '.bashrc',
                `# ~/.bashrc: executed by bash for interactive shells
alias ll='ls -lh'
alias la='ls -la'
alias cls='clear'
export PS1="\\u@\\h:\\w\\$ "`,
                102,
                'rw-r--r--',
                'student',
                168,
                'Dec 18 10:12'
              ),
              '.profile': makeFile(
                '.profile',
                '# ~/.profile: user login settings\nPATH="$HOME/bin:$PATH"',
                103,
                'rw-r--r--',
                'student',
                60,
                'Dec 18 10:12'
              ),
              'log.txt': makeFile('log.txt', SAMPLE_LOG_TXT, 110, 'rw-r--r--', 'student', undefined, 'Dec 21 08:40'),
              'data.txt': makeFile('data.txt', SAMPLE_DATA_TXT, 111, 'rw-r--r--', 'student', undefined, 'Dec 20 15:20'),
              'names.txt': makeFile('names.txt', SAMPLE_NAMES_TXT, 112, 'rw-r--r--', 'student', undefined, 'Dec 20 11:05'),
              'marks.txt': makeFile('marks.txt', SAMPLE_MARKS_TXT, 113, 'rw-r--r--', 'student', undefined, 'Dec 20 11:10'),
              'notes.txt': makeFile('notes.txt', 'Welcome to Linux Master Course!\nPractice commands safely here.\n', 114, 'rw-r--r--', 'student', undefined, 'Dec 21 09:05'),
              'original.txt': makeFile('original.txt', 'Shared inode data — created for hard vs soft link lab.', 115, 'rw-r--r--', 'student', undefined, 'Dec 21 09:08'),
              'report.txt': makeFile('report.txt', 'Quarterly System Summary\nUptime: 42 days\nStatus: Healthy\n', 116, 'r--r--r--', 'student', undefined, 'Dec 19 16:30'),
              'test.py': makeFile('test.py', 'print("Hello from Linux Master Course!")\n', 117, 'rw-r--r--', 'student', undefined, 'Dec 21 07:50'),
              'greet.sh': makeFile('greet.sh', SAMPLE_GREET_SH, 118, 'rw-r--r--', 'student', undefined, 'Dec 21 09:12'),
              'backup.sh': makeFile('backup.sh', SAMPLE_BACKUP_SH, 119, 'rwxr-xr-x', 'student', undefined, 'Dec 21 09:14'),
              'old.tmp': makeFile('old.tmp', '', 120, 'rw-r--r--', 'student', 0, 'Dec 15 08:00'),
              projects: makeDir(
                'projects',
                {
                  'README.md': makeFile('README.md', '# Engineering Lab Project\nUse tar or zip to archive this folder.\n', 122),
                  'app.py': makeFile('app.py', 'def main():\n    print("Running sensor collector")\n', 123),
                },
                121
              ),
              temp: makeDir(
                'temp',
                {
                  'cache.tmp': makeFile('cache.tmp', 'temporary build artifact', 125),
                },
                124
              ),
              docs: makeDir(
                'docs',
                {
                  'syllabus.txt': makeFile('syllabus.txt', '13 Chapters: Intro to Linux through Cron & Automation', 127),
                },
                126
              ),
            },
            101
          ),
          ubuntu: makeDir(
            'ubuntu',
            {
              'welcome.txt': makeFile('welcome.txt', 'Remote Ubuntu server home directory', 131, 'rw-r--r--', 'ubuntu'),
              mydata: makeDir('mydata', { 'dataset.csv': makeFile('dataset.csv', 'id,value\n1,42\n2,87\n', 133, 'rw-r--r--', 'ubuntu') }, 132, 'rwxr-xr-x', 'ubuntu'),
            },
            130,
            'rwxr-xr-x',
            'ubuntu'
          ),
        },
        2,
        'rwxr-xr-x',
        'root'
      ),
      var: makeDir(
        'var',
        {
          log: makeDir(
            'log',
            {
              'syslog': makeFile('syslog', SAMPLE_SYS_LOG, 202, 'rw-r-----', 'root', 148200, 'Dec 21 09:18'),
              'auth.log': makeFile('auth.log', 'Dec 21 08:04:45 ubuntu-lab sshd[412]: Accepted publickey for student\nDec 21 08:06:11 ubuntu-lab sudo: student : COMMAND=/usr/bin/apt-get update\n', 203, 'rw-r-----', 'root', 48200, 'Dec 21 09:10'),
              'cron.log': makeFile('cron.log', 'Dec 21 02:00:01 ubuntu-lab CRON[901]: (student) CMD (/home/student/backup.sh)\n', 204, 'rw-r--r--', 'root', 12400, 'Dec 21 02:00'),
              'app.log': makeFile('app.log', SAMPLE_LOG_TXT, 205, 'rw-r--r--', 'root', 86400, 'Dec 21 09:15'),
            },
            201,
            'rwxr-xr-x',
            'root'
          ),
        },
        200,
        'rwxr-xr-x',
        'root'
      ),
      etc: makeDir(
        'etc',
        {
          hostname: makeFile('hostname', 'ubuntu-lab\n', 301, 'rw-r--r--', 'root'),
          'os-release': makeFile('os-release', 'NAME="Ubuntu"\nVERSION="22.04.4 LTS (Jammy Jellyfish)"\nID=ubuntu\n', 302, 'rw-r--r--', 'root'),
          passwd: makeFile('passwd', 'root:x:0:0:root:/root:/bin/bash\nstudent:x:1000:1000:Engineering Student:/home/student:/bin/bash\nubuntu:x:1001:1001:Ubuntu User:/home/ubuntu:/bin/bash\n', 303, 'rw-r--r--', 'root'),
          crontab: makeFile('crontab', '# System crontab\n0 2 * * * root /usr/local/bin/daily-audit.sh\n', 304, 'rw-r--r--', 'root'),
        },
        300,
        'rwxr-xr-x',
        'root'
      ),
      bin: makeDir(
        'bin',
        {
          bash: makeFile('bash', '<binary>', 401, 'rwxr-xr-x', 'root', 1396520),
          ls: makeFile('ls', '<binary>', 402, 'rwxr-xr-x', 'root', 138208),
          grep: makeFile('grep', '<binary>', 403, 'rwxr-xr-x', 'root', 184456),
          cat: makeFile('cat', '<binary>', 404, 'rwxr-xr-x', 'root', 39288),
        },
        400,
        'rwxr-xr-x',
        'root'
      ),
      usr: makeDir(
        'usr',
        {
          local: makeDir('local', { bin: makeDir('bin', {}, 502, 'rwxr-xr-x', 'root') }, 501, 'rwxr-xr-x', 'root'),
          share: makeDir('share', { doc: makeDir('doc', {}, 504, 'rwxr-xr-x', 'root') }, 503, 'rwxr-xr-x', 'root'),
        },
        500,
        'rwxr-xr-x',
        'root'
      ),
    },
    1,
    'rwxr-xr-x',
    'root'
  );

  return {
    root,
    cwd: '/home/student',
    prevCwd: '/home/student',
    user: 'student',
    hostname: 'ubuntu-lab',
    history: [],
    aliases: {
      ll: 'ls -lh',
      la: 'ls -la',
      cls: 'clear',
    },
    processes: [
      { pid: 1, user: 'root', cpu: 0.1, mem: 0.4, stat: 'Ss', time: '0:04', command: '/sbin/init' },
      { pid: 412, user: 'root', cpu: 0.2, mem: 0.6, stat: 'Ss', time: '0:01', command: 'sshd: /usr/sbin/sshd -D' },
      { pid: 618, user: 'root', cpu: 0.0, mem: 0.2, stat: 'Ss', time: '0:00', command: '/usr/sbin/cron -f' },
      { pid: 1024, user: 'student', cpu: 0.8, mem: 1.4, stat: 'Ss', time: '0:02', command: '-bash' },
      { pid: 12345, user: 'student', cpu: 34.6, mem: 12.8, stat: 'R+', time: '4:18', command: 'python3 script.py' },
      { pid: 12490, user: 'student', cpu: 6.2, mem: 5.1, stat: 'S', time: '1:05', command: 'node analytics_worker.js' },
      { pid: 12512, user: 'ubuntu', cpu: 14.3, mem: 8.7, stat: 'S', time: '2:40', command: 'nginx: worker process' },
    ],
    cronJobs: [
      {
        id: 'cron-1',
        schedule: '0 2 * * *',
        command: '/home/student/backup.sh',
        description: 'Run daily backup script every day at 2:00 AM',
      },
    ],
    installedPackages: ['coreutils', 'bash', 'grep', 'gawk', 'tar', 'zip', 'unzip', 'cron', 'openssh-client', 'python3', 'wget'],
    aptUpdated: false,
    nextInode: 600,
    nextPid: 12600,
  };
}

export function cloneState(state: VirtualSystemState): VirtualSystemState {
  return JSON.parse(JSON.stringify(state)) as VirtualSystemState;
}

export function normalizePath(path: string, cwd: string, user = 'student'): string {
  if (!path || path === '~') return `/home/${user}`;
  let resolved = path;
  if (resolved.startsWith('~/')) {
    resolved = `/home/${user}/${resolved.slice(2)}`;
  } else if (!resolved.startsWith('/')) {
    resolved = `${cwd === '/' ? '' : cwd}/${resolved}`;
  }
  const parts = resolved.split('/').filter(Boolean);
  const stack: string[] = [];
  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') {
      stack.pop();
    } else {
      stack.push(part);
    }
  }
  return '/' + stack.join('/');
}

export function getNodeAtPath(root: FsNode, absPath: string): FsNode | null {
  if (absPath === '/') return root;
  const parts = absPath.split('/').filter(Boolean);
  let cur: FsNode = root;
  for (const part of parts) {
    if (cur.type !== 'dir' || !cur.children || !cur.children[part]) {
      return null;
    }
    cur = cur.children[part];
  }
  return cur;
}

export function getParentAndName(root: FsNode, absPath: string): { parent: FsNode | null; name: string } {
  if (absPath === '/') return { parent: null, name: '/' };
  const parts = absPath.split('/').filter(Boolean);
  const name = parts.pop()!;
  const parentPath = '/' + parts.join('/');
  return { parent: getNodeAtPath(root, parentPath), name };
}

export function permsToOctal(perms: string): string {
  const clean = perms.slice(0, 9).padEnd(9, '-');
  let out = '';
  for (let i = 0; i < 9; i += 3) {
    let val = 0;
    if (clean[i] === 'r') val += 4;
    if (clean[i + 1] === 'w') val += 2;
    if (clean[i + 2] === 'x') val += 1;
    out += val.toString();
  }
  return out;
}

export function octalToPerms(octal: string): string | null {
  if (!/^[0-7]{3}$/.test(octal)) return null;
  const map = ['---', '--x', '-w-', '-wx', 'r--', 'r-x', 'rw-', 'rwx'];
  return octal.split('').map((d) => map[Number(d)]).join('');
}

function prefixChar(node: FsNode): string {
  if (node.type === 'dir') return 'd';
  if (node.type === 'symlink') return 'l';
  return '-';
}

function humanSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)}M`;
  if (bytes >= 1024) return `${Math.max(1, Math.round(bytes / 1024))}K`;
  return `${bytes}`;
}

function dirSizeBytes(node: FsNode): number {
  if (node.type === 'file') return node.size;
  if (node.type === 'symlink') return node.target?.length ?? 12;
  let sum = 4096;
  for (const child of Object.values(node.children || {})) {
    sum += dirSizeBytes(child);
  }
  return sum;
}

function countInodeRefs(root: FsNode, inode: number): number {
  let count = root.inode === inode ? 1 : 0;
  if (root.type === 'dir' && root.children) {
    for (const child of Object.values(root.children)) {
      count += countInodeRefs(child, inode);
    }
  }
  return count;
}

function collectFilesRecursive(
  node: FsNode,
  curPath: string,
  results: Array<{ path: string; node: FsNode }>
) {
  results.push({ path: curPath, node });
  if (node.type === 'dir' && node.children) {
    for (const [k, child] of Object.entries(node.children)) {
      const nextPath = curPath === '/' ? `/${k}` : `${curPath}/${k}`;
      collectFilesRecursive(child, nextPath, results);
    }
  }
}

function globToRegex(pattern: string): RegExp {
  const escaped = pattern
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*/g, '.*')
    .replace(/\?/g, '.');
  return new RegExp(`^${escaped}$`);
}

function tokenizeArgs(input: string): string[] {
  const tokens: string[] = [];
  let current = '';
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quote) {
      if (ch === quote) {
        quote = null;
      } else {
        current += ch;
      }
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (/\s/.test(ch)) {
      if (current) {
        tokens.push(current);
        current = '';
      }
    } else {
      current += ch;
    }
  }
  if (current) tokens.push(current);
  return tokens;
}

function splitChainedCommands(input: string): Array<{ cmd: string; op: '&&' | ';' | null }> {
  const parts: Array<{ cmd: string; op: '&&' | ';' | null }> = [];
  let buf = '';
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quote) {
      buf += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      buf += ch;
      continue;
    }
    if (ch === '&' && input[i + 1] === '&') {
      if (buf.trim()) parts.push({ cmd: buf.trim(), op: '&&' });
      buf = '';
      i++;
      continue;
    }
    if (ch === ';') {
      if (buf.trim()) parts.push({ cmd: buf.trim(), op: ';' });
      buf = '';
      continue;
    }
    buf += ch;
  }
  if (buf.trim()) parts.push({ cmd: buf.trim(), op: null });
  return parts;
}

function splitPipes(cmd: string): string[] {
  const segments: string[] = [];
  let buf = '';
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < cmd.length; i++) {
    const ch = cmd[i];
    if (quote) {
      buf += ch;
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      buf += ch;
    } else if (ch === '|') {
      segments.push(buf.trim());
      buf = '';
    } else {
      buf += ch;
    }
  }
  if (buf.trim()) segments.push(buf.trim());
  return segments;
}

export interface CommandResult {
  nextState: VirtualSystemState;
  output: string;
  kind: 'normal' | 'error' | 'warning' | 'hint' | 'system';
  clear?: boolean;
  openNano?: { path: string; content: string };
  openCrontab?: boolean;
}

function formatDateNow(): string {
  return 'Dec 21 ' + new Date().toTimeString().slice(0, 5);
}

function runSingleSegment(
  rawSegment: string,
  stdin: string | null,
  state: VirtualSystemState
): { output: string; kind: CommandResult['kind']; clear?: boolean; openNano?: CommandResult['openNano']; openCrontab?: boolean; ok: boolean } {
  const tokens = tokenizeArgs(rawSegment);
  if (tokens.length === 0) return { output: '', kind: 'normal', ok: true };

  // Expand aliases (single level)
  if (state.aliases[tokens[0]]) {
    const expanded = tokenizeArgs(state.aliases[tokens[0]]);
    tokens.splice(0, 1, ...expanded);
  }

  let cmd = tokens[0];
  let args = tokens.slice(1);
  let usingSudo = false;

  if (cmd === 'sudo') {
    usingSudo = true;
    if (args.length === 0) {
      return { output: 'usage: sudo <command> [arguments...]', kind: 'hint', ok: false };
    }
    cmd = args[0];
    args = args.slice(1);
  }

  // Handle executing local scripts like ./greet.sh args...
  if (cmd.startsWith('./') || cmd.startsWith('/home/')) {
    const scriptPath = normalizePath(cmd, state.cwd, state.user);
    const node = getNodeAtPath(state.root, scriptPath);
    if (!node || node.type !== 'file') {
      return { output: `bash: ${cmd}: No such file or directory`, kind: 'error', ok: false };
    }
    if (!node.permissions.includes('x')) {
      return {
        output: `bash: ${cmd}: Permission denied\nHint: Run "chmod +x ${cmd.replace('./', '')}" first to make it executable.`,
        kind: 'hint',
        ok: false,
      };
    }
    return executeSimulatedScript(cmd, node.content || '', args);
  }

  switch (cmd) {
    case 'clear':
      return { output: '', kind: 'normal', clear: true, ok: true };

    case 'help':
      return {
        output: `Available simulated commands (Linux Master Course Lab):
  Navigation & Files : pwd, ls [-l -a -lh -lt -lSr], cd [dir | .. | ~ | -], mkdir [-p], touch, rm [-r -rf], cp, mv, nano
  System & Users     : whoami, id, hostname, uname -a, who, w, users
  Processes          : ps [aux], top, kill [-9] PID, nohup cmd &
  Disk & Archives    : df -h, du [-sh | --max-depth=1], zip -r, unzip, tar [-czvf | -xzvf]
  Permissions/Links  : chmod [octal | +x], chown, ln [-s]
  Content Processing : cat, head [-n N], tail [-n N -f], grep [-i -v -n -r], awk, find, wc [-l -w], sort [-r -n -nr]
  Remote & Network   : ssh user@ip, scp src dest, wget [opts] url, sudo apt-get [cmd]
  Scripting & Cron   : bash [-x] script.sh, ./script.sh, crontab [-l | -e], sudo systemctl
  Productivity       : echo, alias, history, pipes (|), redirects (> >>), chaining (&& ;)`,
        kind: 'system',
        ok: true,
      };

    case 'pwd':
      return { output: state.cwd, kind: 'normal', ok: true };

    case 'whoami':
      return { output: usingSudo ? 'root' : state.user, kind: 'normal', ok: true };

    case 'hostname':
      return { output: state.hostname, kind: 'normal', ok: true };

    case 'id':
      if (usingSudo) {
        return { output: 'uid=0(root) gid=0(root) groups=0(root)', kind: 'normal', ok: true };
      }
      return { output: `uid=1000(${state.user}) gid=1000(${state.user}) groups=1000(${state.user}),27(sudo),100(users)`, kind: 'normal', ok: true };

    case 'uname':
      if (args.includes('-a')) {
        return {
          output: `Linux ${state.hostname} 6.5.0-28-generic #29~22.04.1-Ubuntu SMP PREEMPT_DYNAMIC x86_64 x86_64 x86_64 GNU/Linux`,
          kind: 'normal',
          ok: true,
        };
      }
      return { output: 'Linux', kind: 'normal', ok: true };

    case 'who':
      return {
        output: `${state.user}  pts/0        2026-12-21 08:04 (192.168.1.12)\nubuntu   pts/1        2026-12-21 08:30 (192.168.1.24)`,
        kind: 'normal',
        ok: true,
      };

    case 'w':
      return {
        output: ` 09:20:14 up 42 days,  3:18,  2 users,  load average: 0.42, 0.38, 0.29\nUSER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT\n${state.user.padEnd(8)} pts/0    192.168.1.12     08:04    0.00s  0.24s  0.05s w\nubuntu   pts/1    192.168.1.24     08:30   12:14   0.81s  0.12s -bash`,
        kind: 'normal',
        ok: true,
      };

    case 'users':
      return { output: `${state.user} ubuntu`, kind: 'normal', ok: true };

    case 'history':
      return {
        output: state.history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`).join('\n'),
        kind: 'normal',
        ok: true,
      };

    case 'echo':
      return { output: args.join(' '), kind: 'normal', ok: true };

    case 'alias': {
      if (args.length === 0) {
        return {
          output: Object.entries(state.aliases).map(([k, v]) => `alias ${k}='${v}'`).join('\n'),
          kind: 'normal',
          ok: true,
        };
      }
      const expr = args.join(' ');
      const eq = expr.indexOf('=');
      if (eq === -1) {
        const val = state.aliases[expr];
        return val
          ? { output: `alias ${expr}='${val}'`, kind: 'normal', ok: true }
          : { output: `bash: alias: ${expr}: not found`, kind: 'error', ok: false };
      }
      const key = expr.slice(0, eq).trim();
      const val = expr.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
      state.aliases[key] = val;
      return { output: `Alias registered: ${key} -> '${val}'`, kind: 'system', ok: true };
    }

    case 'cd': {
      const target = args[0] || '~';
      let nextPath: string;
      if (target === '-') {
        nextPath = state.prevCwd;
      } else {
        nextPath = normalizePath(target, state.cwd, state.user);
      }
      const node = getNodeAtPath(state.root, nextPath);
      if (!node) {
        return { output: `bash: cd: ${target}: No such file or directory\nHint: Use "ls" to see available folders.`, kind: 'error', ok: false };
      }
      if (node.type !== 'dir') {
        return { output: `bash: cd: ${target}: Not a directory`, kind: 'error', ok: false };
      }
      state.prevCwd = state.cwd;
      state.cwd = nextPath;
      return { output: target === '-' ? nextPath : '', kind: 'normal', ok: true };
    }

    case 'ls': {
      let showAll = false;
      let longFmt = false;
      let human = false;
      let sortTime = false;
      let sortSize = false;
      let reverse = false;
      const paths: string[] = [];

      for (const a of args) {
        if (a.startsWith('-') && a.length > 1) {
          for (const ch of a.slice(1)) {
            if (ch === 'a') showAll = true;
            else if (ch === 'l') longFmt = true;
            else if (ch === 'h') human = true;
            else if (ch === 't') sortTime = true;
            else if (ch === 'S') sortSize = true;
            else if (ch === 'r') reverse = true;
          }
        } else {
          paths.push(a);
        }
      }

      const targetPath = normalizePath(paths[0] || '.', state.cwd, state.user);
      const node = getNodeAtPath(state.root, targetPath);
      if (!node) {
        return { output: `ls: cannot access '${paths[0]}': No such file or directory`, kind: 'error', ok: false };
      }
      const isSingleFile = node.type !== 'dir';
      let entries = isSingleFile
        ? [node]
        : Object.values(node.children || {}).filter((child) => showAll || !child.name.startsWith('.'));

      if (sortSize) {
        entries = [...entries].sort((a, b) => b.size - a.size);
      } else if (sortTime) {
        entries = [...entries].sort((a, b) => b.mtime.localeCompare(a.mtime));
      } else {
        entries = [...entries].sort((a, b) => a.name.localeCompare(b.name));
      }
      if (reverse) entries.reverse();

      let note = '';
      if (args.includes('-lstr')) {
        note = '\n[Instructor Note] In real GNU ls, -t sorts by time (oldest first with -r). Use "ls -lSr" to sort by file size, smallest first.';
      }

      if (!longFmt) {
        const names = entries.map((e) => (e.type === 'dir' ? `${e.name}/` : e.name));
        return { output: names.join('  ') + note, kind: 'normal', ok: true };
      }

      const lines = entries.map((e) => {
        const links = e.type === 'dir' ? 2 + Object.values(e.children || {}).filter((c) => c.type === 'dir').length : countInodeRefs(state.root, e.inode);
        const sizeStr = human ? humanSize(e.size).padStart(5) : String(e.size).padStart(6);
        const suffix = e.type === 'symlink' ? ` -> ${e.target}` : e.type === 'dir' ? '/' : '';
        return `${prefixChar(e)}${e.permissions} ${String(links).padStart(2)} ${e.owner.padEnd(7)} ${e.group.padEnd(7)} ${sizeStr} ${e.mtime} ${e.name}${suffix}`;
      });
      return { output: (lines.length ? lines.join('\n') : '(empty directory)') + note, kind: 'normal', ok: true };
    }

    case 'mkdir': {
      const recursive = args.includes('-p');
      const targets = args.filter((a) => !a.startsWith('-'));
      if (targets.length === 0) {
        return { output: 'mkdir: missing operand\nHint: Try "mkdir projects" or "mkdir -p logs/2026/errors".', kind: 'hint', ok: false };
      }
      const created: string[] = [];
      for (const rawTarget of targets) {
        const abs = normalizePath(rawTarget, state.cwd, state.user);
        if (recursive) {
          const parts = abs.split('/').filter(Boolean);
          let cur = state.root;
          for (const part of parts) {
            if (!cur.children) cur.children = {};
            if (!cur.children[part]) {
              cur.children[part] = makeDir(part, {}, state.nextInode++, 'rwxr-xr-x', state.user, formatDateNow());
            } else if (cur.children[part].type !== 'dir') {
              return { output: `mkdir: cannot create directory '${rawTarget}': File exists`, kind: 'error', ok: false };
            }
            cur = cur.children[part];
          }
          created.push(rawTarget);
        } else {
          const { parent, name } = getParentAndName(state.root, abs);
          if (!parent || parent.type !== 'dir' || !parent.children) {
            return { output: `mkdir: cannot create directory '${rawTarget}': No such file or directory\nHint: Add -p to create nested parent folders.`, kind: 'error', ok: false };
          }
          if (parent.children[name]) {
            return { output: `mkdir: cannot create directory '${rawTarget}': File exists`, kind: 'error', ok: false };
          }
          parent.children[name] = makeDir(name, {}, state.nextInode++, 'rwxr-xr-x', state.user, formatDateNow());
          created.push(rawTarget);
        }
      }
      return { output: `Created directory: ${created.join(', ')}`, kind: 'system', ok: true };
    }

    case 'touch': {
      if (args.length === 0) {
        return { output: 'touch: missing file operand\nHint: Try "touch notes.txt".', kind: 'hint', ok: false };
      }
      for (const t of args) {
        const abs = normalizePath(t, state.cwd, state.user);
        const { parent, name } = getParentAndName(state.root, abs);
        if (!parent || parent.type !== 'dir' || !parent.children) {
          return { output: `touch: cannot touch '${t}': No such file or directory`, kind: 'error', ok: false };
        }
        if (parent.children[name]) {
          parent.children[name].mtime = formatDateNow();
        } else {
          parent.children[name] = makeFile(name, '', state.nextInode++, 'rw-r--r--', state.user, 0, formatDateNow());
        }
      }
      return { output: '', kind: 'normal', ok: true };
    }

    case 'rm': {
      const recursive = args.some((a) => a.startsWith('-') && a.includes('r'));
      const force = args.some((a) => a.startsWith('-') && a.includes('f'));
      const targets = args.filter((a) => !a.startsWith('-'));
      if (targets.length === 0) {
        return { output: 'rm: missing operand\nHint: Use "rm notes.txt" for files or "rm -r folder" for folders.', kind: 'hint', ok: false };
      }
      // Safety guardrail inside simulation
      for (const t of targets) {
        if (t === '/' || t === '/*' || t === '~' || t === '/home') {
          return {
            output: `[SAFETY BLOCK] Refusing to simulate destructive command "rm ${args.join(' ')}".\nNever run recursive forced deletion on root or home directories on a real Linux machine!`,
            kind: 'warning',
            ok: false,
          };
        }
        const abs = normalizePath(t, state.cwd, state.user);
        const { parent, name } = getParentAndName(state.root, abs);
        const node = parent?.children?.[name];
        if (!node) {
          if (force) continue;
          return { output: `rm: cannot remove '${t}': No such file or directory`, kind: 'error', ok: false };
        }
        if (node.type === 'dir' && !recursive) {
          return { output: `rm: cannot remove '${t}': Is a directory\nHint: Use "rm -r ${t}" to remove a directory and its contents.`, kind: 'error', ok: false };
        }
        delete parent!.children![name];
      }
      if (force && recursive) {
        return {
          output: `Removed ${targets.join(', ')} (Safety Note: -rf skips confirmation prompts — always double-check your path with pwd first!)`,
          kind: 'warning',
          ok: true,
        };
      }
      return { output: `Removed: ${targets.join(', ')}`, kind: 'system', ok: true };
    }

    case 'cp': {
      const cleanArgs = args.filter((a) => !a.startsWith('-'));
      if (cleanArgs.length < 2) return { output: 'cp: missing destination file operand', kind: 'hint', ok: false };
      const srcAbs = normalizePath(cleanArgs[0], state.cwd, state.user);
      const srcNode = getNodeAtPath(state.root, srcAbs);
      if (!srcNode) return { output: `cp: cannot stat '${cleanArgs[0]}': No such file or directory`, kind: 'error', ok: false };
      let destAbs = normalizePath(cleanArgs[1], state.cwd, state.user);
      const existingDest = getNodeAtPath(state.root, destAbs);
      if (existingDest && existingDest.type === 'dir') {
        destAbs = normalizePath(srcNode.name, destAbs, state.user);
      }
      const { parent, name } = getParentAndName(state.root, destAbs);
      if (!parent || !parent.children) return { output: `cp: cannot create '${cleanArgs[1]}': No such file or directory`, kind: 'error', ok: false };
      const copy: FsNode = JSON.parse(JSON.stringify(srcNode));
      copy.name = name;
      copy.inode = state.nextInode++;
      copy.mtime = formatDateNow();
      parent.children[name] = copy;
      return { output: `Copied ${cleanArgs[0]} -> ${cleanArgs[1]}`, kind: 'system', ok: true };
    }

    case 'mv': {
      if (args.length < 2) return { output: 'mv: missing destination file operand', kind: 'hint', ok: false };
      const srcAbs = normalizePath(args[0], state.cwd, state.user);
      const { parent: sp, name: sn } = getParentAndName(state.root, srcAbs);
      const srcNode = sp?.children?.[sn];
      if (!srcNode) return { output: `mv: cannot stat '${args[0]}': No such file or directory`, kind: 'error', ok: false };
      let destAbs = normalizePath(args[1], state.cwd, state.user);
      const existingDest = getNodeAtPath(state.root, destAbs);
      if (existingDest && existingDest.type === 'dir') {
        destAbs = normalizePath(sn, destAbs, state.user);
      }
      const { parent: dp, name: dn } = getParentAndName(state.root, destAbs);
      if (!dp || !dp.children) return { output: `mv: cannot move to '${args[1]}': No such file or directory`, kind: 'error', ok: false };
      delete sp!.children![sn];
      srcNode.name = dn;
      dp.children[dn] = srcNode;
      return { output: `Moved ${args[0]} -> ${args[1]}`, kind: 'system', ok: true };
    }

    case 'ln': {
      const symbolic = args.includes('-s');
      const targets = args.filter((a) => !a.startsWith('-'));
      if (targets.length < 2) {
        return { output: 'ln: missing file operand\nSyntax: ln [-s] <original> <link_name>', kind: 'hint', ok: false };
      }
      const srcAbs = normalizePath(targets[0], state.cwd, state.user);
      const srcNode = getNodeAtPath(state.root, srcAbs);
      if (!srcNode && !symbolic) {
        return { output: `ln: failed to access '${targets[0]}': No such file or directory`, kind: 'error', ok: false };
      }
      const destAbs = normalizePath(targets[1], state.cwd, state.user);
      const { parent, name } = getParentAndName(state.root, destAbs);
      if (!parent || !parent.children) {
        return { output: `ln: failed to create link '${targets[1]}': No such file or directory`, kind: 'error', ok: false };
      }
      if (symbolic) {
        parent.children[name] = {
          type: 'symlink',
          name,
          permissions: 'rwxrwxrwx',
          owner: state.user,
          group: state.user,
          size: targets[0].length,
          mtime: formatDateNow(),
          target: targets[0],
          inode: state.nextInode++,
        };
        return { output: `Created symbolic link: ${targets[1]} -> ${targets[0]} (new inode, points to path)`, kind: 'system', ok: true };
      } else {
        if (srcNode!.type === 'dir') {
          return { output: `ln: ${targets[0]}: hard link not allowed for directory`, kind: 'error', ok: false };
        }
        parent.children[name] = {
          ...srcNode!,
          name,
        };
        return { output: `Created hard link: ${targets[1]} <=> ${targets[0]} (shared inode #${srcNode!.inode})`, kind: 'system', ok: true };
      }
    }

    case 'chmod': {
      if (args.length < 2) {
        return { output: 'chmod: missing operand\nExample: chmod 755 script.sh  or  chmod +x greet.sh', kind: 'hint', ok: false };
      }
      const mode = args[0];
      const fileArg = args[1];
      const abs = normalizePath(fileArg, state.cwd, state.user);
      const node = getNodeAtPath(state.root, abs);
      if (!node) return { output: `chmod: cannot access '${fileArg}': No such file or directory`, kind: 'error', ok: false };

      if (/^[0-7]{3}$/.test(mode)) {
        node.permissions = octalToPerms(mode)!;
        return { output: `Updated permissions of ${fileArg} to ${mode} (${node.permissions})`, kind: 'system', ok: true };
      }
      if (mode === '+x') {
        const chars = node.permissions.split('');
        chars[2] = 'x';
        chars[5] = 'x';
        chars[8] = 'x';
        node.permissions = chars.join('');
        return { output: `Added execute permission (+x) to ${fileArg} -> ${node.permissions} (${permsToOctal(node.permissions)})`, kind: 'system', ok: true };
      }
      if (mode === '-x') {
        const chars = node.permissions.split('');
        chars[2] = '-';
        chars[5] = '-';
        chars[8] = '-';
        node.permissions = chars.join('');
        return { output: `Removed execute permission (-x) from ${fileArg} -> ${node.permissions}`, kind: 'system', ok: true };
      }
      return { output: `chmod: invalid mode '${mode}'\nHint: Use octal (e.g. 755, 644, 777) or +x / -x.`, kind: 'hint', ok: false };
    }

    case 'chown': {
      if (args.length < 2) return { output: 'chown: missing operand\nExample: chown user:group file.txt', kind: 'hint', ok: false };
      const [ownerSpec, fileArg] = args;
      const abs = normalizePath(fileArg, state.cwd, state.user);
      const node = getNodeAtPath(state.root, abs);
      if (!node) return { output: `chown: cannot access '${fileArg}': No such file or directory`, kind: 'error', ok: false };
      const [newOwner, newGroup] = ownerSpec.split(':');
      if (newOwner) node.owner = newOwner;
      if (newGroup) node.group = newGroup;
      return { output: `Changed ownership of ${fileArg} to ${node.owner}:${node.group}`, kind: 'system', ok: true };
    }

    case 'cat': {
      if (args.length === 0) return { output: stdin ?? 'cat: missing file operand\nHint: Try "cat log.txt" or "cat data.txt".', kind: stdin !== null ? 'normal' : 'hint', ok: stdin !== null };
      const outputs: string[] = [];
      for (const f of args) {
        const abs = normalizePath(f, state.cwd, state.user);
        const node = getNodeAtPath(state.root, abs);
        if (!node) return { output: `cat: ${f}: No such file or directory`, kind: 'error', ok: false };
        if (node.type === 'dir') return { output: `cat: ${f}: Is a directory`, kind: 'error', ok: false };
        if (node.type === 'symlink') {
          const targetNode = getNodeAtPath(state.root, normalizePath(node.target || '', state.cwd, state.user));
          if (!targetNode) return { output: `cat: ${f}: No such file or directory (broken symlink -> ${node.target})`, kind: 'error', ok: false };
          outputs.push(targetNode.content || '');
        } else {
          outputs.push(node.content || '');
        }
      }
      return { output: outputs.join('\n'), kind: 'normal', ok: true };
    }

    case 'head': {
      let n = 10;
      let fileArg: string | undefined;
      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-n' && args[i + 1]) {
          n = parseInt(args[i + 1], 10) || 10;
          i++;
        } else if (!args[i].startsWith('-')) {
          fileArg = args[i];
        }
      }
      let text = stdin;
      if (fileArg) {
        const node = getNodeAtPath(state.root, normalizePath(fileArg, state.cwd, state.user));
        if (!node || node.type !== 'file') return { output: `head: cannot open '${fileArg}' for reading`, kind: 'error', ok: false };
        text = node.content || '';
      }
      if (text === null) return { output: 'head: missing file operand', kind: 'hint', ok: false };
      return { output: text.split('\n').slice(0, n).join('\n'), kind: 'normal', ok: true };
    }

    case 'tail': {
      let n = 10;
      const follow = args.includes('-f');
      let fileArg: string | undefined;
      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-n' && args[i + 1]) {
          n = parseInt(args[i + 1], 10) || 10;
          i++;
        } else if (!args[i].startsWith('-')) {
          fileArg = args[i];
        }
      }
      let text = stdin;
      if (fileArg) {
        const node = getNodeAtPath(state.root, normalizePath(fileArg, state.cwd, state.user));
        if (!node || node.type !== 'file') return { output: `tail: cannot open '${fileArg}' for reading`, kind: 'error', ok: false };
        text = node.content || '';
      }
      if (text === null) return { output: 'tail: missing file operand', kind: 'hint', ok: false };
      const sliced = text.split('\n').slice(-n).join('\n');
      return {
        output: sliced + (follow ? '\n[Simulated tail -f snapshot — on real Linux, press Ctrl+C to stop watching live log updates.]' : ''),
        kind: 'normal',
        ok: true,
      };
    }

    case 'wc': {
      const onlyLines = args.includes('-l');
      const onlyWords = args.includes('-w');
      const fileArg = args.find((a) => !a.startsWith('-'));
      let text = stdin;
      if (fileArg) {
        const node = getNodeAtPath(state.root, normalizePath(fileArg, state.cwd, state.user));
        if (!node || node.type !== 'file') return { output: `wc: ${fileArg}: No such file or directory`, kind: 'error', ok: false };
        text = node.content || '';
      }
      if (text === null) return { output: 'wc: missing file operand', kind: 'hint', ok: false };
      const lines = text === '' ? 0 : text.split('\n').filter((l, idx, arr) => idx < arr.length - 1 || l !== '').length;
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const bytes = text.length;
      const suffix = fileArg ? ` ${fileArg}` : '';
      if (onlyLines) return { output: `${lines}${suffix}`, kind: 'normal', ok: true };
      if (onlyWords) return { output: `${words}${suffix}`, kind: 'normal', ok: true };
      return { output: ` ${lines}  ${words} ${bytes}${suffix}`, kind: 'normal', ok: true };
    }

    case 'sort': {
      const reverse = args.some((a) => a.startsWith('-') && a.includes('r'));
      const numeric = args.some((a) => a.startsWith('-') && a.includes('n'));
      const fileArg = args.find((a) => !a.startsWith('-'));
      let text = stdin;
      if (fileArg) {
        const node = getNodeAtPath(state.root, normalizePath(fileArg, state.cwd, state.user));
        if (!node || node.type !== 'file') return { output: `sort: cannot read: ${fileArg}: No such file or directory`, kind: 'error', ok: false };
        text = node.content || '';
      }
      if (text === null) return { output: 'sort: missing file operand', kind: 'hint', ok: false };
      const lines = text.split('\n').filter((l) => l.length > 0);
      lines.sort((a, b) => (numeric ? parseFloat(a) - parseFloat(b) : a.localeCompare(b)));
      if (reverse) lines.reverse();
      return { output: lines.join('\n'), kind: 'normal', ok: true };
    }

    case 'grep': {
      const flags = args.filter((a) => a.startsWith('-')).join('');
      const ignoreCase = flags.includes('i');
      const invert = flags.includes('v');
      const lineNums = flags.includes('n');
      const recursive = flags.includes('r');
      const positional = args.filter((a) => !a.startsWith('-'));

      if (positional.length === 0) {
        return { output: 'Usage: grep [OPTION]... PATTERN [FILE]...\nExample: grep ERROR log.txt', kind: 'hint', ok: false };
      }
      const pattern = positional[0];
      const fileArg = positional[1];
      const re = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), ignoreCase ? 'i' : '');

      if (recursive && fileArg) {
        const abs = normalizePath(fileArg, state.cwd, state.user);
        const startNode = getNodeAtPath(state.root, abs);
        if (!startNode) return { output: `grep: ${fileArg}: No such file or directory`, kind: 'error', ok: false };
        const collected: Array<{ path: string; node: FsNode }> = [];
        collectFilesRecursive(startNode, abs, collected);
        const hits: string[] = [];
        for (const item of collected) {
          if (item.node.type !== 'file' || !item.node.content) continue;
          item.node.content.split('\n').forEach((line, idx) => {
            const matched = re.test(line);
            if (invert ? !matched : matched) {
              hits.push(`${item.path}:${lineNums ? `${idx + 1}:` : ''}${line}`);
            }
          });
        }
        return { output: hits.join('\n') || '(no matches)', kind: 'normal', ok: true };
      }

      let text = stdin;
      if (fileArg) {
        const node = getNodeAtPath(state.root, normalizePath(fileArg, state.cwd, state.user));
        if (!node || node.type !== 'file') return { output: `grep: ${fileArg}: No such file or directory`, kind: 'error', ok: false };
        text = node.content || '';
      }
      if (text === null) return { output: 'grep: missing file operand\nExample: grep ERROR log.txt', kind: 'hint', ok: false };
      const hits: string[] = [];
      text.split('\n').forEach((line, idx) => {
        const matched = re.test(line);
        if (invert ? !matched : matched) {
          hits.push(lineNums ? `${idx + 1}:${line}` : line);
        }
      });
      return { output: hits.join('\n') || '(no matches)', kind: 'normal', ok: true };
    }

    case 'awk': {
      if (args.length === 0) return { output: 'Usage: awk \'{print $1}\' data.txt', kind: 'hint', ok: false };
      const program = args[0];
      const fileArg = args[1];
      let text = stdin;
      if (fileArg) {
        const node = getNodeAtPath(state.root, normalizePath(fileArg, state.cwd, state.user));
        if (!node || node.type !== 'file') return { output: `awk: cannot open '${fileArg}'`, kind: 'error', ok: false };
        text = node.content || '';
      }
      if (text === null) return { output: 'awk: missing input file', kind: 'hint', ok: false };
      const rows = text.split('\n').filter((r) => r.trim().length > 0);
      const out: string[] = [];
      for (const row of rows) {
        const cols = row.trim().split(/\s+/);
        // Handle condition like $2 > 27
        const condMatch = program.match(/\$(\d+)\s*([><]=?|==)\s*(\d+)/);
        if (condMatch) {
          const idx = parseInt(condMatch[1], 10) - 1;
          const op = condMatch[2];
          const num = parseFloat(condMatch[3]);
          const val = parseFloat(cols[idx] || '0');
          const pass =
            op === '>' ? val > num : op === '>=' ? val >= num : op === '<' ? val < num : op === '<=' ? val <= num : val === num;
          if (!pass) continue;
        }
        if (program.includes('printf')) {
          out.push(`Name: ${cols[0] || ''} | Age: ${cols[1] || ''} | Role: ${cols[2] || ''}`);
        } else if (program.includes('$1') && program.includes('$3')) {
          out.push(`${cols[0] || ''} ${cols[2] || ''}`);
        } else if (program.includes('$1') && program.includes('$2')) {
          out.push(`${cols[0] || ''} ${cols[1] || ''}`);
        } else if (program.includes('$1')) {
          out.push(cols[0] || '');
        } else if (program.includes('$2')) {
          out.push(cols[1] || '');
        } else if (program.includes('$3')) {
          out.push(cols[2] || '');
        } else {
          out.push(row);
        }
      }
      return { output: out.join('\n'), kind: 'normal', ok: true };
    }

    case 'find': {
      const startArg = args[0] && !args[0].startsWith('-') ? args[0] : '.';
      const startAbs = normalizePath(startArg, state.cwd, state.user);
      const startNode = getNodeAtPath(state.root, startAbs);
      if (!startNode) return { output: `find: '${startArg}': No such file or directory`, kind: 'error', ok: false };
      const all: Array<{ path: string; node: FsNode }> = [];
      collectFilesRecursive(startNode, startAbs, all);

      const nameIdx = args.indexOf('-name');
      const namePattern = nameIdx !== -1 ? args[nameIdx + 1] : null;
      const typeIdx = args.indexOf('-type');
      const typeFilter = typeIdx !== -1 ? args[typeIdx + 1] : null;
      const emptyOnly = args.includes('-empty');
      const shouldDelete = args.includes('-delete');

      const matched = all.filter((item) => {
        if (namePattern && !globToRegex(namePattern).test(item.node.name)) return false;
        if (typeFilter === 'f' && item.node.type !== 'file') return false;
        if (typeFilter === 'd' && item.node.type !== 'dir') return false;
        if (emptyOnly) {
          if (item.node.type === 'file' && item.node.size !== 0) return false;
          if (item.node.type === 'dir' && Object.keys(item.node.children || {}).length > 0) return false;
        }
        return true;
      });

      if (shouldDelete) {
        const deleted: string[] = [];
        for (const item of matched) {
          if (item.path === startAbs) continue;
          const { parent, name } = getParentAndName(state.root, item.path);
          if (parent?.children?.[name]) {
            delete parent.children[name];
            deleted.push(item.path);
          }
        }
        return { output: deleted.length ? `Deleted:\n${deleted.join('\n')}` : '(no matching files deleted)', kind: 'warning', ok: true };
      }

      const display = matched.map((m) => (startArg === '.' && m.path.startsWith(state.cwd) ? '.' + m.path.slice(state.cwd.length) : m.path));
      return { output: display.join('\n') || '(no matches)', kind: 'normal', ok: true };
    }

    case 'ps': {
      const hasAux = args.some((a) => a.includes('aux'));
      if (hasAux) {
        const note = args.includes('-aux')
          ? '\n[Instructor Note] Standard BSD syntax is "ps aux" (no dash). GNU ps accepts "-aux" with a compatibility warning.'
          : '';
        const header = 'USER       PID %CPU %MEM STAT TIME   COMMAND';
        const rows = state.processes.map(
          (p) => `${p.user.padEnd(9)} ${String(p.pid).padStart(5)} ${p.cpu.toFixed(1).padStart(4)} ${p.mem.toFixed(1).padStart(4)} ${p.stat.padEnd(4)} ${p.time.padEnd(6)} ${p.command}`
        );
        return { output: [header, ...rows].join('\n') + note, kind: 'normal', ok: true };
      }
      const userRows = state.processes
        .filter((p) => p.user === state.user)
        .map((p) => `${String(p.pid).padStart(5)} pts/0    00:0${p.time.slice(0, 4)} ${p.command}`);
      return { output: ['  PID TTY          TIME CMD', ...userRows].join('\n'), kind: 'normal', ok: true };
    }

    case 'top': {
      const sorted = [...state.processes].sort((a, b) => b.cpu - a.cpu);
      const header = `top - 09:21:04 up 42 days,  2 users,  load average: 0.42, 0.38, 0.29\nTasks: ${sorted.length} total, 1 running, ${sorted.length - 1} sleeping\n\n  PID USER      %CPU %MEM  TIME+  COMMAND`;
      const rows = sorted.map(
        (p) => `${String(p.pid).padStart(5)} ${p.user.padEnd(9)} ${p.cpu.toFixed(1).padStart(4)} ${p.mem.toFixed(1).padStart(4)}  ${p.time.padEnd(6)} ${p.command}`
      );
      return {
        output: header + '\n' + rows.join('\n') + '\n\n[Simulated snapshot — on real Linux press Shift+P (CPU), Shift+M (Memory), or q (quit).]',
        kind: 'normal',
        ok: true,
      };
    }

    case 'kill': {
      const force = args.includes('-9');
      const pidArg = args.find((a) => /^\d+$/.test(a));
      if (!pidArg) return { output: 'kill: usage: kill [-9] <PID>\nHint: Run "ps aux" to find the PID.', kind: 'hint', ok: false };
      const pid = parseInt(pidArg, 10);
      const idx = state.processes.findIndex((p) => p.pid === pid);
      if (idx === -1) return { output: `bash: kill: (${pid}) - No such process`, kind: 'error', ok: false };
      const proc = state.processes[idx];
      if (pid === 1) {
        return { output: '[SAFETY BLOCK] Refusing to kill PID 1 (/sbin/init).', kind: 'warning', ok: false };
      }
      state.processes.splice(idx, 1);
      return {
        output: `Sent ${force ? 'SIGKILL (-9)' : 'SIGTERM (15)'} to PID ${pid} (${proc.command}). Process terminated.`,
        kind: 'system',
        ok: true,
      };
    }

    case 'nohup': {
      const clean = args.filter((a) => a !== '&');
      if (clean.length === 0) return { output: 'Usage: nohup <command> &\nExample: nohup python script.py &', kind: 'hint', ok: false };
      const pid = state.nextPid++;
      state.processes.push({
        pid,
        user: state.user,
        cpu: 4.5,
        mem: 3.2,
        stat: 'S',
        time: '0:00',
        command: clean.join(' '),
        background: true,
        nohup: true,
      });
      const { parent } = getParentAndName(state.root, normalizePath('nohup.out', state.cwd, state.user));
      if (parent?.children) {
        parent.children['nohup.out'] = makeFile('nohup.out', `[nohup PID ${pid}] Started: ${clean.join(' ')}\n`, state.nextInode++, 'rw-r--r--', state.user, undefined, formatDateNow());
      }
      return {
        output: `[1] ${pid}\nnohup: ignoring input and appending output to 'nohup.out'`,
        kind: 'system',
        ok: true,
      };
    }

    case 'df':
      return {
        output: `Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        50G   18G   30G  38% /
tmpfs           3.9G  1.2M  3.9G   1% /dev/shm
/dev/sda2       100G   71G   24G  75% /var
/dev/sdb1       200G   44G  146G  24% /home`,
        kind: 'normal',
        ok: true,
      };

    case 'du': {
      const maxDepth1 = args.some((a) => a.includes('max-depth=1'));
      const targetArg = args.find((a) => !a.startsWith('-')) || '.';
      const targetAbs = normalizePath(targetArg, state.cwd, state.user);
      const node = getNodeAtPath(state.root, targetAbs);
      if (!node) return { output: `du: cannot access '${targetArg}': No such file or directory`, kind: 'error', ok: false };
      if (maxDepth1 && node.type === 'dir') {
        const rows = Object.values(node.children || {}).map((c) => `${humanSize(dirSizeBytes(c)).padEnd(6)}\t./${c.name}`);
        rows.push(`${humanSize(dirSizeBytes(node)).padEnd(6)}\t.`);
        return { output: rows.join('\n'), kind: 'normal', ok: true };
      }
      return { output: `${humanSize(dirSizeBytes(node)).padEnd(6)}\t${targetArg}`, kind: 'normal', ok: true };
    }

    case 'zip': {
      const targets = args.filter((a) => !a.startsWith('-'));
      if (targets.length < 2) return { output: 'Usage: zip -r archive.zip folder/', kind: 'hint', ok: false };
      const [archiveName, folderName] = targets;
      const folderNode = getNodeAtPath(state.root, normalizePath(folderName, state.cwd, state.user));
      if (!folderNode) return { output: `zip warning: name not matched: ${folderName}`, kind: 'error', ok: false };
      const archiveAbs = normalizePath(archiveName, state.cwd, state.user);
      const { parent, name } = getParentAndName(state.root, archiveAbs);
      if (parent?.children) {
        parent.children[name] = makeFile(name, `[Simulated ZIP archive of ${folderName}]`, state.nextInode++, 'rw-r--r--', state.user, Math.max(512, Math.round(dirSizeBytes(folderNode) * 0.45)), formatDateNow());
      }
      return { output: `  adding: ${folderName}/ (deflated 55%)\nCreated archive: ${archiveName}`, kind: 'system', ok: true };
    }

    case 'unzip': {
      const archive = args[0];
      if (!archive) return { output: 'Usage: unzip archive.zip', kind: 'hint', ok: false };
      const node = getNodeAtPath(state.root, normalizePath(archive, state.cwd, state.user));
      if (!node) return { output: `unzip: cannot find or open ${archive}`, kind: 'error', ok: false };
      return { output: `Archive:  ${archive}\n  inflating: extracted_files/README.md\n  inflating: extracted_files/app.py\n[Simulated extraction complete]`, kind: 'system', ok: true };
    }

    case 'tar': {
      const flags = args[0] || '';
      if (flags.includes('c')) {
        const archiveName = args[1] || 'archive.tar.gz';
        const folderName = args[2] || 'folder';
        const folderNode = getNodeAtPath(state.root, normalizePath(folderName, state.cwd, state.user));
        if (!folderNode) return { output: `tar: ${folderName}: Cannot stat: No such file or directory`, kind: 'error', ok: false };
        const archiveAbs = normalizePath(archiveName, state.cwd, state.user);
        const { parent, name } = getParentAndName(state.root, archiveAbs);
        if (parent?.children) {
          parent.children[name] = makeFile(name, `[Simulated tar.gz archive of ${folderName}]`, state.nextInode++, 'rw-r--r--', state.user, Math.max(512, Math.round(dirSizeBytes(folderNode) * 0.4)), formatDateNow());
        }
        const entries = folderNode.type === 'dir' ? Object.keys(folderNode.children || {}).map((k) => `${folderName}/${k}`) : [folderName];
        return { output: `${folderName}/\n${entries.join('\n')}\nCreated ${archiveName}`, kind: 'system', ok: true };
      }
      if (flags.includes('x')) {
        const archiveName = args[1];
        if (!archiveName) return { output: 'Usage: tar -xzvf project.tar.gz', kind: 'hint', ok: false };
        const node = getNodeAtPath(state.root, normalizePath(archiveName, state.cwd, state.user));
        if (!node) return { output: `tar: ${archiveName}: Cannot open: No such file or directory`, kind: 'error', ok: false };
        return { output: `extracted/\nextracted/README.md\nextracted/app.py\n[Simulated extraction complete]`, kind: 'system', ok: true };
      }
      return { output: 'Usage:\n  tar -czvf project.tar.gz folder/\n  tar -xzvf project.tar.gz', kind: 'hint', ok: false };
    }

    case 'ssh': {
      const target = args[0];
      if (!target || !target.includes('@')) {
        return { output: 'Usage: ssh user@remote_ip\nExample: ssh ubuntu@192.168.1.5', kind: 'hint', ok: false };
      }
      return {
        output: `[Simulated SSH Session] Connecting to ${target} on port 22...\nAuthenticating via ED25519 encrypted key exchange...\nWelcome to Ubuntu 22.04.4 LTS (GNU/Linux 6.5.0 x86_64)\nConnected to ${target}. (Type "exit" or continue practicing locally.)`,
        kind: 'system',
        ok: true,
      };
    }

    case 'scp': {
      if (args.length < 2) {
        return { output: 'Usage: scp file.txt user@remote_ip:/path/to/destination/\nExample: scp test.py ubuntu@192.168.1.5:/home/ubuntu/', kind: 'hint', ok: false };
      }
      return {
        output: `[Simulated SCP Transfer over SSH Port 22]\n${args[0]}   100%   4.2KB   1.4MB/s   00:00\nSecure copy completed to ${args[1]}.`,
        kind: 'system',
        ok: true,
      };
    }

    case 'apt-get':
    case 'apt': {
      const sub = args[0];
      const pkg = args[1];
      if (!usingSudo) {
        return { output: 'E: Could not open lock file - open (13: Permission denied)\nHint: Run with "sudo apt-get ..."', kind: 'hint', ok: false };
      }
      if (sub === 'update') {
        state.aptUpdated = true;
        return { output: 'Hit:1 http://archive.ubuntu.com/ubuntu jammy InRelease\nReading package lists... Done (Simulated)', kind: 'system', ok: true };
      }
      if (sub === 'upgrade') {
        return { output: 'Calculating upgrade... Done\n0 upgraded, 0 newly installed, 0 to remove. (Simulated)', kind: 'system', ok: true };
      }
      if (sub === 'install' && pkg) {
        if (!state.installedPackages.includes(pkg)) state.installedPackages.push(pkg);
        return { output: `Reading package lists... Done\nBuilding dependency tree... Done\nSetting up ${pkg} (latest)... Done (Simulated)`, kind: 'system', ok: true };
      }
      if ((sub === 'remove' || sub === 'purge') && pkg) {
        state.installedPackages = state.installedPackages.filter((p) => p !== pkg);
        return { output: `Removing ${pkg}...${sub === 'purge' ? ' Purging configuration files...' : ''} Done (Simulated)`, kind: 'system', ok: true };
      }
      if (sub === 'autoremove') {
        return { output: 'Removing unused dependencies... 0 removed. (Simulated)', kind: 'system', ok: true };
      }
      if (sub === 'clean') {
        return { output: 'Cleared cached .deb files from /var/cache/apt/archives/. (Simulated)', kind: 'system', ok: true };
      }
      return { output: 'Usage: sudo apt-get [update | upgrade | install <pkg> | remove <pkg> | purge <pkg> | autoremove | clean]', kind: 'hint', ok: false };
    }

    case 'wget': {
      const url = args.find((a) => a.startsWith('http://') || a.startsWith('https://') || a.startsWith('ftp://') || a.includes('example.com'));
      if (!url) return { output: 'wget: missing URL\nExample: wget https://example.com/sample.zip', kind: 'hint', ok: false };
      const oIdx = args.indexOf('-O');
      const filename = oIdx !== -1 && args[oIdx + 1] ? args[oIdx + 1] : url.split('/').pop() || 'index.html';
      const { parent } = getParentAndName(state.root, normalizePath(filename, state.cwd, state.user));
      if (parent?.children) {
        parent.children[filename] = makeFile(filename, `[Simulated download from ${url}]`, state.nextInode++, 'rw-r--r--', state.user, 24576, formatDateNow());
      }
      const extra = args.includes('-c') ? ' (resumed download)' : args.includes('-b') ? ' (continuing in background)' : '';
      return {
        output: `--2026-12-21 09:22:01--  ${url}\nHTTP request sent, awaiting response... 200 OK\nLength: 24576 (24K) [application/octet-stream]\nSaving to: '${filename}'${extra}\n[Simulated download complete]`,
        kind: 'system',
        ok: true,
      };
    }

    case 'systemctl': {
      const action = args[0];
      const service = args[1] || 'cron';
      if (action === 'enable' || action === 'start' || action === 'restart' || action === 'status') {
        return { output: `[Simulated systemctl] Service '${service}.service': ${action === 'enable' ? 'enabled at boot' : 'active (running)'}.`, kind: 'system', ok: true };
      }
      return { output: 'Usage: sudo systemctl [enable | start | status] <service>', kind: 'hint', ok: false };
    }

    case 'crontab': {
      if (args.includes('-l')) {
        if (state.cronJobs.length === 0) return { output: 'no crontab for student', kind: 'normal', ok: true };
        return {
          output: state.cronJobs.map((j) => `${j.schedule} ${j.command}   # ${j.description}`).join('\n'),
          kind: 'normal',
          ok: true,
        };
      }
      if (args.includes('-e')) {
        return { output: 'Opening crontab editor...', kind: 'system', openCrontab: true, ok: true };
      }
      return { output: 'Usage: crontab -l (list) or crontab -e (edit)', kind: 'hint', ok: false };
    }

    case 'nano': {
      const fileArg = args[0];
      if (!fileArg) return { output: 'Usage: nano <filename>\nExample: nano greet.sh', kind: 'hint', ok: false };
      const abs = normalizePath(fileArg, state.cwd, state.user);
      const node = getNodeAtPath(state.root, abs);
      return {
        output: `Opening ${fileArg} in simulated nano editor...`,
        kind: 'system',
        openNano: { path: abs, content: node?.content ?? '#!/bin/bash\n' },
        ok: true,
      };
    }

    case 'bash': {
      const trace = args.includes('-x');
      const scriptArg = args.find((a) => !a.startsWith('-'));
      if (!scriptArg) return { output: 'Usage: bash [-x] <script.sh> [args...]', kind: 'hint', ok: false };
      const scriptArgs = args.slice(args.indexOf(scriptArg) + 1);
      const node = getNodeAtPath(state.root, normalizePath(scriptArg, state.cwd, state.user));
      if (!node || node.type !== 'file') return { output: `bash: ${scriptArg}: No such file or directory`, kind: 'error', ok: false };
      const res = executeSimulatedScript(scriptArg, node.content || '', scriptArgs, trace);
      return res;
    }

    case 'exit':
      return { output: 'Session stays open in this browser lab. Use "Reset" to start fresh.', kind: 'system', ok: true };

    default:
      return {
        output: `${cmd}: command not found\nHint: Type "help" to see all supported commands in this Linux Master Course lab.`,
        kind: 'error',
        ok: false,
      };
  }
}

function executeSimulatedScript(
  scriptName: string,
  content: string,
  scriptArgs: string[],
  trace = false
): { output: string; kind: CommandResult['kind']; ok: boolean } {
  const lines = content.split('\n');
  const out: string[] = [];
  const a1 = scriptArgs[0] ?? '';
  const a2 = scriptArgs[1] ?? '';

  if (content.includes('if [ -z "$1" ]') && !a1) {
    if (trace) out.push('+ [ -z "" ]');
    out.push('Please provide a source folder');
    return { output: out.join('\n'), kind: 'warning', ok: false };
  }

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    if (line.startsWith('echo ')) {
      let msg = line.slice(5).trim();
      const hashIdx = msg.indexOf('#');
      if (hashIdx > 0 && msg[hashIdx - 1] === ' ') {
        msg = msg.slice(0, hashIdx).trim();
      }
      msg = msg.replace(/^["']|["']$/g, '');
      const expanded = msg
        .replace(/\$0/g, scriptName)
        .replace(/\$1/g, a1)
        .replace(/\$2/g, a2)
        .replace(/\$#/g, String(scriptArgs.length))
        .replace(/\$@|\$\*/g, scriptArgs.join(' '))
        .replace(/\$SOURCE/g, a1)
        .replace(/\$DEST/g, a2 || 'backup_folder');
      if (trace) out.push(`+ echo "${expanded}"`);
      out.push(expanded);
    }
  }
  return { output: out.join('\n') || `(Executed ${scriptName} with ${scriptArgs.length} argument(s))`, kind: 'normal', ok: true };
}

export function executeTerminalCommand(rawInput: string, state: VirtualSystemState): CommandResult {
  const input = rawInput.trim();
  const nextState = cloneState(state);
  if (!input) return { nextState, output: '', kind: 'normal' };

  nextState.history = [...nextState.history.slice(-49), input];

  const chained = splitChainedCommands(input);
  const allOutputs: string[] = [];
  let lastKind: CommandResult['kind'] = 'normal';
  let clearFlag = false;
  let openNano: CommandResult['openNano'];
  let openCrontab = false;

  for (const part of chained) {
    // Check output redirection (> or >>)
    let cmdPart = part.cmd;
    let redirectMode: '>' | '>>' | null = null;
    let redirectFile: string | null = null;

    const appendMatch = cmdPart.match(/^(.*?)>>\s*(\S+)$/);
    const overwriteMatch = !appendMatch ? cmdPart.match(/^(.*?)>\s*(\S+)$/) : null;
    if (appendMatch) {
      cmdPart = appendMatch[1].trim();
      redirectMode = '>>';
      redirectFile = appendMatch[2].trim();
    } else if (overwriteMatch) {
      cmdPart = overwriteMatch[1].trim();
      redirectMode = '>';
      redirectFile = overwriteMatch[2].trim();
    }

    const pipeSegments = splitPipes(cmdPart);
    let stdin: string | null = null;
    let ok = true;
    let segOut = '';

    for (const seg of pipeSegments) {
      const res = runSingleSegment(seg, stdin, nextState);
      if (res.clear) clearFlag = true;
      if (res.openNano) openNano = res.openNano;
      if (res.openCrontab) openCrontab = true;
      segOut = res.output;
      lastKind = res.kind;
      ok = res.ok;
      stdin = res.output;
      if (!ok) break;
    }

    if (redirectMode && redirectFile && ok) {
      const abs = normalizePath(redirectFile, nextState.cwd, nextState.user);
      const { parent, name } = getParentAndName(nextState.root, abs);
      if (parent?.children) {
        const existing = parent.children[name];
        const nextContent =
          redirectMode === '>>' && existing?.type === 'file'
            ? (existing.content ? existing.content + '\n' : '') + segOut
            : segOut;
        parent.children[name] = makeFile(name, nextContent, existing?.inode ?? nextState.nextInode++, existing?.permissions ?? 'rw-r--r--', nextState.user, undefined, formatDateNow());
        allOutputs.push(`[Redirected output ${redirectMode} ${redirectFile}]`);
        lastKind = 'system';
      } else {
        allOutputs.push(`bash: ${redirectFile}: No such file or directory`);
        lastKind = 'error';
        ok = false;
      }
    } else if (segOut) {
      allOutputs.push(segOut);
    }

    if (part.op === '&&' && !ok) break;
  }

  return {
    nextState,
    output: allOutputs.join('\n'),
    kind: lastKind,
    clear: clearFlag,
    openNano,
    openCrontab,
  };
}

export function saveNanoFile(state: VirtualSystemState, absPath: string, content: string): VirtualSystemState {
  const next = cloneState(state);
  const { parent, name } = getParentAndName(next.root, absPath);
  if (parent?.children) {
    const existing = parent.children[name];
    parent.children[name] = makeFile(
      name,
      content,
      existing?.inode ?? next.nextInode++,
      existing?.permissions ?? 'rw-r--r--',
      next.user,
      undefined,
      formatDateNow()
    );
  }
  return next;
}
